# Adam Zahari Portfolio

Editorial PCB-inspired portfolio for Adam Bin Muhammad Zahari, built with React, Vite, and Three.js.

Production URL: `https://adamzahari.dev`

## Local Development

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run check:content
npm run lint
npm run build
npm run preview
```

`npm run build` automatically runs the content check and lint through `prebuild`.

## Updating Content

### Name, email, URL, and hero copy

Edit `src/data/profile.js`.

- `name` and `shortName` appear in the hero and header.
- `email` is used by the contact buttons and footer. The production address is `adamzahari11@gmail.com`.
- `url` is used for the canonical link and Open Graph metadata.
- `description` and `tagline` are used in page metadata.
- `role` is the line under your name, and `recognition` is the awards line at the foot of the hero.

### Adding or editing a project

Edit `src/data/projects.js` and add one object:

```js
{
  ref: 'U8',
  featured: false,
  title: 'Project Name',
  organization: 'Organization or course',
  category: 'Web and design',
  groups: ['Web'],
  year: '2026',
  summary: 'One sentence describing the project.',
  highlights: [
    'What you built or contributed.',
    'A measurable result, award, or responsibility.',
  ],
  tools: ['React', 'Figma'],
  image: {
    file: 'project-name.webp',
    alt: 'What the image shows',
  },
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/example/project',
    },
  ],
}
```

Rules:

- `ref` must be unique and use the `U` plus number format. It identifies the project in code and is not shown on the page.
- The board shows up to seven projects. With seven or fewer, all of them are on it.
- With eight or more, projects marked `featured: true` take the board places first, then the others in file order. The rest go in the "More projects" list below, and open in the same panel. At most seven can be featured, so set another to `featured: false` to swap one in.
- Board order follows the file order. `openingRef` at the top of the file is the project the board opens on.
- `groups` controls the filter chips. Supported values are currently `Web`, `Mobile`, `AI`, and `Database`.
- Add a new group to a project and the filter appears automatically.
- `image.file` is a file in `src/assets/projects/`. Use a 16:10 image, about 1280 x 800. Visitors can click it for a larger preview; for a mobile app, add `image.full` with a whole portrait phone screen, which the board shows in a phone frame.
- `organization` is optional; omit it if not relevant.
- `year` must be a four-digit year.
- `links` is optional; omit it when there is nothing public to link to.
- Every link must be a valid `https://` URL.
- Search, the board, the list, project count, and filters update automatically. Do not edit generated files in `dist/`.

### Content validation

```bash
npm run check:content
```

The check rejects duplicate refs, more than seven featured projects, an `openingRef` that matches no project, missing required fields, invalid URLs, missing filter groups, and placeholder email addresses.

## Deployment

The site is hosted on Cloudflare Workers as static files, from a private GitHub repository. `wrangler.jsonc` names the Worker and points it at `dist`.

Cloudflare build settings:

- Worker: `adam-zahari`
- Production branch: `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Preview command for other branches: `npx wrangler preview`, which needs the `previews` block in `wrangler.jsonc`
- Node version: `22`, read from `.nvmrc`
- Environment variables: none

Do not commit `dist/` or `node_modules/`.

Every push to `main` updates the live site. Other branches get a preview link.

## Domain and Email

- Domain: `adamzahari.dev`, registered through Cloudflare Registrar.
- `www.adamzahari.dev` redirects permanently to `https://adamzahari.dev`.
- `contact@adamzahari.dev` is receive-only through Cloudflare Email Routing and forwards to Adam's existing inbox.
- Replies are sent from the destination inbox, not from `contact@adamzahari.dev`.
