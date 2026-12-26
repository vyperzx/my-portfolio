import { useState } from 'react'
import { projectImage } from '../lib/projectImages.js'

function shotClass(image) {
  if (image.full) return 'is-phone'
  return image.file.endsWith('.svg') ? 'is-diagram' : ''
}

export default function ProjectStage({ project, stageRef, onPreview }) {
  const [shown, setShown] = useState({ current: project, previous: null })

  if (shown.current !== project) {
    setShown({ current: project, previous: shown.current })
  }

  const { previous } = shown
  const pictures = previous && previous !== project ? [previous, project] : [project]

  return (
    <article
      ref={stageRef}
      id="project-stage"
      className="board-stage"
      aria-labelledby="project-stage-title"
      tabIndex={-1}
    >
      <button
        type="button"
        className="board-shot"
        aria-label={`Preview image of ${project.title}`}
        aria-haspopup="dialog"
        onClick={() => onPreview(project)}
      >
        {pictures.map((item) => (
          <span
            key={item.ref}
            className={`board-picture ${previous && item === project ? 'is-arriving' : ''}`}
          >
            <img
              className={shotClass(item.image)}
              src={projectImage(item.image.full ?? item.image.file)}
              alt={item === project ? item.image.alt : ''}
            />
          </span>
        ))}
      </button>

      <div className="board-text">
        <div aria-live="polite">
          <h3 id="project-stage-title" className="d text-3xl font-bold">
            {project.title}
          </h3>
        </div>
        <div key={project.ref} className={previous ? 'board-details is-arriving' : 'board-details'}>
          <div className="project-meta">
            {project.organization ? <p>{project.organization}</p> : null}
            <p>
              {project.category}, {project.year}
            </p>
          </div>
          <p className="mt-4">{project.summary}</p>
          <ul className="project-highlights">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <p className="mt-4 flex gap-2 flex-wrap">
            {project.tools.map((tool) => (
              <span key={tool} className="pill">
                {tool}
              </span>
            ))}
          </p>
          {project.links?.length ? (
            <p className="mt-5 flex gap-4 flex-wrap">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  className="project-link"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${link.label}: ${project.title}`}
                >
                  {link.label}
                </a>
              ))}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  )
}
