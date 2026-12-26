import { useEffect, useMemo, useRef, useState } from 'react'
import { projectFilters, projects } from '../data/projects.js'
import ImagePreview from './ImagePreview.jsx'
import ProjectCard from './ProjectCard.jsx'

function buildSearchText(project) {
  return [
    project.ref,
    project.title,
    project.organization,
    project.category,
    project.year,
    project.summary,
    ...(project.highlights ?? []),
    ...(project.groups ?? []),
    ...(project.tools ?? []),
    ...(project.links ?? []).map((link) => link.label),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
}

const searchIndex = new Map(
  projects.map((project) => [project.ref, buildSearchText(project)]),
)

export default function Projects() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [preview, setPreview] = useState(null)
  const inputRef = useRef(null)

  const terms = useMemo(
    () => query.trim().toLowerCase().split(/\s+/).filter(Boolean),
    [query],
  )

  const filtered = useMemo(
    () =>
      projects.filter((project) => {
        if (filter !== 'All' && !project.groups.includes(filter)) return false
        if (!terms.length) return true
        const text = searchIndex.get(project.ref) ?? ''
        return terms.every((term) => text.includes(term))
      }),
    [filter, terms],
  )

  const trimmedQuery = query.trim()
  const hasFilters = Boolean(trimmedQuery) || filter !== 'All'
  const resultLabel = hasFilters
    ? `${filtered.length} ${filtered.length === 1 ? 'result' : 'results'}${
        trimmedQuery ? ` for “${trimmedQuery}”` : ''
      }`
    : `${projects.length} projects`

  const clearSearch = () => {
    setQuery('')
    setFilter('All')
    inputRef.current?.focus()
  }

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key !== '/' || document.querySelector('dialog[open]')) return
      const target = event.target
      if (target instanceof HTMLElement) {
        if (
          target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable
        ) {
          return
        }
      }
      event.preventDefault()
      inputRef.current?.focus()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleSearchKeyDown = (event) => {
    if (event.key !== 'Escape') return
    event.preventDefault()
    if (hasFilters) clearSearch()
    else event.currentTarget.blur()
  }

  return (
    <section
      id="p1"
      className="max-w-6xl mx-auto px-6 py-14"
      aria-labelledby="projects-heading"
    >
      <h2 id="projects-heading" className="d">
        All projects
      </h2>

      <div className="project-search-panel mt-6">
        <div className="project-search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="5.5" />
            <path d="m15 15 4.5 4.5" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search projects or tools…"
            aria-label="Search projects"
            aria-controls="project-results"
            aria-describedby="project-results-status"
            autoComplete="off"
            spellCheck={false}
          />
          {hasFilters ? (
            <button
              type="button"
              className="search-clear"
              onClick={clearSearch}
              aria-label="Clear project search"
            >
              Clear
            </button>
          ) : (
            <span className="search-hint" aria-hidden="true">
              /
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects by discipline"
          >
            {projectFilters.map((option) => (
              <button
                key={option}
                type="button"
                className="filter-chip"
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <p
            id="project-results-status"
            className="project-count"
            role="status"
            aria-live="polite"
          >
            {resultLabel}
          </p>
        </div>
      </div>

      <div id="project-results" className="grid md:grid-cols-3 gap-6 mt-8">
        {filtered.map((project) => (
          <ProjectCard key={project.ref} project={project} onPreview={setPreview} />
        ))}
        {filtered.length === 0 ? (
          <div className="project-empty">
            <p className="d text-2xl font-bold">No projects found</p>
            <p className="mt-2 text-sm">
              {trimmedQuery
                ? `Nothing matches “${trimmedQuery}”${
                    filter !== 'All' ? ` in ${filter}` : ''
                  }.`
                : `Nothing matches the ${filter} filter.`}
            </p>
            <button type="button" className="btn o mt-4" onClick={clearSearch}>
              Clear search
            </button>
          </div>
        ) : null}
      </div>

      {preview ? (
        <ImagePreview
          key={preview.ref}
          project={preview}
          onClose={() => setPreview((current) => (current === preview ? null : current))}
        />
      ) : null}
    </section>
  )
}
