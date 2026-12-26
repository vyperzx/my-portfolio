import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'
import { useTheme } from '../theme/useTheme.js'
import { CIRCUIT_PALETTE } from '../theme/palette.js'

const TAU = Math.PI * 2
const CONTENT_WIDTH = 1104
const GUTTER_GAP = 12
const MIN_BAND = 40
const MAX_BAND = 78
const ROUTES_PER_SIDE = 3

function rgba(hex, alpha) {
  const value = Number.parseInt(hex.slice(1), 16)
  const r = (value >> 16) & 255
  const g = (value >> 8) & 255
  const b = value & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function makeRandom(seed) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function pointOnRoute(route, distance) {
  let remaining = ((distance % route.length) + route.length) % route.length
  for (const { a, b, length } of route.segments) {
    if (remaining <= length) {
      const t = remaining / length
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
    }
    remaining -= length
  }
  return route.points[0]
}

function buildRoute(side, index, band, width, height, random) {
  const toPoint = (depth, y) => ({ x: side === 'left' ? depth : width - depth, y })
  let y = height * (0.02 + random() * 0.05)
  let depth = band * (0.22 + index * 0.22 + random() * 0.05)
  let direction = random() < 0.5 ? -1 : 1
  const points = [toPoint(depth, y)]

  while (y < height * 0.92) {
    y = Math.min(y + 44 + random() * 96, height * 0.94)
    points.push(toPoint(depth, y))

    const jog = 7 + random() * 12
    const next = depth + direction * jog
    if (next < band * 0.12 || next > band * 0.9) direction *= -1
    y = Math.min(y + jog, height * 0.96)
    depth += direction * jog
    points.push(toPoint(depth, y))
  }

  const segments = []
  let length = 0
  const path = new Path2D()
  path.moveTo(points[0].x, points[0].y)
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1]
    const b = points[i]
    path.lineTo(b.x, b.y)
    const segmentLength = Math.hypot(b.x - a.x, b.y - a.y)
    if (segmentLength < 0.5) continue
    segments.push({ a, b, length: segmentLength })
    length += segmentLength
  }

  return {
    path,
    points,
    segments,
    length,
    vias: points.filter((_, i) => i === 0 || i === points.length - 1 || i % 3 === 2),
    signal: random() * length,
    speed: (10 + random() * 16) * (random() < 0.5 ? -1 : 1),
  }
}

// Board traces in the page gutters. They sit behind the content and are left out
// when the gutters are too narrow to hold them.
export default function CircuitOverlay() {
  const canvasRef = useRef(null)
  const { theme } = useTheme()
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!context) return undefined

    const palette = CIRCUIT_PALETTE[theme]
    let width = 0
    let height = 0
    let dpr = 1
    let routes = []
    let frame = 0
    let resizeFrame = 0
    let lastTime = 0

    const draw = () => {
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      context.clearRect(0, 0, width, height)
      context.lineJoin = 'round'
      context.lineCap = 'round'
      context.lineWidth = 1

      for (const route of routes) {
        context.strokeStyle = rgba(palette.trace, palette.traceAlpha)
        context.stroke(route.path)

        context.strokeStyle = rgba(palette.trace, palette.viaAlpha)
        for (const via of route.vias) {
          context.beginPath()
          context.arc(via.x, via.y, 2, 0, TAU)
          context.stroke()
        }

        if (reducedMotion) continue
        const point = pointOnRoute(route, route.signal)
        context.fillStyle = palette.signal
        context.beginPath()
        context.arc(point.x, point.y, 2, 0, TAU)
        context.fill()
      }
    }

    const animate = (now) => {
      const elapsed = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0
      lastTime = now
      for (const route of routes) route.signal += route.speed * elapsed
      draw()
      frame = requestAnimationFrame(animate)
    }

    const resize = () => {
      cancelAnimationFrame(frame)
      lastTime = 0
      width = document.documentElement.clientWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))

      const band = Math.min(MAX_BAND, (width - CONTENT_WIDTH) / 2 - GUTTER_GAP)
      const random = makeRandom((width * 73856093) ^ (height * 19349663))
      routes =
        band < MIN_BAND
          ? []
          : ['left', 'right'].flatMap((side) =>
              Array.from({ length: ROUTES_PER_SIDE }, (_, index) =>
                buildRoute(side, index, band, width, height, random),
              ),
            )

      if (routes.length && !reducedMotion) frame = requestAnimationFrame(animate)
      else draw()
    }

    const queueResize = () => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(resize)
    }

    window.addEventListener('resize', queueResize)
    resize()

    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(resizeFrame)
      window.removeEventListener('resize', queueResize)
    }
  }, [theme, reducedMotion])

  return <canvas ref={canvasRef} className="circuit-overlay" aria-hidden="true" />
}
