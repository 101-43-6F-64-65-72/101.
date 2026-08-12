# StudentCenter assets

Only verified project assets are registered. Each asset must be added to `index.ts` with
title, description, category, alt text, source/context, and optional caption before it
appears in the gallery.

## Drop-in workflow

1. Place the real file under `site/public/projects/studentcenter/` (any category folder
   mirrors the public path, e.g. `public/projects/studentcenter/screenshots/admin.png`).
2. Register it in `index.ts` with `src: "/projects/studentcenter/screenshots/admin.png"`.
3. Supported formats: PNG, JPG/JPEG, WebP (rendered with `next/image`).

The gallery component reads from `studentCenterAssets` only, so no gallery code changes
are needed when adding or removing assets.
