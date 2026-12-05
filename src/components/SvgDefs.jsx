export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="wc" x="-20%" y="-30%" width="140%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="4" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="70" />
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <pattern id="grid" width="120" height="120" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="var(--blue)" strokeWidth="1.2" opacity=".22">
            <path d="M0 20h40l10 10h30M20 0v50l15 15h40v55M120 60H95l-10 10M60 120V95l10-10h30M0 90h30l10-10" />
            <circle cx="40" cy="20" r="3" />
            <circle cx="80" cy="30" r="3" />
            <circle cx="75" cy="65" r="3" />
            <circle cx="30" cy="90" r="3" />
          </g>
        </pattern>
        <pattern id="bus" width="80" height="48" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="var(--blue)" strokeWidth="1.6" opacity=".7">
            <path d="M0 8h24l8 8h16l8-8h24M0 18h24l8 8h16l8-8h24M0 28h24l8 8h16l8-8h24M0 38h24l8 8h16l8-8h24" />
          </g>
        </pattern>
        <g id="busl">
          <path d="M0 40h70l40 40h180" />
          <circle cx="70" cy="40" r="3" fill="var(--card)" />
          <circle cx="290" cy="80" r="5" fill="var(--card)" />
          <circle cx="290" cy="80" r="1.6" fill="var(--blue)" stroke="none" />
        </g>
      </defs>

      <symbol id="wash" viewBox="0 0 800 300">
        <g filter="url(#wc)" fill="var(--cer)">
          <path d="M-40 210C120 80 260 260 420 150S680 40 840 130V320H-40z" opacity=".2" />
          <ellipse cx="580" cy="120" rx="180" ry="75" opacity=".2" />
          <ellipse cx="170" cy="180" rx="140" ry="55" fill="var(--blue)" opacity=".16" />
          <g fill="none" stroke="var(--blue)" strokeWidth="3" opacity=".28">
            <ellipse cx="580" cy="120" rx="180" ry="75" />
            <ellipse cx="170" cy="180" rx="140" ry="55" />
          </g>
        </g>
        <g fill="var(--blue)" opacity=".4">
          <circle cx="330" cy="70" r="3" />
          <circle cx="700" cy="230" r="4" />
          <circle cx="90" cy="60" r="2.5" />
          <circle cx="260" cy="250" r="3" />
        </g>
      </symbol>

      <symbol id="pcb-corner" viewBox="0 0 80 80">
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M5 76V30l14-14h50" />
          <path d="M13 76V36l12-12h42" strokeWidth="1" opacity=".55" />
          <circle cx="73" cy="16" r="4.5" fill="var(--card)" />
          <circle cx="71" cy="24" r="2.5" fill="var(--card)" strokeWidth="1" />
        </g>
        <circle cx="73" cy="16" r="1.6" fill="currentColor" />
        <rect x="2" y="72" width="7" height="7" fill="var(--red)" />
      </symbol>

      <symbol id="pcb-routes" viewBox="0 0 300 160">
        <g fill="none" stroke="var(--blue)" strokeWidth="2">
          <use href="#busl" />
          <use href="#busl" transform="translate(0 16)" />
          <use href="#busl" transform="translate(0 32)" />
          <use href="#busl" transform="translate(0 48)" />
          <use href="#busl" transform="translate(0 64)" />
        </g>
      </symbol>

      <symbol id="portrait" viewBox="0 0 300 380">
        <rect width="300" height="380" fill="var(--card)" />
        <g fill="none" stroke="var(--blue)" strokeWidth="1.6">
          <circle cx="150" cy="150" r="56" fill="var(--g2)" />
          <path d="M50 380c0-80 40-120 100-120s100 40 100 120" fill="var(--g2)" />
          <path d="M110 120c20-20 60-20 80 0M118 138h64M128 168c14 10 30 10 44 0" opacity=".6" />
        </g>
        <circle cx="48" cy="340" r="14" fill="var(--red)" />
        <text
          x="48"
          y="345"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#fff"
          fontFamily="var(--font-display)"
        >
          AZ
        </text>
        <text
          x="150"
          y="365"
          textAnchor="middle"
          fontSize="11"
          fill="var(--cer)"
          fontFamily="var(--font-mono)"
        >
          portrait placeholder
        </text>
      </symbol>
    </svg>
  )
}
