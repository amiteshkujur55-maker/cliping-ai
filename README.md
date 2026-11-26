# CLIPING AI Phase 2

This is a browser-local prototype: local video upload, FFmpeg.wasm audio extraction, Whisper Tiny English transcription, transcript-heuristic moment ranking, manual review and 9:16 MP4 export.

## YouTube links
A pasted YouTube URL is opened/saved as a reference only. This app intentionally does not download arbitrary YouTube streams or bypass access controls. For your own videos, download the original via YouTube Studio, then upload that file. For another creator's content, obtain permission and an authorised source file.

## Update GitHub from Android
1. Open your `cliping-ai` repository.
2. Add file -> Upload files.
3. Upload these four files from this folder, replacing existing files.
4. Commit changes to `main`.
5. Wait for GitHub Pages to redeploy, then refresh the site.

## Limits
First load downloads FFmpeg WASM and Whisper model from public CDNs. Internet is needed. Start with 2–5 minute MP4; mobile RAM, battery and browser tab suspension can interrupt work. This is not a server-backed hybrid backend yet; it is local processing with a hybrid-ready architecture. Moment ranking is a transparent heuristic, not a trained viral predictor. Export center-crops to 9:16 but does not yet track speakers or burn captions. Never publish API keys in this public repository. Use videos you own or are authorised to edit.
