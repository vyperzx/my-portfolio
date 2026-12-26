import { profile } from '../data/profile.js'
import ChipFrame from './ChipFrame.jsx'

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <svg className="hero-grid absolute inset-0 w-full h-full" aria-hidden="true">
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div className="relative max-w-6xl mx-auto px-6 pt-14 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        <div className="min-w-0">
          <h1 className="d font-bold" style={{ fontSize: 'clamp(2.6rem,6vw,4.6rem)' }}>
            {profile.name}
          </h1>
          <p className="hero-role mt-4">{profile.role}</p>
          <p className="mt-4 max-w-md text-lg">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn" href="#p1">
              See projects
            </a>
            <a className="btn o" href={`mailto:${profile.email}`}>
              Get in touch
            </a>
          </div>
          <p className="mt-10 rt pt-6 max-w-md">{profile.recognition}</p>
        </div>
        <ChipFrame />
      </div>
    </section>
  )
}
