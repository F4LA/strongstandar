# Mesa de revisión de reels

**What it does:** review table for vertical reels. Someone uploads a reel; the team leaves comments pinned to the exact frame (or a frame range), draws on the frame, replies, marks comments done and approves the reel. Built to work like the agency's review table (Frame.io style), in white.

**Where it lives:**
- Live app: Claude artifact https://claude.ai/artifact/KwmaPQkPUcLm7hq7uhnb7o (slug `996a2152-8f8f-4ec2-96e7-e1e19fedc1da`).
- Launcher page: `tools/mesa-revision/index.html` → strongstandard.com/tools/mesa-revision/ (only a button that opens the artifact).
- Source: `tools/mesa-revision/src/index.html` (single HTML file). This copy does **not** run on GitHub Pages: it needs the Claude artifact runtime and shows "Abre esta mesa desde Claude" here.
- Working copy on Miguel's PC: `D:\STRONG-STANDAR\MESA-REVISION\index.html`.

**When it runs / how it's triggered:** on demand, when someone opens the artifact. Changes in comments and status show up live for everyone who has it open.

**Data in:**
- Videos: uploaded through the page (MP4 or WebM, max 32 MB). Stored as artifact assets, served at `/_blob/<id>`.
- Images attached to comments: JPG, PNG or WebP, max 8 MB, also assets.

**Data (artifact database, `db` capability):**

| Path | Fields |
|---|---|
| `reels/{id}` | `title`, `status` (`revision` / `cambios` / `aprobado`), `version`, `versions[] {v, asset, at, by}`, `open` (pending comments on the latest version), `createdAt`, `updatedAt`, `by` |
| `reels/{id}/comments/{cid}` | `t` (seconds, `null` = general), `t2` (range end or `null`), `text`, `by`, `at`, `v` (version), `done`, `edit`, `replies[] {by, text, at}`, `shapes[]` (drawings), `img` (asset id) |

Drawings (`shapes`) use coordinates from 0 to 1 over the frame: `{t:'flecha'|'caja'|'elipse', c:color, a:[x,y], b:[x,y]}` or `{t:'lapiz', c, p:[x1,y1,x2,y2,…]}`. Older comments may have `point` / `draw` instead; the page still shows them.

**Logic:**
- 30 fps is assumed for frame stepping and frame numbers.
- A new comment on a reel in `revision` moves it to `cambios`. Uploading a new version resets status to `revision`.
- Approve sets `aprobado`; removing approval sets `cambios`.
- Thumbnail strip and waveform are generated in the browser from the video (nothing stored).

**Capabilities declared:** `db`, `assets`, `user` (profile, for names and avatars), `downloads` (Download button).

**Credentials:** none in the code. Access is whoever the artifact is shared with in Claude. Only editors can upload videos and images.

**Gotchas:**
- Over 32 MB fails: export with a lower bitrate.
- Download only works inside Claude and may ask for confirmation.
- Keyboard shortcuts: Space, ← →, ⇧← ⇧→, J K L, I O, C, P, Z, F, M, R, [ ], D, H, ?.
- If the artifact is updated, copy the new `index.html` into `tools/mesa-revision/src/` in the same commit as any doc change.

**Last verified:** Dec 8, 2026
