import { useEffect, useRef } from 'react'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

export function MagneticButton({
  children,
  className = '',
  strength = 0.18,
  max = 4,
  ...rest
}) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!window.matchMedia(FINE_POINTER).matches) return
    if (window.matchMedia(REDUCED_MOTION).matches) return

    let frame = 0

    const clamp = (value) => Math.max(-max, Math.min(max, value))

    const reset = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      element.style.transform = ''
    }

    const onMove = (event) => {
      const rect = element.getBoundingClientRect()
      const dx = (event.clientX - (rect.left + rect.width / 2)) * strength
      const dy = (event.clientY - (rect.top + rect.height / 2)) * strength
      if (frame) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        frame = 0
        element.style.transform = `translate3d(${clamp(dx).toFixed(1)}px, ${clamp(dy).toFixed(1)}px, 0)`
      })
    }

    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerleave', reset)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', reset)
    }
  }, [max, strength])

  return (
    <a ref={ref} className={`magnetic ${className}`.trim()} {...rest}>
      {children}
    </a>
  )
}
