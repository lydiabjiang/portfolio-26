# Lydia Jiang — Portfolio

React + Vite. Dark theme, hero with a blur-to-focus phrase, purple/blue accents.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

## Editing

- **Copy:** site text lives in `src/content.js`. Items marked `TODO` are placeholders.
- **Projects & case studies:** `src/projects.js`. Each project is a card on the home page and a page at `/work/<slug>`,
  built from sections of blocks (text, heading, quote, image, outcomes, list) — the file header explains each one.
  Add images with `{ type: 'image', src: '/work/<slug>/name.png', width, height, alt: '…' }` and put the files in `public/work/<slug>/`.
  Add `panel: true` for diagrams on a white background.
- **Focus words:** wrap a word or phrase in `*asterisks*` in `hero.lines` to make it start blurred and come into focus letter by letter, then blur around the cursor on hover (the blur takes its colors from `--blue` → `--purple` in `src/styles.css`). In the hero the sharp text also gets the `--accent-gradient`.
- **Project images:** `card` is the image on the home page; `cover` is one or more images under the title. Graphics on a
  white background work best: the white takes on the card's purple or blue tint. A project without a `card` image
  shows CSS placeholder art instead (`src/components/ProjectVisual.jsx`).
- **Prototypes:** `prototypes` in `src/content.js`. The VoicePal card shows its `status` label until you set `href`, then it shows
  a button instead. Its images are in `public/voicepal/`.
- **Colors & type:** tokens at the top of `src/styles.css`.

## Hosting

Two Vercel projects share lydiajiang.com:

| Address | Repo |
|---|---|
| `lydiajiang.com` | portfolio-26 (this one, which owns the domain) |
| `lydiajiang.com/prototypes/voicepal` | chinese-voicepal |

`vercel.json` passes `/prototypes/voicepal` to `chinese-voicepal.vercel.app`. **If Vercel gives that project a different address,
change it in all three `destination` lines**, so visitors never end up on someone else's site. It also redirects the old site's links and
lets project pages (`/work/<slug>`) open directly.

To add another prototype, give it its own Vercel project and copy the three VoicePal rewrites, above the `/(.*)` one.

To see both locally, run `npm run dev` here and in chinese-voicepal, then open VoicePal from its card.
