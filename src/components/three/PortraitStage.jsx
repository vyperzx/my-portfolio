import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useTheme } from '../../theme/useTheme.js'
import { PORTRAIT_PALETTE } from '../../theme/palette.js'
import { createPortraitDepthTexture } from '../../lib/portraitDepth.js'
import PortraitFallback from './PortraitFallback.jsx'

const MAX_RIPPLES = 3
const IMAGE_ASPECT = 766 / 1280
// Matches object-position: center 45% on .por-photo, so both layers line up.
const PHOTO_POSITION_Y = 0.45
// Slightly larger than the frame, so tilting never uncovers the edges.
const OVERSCAN = 1.06
const HOVER_TILT = 0.12
const DRAG_TILT = 0.12

const vertexShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform sampler2D uDepth;
  uniform float uPlaneAspect;
  uniform float uImageAspect;
  uniform float uDepthAmount;
  uniform float uFocus;
  uniform vec3 uRipples[3];
  varying vec2 vUv;
  varying float vDepth;
  varying float vRelief;

  vec2 coverUv(vec2 uv) {
    vec2 span = vec2(1.0);
    if (uImageAspect > uPlaneAspect) {
      span.x = uPlaneAspect / uImageAspect;
    } else {
      span.y = uImageAspect / uPlaneAspect;
    }
    return (uv - 0.5) * span + vec2(0.5, mix(1.0 - span.y * 0.5, span.y * 0.5, uFocus));
  }

  void main() {
    vUv = uv;
    vec2 imgUv = coverUv(uv);
    float depth = texture2D(uDepth, vec2(imgUv.x, 1.0 - imgUv.y)).r;

    vec3 pos = position;
    pos.z += (depth - 0.5) * 0.08 * uDepthAmount;

    vec2 lean = (uMouse - 0.5) * 2.0;
    pos.x += lean.x * depth * 0.012 * uDepthAmount;
    pos.y -= lean.y * depth * 0.012 * uDepthAmount;

    float ripple = 0.0;
    for (int i = 0; i < 3; i++) {
      vec3 drop = uRipples[i];
      if (drop.z >= 0.0) {
        float age = uTime - drop.z;
        float d = distance(uv, drop.xy);
        float life = smoothstep(0.0, 0.08, age) * exp(-age * 2.4);
        ripple += sin(d * 30.0 - age * 10.0) * exp(-d * 7.0) * life;
      }
    }

    pos.z += (ripple * 0.06) * uDepthAmount;

    vDepth = depth;
    vRelief = ripple;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const fragmentShader = `
  uniform sampler2D uTexture;
  uniform sampler2D uDepth;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uPlaneAspect;
  uniform float uImageAspect;
  uniform float uDepthAmount;
  uniform float uFocus;
  uniform vec3 uPaper;
  uniform vec3 uRipple;
  varying vec2 vUv;
  varying float vDepth;
  varying float vRelief;

  vec2 coverUv(vec2 uv) {
    vec2 span = vec2(1.0);
    if (uImageAspect > uPlaneAspect) {
      span.x = uPlaneAspect / uImageAspect;
    } else {
      span.y = uImageAspect / uPlaneAspect;
    }
    return (uv - 0.5) * span + vec2(0.5, mix(1.0 - span.y * 0.5, span.y * 0.5, uFocus));
  }

  void main() {
    vec2 imgUv = coverUv(vUv);

    if (imgUv.x < 0.0 || imgUv.x > 1.0 || imgUv.y < 0.0 || imgUv.y > 1.0) {
      gl_FragColor = vec4(uPaper, 1.0);
      #include <colorspace_fragment>
      return;
    }

    vec2 pointer = (uMouse - 0.5) * 2.0;
    vec2 parallax = pointer * (vDepth - 0.5) * 0.012;
    vec2 sampleUv = clamp(imgUv + parallax, 0.002, 0.998);

    vec4 tex = texture2D(uTexture, sampleUv);

    float texel = 1.0 / 256.0;
    vec2 depthUv = clamp(imgUv, 0.0, 1.0);
    vec2 depthFlipped = vec2(depthUv.x, 1.0 - depthUv.y);
    float dx = texture2D(uDepth, vec2(depthFlipped.x + texel, depthFlipped.y)).r
             - texture2D(uDepth, vec2(depthFlipped.x - texel, depthFlipped.y)).r;
    float dy = texture2D(uDepth, vec2(depthFlipped.x, depthFlipped.y - texel)).r
             - texture2D(uDepth, vec2(depthFlipped.x, depthFlipped.y + texel)).r;
    vec3 normal = normalize(vec3(-dx * 4.0, -dy * 4.0, 0.6));
    vec3 lightDir = normalize(vec3(pointer * 0.6, 1.0));
    float diffuse = max(dot(normal, lightDir), 0.0);
    float relief = 0.92 + diffuse * 0.14;

    vec3 color = tex.rgb * mix(1.0, relief, uDepthAmount);

    float sheen = smoothstep(0.42, 0.02, distance(imgUv, uMouse)) * uHover;
    color += sheen * 0.045;

    float rippleGlow = smoothstep(0.015, 0.12, abs(vRelief)) * 0.12;
    color += uRipple * rippleGlow;

    float edge = smoothstep(0.0, 0.035, imgUv.x) * (1.0 - smoothstep(0.965, 1.0, imgUv.x))
               * smoothstep(0.0, 0.035, imgUv.y) * (1.0 - smoothstep(0.965, 1.0, imgUv.y));
    vec3 tint = mix(uPaper, color, 0.92 + 0.08 * edge);

    gl_FragColor = vec4(tint, 1.0);
    #include <colorspace_fragment>
  }
`

export default function PortraitStage({
  src,
  imageAspect = IMAGE_ASPECT,
  still = false,
  className = '',
}) {
  const containerRef = useRef(null)
  const uniformsRef = useRef(null)
  const textureRef = useRef(null)
  const depthTextureRef = useRef(null)
  const renderStaticRef = useRef(null)
  const setStillRef = useRef(null)
  const imageAspectRef = useRef(imageAspect)
  const stillRef = useRef(still)
  const { theme } = useTheme()
  const palette = PORTRAIT_PALETTE[theme]
  const paletteRef = useRef(palette)
  const [loadedSrc, setLoadedSrc] = useState('')
  const ready = Boolean(src) && loadedSrc === src

  useEffect(() => {
    imageAspectRef.current = imageAspect
    if (uniformsRef.current) uniformsRef.current.uImageAspect.value = imageAspect
  }, [imageAspect])

  useEffect(() => {
    stillRef.current = still
    setStillRef.current?.(still)
  }, [still])

  useEffect(() => {
    const uniforms = uniformsRef.current
    if (!uniforms) return
    const next = PORTRAIT_PALETTE[theme]
    uniforms.uPaper.value.set(next.paper)
    uniforms.uRipple.value.set(next.ripple)
    renderStaticRef.current?.()
  }, [theme])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return undefined
    }

    const initialPalette = paletteRef.current
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
    camera.position.z = 3.2

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const placeholder = new THREE.DataTexture(new Uint8Array([247, 243, 234, 255]), 1, 1)
    placeholder.colorSpace = THREE.SRGBColorSpace
    placeholder.needsUpdate = true

    const flatDepth = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1)
    flatDepth.needsUpdate = true

    const uniforms = {
      uTexture: { value: placeholder },
      uDepth: { value: flatDepth },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uPlaneAspect: { value: 300 / 380 },
      uImageAspect: { value: imageAspectRef.current || IMAGE_ASPECT },
      uDepthAmount: { value: 0 },
      uFocus: { value: PHOTO_POSITION_Y },
      uPaper: { value: new THREE.Color(initialPalette.paper) },
      uRipple: { value: new THREE.Color(initialPalette.ripple) },
      uRipples: {
        value: Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector3(-1, -1, -1)),
      },
    }
    uniformsRef.current = uniforms

    const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader })
    const geometry = new THREE.PlaneGeometry(1.75, 2.15, 96, 96)
    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    const targetRot = { x: 0, y: 0 }
    const currentRot = { x: 0, y: 0 }
    let isStill = stillRef.current
    let visible = true
    let running = false
    let frame = 0
    let dragging = false
    let lastDragX = 0
    let lastDragY = 0
    let lastPointerNx = 0.5
    let lastPointerNy = 0.5
    let hoverTarget = 0
    let rippleIndex = 0

    const resize = () => {
      const width = container.clientWidth
      const height = container.clientHeight
      if (!width || !height) return
      const aspect = width / height
      camera.aspect = aspect
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)

      const viewHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z
      const viewWidth = viewHeight * aspect
      mesh.scale.set((viewWidth / 1.75) * OVERSCAN, (viewHeight / 2.15) * OVERSCAN, 1)
      uniforms.uPlaneAspect.value = aspect
      if (!running) renderer.render(scene, camera)
    }

    const animate = (time) => {
      if (!running) return
      frame = requestAnimationFrame(animate)
      const t = time * 0.001
      uniforms.uTime.value = t

      uniforms.uHover.value += (hoverTarget - uniforms.uHover.value) * 0.08
      if (hoverTarget === 0) {
        uniforms.uMouse.value.x += (0.5 - uniforms.uMouse.value.x) * 0.06
        uniforms.uMouse.value.y += (0.5 - uniforms.uMouse.value.y) * 0.06
      }

      currentRot.x += (targetRot.x - currentRot.x) * 0.07
      currentRot.y += (targetRot.y - currentRot.y) * 0.07
      mesh.rotation.x = currentRot.x + Math.sin(t * 0.33) * 0.012
      mesh.rotation.y = currentRot.y + Math.cos(t * 0.27) * 0.016
      mesh.position.y = Math.sin(t * 0.5) * 0.006

      renderer.render(scene, camera)
    }

    const setRunning = (next) => {
      if (next === running) return
      if (next) {
        running = true
        frame = requestAnimationFrame(animate)
      } else {
        running = false
        if (frame) cancelAnimationFrame(frame)
        frame = 0
      }
    }

    const updateRunning = () => {
      setRunning(!isStill && visible && !document.hidden)
    }

    setStillRef.current = (value) => {
      isStill = value
      if (value) {
        dragging = false
        hoverTarget = 0
        uniforms.uHover.value = 0
        uniforms.uMouse.value.set(0.5, 0.5)
        targetRot.x = 0
        targetRot.y = 0
        currentRot.x = 0
        currentRot.y = 0
        mesh.rotation.set(0, 0, 0)
        mesh.position.y = 0
        for (const ripple of uniforms.uRipples.value) ripple.set(-1, -1, -1)
        updateRunning()
        renderer.render(scene, camera)
      } else {
        updateRunning()
      }
    }

    renderStaticRef.current = () => renderer.render(scene, camera)

    const handlePointerMove = (event) => {
      if (isStill) return
      const rect = container.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const nx = (event.clientX - rect.left) / rect.width
      const ny = (event.clientY - rect.top) / rect.height
      lastPointerNx = nx
      lastPointerNy = ny
      uniforms.uMouse.value.set(nx, 1 - ny)
      hoverTarget = 1

      if (dragging) {
        targetRot.y = THREE.MathUtils.clamp(
          targetRot.y + (event.clientX - lastDragX) * 0.006,
          -DRAG_TILT,
          DRAG_TILT,
        )
        targetRot.x = THREE.MathUtils.clamp(
          targetRot.x + (event.clientY - lastDragY) * 0.006,
          -DRAG_TILT,
          DRAG_TILT,
        )
        lastDragX = event.clientX
        lastDragY = event.clientY
      } else {
        targetRot.y = (nx - 0.5) * HOVER_TILT
        targetRot.x = (ny - 0.5) * HOVER_TILT
      }
    }

    const handlePointerDown = (event) => {
      if (isStill) return
      const rect = container.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const nx = (event.clientX - rect.left) / rect.width
      const ny = (event.clientY - rect.top) / rect.height
      const uvy = 1 - ny
      lastPointerNx = nx
      lastPointerNy = ny
      uniforms.uMouse.value.set(nx, uvy)
      hoverTarget = 1

      uniforms.uRipples.value[rippleIndex].set(nx, uvy, uniforms.uTime.value)
      rippleIndex = (rippleIndex + 1) % MAX_RIPPLES

      if (event.pointerType === 'mouse') {
        dragging = true
        lastDragX = event.clientX
        lastDragY = event.clientY
        if (container.setPointerCapture) container.setPointerCapture(event.pointerId)
      }
    }

    const handlePointerUp = (event) => {
      if (dragging) {
        dragging = false
        if (container.releasePointerCapture && container.hasPointerCapture?.(event.pointerId)) {
          container.releasePointerCapture(event.pointerId)
        }
        targetRot.y = (lastPointerNx - 0.5) * HOVER_TILT
        targetRot.x = (lastPointerNy - 0.5) * HOVER_TILT
      }
      const rect = container.getBoundingClientRect()
      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      if (outside) {
        hoverTarget = 0
        targetRot.x = 0
        targetRot.y = 0
      }
    }

    const handlePointerLeave = () => {
      if (dragging) return
      hoverTarget = 0
      targetRot.x = 0
      targetRot.y = 0
    }

    container.addEventListener('pointermove', handlePointerMove)
    container.addEventListener('pointerdown', handlePointerDown)
    container.addEventListener('pointerup', handlePointerUp)
    container.addEventListener('pointercancel', handlePointerUp)
    container.addEventListener('pointerleave', handlePointerLeave)

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)
    resize()

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0] ? entries[0].isIntersecting : true
        updateRunning()
      },
      { threshold: 0.05 },
    )
    intersectionObserver.observe(container)

    const handleVisibility = () => updateRunning()
    document.addEventListener('visibilitychange', handleVisibility)

    updateRunning()

    return () => {
      setRunning(false)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerdown', handlePointerDown)
      container.removeEventListener('pointerup', handlePointerUp)
      container.removeEventListener('pointercancel', handlePointerUp)
      container.removeEventListener('pointerleave', handlePointerLeave)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
      placeholder.dispose()
      flatDepth.dispose()
      if (textureRef.current) {
        textureRef.current.dispose()
        textureRef.current = null
      }
      if (depthTextureRef.current) {
        depthTextureRef.current.dispose()
        depthTextureRef.current = null
      }
      renderStaticRef.current = null
      setStillRef.current = null
      uniformsRef.current = null
    }
  }, [])

  useEffect(() => {
    const uniforms = uniformsRef.current
    if (!uniforms || !src) return undefined

    let cancelled = false
    const loader = new THREE.TextureLoader()

    loader.load(
      src,
      (texture) => {
        if (cancelled) {
          texture.dispose()
          return
        }
        texture.colorSpace = THREE.SRGBColorSpace
        uniforms.uTexture.value = texture
        const aspect =
          texture.image && texture.image.width && texture.image.height
            ? texture.image.width / texture.image.height
            : imageAspect
        uniforms.uImageAspect.value = aspect || imageAspect

        if (textureRef.current && textureRef.current !== texture) {
          textureRef.current.dispose()
        }
        textureRef.current = texture

        const depth = (() => {
          try {
            return createPortraitDepthTexture(texture.image)
          } catch {
            return null
          }
        })()
        if (depth) {
          if (depthTextureRef.current) depthTextureRef.current.dispose()
          depthTextureRef.current = depth
          uniforms.uDepth.value = depth
          uniforms.uDepthAmount.value = 1
        }

        setLoadedSrc(src)
        renderStaticRef.current?.()
      },
      undefined,
      () => setLoadedSrc(''),
    )

    return () => {
      cancelled = true
    }
  }, [src, imageAspect])

  return (
    <div
      className={`por-3d ${className}`.trim()}
      aria-hidden="true"
      style={{ cursor: still ? 'default' : 'grab' }}
    >
      <PortraitFallback src={src} />
      <div
        ref={containerRef}
        className="por-3d-mount"
        style={{ opacity: ready ? 1 : 0 }}
      />
    </div>
  )
}
