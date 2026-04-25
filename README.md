# Portfolio — Mathis Buclon

A Vue 3 + Vite portfolio styled as an engineer's notebook. Every page is
a self-contained component, all content lives in plain `.js` data files,
and the design system sits in a single CSS file with variables.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

To build for production:

```bash
npm run build       # outputs to /dist
npm run preview     # serves /dist locally
```

## File map

```
src/
├── App.vue                       # Root. Owns activePage state, mounts pages.
├── main.js                       # Bootstraps Vue.
│
├── assets/
│   └── style.css                 # Global CSS variables & base styles.
│
├── data/                         # All content. Edit these to update the site.
│   ├── tabs.js
│   ├── about.js
│   ├── journey.js
│   ├── projects.js
│   ├── instruments.js
│   └── contact.js
│
└── components/
    ├── Cover.vue                 # The closed-notebook cover page.
    ├── Tabs.vue                  # Side tabs (intercalaires).
    ├── Page.vue                  # Generic page wrapper (header/footer/margin).
    ├── ProjectPlate.vue          # A single project card. Used by ProjectsPage.
    └── pages/
        ├── AboutPage.vue
        ├── JourneyPage.vue
        ├── ProjectsPage.vue
        ├── InstrumentsPage.vue
        └── ContactPage.vue
```

## How the notebook works

`App.vue` keeps a single piece of state: `activePage`.
- `null` → the cover is shown.
- `'about'`, `'journey'`, etc. → the matching page component is rendered
  on top of the cover, which fades out.

`Tabs.vue` emits a `select` event with the page id when a tab is clicked.
`App.vue` updates `activePage` accordingly.

Each page emits `close` when the "← Cover" button is clicked, which sets
`activePage` back to `null`. Pressing **Escape** has the same effect
(handled in `App.vue`).

The `<Transition name="page">` in `App.vue` gives the slight 3D rotation
when a page enters.

## Common edits

### Update a piece of content

Don't touch the components — edit the matching file under `/src/data/`.

- **Bio paragraphs / specimen card** → `data/about.js`
- **Add a new entry to the timeline** → push into the `journey` array in `data/journey.js`
- **Add or edit a project** → `data/projects.js`
- **Skills, instruments, marginalia (interests)** → `data/instruments.js`
- **Email, phone, social links** → `data/contact.js`
- **Tab labels and order** → `data/tabs.js`

### Replace a project placeholder with a real image

1. Drop the image in `/public/images/` (e.g. `unity.jpg`).
2. In `data/projects.js`, change the project's `image: null` to
   `image: '/images/unity.jpg'`.

`ProjectPlate.vue` already handles both cases — if `image` is set it
renders the `<img>`, otherwise it falls back to the placeholder.

### Adjust colors / type

All colors and fonts live as CSS variables in `src/assets/style.css`.
Change `--copper`, `--burgundy`, etc. and the entire site updates.

### Change the page transition

The fade/rotate when a page opens is in `App.vue` under the
`.page-enter-active`, `.page-enter-from`, `.page-leave-active`,
`.page-leave-to` rules.

## Patterns to study

If you want to learn from this codebase before extending it, here's
the suggested reading order:

1. **`data/tabs.js`** — see how content is decoupled from markup.
2. **`Tabs.vue`** — simplest component, props in + events out.
3. **`Page.vue`** — slot-based reusable wrapper. Notice how every page
   reuses the same chrome without copying the markup.
4. **`AboutPage.vue`** — basic v-for, v-html for inline HTML, and the
   `:deep()` selector workaround for styling v-html content from a
   scoped block.
5. **`InstrumentsPage.vue`** — nested v-for (groups → items).
6. **`ProjectsPage.vue` + `ProjectPlate.vue`** — composition. The page
   stays thin because the card is its own component. This is the Vue
   philosophy: small composable pieces.
7. **`App.vue`** — `<component :is>` for dynamic component swapping,
   plus a global keyboard listener via `onMounted` / `onUnmounted`.

## Deploy

`vite.config.js` is set with `base: './'`, so the build works out of the
box on any static host.

**Netlify (easiest)**: `npm run build`, then drag the `/dist` folder to
https://app.netlify.com/drop.

**GitHub Pages**: `npm run build`, then push the contents of `/dist` to
a `gh-pages` branch.

**Vercel**: just connect the repo. Vercel auto-detects Vite.

## License

This is your portfolio — do whatever you want with it.
