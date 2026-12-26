import { projectImage } from '../lib/projectImages.js'

export default function ProjectCard({ project, onPreview }) {
  return (
    <article className="card h-full flex flex-col">
      <button
        type="button"
        className="project-shot"
        aria-label={`Preview image of ${project.title}`}
        aria-haspopup="dialog"
        onClick={() => onPreview(project)}
      >
        <img
          src={projectImage(project.image.file)}
          alt={project.image.alt}
          width="1280"
          height="800"
          loading="lazy"
        />
      </button>
      <h3 className="d text-2xl font-bold">{project.title}</h3>
      <div className="project-meta">
        {project.organization ? <p>{project.organization}</p> : null}
        <p>
          {project.category}, {project.year}
        </p>
      </div>
      <p className="mt-4">{project.summary}</p>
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
        <p className="project-links mt-auto pt-6 flex gap-3 flex-wrap">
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
    </article>
  )
}
