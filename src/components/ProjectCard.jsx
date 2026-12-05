import { usePointerTilt } from '../hooks/usePointerTilt.js'

export default function ProjectCard({ project }) {
  const cardRef = usePointerTilt(3)

  return (
    <article ref={cardRef} className="card card-tilt h-full flex flex-col">
      <span className="card-glow" aria-hidden="true" />
      <svg className="cn tl" aria-hidden="true">
        <use href="#pcb-corner" />
      </svg>
      <svg className="cn br" aria-hidden="true">
        <use href="#pcb-corner" />
      </svg>
      <span className="ref">{project.ref}</span>
      <p className="tag mt-6">
        {project.category} · {project.year}
      </p>
      <h3 className="d text-2xl font-bold mt-1">{project.title}</h3>
      {project.organization ? <p className="project-org">{project.organization}</p> : null}
      <p className="mt-2">{project.summary}</p>
      {project.highlights?.length ? (
        <ul className="project-highlights">
          {project.highlights.map((highlight, index) => (
            <li key={`${project.ref}-${index}`}>{highlight}</li>
          ))}
        </ul>
      ) : null}
      {project.tools?.length ? (
        <p className="project-tools mt-4 flex gap-2 flex-wrap">
          {project.tools.map((tool) => (
            <span key={tool} className="pill">
              {tool}
            </span>
          ))}
        </p>
      ) : null}
      {project.links?.length ? (
        <p className="project-links mt-auto pt-4 flex gap-3 flex-wrap">
          {project.links.map((link) => (
            <a
              key={link.href}
              className="project-link"
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} — ${link.label}`}
            >
              {link.label}
              <span aria-hidden="true"> ↗</span>
            </a>
          ))}
        </p>
      ) : null}
    </article>
  )
}
