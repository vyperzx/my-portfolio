import { useEffect, useRef, useState } from 'react'

const HEIGHT = 72
const PIN_GAP = 26
const BEND = 9

function route(index, count, width, chipWidth, gap) {
  const middle = (count - 1) / 2
  const start = width / 2 + (index - middle) * (chipWidth + gap)
  const pin = width / 2 + (index - middle) * PIN_GAP
  const lane = 12 + 16 * Math.min(index, count - 1 - index)
  const turn = Math.sign(pin - start) * BEND
  const path =
    Math.abs(pin - start) < BEND * 2
      ? `M${start} ${HEIGHT}V0`
      : `M${start} ${HEIGHT}V${lane + BEND}L${start + turn} ${lane}H${pin - turn}L${pin} ${lane - BEND}V0`

  return { start, pin, path }
}

export default function BoardWires({ count, activeIndex, chipWidth, gap }) {
  const svgRef = useRef(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(svgRef.current)
    return () => observer.disconnect()
  }, [])

  const size = Math.min(chipWidth, (width - gap * (count - 1)) / count)
  const wires = width
    ? Array.from({ length: count }, (_, index) => route(index, count, width, size, gap))
    : []
  const active = wires[activeIndex]

  return (
    <svg ref={svgRef} className="board-wires" height={HEIGHT} aria-hidden="true">
      {wires.map((wire, index) => (
        <path key={index} d={wire.path} />
      ))}
      {active ? <path key={activeIndex + 0.5} className="is-lit" pathLength="1" d={active.path} /> : null}
      {wires.map((wire, index) => (
        <g key={index} className={index === activeIndex ? 'is-on' : undefined}>
          <circle cx={wire.start} cy={HEIGHT - 5} r="4" />
          <circle cx={wire.pin} cy="3" r="4" />
        </g>
      ))}
    </svg>
  )
}
