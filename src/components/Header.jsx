import { profile, sectionIds } from '../data/profile.js'
import { useActiveSection } from '../hooks/useActiveSection.js'
import { useTheme } from '../theme/useTheme.js'
import themeLightIcon from '../assets/icons/theme-light.svg'
import themeDarkIcon from '../assets/icons/theme-dark.svg'

export default function Header() {
  const { theme, setTheme } = useTheme()
  const active = useActiveSection(sectionIds)

  return (
    <header className="hd">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-3">
          <span className="seal" aria-hidden="true">
            AZ
          </span>
          <span className="d text-lg font-semibold hidden min-[480px]:inline">
            {profile.shortName}
          </span>
        </div>
        <nav className="flex flex-wrap gap-2" aria-label="Sections">
          <a
            className="navlink"
            href="#p1"
            aria-current={active === 'p1' ? 'location' : undefined}
          >
            Projects
          </a>
          <a
            className="navlink"
            href="#contact"
            aria-current={active === 'contact' ? 'location' : undefined}
          >
            Contact
          </a>
        </nav>
        <div className="themenav">
          <button
            type="button"
            className="theme-toggle"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <img
              src={theme === 'dark' ? themeDarkIcon : themeLightIcon}
              alt=""
              width="26"
              height="26"
              draggable="false"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </header>
  )
}
