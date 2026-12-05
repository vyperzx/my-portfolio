import { useEffect, useState } from 'react'

export function useActiveSection(ids) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    let frame = 0

    const update = () => {
      frame = 0
      const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
      if (!elements.length) return

      const bottomReached =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (bottomReached) {
        setActive(elements[elements.length - 1].id)
        return
      }

      const probe = window.innerHeight * 0.42
      let current = null
      for (const element of elements) {
        const rect = element.getBoundingClientRect()
        if (rect.top <= probe && rect.bottom > probe) {
          current = element.id
          break
        }
      }
      setActive(current)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ids])

  return active
}
