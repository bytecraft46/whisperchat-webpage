# WhisperChat Landing Page

Official download and landing page for the **WhisperChat** Android application.

APK (public release): [https://github.com/bytecraft46/whisperchat-webpage/releases/download/v2.0.41/whisper-chat.apk](https://github.com/bytecraft46/whisperchat-webpage/releases/download/v2.0.41/whisper-chat.apk)

Both "Download APK" buttons link to that URL. GitHub serves release assets with
`Content-Disposition: attachment`, so clicking downloads the file directly and the
visitor never lands on a GitHub page.

To ship a new build, upload the APK to a release in this repository and update the
URL in both buttons in `index.html`.

## Project Structure

```text
├── index.html       # Main HTML markup
├── style.css        # CSS styles and responsive design
├── main.js          # Dynamic copyright year & scroll reveal animations
├── netlify.toml     # Netlify build settings
├── package.json     # Project dependencies and Vite build scripts
└── README.md        # Documentation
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
This produces optimized production assets in the `dist` folder ready to deploy to
Netlify, Vercel, or GitHub Pages.
