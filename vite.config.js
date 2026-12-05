import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { profile } from './src/data/profile.js'

const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character],
  )

const profileMeta = {
  name: 'portfolio-profile-meta',
  transformIndexHtml(html) {
    const values = {
      __SITE_NAME__: escapeHtml(profile.name),
      __SITE_DESCRIPTION__: escapeHtml(profile.description),
      __SITE_TAGLINE__: escapeHtml(profile.tagline),
      __SITE_URL__: escapeHtml(profile.url),
    }

    return Object.entries(values).reduce(
      (result, [token, value]) => result.replaceAll(token, value),
      html,
    )
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), profileMeta],
  base: './',
})
