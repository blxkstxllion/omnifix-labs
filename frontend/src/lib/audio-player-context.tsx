import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Audio as AudioTrack } from '@/types/content'
import { createSynthLoop, type SynthLoop } from './audio-synth'

interface AudioPlayerContextValue {
  current: AudioTrack | null
  isPlaying: boolean
  currentTime: number
  volume: number
  queue: AudioTrack[]
  play: (track: AudioTrack, queue?: AudioTrack[]) => void
  toggle: () => void
  pause: () => void
  seek: (time: number) => void
  setVolume: (v: number) => void
  next: () => void
  prev: () => void
  close: () => void
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null)

export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<AudioTrack | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolumeState] = useState(0.7)
  const [queue, setQueue] = useState<AudioTrack[]>([])

  const ctxRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const loopRef = useRef<SynthLoop | null>(null)
  const rafRef = useRef<number | null>(null)
  const startedAtRef = useRef(0)
  const elapsedBeforePauseRef = useRef(0)

  function ensureContext() {
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AC()
      const master = ctx.createGain()
      master.gain.value = volume
      master.connect(ctx.destination)
      ctxRef.current = ctx
      masterRef.current = master
    }
    return { ctx: ctxRef.current!, master: masterRef.current! }
  }

  function stopLoop() {
    loopRef.current?.stop()
    loopRef.current = null
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
  }

  function tick() {
    if (!current) return
    const elapsed = elapsedBeforePauseRef.current + (Date.now() - startedAtRef.current) / 1000
    if (elapsed >= current.durationSeconds) {
      elapsedBeforePauseRef.current = 0
      startedAtRef.current = Date.now()
      setCurrentTime(0)
    } else {
      setCurrentTime(elapsed)
    }
    rafRef.current = requestAnimationFrame(tick)
  }

  function startPlayback(track: AudioTrack, fromTime = 0) {
    const { ctx, master } = ensureContext()
    if (ctx.state === 'suspended') ctx.resume()
    stopLoop()
    elapsedBeforePauseRef.current = fromTime
    startedAtRef.current = Date.now()
    const loop = createSynthLoop(ctx, master, track)
    loop.start()
    loopRef.current = loop
    setIsPlaying(true)
    rafRef.current = requestAnimationFrame(tick)
  }

  function play(track: AudioTrack, newQueue?: AudioTrack[]) {
    if (newQueue) setQueue(newQueue)
    else if (queue.length === 0) setQueue([track])
    setCurrent(track)
    setCurrentTime(0)
    startPlayback(track, 0)
  }

  function pause() {
    stopLoop()
    setIsPlaying(false)
  }

  function toggle() {
    if (!current) return
    if (isPlaying) pause()
    else startPlayback(current, currentTime)
  }

  function seek(time: number) {
    if (!current) return
    const clamped = Math.max(0, Math.min(time, current.durationSeconds))
    setCurrentTime(clamped)
    if (isPlaying) startPlayback(current, clamped)
    else elapsedBeforePauseRef.current = clamped
  }

  function setVolume(v: number) {
    setVolumeState(v)
    if (masterRef.current) masterRef.current.gain.value = v
  }

  function step(dir: 1 | -1) {
    if (!current || queue.length === 0) return
    const idx = queue.findIndex((t) => t.id === current.id)
    const nextIdx = (idx + dir + queue.length) % queue.length
    play(queue[nextIdx], queue)
  }

  function close() {
    stopLoop()
    setIsPlaying(false)
    setCurrent(null)
    setCurrentTime(0)
  }

  useEffect(() => () => stopLoop(), [])

  return (
    <AudioPlayerContext.Provider
      value={{
        current,
        isPlaying,
        currentTime,
        volume,
        queue,
        play,
        toggle,
        pause,
        seek,
        setVolume,
        next: () => step(1),
        prev: () => step(-1),
        close,
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  )
}

export function useAudioPlayer() {
  const ctx = useContext(AudioPlayerContext)
  if (!ctx) throw new Error('useAudioPlayer must be used within AudioPlayerProvider')
  return ctx
}
