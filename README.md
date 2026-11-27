# Eshwari & Akhilan – Wedding Invitation (React + Vite)

## Run
1. `npm install`
2. `npm run dev` (open it in a phone-width window)
3. `npm run build` creates `dist/` to upload on Netlify / Vercel / GitHub Pages

## Replace these images (`public/images/`, keep the file names)
| File | Used for |
|---|---|
| `moment1.jpg` … `moment7.jpg` | "Our Moments" album and the date-reveal photo (moment1 = close-up in ivory outfits). ~1400px tall JPG |
| `couple-walk.webp` | First tab (hero): couple walking hand in hand (transparent background) |
| `dj-bg.jpg` | DJ Night section background |
| `hero.jpg` | First tab background (unchanged) |
| `ganesha.png` | Ganpati Bappa on the invitation card (transparent PNG) |
| `haldi-bg.jpg` | Haldi section background (Pastel Haldi) |
| `haldi-logo.png` | Haldi logo at the top centre (lotus-tub couple, transparent PNG) |
| `album-bg.jpg` | "Our Moments" background (pink lotus watercolour) |

Other artwork (not couple photos): `garden.jpg`, `events-frame.jpg`, `countdown-bg.jpg`, `feather.webp`. Music: `public/music.mp3`.

## Edit details
- `src/config.js`: names, countdown target (12 Dec 2026, 5:30 PM IST), venues and map links
- `src/components/Invite.jsx`: invitation card (Ganesh, shloka, invite line)
- `src/components/Haldi.jsx`: Haldi section
- `src/components/DJ.jsx`: DJ Night section
- `src/components/Events.jsx`: event list (11 Dec and 12 Dec)
- `src/components/Countdown.jsx`: countdown, Maps sheet (Apple + Google, both venues) and Calendar (11 Dec 3 PM – 12 Dec ~10 PM IST)
- `src/styles.css`: all styles; responsive rules cover 320px phones, short screens, tablets and desktop
