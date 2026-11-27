# WhisperChat Landing Page

Official download and landing page for the **WhisperChat** Android application.

Both "Download APK" buttons link to `/download`, which is served by the Netlify Edge
Function in `netlify/edge-functions/download.ts`. It streams
`whisper-chat.apk` from the private GitHub release with
`Content-Disposition: attachment`, so the file downloads directly and visitors are
never sent to a GitHub page.

### Required environment variable

Set `GITHUB_ASSET_TOKEN` in Netlify (Site configuration → Environment variables):

a fine-grained GitHub personal access token with **Contents: read** permission on
`bytecraft46/whisperchat-auth`. Without it, `/download` returns `503`.

To ship a new release, update `APK_URL` in `netlify/edge-functions/download.ts`.

## Project Structure

```text
├── index.html                 # Main HTML markup
├── style.css                  # CSS styles and responsive design
├── main.js                    # Dynamic copyright year & scroll reveal animations
├── netlify.toml               # Netlify build settings
├── netlify/edge-functions/    # /download direct APK download route
├── package.json               # Project dependencies and Vite build scripts
└── README.md                  # Documentation
```

## Getting Started

### Option 1: Zero Installation
Simply open `index.html` in any web browser.

### Option 2: Run with Vite Dev Server
```bash
npm install
npm run dev
```

### Option 3: Production Build
```bash
npm run build
```
This produces optimized production assets in the `dist` folder ready to deploy to Netlify.

Note: the `/download` route only exists on Netlify (edge function). When opening
`index.html` locally or running `npm run dev`, that button has no file to serve.
