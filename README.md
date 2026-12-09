# For Sonam — Anniversary Website

A premium, mobile-first React + Vite anniversary microsite with scroll reveals, hover motion, a memory gallery, original short lyrics, and an interactive love letter.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Vite.

## Add your photos and song
Put your files in `public/media/`:
- `hero-couple.jpg`
- `photo-1.jpg`, `photo-2.jpg`, `photo-3.jpg`, `photo-4.jpg`
- optional `our-song.mp3`

The site includes graceful placeholders until you add photos. To add a video, place an MP4 in `public/media/` and add a native `<video controls playsInline>` element in `src/App.jsx`.

### Enable the song
In `src/App.jsx`, the Play button is currently a visual interaction. For real playback, add this inside the song card:
```jsx
<audio id="our-song" src="/media/our-song.mp3" loop />
```
Then replace the play button handler with:
```jsx
const audio = document.getElementById('our-song');
if (playing) audio.pause(); else audio.play();
setPlaying(!playing);
```
Use `muted` state to set `audio.muted = muted`.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, click **Add New → Project** and import the repository.
3. Framework preset: **Vite** (usually detected automatically).
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click Deploy.

No environment variables or backend required.

## Personalise before sharing
- Replace the media placeholders with your photos.
- Edit the letter in `src/App.jsx` if you want to add a personal memory or inside joke.
- The anniversary date in the hero navigation is set to 10 Dec 2025 as the wedding date example; update it if needed. The finale is set to 10 Dec 2026.


## Background music autoplay
Place your MP3 at `public/media/our-song.mp3`. The site attempts to start it automatically when the page opens. **Important:** Chrome, Safari, and most mobile browsers block autoplay with sound until the visitor taps the page. If autoplay is blocked, a floating **“Tap to play our song”** button appears; one tap starts the background music. The in-page music controls can pause or mute it.


## Latest premium updates
- Navigation brand now reads **Sonam & Shivam**.
- The wedding film uses `/media/wedding-video-poster.jpg` as its poster. Replace this file with your final custom thumbnail if you have a different local thumbnail.
- Six “A Thousand Reasons” cards now have distinct soft romantic watermark icons.
- Background music attempts audible autoplay. If the browser blocks sound, it starts muted where allowed and unlocks audio on the visitor's first tap/click/key press. A persistent Pause/Play control is available.

## Required media files
Keep your existing files in `public/media/` when copying these updates:
- `wedding-video.mp4`
- `our-song.mp3`
- `photo-1.jpg` through `photo-4.jpg`
- Any other memory videos/photos used by your current project.

Browsers do not permit websites to force audible autoplay for every first-time visitor. This implementation attempts it, then uses the first user interaction to enable sound without showing a separate “Tap to Play” start button.
