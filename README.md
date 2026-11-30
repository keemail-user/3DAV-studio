# 3DAV Studio

**3D Audio Visual** — a browser-based audio workspace and the home of the `.3dav` audio container.

## Current preview
- Load local MP3, WAV, FLAC, and OGG files.
- Explore a live, perspective-projected 3D particle field driven by audio frequencies.
- Rotate the view by dragging and zoom with the mouse wheel.
- Capture microphone audio or shared desktop/tab audio (browser permissions required).
- Export audio and metadata in the initial `.3dav` v1 container.

## Deploy on Cloudflare Pages
This is a static site: no build command and no framework preset are required. Connect this GitHub repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select this repository, use `main` as the production branch, leave the build command empty, and set the build output directory to `/`.

## Notes
- Audio processing is local to the browser; no audio is uploaded.
- Desktop capture availability depends on browser and operating-system permissions.
- The current preview writes the first `.3dav` container version. Reading/importing `.3dav` files and richer 3D scene tools are planned next.
