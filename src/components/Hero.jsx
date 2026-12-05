import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import ChipFrame from './ChipFrame.jsx'
import { MagneticButton } from './ui/MagneticButton.jsx'

const stats = [
  { label: 'Projects', value: String(projects.length) },
  ...profile.stats,
]

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <svg className="hero-grid absolute inset-0 w-full h-full" aria-hidden="true">
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <svg
        className="wash hero-wash absolute inset-0 w-full h-full"
        viewBox="0 0 800 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <use href="#wash" />
      </svg>
      <div className="relative max-w-6xl mx-auto px-6 pt-14 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="mono text-sm" style={{ color: 'var(--jade)' }}>
            {profile.eyebrow}
          </p>
          <h1 className="d font-bold mt-3" style={{ fontSize: 'clamp(2.6rem,6vw,4.6rem)' }}>
            {profile.name}
          </h1>
          <p className="mt-5 max-w-md text-lg">{profile.tagline}</p>
          <div className="mt-7 flex gap-3">
            <MagneticButton className="btn" href="#p1">
              See projects
            </MagneticButton>
            <a className="btn o" href={`mailto:${profile.email}`}>
              Get in touch
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-3 rt pt-6 sm:gap-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="mono text-xs" style={{ color: 'var(--cer)' }}>
                  {stat.label}
                </dt>
                <dd
                  className={`d font-bold ${
                    stat.value.length > 4 ? 'text-base sm:text-3xl' : 'text-2xl sm:text-3xl'
                  }`}
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <ChipFrame />
      </div>
    </section>
  )
}
