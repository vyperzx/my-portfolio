import { profile } from '../src/data/profile.js'
import { projectFilters, projects } from '../src/data/projects.js'

const errors = []
const addError = (message) => errors.push(message)
const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim().length > 0
const isHttpsUrl = (value) => {
  if (!isNonEmptyString(value)) return false
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
}

if (!isNonEmptyString(profile.name)) addError('profile.name is required')
if (!isNonEmptyString(profile.shortName)) addError('profile.shortName is required')
if (!isNonEmptyString(profile.description)) addError('profile.description is required')
if (!isNonEmptyString(profile.tagline)) addError('profile.tagline is required')
if (typeof profile.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
  addError('profile.email must be a valid email address')
}
if (typeof profile.email === 'string' && profile.email.includes('example.com')) {
  addError('profile.email is still a placeholder address')
}
if (!isHttpsUrl(profile.url)) {
  addError('profile.url must be a valid https URL')
}
if (isNonEmptyString(profile.url) && profile.url.endsWith('/')) {
  addError('profile.url must not end with a slash')
}
if (!Array.isArray(profile.stats) || profile.stats.length === 0) {
  addError('profile.stats must contain at least one item')
} else {
  const statLabels = new Set()
  for (const stat of profile.stats) {
    if (!stat || !isNonEmptyString(stat.label) || !isNonEmptyString(stat.value)) {
      addError('Each profile stat needs a label and value')
      continue
    }
    if (stat.label.toLowerCase() === 'projects') {
      addError('profile.stats must not include Projects; the hero derives it')
    }
    if (statLabels.has(stat.label)) {
      addError(`Duplicate profile stat label: ${stat.label}`)
    }
    statLabels.add(stat.label)
  }
}

const projectList = Array.isArray(projects) ? projects : []
const filterList = Array.isArray(projectFilters) ? projectFilters : []

if (projectList.length === 0) {
  addError('projects must contain at least one project')
}

if (filterList[0] !== 'All') {
  addError('projectFilters must start with All')
} else if (new Set(filterList).size !== filterList.length) {
  addError('projectFilters must not contain duplicates')
}

const projectRefs = new Set()
const projectTitles = new Set()

for (const [index, project] of projectList.entries()) {
  if (!project || typeof project !== 'object') {
    addError(`project ${index + 1}: must be an object`)
    continue
  }

  const label = project.ref || `project ${index + 1}`

  if (!isNonEmptyString(project.ref) || !/^U\d+$/.test(project.ref)) {
    addError(`${label}: ref must use the U followed by a number format`)
  } else if (projectRefs.has(project.ref)) {
    addError(`${label}: ref must be unique`)
  } else {
    projectRefs.add(project.ref)
  }

  for (const field of ['title', 'category', 'year', 'summary']) {
    if (!isNonEmptyString(project[field])) {
      addError(`${label}: ${field} is required`)
    }
  }

  if (isNonEmptyString(project.title)) {
    if (projectTitles.has(project.title)) {
      addError(`${label}: title must be unique`)
    }
    projectTitles.add(project.title)
  }

  if (project.organization !== undefined && !isNonEmptyString(project.organization)) {
    addError(`${label}: organization must not be empty when provided`)
  }

  if (!isNonEmptyString(project.year) || !/^\d{4}$/.test(project.year)) {
    addError(`${label}: year must be a four-digit year`)
  }

  if (!Array.isArray(project.groups) || project.groups.length === 0) {
    addError(`${label}: groups must contain at least one group`)
  } else {
    const groups = new Set()
    for (const group of project.groups) {
      if (!isNonEmptyString(group)) {
        addError(`${label}: groups must contain nonempty strings`)
        continue
      }
      if (groups.has(group)) addError(`${label}: duplicate group ${group}`)
      groups.add(group)
      if (!filterList.includes(group)) {
        addError(`${label}: group ${group} is missing from projectFilters`)
      }
    }
  }

  if (!Array.isArray(project.highlights) || project.highlights.length === 0) {
    addError(`${label}: highlights must contain at least one item`)
  } else {
    for (const highlight of project.highlights) {
      if (!isNonEmptyString(highlight)) {
        addError(`${label}: highlights must contain nonempty strings`)
      }
    }
  }

  if (!Array.isArray(project.tools) || project.tools.length === 0) {
    addError(`${label}: tools must contain at least one item`)
  } else {
    const tools = new Set()
    for (const tool of project.tools) {
      if (!isNonEmptyString(tool)) {
        addError(`${label}: tools must contain nonempty strings`)
        continue
      }
      if (tools.has(tool)) addError(`${label}: duplicate tool ${tool}`)
      tools.add(tool)
    }
  }

  if (!Array.isArray(project.links) || project.links.length === 0) {
    addError(`${label}: links must contain at least one item`)
  } else {
    const hrefs = new Set()
    for (const link of project.links) {
      if (!link || typeof link !== 'object') {
        addError(`${label}: each link must be an object`)
        continue
      }
      if (!isNonEmptyString(link.label)) {
        addError(`${label}: each link needs a label`)
      }
      if (!isHttpsUrl(link.href)) {
        addError(`${label}: each link must use a valid https URL`)
        continue
      }
      if (hrefs.has(link.href)) addError(`${label}: duplicate link ${link.href}`)
      hrefs.add(link.href)
    }
  }
}

const projectGroups = new Set(
  projectList.flatMap((project) =>
    project && Array.isArray(project.groups) ? project.groups : [],
  ),
)

for (const group of projectGroups) {
  if (!filterList.includes(group)) {
    addError(`Project group ${group} is missing from projectFilters`)
  }
}

if (errors.length > 0) {
  console.error(`Content check failed with ${errors.length} issue(s):`)
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log(
  `Content check passed: ${projectList.length} projects, ${
    filterList.length - 1
  } groups, ${profile.email}.`,
)
