import { Component, Suspense, lazy, useEffect, useState } from 'react'
import { profile } from '../data/profile.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'
import portraitUrl from '../assets/portrait.jpg'
import PortraitFallback from './three/PortraitFallback.jsx'

const PortraitStage = lazy(() => import('./three/PortraitStage.jsx'))

const PORTRAIT_ASPECT = 766 / 1280
const MOTION_KEY = 'portrait-motion'

let webglCache

function supportsWebGL() {
  if (typeof document === 'undefined') return false
  if (webglCache !== undefined) return webglCache
  try {
    const canvas = document.createElement('canvas')
    webglCache = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    webglCache = false
  }
  return webglCache
}

function readMotionOverride() {
  if (typeof window === 'undefined') return null
  try {
    const stored = window.localStorage.getItem(MOTION_KEY)
    if (stored === 'on') return true
    if (stored === 'off') return false
  } catch {}
  return null
}

function StillFrame() {
  return (
    <div className="por-3d">
      <PortraitFallback src={portraitUrl} />
    </div>
  )
}

class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error, info) {
    console.error('3D portrait stage failed to render', error, info)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export default function ChipFrame() {
  const reducedMotion = usePrefersReducedMotion()
  const [webgl] = useState(supportsWebGL)
  const [motionOverride, setMotionOverride] = useState(readMotionOverride)
  const still = motionOverride === null ? reducedMotion : !motionOverride

  useEffect(() => {
    try {
      if (motionOverride === null) window.localStorage.removeItem(MOTION_KEY)
      else window.localStorage.setItem(MOTION_KEY, motionOverride ? 'on' : 'off')
    } catch {}
  }, [motionOverride])

  return (
    <div className="relative max-w-sm mx-auto w-full">
      <svg
        className="absolute hidden md:block lg:hidden xl:block -left-44 top-1/3 w-56"
        viewBox="0 0 300 160"
        aria-hidden="true"
      >
        <use href="#pcb-routes" />
      </svg>
      <svg
        className="absolute hidden md:block -right-44 top-1/4 w-56"
        style={{ transform: 'scaleX(-1)' }}
        viewBox="0 0 300 160"
        aria-hidden="true"
      >
        <use href="#pcb-routes" />
      </svg>
      <div className="chip" role="img" aria-label={`Portrait of ${profile.name}`}>
        <i className="p1" />
        {webgl ? (
          <SceneBoundary fallback={<StillFrame />}>
            <Suspense fallback={<StillFrame />}>
              <PortraitStage
                src={portraitUrl}
                imageAspect={PORTRAIT_ASPECT}
                still={still}
              />
            </Suspense>
          </SceneBoundary>
        ) : (
          <StillFrame />
        )}
      </div>
      {webgl ? (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            className="motion-toggle"
            onClick={() => setMotionOverride(still)}
          >
            {still ? 'Enable portrait motion' : 'Reduce portrait motion'}
          </button>
        </div>
      ) : null}
    </div>
  )
}
