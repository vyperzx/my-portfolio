export const BOARD_LIMIT = 7

export function splitProjects(projects) {
  if (projects.length <= BOARD_LIMIT) return { board: projects, more: [] }

  const ranked = [
    ...projects.filter((project) => project.featured),
    ...projects.filter((project) => !project.featured),
  ]
  const chosen = new Set(ranked.slice(0, BOARD_LIMIT))

  return {
    board: projects.filter((project) => chosen.has(project)),
    more: projects.filter((project) => !chosen.has(project)),
  }
}
