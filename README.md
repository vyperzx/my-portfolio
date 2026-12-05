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
- `email` is used by the contact buttons and footer. The production address is `contact@adamzahari.dev`.
- `url` is used for the canonical link and Open Graph metadata.
- `description` and `tagline` are used in page metadata.
- `stats` contains the disciplines and status; the project count is derived automatically.

### Adding or editing a project

Edit `src/data/projects.js` and add one object:

```js
{
  ref: 'U7',
  title: 'Project Name',
  organization: 'Organization or course',
  category: 'Web · Design',
  groups: ['Web'],
  year: '2026',
  summary: 'One sentence describing the project.',
  highlights: [
    'What you built or contributed.',
    'A measurable result, award, or responsibility.',
  ],
  tools: ['React', 'Figma'],
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/example/project',
    },
  ],
}
```

Rules:

- `ref` must be unique and use the `U` plus number format.
- `groups` controls the filter chips. Supported values are currently `Web`, `Mobile`, `AI`, and `Database`.
- Add a new group to a project and the filter appears automatically.
- `organization` is optional; omit it if not relevant.
- `year` must be a four-digit year.
- Every link must be a valid `https://` URL.
- Search, cards, project count, and filters update automatically. Do not edit generated files in `dist/`.

### Content validation

```bash
npm run check:content
```

The check rejects duplicate refs, missing required fields, invalid URLs, missing filter groups, and placeholder email addresses.

## Deployment

The site is hosted on Cloudflare Pages and uses a private GitHub repository.

Cloudflare Pages settings:

- Production branch: `main`
- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22`
- Environment variables: none

Do not commit `dist/` or `node_modules/`.

Every push to `main` triggers a new Cloudflare build. Branches create preview deployments.

## Domain and Email

- Domain: `adamzahari.dev`, registered through Cloudflare Registrar.
- `www.adamzahari.dev` redirects permanently to `https://adamzahari.dev`.
- `contact@adamzahari.dev` is receive-only through Cloudflare Email Routing and forwards to Adam's existing inbox.
- Replies are sent from the destination inbox, not from `contact@adamzahari.dev`.
