import { useMemo } from 'react'
import type { AccentColor, ContentKind } from '@/types/content'
import { hashString, seededRandom } from '@/lib/hash'

interface GeneratedArtProps {
  seed: string
  kind: ContentKind
  accent: AccentColor
  className?: string
}

/**
 * Every card in the catalogue needs a visual, but the site ships without
 * licensed photography or real product screenshots (spec §6 forbids stock
 * photography, §54 forbids lorem-ipsum-grade placeholders). Instead each
 * item gets a deterministic, kind-aware generative graphic — a real,
 * distinctive visual system rather than a gray box or a broken <img>.
 */
export function GeneratedArt({ seed, kind, accent, className = '' }: GeneratedArtProps) {
  const rnd = useMemo(() => seededRandom(hashString(seed)), [seed])
  const color = `var(--color-${accent})`
  const id = useMemo(() => `art-${hashString(seed)}`, [seed])

  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="presentation"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-surface-2)" />
          <stop offset="100%" stopColor="var(--color-bg)" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}-bg)`} />
      <rect width="400" height="300" fill={`url(#${id}-glow)`} />
      {kind === 'software' && <CircuitArt rnd={rnd} color={color} />}
      {kind === 'design' && <BrushArt rnd={rnd} color={color} />}
      {kind === 'cad' && <BlueprintArt rnd={rnd} color={color} />}
      {kind === 'audio' && <WaveformArt rnd={rnd} color={color} />}
      {kind === 'publication' && <PagesArt rnd={rnd} color={color} />}
      {kind === 'resource' && <DocumentArt rnd={rnd} color={color} />}
      {(kind === 'technical' || kind === 'engineering') && <ContourArt rnd={rnd} color={color} />}
      <rect width="400" height="300" fill="none" stroke="var(--color-border)" strokeWidth="1" />
    </svg>
  )
}

function CircuitArt({ rnd, color }: { rnd: () => number; color: string }) {
  const nodes = Array.from({ length: 6 }, () => ({ x: 40 + rnd() * 320, y: 40 + rnd() * 220 }))
  return (
    <g stroke={color} strokeWidth="1.5" fill="none" opacity="0.8">
      {nodes.map((n, i) => {
        const next = nodes[(i + 1) % nodes.length]
        const midX = n.x
        return <path key={i} d={`M${n.x},${n.y} L${midX},${next.y} L${next.x},${next.y}`} />
      })}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={i % 3 === 0 ? 5 : 3} fill="var(--color-bg)" stroke={color} />
      ))}
    </g>
  )
}

function BrushArt({ rnd, color }: { rnd: () => number; color: string }) {
  const strokes = Array.from({ length: 5 }, () => ({
    x1: rnd() * 400,
    y1: rnd() * 300,
    x2: rnd() * 400,
    y2: rnd() * 300,
    w: 8 + rnd() * 30,
  }))
  return (
    <g opacity="0.75">
      {strokes.map((s, i) => (
        <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={color} strokeWidth={s.w} strokeLinecap="round" opacity={0.25 + rnd() * 0.35} />
      ))}
    </g>
  )
}

function BlueprintArt({ rnd, color }: { rnd: () => number; color: string }) {
  const lines = Array.from({ length: 8 }, (_, i) => 30 + i * 42)
  const boxX = 60 + rnd() * 40
  const boxY = 60 + rnd() * 40
  const boxW = 160 + rnd() * 80
  const boxH = 100 + rnd() * 60
  return (
    <g>
      <g stroke="var(--color-border-strong)" strokeWidth="0.5" opacity="0.5">
        {lines.map((y, i) => <line key={`h${i}`} x1="0" y1={y} x2="400" y2={y} />)}
        {lines.map((x, i) => <line key={`v${i}`} x1={x} y1="0" x2={x} y2="300" />)}
      </g>
      <rect x={boxX} y={boxY} width={boxW} height={boxH} fill="none" stroke={color} strokeWidth="1.5" />
      <line x1={boxX} y1={boxY - 14} x2={boxX + boxW} y2={boxY - 14} stroke={color} strokeWidth="0.75" />
      <line x1={boxX} y1={boxY - 18} x2={boxX} y2={boxY - 10} stroke={color} strokeWidth="0.75" />
      <line x1={boxX + boxW} y1={boxY - 18} x2={boxX + boxW} y2={boxY - 10} stroke={color} strokeWidth="0.75" />
      <circle cx={boxX + boxW * 0.3} cy={boxY + boxH * 0.4} r={10 + rnd() * 8} fill="none" stroke={color} strokeWidth="1" />
    </g>
  )
}

function WaveformArt({ rnd, color }: { rnd: () => number; color: string }) {
  const bars = Array.from({ length: 40 }, () => 8 + rnd() * 90)
  return (
    <g fill={color} opacity="0.85">
      {bars.map((h, i) => (
        <rect key={i} x={10 + i * 9.7} y={150 - h / 2} width="5" height={h} rx="2" />
      ))}
    </g>
  )
}

function PagesArt({ rnd, color }: { rnd: () => number; color: string }) {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={130 - i * 10}
          y={50 + i * 6}
          width="150"
          height="200"
          rx="4"
          fill="var(--color-surface-2)"
          stroke="var(--color-border-strong)"
          transform={`rotate(${(i - 1) * (4 + rnd() * 3)} ${130 - i * 10 + 75} ${50 + i * 6 + 100})`}
        />
      ))}
      <rect x="130" y="50" width="150" height="200" rx="4" fill="var(--color-elevated)" stroke={color} strokeWidth="1.5" />
      {[70, 90, 110, 130].map((y, i) => (
        <line key={i} x1="150" y1={y} x2={150 + (i === 3 ? 60 : 110)} y2={y} stroke={color} strokeWidth="2" opacity="0.5" />
      ))}
    </g>
  )
}

function DocumentArt({ rnd, color }: { rnd: () => number; color: string }) {
  return (
    <g>
      <path d="M150,50 h80 l30,30 v170 h-110 z" fill="var(--color-elevated)" stroke={color} strokeWidth="1.5" />
      <path d="M230,50 v30 h30 z" fill="var(--color-surface-2)" stroke={color} strokeWidth="1" />
      {[100, 120, 140, 160, 180].map((y, i) => (
        <line key={i} x1="165" y1={y} x2={165 + (i % 2 === 0 ? 80 : 55 + rnd() * 20)} y2={y} stroke={color} strokeWidth="2" opacity="0.45" />
      ))}
    </g>
  )
}

function ContourArt({ rnd, color }: { rnd: () => number; color: string }) {
  const paths = Array.from({ length: 5 }, (_, i) => {
    const base = 60 + i * 40
    const a = 20 + rnd() * 20
    return `M0,${base} C 100,${base - a} 150,${base + a} 200,${base} S 350,${base - a} 400,${base}`
  })
  return (
    <g fill="none" stroke={color} strokeWidth="1.25" opacity="0.7">
      {paths.map((d, i) => <path key={i} d={d} />)}
    </g>
  )
}
