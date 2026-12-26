import { useEffect, useRef } from 'react'
import { projectImage } from '../lib/projectImages.js'
import BoardWires from './BoardWires.jsx'
import ProjectStage from './ProjectStage.jsx'

const CHIP_WIDTH = 172
const CHIP_GAP = 12

const scrollBehavior = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'

const preload = (image) => {
  if (image.full) new Image().src = projectImage(image.full)
}

export default function ProjectBoard({ board, more, matches, active, onSelect, onPreview }) {
  const stageRef = useRef(null)
  const stripRef = useRef(null)
  const hasCentred = useRef(false)
  const activeIndex = board.indexOf(active)
  const moreMatches = more.filter((project) => matches.has(project))

  useEffect(() => {
    const strip = stripRef.current
    const chip = strip.children[activeIndex]
    if (!chip || strip.scrollWidth <= strip.clientWidth) return
    strip.scrollTo({
      left: chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2,
      behavior: hasCentred.current ? scrollBehavior() : 'instant',
    })
    hasCentred.current = true
  }, [activeIndex])

  const handleArrowKeys = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    const chips = [...stripRef.current.querySelectorAll('button:not(:disabled)')]
    const next = chips[(chips.indexOf(event.target) + step + chips.length) % chips.length]
    event.preventDefault()
    next.focus()
    next.click()
  }

  const openFromList = (project) => {
    onSelect(project)
    stageRef.current.focus({ preventScroll: true })
    stageRef.current.scrollIntoView({ block: 'start', behavior: scrollBehavior() })
  }

  return (
    <>
      <div className="board">
        <ProjectStage project={active} stageRef={stageRef} onPreview={onPreview} />
        <BoardWires
          count={board.length}
          activeIndex={activeIndex}
          chipWidth={CHIP_WIDTH}
          gap={CHIP_GAP}
        />
        <div
          ref={stripRef}
          className="board-chips"
          role="group"
          aria-label="Choose a project"
          style={{
            gap: CHIP_GAP,
            gridTemplateColumns: `repeat(${board.length}, minmax(0, ${CHIP_WIDTH}px))`,
          }}
          onKeyDown={handleArrowKeys}
        >
          {board.map((project) => (
            <button
              key={project.ref}
              type="button"
              className="board-chip"
              aria-current={project === active ? 'true' : undefined}
              aria-controls="project-stage"
              disabled={!matches.has(project)}
              onClick={() => onSelect(project)}
              onPointerEnter={() => preload(project.image)}
              onFocus={() => preload(project.image)}
            >
              <img src={projectImage(project.image.file)} alt="" width="1280" height="800" loading="lazy" />
              <span>{project.title}</span>
            </button>
          ))}
        </div>
      </div>

      {moreMatches.length ? (
        <div className="mt-12">
          <h3 className="d text-2xl font-bold">More projects</h3>
          <ul className="more-projects">
            {moreMatches.map((project) => (
              <li key={project.ref}>
                <button
                  type="button"
                  aria-current={project === active ? 'true' : undefined}
                  aria-controls="project-stage"
                  onClick={() => openFromList(project)}
                >
                  <img src={projectImage(project.image.file)} alt="" width="1280" height="800" loading="lazy" />
                  <span>
                    <strong>{project.title}</strong>
                    <span className="more-meta">
                      {project.category}, {project.year}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  )
}
