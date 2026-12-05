export default function PortraitFallback({ src, className = '' }) {
  if (!src) return null

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable="false"
      className={`por-photo ${className}`.trim()}
    />
  )
}
