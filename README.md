# CLIPING AI — Phase 1

A mobile-first front-end prototype for an AI video clipping workspace.

## Phase 1 features
- Responsive dashboard for Android and desktop browsers
- Create a project using a video selected from the phone
- Local video preview (the file is not uploaded to a server)
- Save project metadata in browser localStorage
- Paste and save a source URL as a reference
- Project list and delete action
- English / custom-best-moments / review workflow defaults

## Important limitations
This is the Phase 1 workspace only. It does **not** yet:
- Download or import videos from YouTube or other websites
- Transcribe speech
- Detect interesting moments
- Cut/export clips
- Generate captions or AI hooks

Those are later development phases. A URL is currently saved as a reference only. Only use videos you own or have permission to edit.

## Run locally
Open `index.html` in a modern browser. For best results, publish the files with GitHub Pages or Cloudflare Pages.

## Publish with GitHub Pages (mobile-friendly route)
1. Create a GitHub account and a new public repository named `cliping-ai`.
2. Upload `index.html`, `styles.css`, `app.js`, and this README to the repository root.
3. Open repository Settings → Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Choose `main` and `/ (root)`, then Save.
6. Wait for the published Pages URL to appear.

You can also deploy the static files using Cloudflare Pages. Do not upload private videos into the code repository.

## Privacy note
Project metadata is stored in the current browser's localStorage. The selected video is previewed using a temporary local browser URL and is not sent to a server. Clearing browser site data may remove saved projects.
