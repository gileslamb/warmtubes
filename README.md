# Warm Tubes

A small, hand-curated kids' video app. The opposite of an infinite feed: a fixed
set of YouTube videos, grouped into a few calm "food groups." No search, no
recommendations, no "up next." When a video ends, you go back to the menu.

Built with Next.js (App Router) + TypeScript. No auth, no database, no API keys.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Pick a profile, tap a card, watch, and it returns to
the menu when the video ends (or tap **Back** any time).

## Adding / changing videos

Everything you can watch lives in **one file**: [data/library.ts](data/library.ts).
There is no admin screen — you edit this list by hand. Each entry looks like:

```ts
{
  id: 'dQw4w9WgXcQ',                 // YouTube video ID
  title: 'Make a Paper Boat',        // short label under the thumbnail
  foodGroup: 'make',                 // 'make' | 'learn' | 'move' | 'watch-together' | 'wind-down'
  profiles: ['Gabriella', 'Sister1'] // which kids can see it
}
```

**Finding the `id`:** it's the part after `v=` in a watch URL.
`https://www.youtube.com/watch?v=dQw4w9WgXcQ` → `id: 'dQw4w9WgXcQ'`.
For `youtu.be/dQw4w9WgXcQ` links it's the bit after the slash.

Thumbnails are generated automatically from the id (`img.youtube.com`), so you
don't add image URLs.

**Profiles:** the three names live in [data/profiles.ts](data/profiles.ts)
(placeholders `Gabriella`, `Sister1`, `Sister2` — rename to your kids). A child
only sees videos whose `profiles` array includes their name. The strings must
match exactly between the two files.

To add a food group, edit the `FoodGroup` type and the `foodGroups` list (which
controls the section labels and order) in `data/library.ts`.

## Add to Home Screen (iPad)

Open the deployed URL in Safari on the iPad → Share → **Add to Home Screen**. It
launches full-screen (standalone), and videos play inline rather than forcing
full-screen takeover. (Placeholder app icons live in `public/icons/` — swap them
for your own 180/192/512px PNGs when you like.)

## Deploy to Vercel

1. Push this folder to a Git repo (GitHub/GitLab/Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new), import the repo. Vercel
   auto-detects Next.js — no settings to change, no environment variables.
3. Click **Deploy**. You get a URL like `warm-tubes.vercel.app`.

Or from the CLI:

```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production
```

To update the library later, edit `data/library.ts`, commit, and push — Vercel
redeploys automatically.

## What's intentionally NOT here (v1)

No AI, no Spotify, no Google/OAuth, no "want to try" queue, no autoplay of a next
video. Later versions.
