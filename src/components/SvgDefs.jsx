export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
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

      <symbol id="pcb-routes" viewBox="0 0 300 160">
        <g fill="none" stroke="var(--blue)" strokeWidth="2">
          <use href="#busl" />
          <use href="#busl" transform="translate(0 16)" />
          <use href="#busl" transform="translate(0 32)" />
          <use href="#busl" transform="translate(0 48)" />
          <use href="#busl" transform="translate(0 64)" />
        </g>
      </symbol>
    </svg>
  )
}
