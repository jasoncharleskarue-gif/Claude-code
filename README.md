# PROPERTYANIMATIONS

Marketing site for a property motion studio. React + Vite, Tailwind, GSAP/ScrollTrigger,
Three.js (r128), Lenis, Framer Motion. Desktop-first at 1440px, responsive down to 390px.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## Media

Every image and video on this site was generated with Higgsfield for this project.
There are no stock or placeholder assets.

All URLs live in a single manifest — `src/data/assets.js`. Nothing else references
them directly, so re-pointing the site at self-hosted files is a one-file change.

### Category pieces

Each category has a hero still and a clip generated **from that still**
(image-to-video), so the motion matches the grade, light and materials exactly.

| Category | Still (`nano_banana_pro`, 2752×1536) | Clip (`seedance_2_0`, 1920×1080, 5.03s, silent) |
|---|---|---|
| Luxury estate | `58dd3ac7-9a4e-4d86-a8a2-4ea3d1306ae5` | `13ce87b8-4827-409a-a6a6-60d9bc17ace3` — slow reveal push |
| Family residential | `e5e41883-61eb-4c55-9de2-eb439ab45874` | `726c6e03-ff05-49eb-9d45-a323b3eba2a2` — drone orbit / walk-up |
| Commercial / office | `6312ced4-b73a-4546-9952-cb08615ed5a9` | `34a7d6c2-f2ba-4521-b899-1232e8d10f82` — rising drone reveal |
| Hospitality / short-let | `5bc02928-3506-4af0-b42d-ec2e3e8289ff` | `f9339bcf-7bf8-49d0-9f5c-e3148ad9a41c` — lateral glide |

### Brand / texture plates

| Asset | Higgsfield ID | Used for |
|---|---|---|
| Rooftop motion-blur trail | `2690aa42-fdbb-43cc-95a3-31f90c9b4ab2` | Figures + footer dividers |
| Architectural line drawing | `d8aa01ab-6cb3-4683-ad62-10885b77971a` | Showreel + process backdrops |
| Soft lens flare | `b7c4958e-6275-4523-91fe-2baf2f5fda7c` | Hero + booking, screen-blended |
| Aperture/frame glyph | `90837650-cd55-43de-b4ed-29cff5a9b0ef` → bg removed `a29d8057-0c37-4431-8dba-314cb3191d58` | Favicon, nav mark, loading mark |

The glyph is the one asset bundled locally: background removed, trimmed to its
alpha bounds, recoloured to the accent and written to `public/favicon.png`, so the
favicon and loading mark never wait on a third-party request.

### The showreel

All four category clips concatenated in order — Luxury, Family, Commercial,
Hospitality — with **hard cuts, no crossfades**. Built with ffmpeg: each clip
normalised to 1920×1080/30fps, then stream-copied through the concat demuxer, so
the cut points are frame-exact. Uploaded as Higgsfield media
`658228b4-9dc5-4662-8e03-f3447a7b53c1`.

Total runtime **20.134s**, each clip **5.034s**:

| Cut | Category | Starts at | Ends at |
|---|---|---|---|
| 01 | Luxury estate | `0.000` | `5.034` |
| 02 | Family residential | `5.034` | `10.068` |
| 03 | Commercial | `10.068` | `15.102` |
| 04 | Hospitality | `15.102` | `20.134` |

These marks are exported as `REEL_TIMESTAMPS` from `src/data/assets.js`.

## The showreel section

`src/components/Showreel.jsx` is the showpiece, and it runs on **two independent
clocks** by design:

- **Scroll drives the frame.** A pinned section where the video frame snaps from a
  small framed element to full-bleed over a short scroll window (expo ease — it
  arrives rather than grows). The split headline pushes apart to the top and bottom
  edges of the viewport, and a thin accent line races to full width.
- **The video drives the cards.** The bottom-left data card switches on the video's
  own `timeupdate` event against `REEL_TIMESTAMPS`. Cards cut — no crossfade.

`video.currentTime` is only ever **read**, never assigned. Scrubbing playback from
scroll position is what makes reels stutter and drift out of sync with their
overlays, so scroll controls the frame around the footage and never the footage
itself. The video is muted, looping, autoplaying and `playsInline`.

## Form handling

The booking form has **no backend**. `handleSubmit` in `src/components/Booking.jsx`
logs the payload and resolves optimistically; the block is marked with a comment
showing exactly where to drop in a Formspree endpoint or your own `/api/enquiry`
route. Keep the `setStatus('sent')` / `setStatus('error')` calls and the UI states
keep working.

## Notes

- Fonts (Archivo, IBM Plex Mono) load from Google Fonts with a system-sans fallback.
- `prefers-reduced-motion` is respected throughout: Lenis, the pin, the count-ups,
  the tilt and the particle layer all opt out.
- Three.js only powers the ambient depth layer and is split into its own chunk so
  it stays off the critical path.
