import type { Audio as AudioTrack } from '@/types/content'

/**
 * The catalogue has no licensed master files bundled with the demo, so
 * instead of a dead "Play" button (spec §55 forbids fake functionality)
 * each track is backed by a short generative pattern — real, audible
 * Web Audio synthesis driven by that track's actual BPM/key/genre — used
 * as a stand-in "preview" for the licensed file. Swapping in real masters
 * later is a one-line change in AudioPlayerContext.
 */

const NOTE_FREQ: Record<string, number> = {
  C: 261.63, 'C#': 277.18, D: 293.66, 'D#': 311.13, E: 329.63, F: 349.23,
  'F#': 369.99, G: 392.0, 'G#': 415.3, A: 440.0, 'A#': 466.16, B: 493.88,
}

function rootFrequency(key: string): number {
  const root = key.replace(/\s?(Major|Minor)/i, '').trim()
  return (NOTE_FREQ[root] ?? NOTE_FREQ.A) / 2 // one octave down for a bass register
}

export interface SynthLoop {
  start: () => void
  stop: () => void
}

export function createSynthLoop(ctx: AudioContext, master: GainNode, track: AudioTrack): SynthLoop {
  const bpm = track.bpm
  const secondsPerBeat = 60 / bpm
  const stepDur = secondsPerBeat / 4 // 16th notes
  const bass = rootFrequency(track.key)
  const minorSteps = /minor/i.test(track.key) ? [0, 3, 5, 7, 10] : [0, 2, 4, 5, 7, 9, 11]

  let nextStepTime = 0
  let stepIndex = 0
  let timer: number | null = null
  const scheduled: { osc: OscillatorNode; gain: GainNode }[] = []

  const density = track.genre === 'Drill' || track.genre === 'Trap' ? 0.55 : track.genre === 'Afrobeats' ? 0.4 : 0.32

  function kick(time: number) {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(150, time)
    osc.frequency.exponentialRampToValueAtTime(45, time + 0.12)
    gain.gain.setValueAtTime(0.9, time)
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.22)
    osc.connect(gain).connect(master)
    osc.start(time)
    osc.stop(time + 0.24)
  }

  function hat(time: number, open = false) {
    const bufferSize = ctx.sampleRate * 0.05
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1
    const noise = ctx.createBufferSource()
    noise.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'highpass'
    filter.frequency.value = 7000
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(open ? 0.25 : 0.14, time)
    gain.gain.exponentialRampToValueAtTime(0.001, time + (open ? 0.18 : 0.05))
    noise.connect(filter).connect(gain).connect(master)
    noise.start(time)
  }

  function bassNote(time: number, semitoneOffset: number, dur: number) {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = track.genre === 'R&B' ? 'triangle' : 'sawtooth'
    osc.frequency.value = bass * Math.pow(2, semitoneOffset / 12)
    gain.gain.setValueAtTime(0.0001, time)
    gain.gain.linearRampToValueAtTime(0.22, time + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur)
    osc.connect(gain).connect(master)
    osc.start(time)
    osc.stop(time + dur + 0.05)
  }

  function scheduleStep(time: number, step: number) {
    const beat16 = step % 16
    if (beat16 === 0 || beat16 === 10) kick(time)
    if (beat16 % 2 === 0) hat(time, beat16 === 14)
    else if (Math.random() < density) hat(time)
    if (beat16 === 0) bassNote(time, minorSteps[0], secondsPerBeat * 1.4)
    if (beat16 === 8) bassNote(time, minorSteps[(step / 8) % minorSteps.length | 0], secondsPerBeat * 1.2)
  }

  function scheduler() {
    while (nextStepTime < ctx.currentTime + 0.12) {
      scheduleStep(nextStepTime, stepIndex)
      nextStepTime += stepDur
      stepIndex++
    }
    timer = window.setTimeout(scheduler, 25)
  }

  return {
    start() {
      nextStepTime = ctx.currentTime + 0.05
      stepIndex = 0
      scheduler()
    },
    stop() {
      if (timer) window.clearTimeout(timer)
      scheduled.forEach(({ osc }) => {
        try { osc.stop() } catch { /* already stopped */ }
      })
    },
  }
}
