# Halifax Frontend

A multilingual Vue 3 website with a news-style home page, emergency and
non-emergency contact links, and About and Contact pages.

> The application displays an explicit "NOT AN ACTUAL FIRE SERVICE PAGE"
> notice. Its news content is sample material and must be reviewed and replaced
> with verified content before publication.

## Technology

- Vue 3 with `<script setup>` single-file components
- TypeScript
- Vite
- Vue Router with HTML5 history mode
- Vue I18n
- npm

## Requirements

- Node.js `22.18.0` or later in the Node 22 line, or Node.js `24.12.0` or later
- npm

## Getting Started

Install dependencies:

```sh
npm install
```

Start the local development server:

```sh
npm run dev
```

Vite prints the local URL in the terminal, normally
`http://localhost:5173`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Run type checking and create a production build |
| `npm run build-only` | Create a production build without the separate type check |
| `npm run type-check` | Check Vue and TypeScript types |
| `npm run preview` | Serve the production build locally |

The production build is written to `dist/`.

## Routes

| URL | Page |
| --- | --- |
| `/` | Home page with a news slider and contact boxes |
| `/about` | About page |
| `/contact` | Contact page |
| `/inspector` | Safety inspector visit page |
| `/punish` | Safety warning page |
| `/news/camilla` | Fire report article |
| `/news/protect-yourself-from-scammers` | Scam protection article |
| `/news/halifax-safety-week` | Safety week article |

The routes are configured in `src/router/index.ts`. Article routes are generated
from the article entries in `src/news.ts`.

## Languages

The site supports:

- English (`en`) - default and fallback language
- Estonian (`et`)

The language selector is in `src/components/SiteHeader.vue`. Locale messages
are stored in `src/locales/en.json` and `src/locales/et.json`. The active language is also applied to the document
`lang` attribute in `src/i18n.ts`.

Keep the same message keys in both locale files. If a key is missing,
Vue I18n falls back to English.

## Managing News Articles

News definitions are in `src/news.ts`. Each article has:

- `key`: the locale message key and article identifier
- `slug`: the URL path segment
- `image`: an imported image asset

To add an article:

1. Import or add the image under `src/assets/`.
2. Add a matching entry to `src/news.ts`.
3. Add matching `news.articles.<key>` messages to every locale file.
4. Update `src/views/NewsView.vue` if the article needs layout beyond the
   standard title, summary, and body.

The home-page slider automatically includes articles from `src/news.ts`. The
slider pauses for reduced-motion preferences and can be controlled manually.

## Development Configuration

Vite configuration is in `vite.config.ts`. The `@` import alias points to
`src/`.

For example:

```ts
import HomeView from '@/views/HomeView.vue'
```

[VS Code](https://code.visualstudio.com/) with the
[Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
extension is recommended. Volar provides Vue-aware TypeScript support; the
project uses `vue-tsc` for type checking.

## Production Deployment

Run:

```sh
npm run build
```

Deploy the contents of `dist/`. Because the app uses Vue Router HTML5 history
mode, the host must rewrite requests for application routes to `index.html`
unless the request matches an existing static file.
