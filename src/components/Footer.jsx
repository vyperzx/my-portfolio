import { profile } from '../data/profile.js'
import { MagneticButton } from './ui/MagneticButton.jsx'

export default function Footer() {
  return (
    <footer
      id="contact"
      className="max-w-6xl mx-auto px-6 py-14 flex flex-wrap items-center justify-between gap-4"
    >
      <div>
        <h2 className="d">Let’s make something that works</h2>
        <p className="mono text-sm mt-2">
          {profile.footerRef} · {profile.email}
        </p>
        <div className="pads mt-3" aria-hidden="true" />
      </div>
      <MagneticButton className="btn" href={`mailto:${profile.email}`}>
        Send a message
      </MagneticButton>
    </footer>
  )
}
