# Mesa de revisión (reels)

Review tool for vertical reels: upload a video, comment on the exact frame, draw on the video,
comment a time range, reply, mark done, approve. Same look and keys as the agency's mesa the team was used to.

## Where it lives
- **Live:** https://mesa.strongstandard.com (also https://mesa-revision-three.vercel.app).
- `strongstandard.com/tools/mesa-revision/` in this repo only redirects there.
- **Code:** Next.js app, kept outside this repo in `D:\STRONG-STANDAR\MESA-REVISION\web` on Miguel's PC
  (the page itself is `D:\STRONG-STANDAR\MESA-REVISION\index.html`, copied in by `web/scripts/sync-html.mjs`).

## Stack
| Piece | Service |
|---|---|
| Hosting | Vercel project `mesa-revision` (team membership-9281s-projects) |
| Data (reels, comments, users) | Neon project `mesa-revision` (`old-dew-61001951`), tables `docs`, `team`, `users` |
| Videos and images | Vercel Blob store `mesa-revision-videos` (public URLs with random names), up to 2 GB per file |
| Sign-in | Google, OAuth client "Mesa de revision (web)" in GCP project `strong-standard-analytics` |
| Domain | GoDaddy DNS: `CNAME mesa → f92bd6ac0480750a.vercel-dns-016.com` |

## Access
Anyone with a `@strongstandard.com` Google account. The Google client is "Internal", so Google only lets
company accounts through, and the app checks the domain again. Exceptions: add the email to the `team`
table in Neon or to the `ADMIN_EMAILS` env var in Vercel.

## Deploy
From `web/`: `vercel deploy --prod`. Keys (Google, Neon, NextAuth) are Vercel env vars, loaded with
`web/scripts/poner-secretos.ps1`, never written in code.

## History
- v1 (2026-12-08): a Claude artifact. Retired the same day because of its 32 MB cap per video and
  because it needed a Claude account.
