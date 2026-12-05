import { useEffect, useRef } from 'react'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

export function usePointerTilt(maxTilt = 3) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!window.matchMedia(FINE_POINTER).matches) return
    if (window.matchMedia(REDUCED_MOTION).matches) return

    let frame = 0

    const reset = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      element.style.setProperty('--rx', '0deg')
      element.style.setProperty('--ry', '0deg')
    }

    const onMove = (event) => {
      const rect = element.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const px = (event.clientX - rect.left) / rect.width
      const py = (event.clientY - rect.top) / rect.height
      if (frame) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        frame = 0
        element.style.setProperty('--rx', `${((0.5 - py) * maxTilt * 2).toFixed(2)}deg`)
        element.style.setProperty('--ry', `${((px - 0.5) * maxTilt * 2).toFixed(2)}deg`)
        element.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
        element.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
      })
    }

    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerleave', reset)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', reset)
    }
  }, [maxTilt])

  return ref
}
