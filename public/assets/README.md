# 📂 Drop your media files here

Copy your real files into these exact paths **with these exact names**.
Until a file exists, the site shows a labelled placeholder (it won't break).

## 3D Section
| What | Put the file here |
|------|-------------------|
| Car Model (video)        | `3d/car/car.mp4`  (optional poster image: `3d/car/car-poster.jpg`) |
| Dragon Model (image 1)   | `3d/dragon/dragon-1.jpg` |
| Dragon Model (image 2)   | `3d/dragon/dragon-2.jpg` |
| Dragon Model (image 3)   | `3d/dragon/dragon-3.jpg` |
| Dragon Skeleton (1)      | `3d/dragon-skeleton/skeleton-1.jpg` |
| Dragon Skeleton (2)      | `3d/dragon-skeleton/skeleton-2.jpg` |
| Dragon Skeleton (3)      | `3d/dragon-skeleton/skeleton-3.jpg` |
| Truck Model / Mapping (1)| `3d/truck/truck-1.jpg` |
| Truck Model / Mapping (2)| `3d/truck/truck-2.jpg` |

## 2D Section
| What | Put the file here |
|------|-------------------|
| Concept Art (image)      | `2d/concept/concept.jpg` |
| Level Design (image)     | `2d/level-design/level.jpg` |
| Animation (video)        | `2d/animation/animation.mp4`  (optional poster: `2d/animation/animation-poster.jpg`) |

## Notes
- `.jpg`, `.png` and `.webp` all work — but keep the filename's base the same
  as above (e.g. if you use a PNG for the dragon, update the path in
  `src/content.js` to `dragon-1.png`).
- Big videos: compress to ~1080p MP4 (H.264) so the page loads fast.
- All captions and the order of items are controlled in **`src/content.js`**.
