# Eshwari & Akhilan – Wedding Invitation (React + Vite)

## Run it
```bash
npm install
npm run dev        # development server (http://localhost:5173)
npm run build      # production build -> dist/
npm run preview    # preview the production build
```
The `dist/` folder can be uploaded to any static host (Netlify, Vercel, GitHub Pages, etc.).

## Where things are
| What | Where |
|---|---|
| Names, parents, date, venue, event list | `src/config.js` |
| Gallery photos | `src/assets/photo-1…7.jpg` + `src/photos.js` |
| Events background (Shubh Vivah image, watermark removed) | `src/assets/bg-events.jpg` |
| Other backgrounds | `src/assets/bg-*.jpg` |
| Music | `src/assets/music.mp3` |
| All styling | `src/styles.css` |
| Sections | `src/components/` (Blessing, DateToRemember, Moments, Events, Countdown …) |

Note: the countdown, calendar links and Blessing text use the 12 Dec 2026 date from `src/config.js` and a few fixed strings in `Countdown.jsx` / `Blessing.jsx` – update those too if the date changes.
