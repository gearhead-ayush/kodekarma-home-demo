# KodeKarma homepage — static preview

Homepage-only, static copy of the AI-era redesign from `learnwithchirag` (branch `Ai_resign`).
No backend, no database, no secrets: safe to host anywhere.

- `src/components/AiHome/` — copied from `learnwithchirag/src/app/components/AiHome/`
- `src/components/DemoHeader.tsx` — static stand-in for the real nav (links go to kodekarma.dev)
- Internal links in `data.ts` point at https://www.kodekarma.dev

## Build & preview

```bash
npm install
npm run build      # writes the static site to ./out
npm run preview    # serves ./out at http://localhost:4000
```

## Host (pick one)

- **Netlify Drop**: open https://app.netlify.com/drop and drag the `out` folder in.
- **Vercel**: `npx vercel deploy out --prod` (first run asks you to log in / link a project).
- **Cloudflare Pages**: `npx wrangler pages deploy out`.

## Updating after homepage changes

Re-copy the folder from the main repo, re-apply the link rewrite in `data.ts` (LINKS → absolute
kodekarma.dev URLs), then `npm run build` again and re-upload `out`.
