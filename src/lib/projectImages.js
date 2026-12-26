const images = import.meta.glob('../assets/projects/*', {
  eager: true,
  import: 'default',
  query: '?url',
})

export const projectImage = (file) => images[`../assets/projects/${file}`]
