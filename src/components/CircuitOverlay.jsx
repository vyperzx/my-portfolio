import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'
import { useTheme } from '../theme/useTheme.js'
import { CIRCUIT_PALETTE } from '../theme/palette.js'

const TAU = Math.PI * 2
const MAX_RIPPLES = 6
const MAX_SPARKS = 24

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function smoothstep(min, max, value) {
  const t = clamp((value - min) / (max - min), 0, 1)
  return t * t * (3 - 2 * t)
}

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

function makeGlowSprite(color, soft) {
  const size = 128
  const sprite = document.createElement('canvas')
  sprite.width = size
  sprite.height = size
  const context = sprite.getContext('2d')
  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, rgba(color, soft ? 0.62 : 0.95))
  gradient.addColorStop(soft ? 0.32 : 0.18, rgba(color, soft ? 0.2 : 0.52))
  gradient.addColorStop(1, rgba(color, 0))
  context.fillStyle = gradient
  context.fillRect(0, 0, size, size)
  return sprite
}

function pointOnRoute(route, distance) {
  let remaining = ((distance % route.length) + route.length) % route.length
  for (const segment of route.segments) {
    if (remaining <= segment.length) {
      const t = segment.length ? remaining / segment.length : 0
      return {
        x: segment.a.x + (segment.b.x - segment.a.x) * t,
        y: segment.a.y + (segment.b.y - segment.a.y) * t,
      }
    }
    remaining -= segment.length
  }
  return route.points[0]
}

function centralFactor(x, y, width, height) {
  const dx = (x - width / 2) / (width / 2)
  const dy = (y - height / 2) / (height / 2)
  const distance = Math.sqrt(dx * dx + dy * dy)
  return 0.32 + 0.68 * smoothstep(0.42, 1.08, distance)
}

export default function CircuitOverlay() {
  const canvasRef = useRef(null)
  const { theme } = useTheme()
  const reducedMotion = usePrefersReducedMotion()
  const paletteRef = useRef(CIRCUIT_PALETTE[theme])
  const reducedRef = useRef(reducedMotion)

  useEffect(() => {
    paletteRef.current = CIRCUIT_PALETTE[theme]
  }, [theme])

  useEffect(() => {
    reducedRef.current = reducedMotion
  }, [reducedMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const context = canvas.getContext('2d')
    if (!context) return undefined

    let width = 0
    let height = 0
    let dpr = 1
    let routes = []
    let branches = []
    let nodes = []
    let pulses = []
    let bokeh = []
    let ripples = []
    let sparks = []
    let frame = 0
    let resizeFrame = 0
    let lastTime = 0
    let lastClickAt = 0
    const sprites = new Map()

    const getSprite = (color, soft) => {
      const key = `${color}:${soft ? 'soft' : 'led'}`
      let sprite = sprites.get(key)
      if (!sprite) {
        sprite = makeGlowSprite(color, soft)
        sprites.set(key, sprite)
      }
      return sprite
    }

    const toWorld = (side, along, depth) => {
      if (side === 'top') return { x: along, y: depth }
      if (side === 'bottom') return { x: width - along, y: height - depth }
      if (side === 'left') return { x: depth, y: along }
      return { x: width - depth, y: height - along }
    }

    const buildScene = () => {
      const band = Math.max(34, Math.min(78, Math.min(width, height) * 0.075))
      const routeCount = width < 640 ? 2 : 3
      const random = makeRandom(
        (Math.round(width) * 73856093) ^ (Math.round(height) * 19349663),
      )

      routes = []
      branches = []
      nodes = []
      ripples = []
      sparks = []

      for (const side of ['top', 'right', 'bottom', 'left']) {
        const horizontal = side === 'top' || side === 'bottom'
        const edgeLength = horizontal ? width : height

        for (let index = 0; index < routeCount; index += 1) {
          let along = edgeLength * (0.02 + random() * 0.05)
          let depth = band * (0.22 + index * 0.22 + random() * 0.05)
          let depthDirection = random() < 0.5 ? -1 : 1
          const points = [toWorld(side, along, depth)]

          while (along < edgeLength * 0.92) {
            const step = (44 + random() * 96) * (width < 640 ? 0.72 : 1)
            along = Math.min(along + step, edgeLength * 0.94)
            points.push(toWorld(side, along, depth))

            const jog = 7 + random() * 12
            if (
              depth + depthDirection * jog < band * 0.12 ||
              depth + depthDirection * jog > band * 0.9
            ) {
              depthDirection *= -1
            }
            along = Math.min(along + jog, edgeLength * 0.96)
            depth += depthDirection * jog
            points.push(toWorld(side, along, depth))
          }

          if (points.length < 4) continue

          const segments = []
          let totalLength = 0
          for (let pointIndex = 1; pointIndex < points.length; pointIndex += 1) {
            const a = points[pointIndex - 1]
            const b = points[pointIndex]
            const length = Math.hypot(b.x - a.x, b.y - a.y)
            if (length < 0.5) continue
            segments.push({ a, b, length, start: totalLength })
            totalLength += length
          }
          if (!totalLength) continue

          const path = new Path2D()
          path.moveTo(points[0].x, points[0].y)
          for (let pointIndex = 1; pointIndex < points.length; pointIndex += 1) {
            path.lineTo(points[pointIndex].x, points[pointIndex].y)
          }

          routes.push({
            path,
            points,
            segments,
            length: totalLength,
            packets: [
              {
                distance: random() * totalLength,
                speed: (10 + random() * 16) * (width < 640 ? 0.7 : 1),
                direction: random() < 0.5 ? -1 : 1,
                size: 1.2 + random() * 1.3,
              },
            ],
          })

          const addNode = (point) => {
            nodes.push({
              x: point.x,
              y: point.y,
              radius: 1.3 + random() * 1.1,
              filled: random() < 0.35,
              litUntil: 0,
            })
          }

          addNode(points[0])
          addNode(points[points.length - 1])
          for (let pointIndex = 2; pointIndex < points.length - 1; pointIndex += 3) {
            addNode(points[pointIndex])
          }

          for (let branchIndex = 0; branchIndex < 2; branchIndex += 1) {
            const point = points[1 + Math.floor(random() * Math.max(1, points.length - 3))]
            if (!point) continue
            const direction = horizontal ? { x: 0, y: 1 } : { x: 1, y: 0 }
            let sign = random() < 0.5 ? -1 : 1
            const branchLength = band * (0.12 + random() * 0.18)
            let end = {
              x: point.x + direction.x * branchLength * sign,
              y: point.y + direction.y * branchLength * sign,
            }
            const pad = 3
            const inside =
              side === 'top'
                ? end.y > pad && end.y < band - pad
                : side === 'bottom'
                  ? end.y > height - band + pad && end.y < height - pad
                  : side === 'left'
                    ? end.x > pad && end.x < band - pad
                    : end.x > width - band + pad && end.x < width - pad

            if (!inside) {
              sign *= -1
              end = {
                x: point.x + direction.x * branchLength * sign,
                y: point.y + direction.y * branchLength * sign,
              }
              const flippedInside =
                side === 'top'
                  ? end.y > pad && end.y < band - pad
                  : side === 'bottom'
                    ? end.y > height - band + pad && end.y < height - pad
                    : side === 'left'
                      ? end.x > pad && end.x < band - pad
                      : end.x > width - band + pad && end.x < width - pad
              if (!flippedInside) continue
            }

            const branchPath = new Path2D()
            branchPath.moveTo(point.x, point.y)
            branchPath.lineTo(end.x, end.y)
            branches.push({ path: branchPath })
            addNode(end)
          }
        }
      }

      pulses = Array.from({ length: width < 640 ? 7 : 13 }, () => ({
        x: random() * width,
        y: random() * height,
        vx: (random() - 0.5) * 32,
        vy: (random() - 0.5) * 32,
        size: 0.9 + random() * 1.5,
        alpha: 0.45 + random() * 0.4,
        orbitUntil: 0,
        orbitX: 0,
        orbitY: 0,
      }))

      bokeh = Array.from({ length: width < 640 ? 5 : 9 }, () => ({
        x: random() * width,
        y: random() * height,
        radius: 32 + random() * 92,
        vx: (random() - 0.5) * 4.5,
        vy: (random() - 0.5) * 4.5,
        alpha: 0.5 + random() * 0.5,
        colorIndex: Math.floor(random() * 2),
      }))
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildScene()
    }

    const queueResize = () => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(resize)
    }

    const handlePointerDown = (event) => {
      if (event.button !== undefined && event.button !== 0) return
      if (event.target instanceof Element && event.target.closest('.hd')) return

      const now = performance.now()
      if (reducedRef.current && now - lastClickAt < 850) return
      lastClickAt = now

      const x = event.clientX
      const y = event.clientY

      ripples.push({ x, y, start: now })
      if (ripples.length > MAX_RIPPLES) ripples.shift()

      for (const node of nodes) {
        if (Math.hypot(node.x - x, node.y - y) < 220) {
          node.litUntil = now + 900
        }
      }

      for (const pulse of pulses) {
        const dx = x - pulse.x
        const dy = y - pulse.y
        const distance = Math.hypot(dx, dy)
        if (distance < 240 && distance > 0.001) {
          const nx = dx / distance
          const ny = dy / distance
          const strength = (1 - distance / 240) * 95
          pulse.vx += nx * strength - ny * strength * 0.7
          pulse.vy += ny * strength + nx * strength * 0.7
          pulse.orbitUntil = now + 1000
          pulse.orbitX = x
          pulse.orbitY = y
        }
      }

      const sparkCount = reducedRef.current ? 3 : 7
      for (let index = 0; index < sparkCount; index += 1) {
        const angle = (index / sparkCount) * TAU + Math.random() * 0.4
        sparks.push({
          x,
          y,
          angle,
          radius: 5 + Math.random() * 4,
          speed: 2.5 + Math.random() * 2.5,
          start: now,
          life: 700 + Math.random() * 300,
          size: 0.9 + Math.random() * 1.2,
        })
      }
      if (sparks.length > MAX_SPARKS) sparks.splice(0, sparks.length - MAX_SPARKS)
    }

    const update = (dt, now) => {
      for (const pulse of pulses) {
        if (now < pulse.orbitUntil) {
          const dx = pulse.orbitX - pulse.x
          const dy = pulse.orbitY - pulse.y
          const distance = Math.hypot(dx, dy) || 1
          pulse.vx += (dx / distance * 70 - dy / distance * 46) * dt
          pulse.vy += (dy / distance * 70 + dx / distance * 46) * dt
          pulse.vx *= 0.986
          pulse.vy *= 0.986
        }

        pulse.x += pulse.vx * dt
        pulse.y += pulse.vy * dt

        if (pulse.x < -24) pulse.x = width + 24
        if (pulse.x > width + 24) pulse.x = -24
        if (pulse.y < -24) pulse.y = height + 24
        if (pulse.y > height + 24) pulse.y = -24
      }

      for (const cloud of bokeh) {
        cloud.x += cloud.vx * dt
        cloud.y += cloud.vy * dt

        if (cloud.x < -cloud.radius) cloud.x = width + cloud.radius
        if (cloud.x > width + cloud.radius) cloud.x = -cloud.radius
        if (cloud.y < -cloud.radius) cloud.y = height + cloud.radius
        if (cloud.y > height + cloud.radius) cloud.y = -cloud.radius
      }

      for (const route of routes) {
        for (const packet of route.packets) {
          packet.distance += packet.speed * dt * packet.direction
        }
      }

      for (const spark of sparks) {
        spark.angle += spark.speed * dt
        spark.radius += 22 * dt
      }

      ripples = ripples.filter((ripple) => now - ripple.start < 1500)
      sparks = sparks.filter((spark) => now - spark.start < spark.life)
    }

    const drawTrace = (path, palette) => {
      context.lineWidth = 4
      context.strokeStyle = rgba(palette.trace, palette.traceGlowAlpha)
      context.stroke(path)
      context.lineWidth = 1
      context.strokeStyle = rgba(palette.trace, palette.traceAlpha)
      context.stroke(path)
    }

    const draw = (now) => {
      const palette = paletteRef.current
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      context.clearRect(0, 0, width, height)
      context.globalCompositeOperation = palette.composite
      context.lineJoin = 'round'
      context.lineCap = 'round'

      for (const cloud of bokeh) {
        const color = palette.bokeh[cloud.colorIndex % palette.bokeh.length]
        const factor = centralFactor(cloud.x, cloud.y, width, height)
        context.globalAlpha = cloud.alpha * factor * palette.bokehAlpha
        const sprite = getSprite(color, true)
        context.drawImage(
          sprite,
          cloud.x - cloud.radius,
          cloud.y - cloud.radius,
          cloud.radius * 2,
          cloud.radius * 2,
        )
      }

      context.globalAlpha = 1
      for (const route of routes) drawTrace(route.path, palette)
      for (const branch of branches) drawTrace(branch.path, palette)

      for (const node of nodes) {
        const lit = node.litUntil ? clamp((node.litUntil - now) / 900, 0, 1) : 0
        context.globalAlpha = 1
        context.lineWidth = 1
        context.strokeStyle = rgba(palette.node, 0.28 + lit * 0.55)
        context.beginPath()
        context.arc(node.x, node.y, node.radius + lit * 1.8, 0, TAU)
        context.stroke()
        if (node.filled) {
          context.fillStyle = rgba(palette.node, 0.3 + lit * 0.5)
          context.fill()
        }
        if (lit > 0) {
          const sprite = getSprite(palette.led, false)
          const size = 18 + lit * 34
          context.globalAlpha = lit * 0.45
          context.drawImage(sprite, node.x - size, node.y - size, size * 2, size * 2)
        }
      }

      for (const pulse of pulses) {
        const factor = centralFactor(pulse.x, pulse.y, width, height)
        const sprite = getSprite(palette.led, false)
        const size = 7 + pulse.size * 5
        context.globalAlpha = pulse.alpha * factor * 0.72
        context.drawImage(sprite, pulse.x - size, pulse.y - size, size * 2, size * 2)
        context.globalAlpha = factor * 0.9
        context.fillStyle = rgba(palette.ledCore, 0.9)
        context.beginPath()
        context.arc(pulse.x, pulse.y, pulse.size, 0, TAU)
        context.fill()
      }

      for (const route of routes) {
        for (const packet of route.packets) {
          const point = pointOnRoute(route, packet.distance)
          const sprite = getSprite(palette.led, false)
          const size = 7 + packet.size * 4
          context.globalAlpha = 0.85
          context.drawImage(sprite, point.x - size, point.y - size, size * 2, size * 2)
          context.globalAlpha = 1
          context.fillStyle = rgba(palette.ledCore, 0.95)
          context.beginPath()
          context.arc(point.x, point.y, packet.size, 0, TAU)
          context.fill()
        }
      }

      for (const spark of sparks) {
        const progress = clamp((now - spark.start) / spark.life, 0, 1)
        if (progress >= 1) continue
        const x = spark.x + Math.cos(spark.angle) * spark.radius
        const y = spark.y + Math.sin(spark.angle) * spark.radius
        const sprite = getSprite(palette.led, false)
        const size = 5 + spark.size * 4
        context.globalAlpha = (1 - progress) * 0.65
        context.drawImage(sprite, x - size, y - size, size * 2, size * 2)
        context.fillStyle = rgba(palette.ledCore, (1 - progress) * 0.9)
        context.beginPath()
        context.arc(x, y, spark.size, 0, TAU)
        context.fill()
      }

      for (const ripple of ripples) {
        const progress = clamp((now - ripple.start) / 1500, 0, 1)
        if (progress >= 1) continue
        const alpha = (1 - progress) * (1 - progress) * 0.62
        const radius = 12 + progress * 120
        context.globalAlpha = 1
        context.lineWidth = 1.4
        context.strokeStyle = rgba(palette.ripple, alpha)
        context.beginPath()
        context.arc(ripple.x, ripple.y, radius, 0, TAU)
        context.stroke()

        if (progress < 0.58) {
          context.lineWidth = 1
          context.strokeStyle = rgba(palette.ripple, alpha * 0.5)
          context.beginPath()
          context.arc(ripple.x, ripple.y, radius * 0.56, 0, TAU)
          context.stroke()
        }

        if (progress < 0.4) {
          const sprite = getSprite(palette.ripple, false)
          const flash = (1 - progress / 0.4) * 0.45
          context.globalAlpha = flash
          context.drawImage(sprite, ripple.x - 32, ripple.y - 32, 64, 64)
        }
      }

      context.globalAlpha = 1
      context.globalCompositeOperation = 'source-over'
    }

    const animate = (now) => {
      frame = requestAnimationFrame(animate)
      if (!lastTime) lastTime = now
      const elapsed = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      const speed = reducedRef.current ? 0.35 : 1
      update(elapsed * speed, now)
      draw(now)
    }

    window.addEventListener('resize', queueResize)
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    resize()
    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(resizeFrame)
      window.removeEventListener('resize', queueResize)
      window.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  return <canvas ref={canvasRef} className="circuit-overlay" aria-hidden="true" />
}
