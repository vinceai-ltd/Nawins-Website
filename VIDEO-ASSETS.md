# Licensed Video Assets Inventory — Nawins Education

All video assets integrated into the Nawins Education website are sourced from **Mixkit** (`https://mixkit.co/free-stock-video/`) under the **Mixkit Stock Video Free License** (`https://mixkit.co/license/#sfxFree`), which permits commercial use worldwide, royalty-free, with no attribution required and no third-party watermarks.

- **Download & Processing Date**: 2026-12-22
- **Attribution Required**: None (Mixkit Stock Video Free License)
- **Processing Tool**: FFmpeg (`libx264`, `yuv420p`, `-movflags +faststart`, audio stripped `-an`, colour-matched)

## 1. Homepage Cinematic Hero Sequence (25s Seamless Loop)

Combined from 5 real university, campus, lecture, library, and graduation clips (5 seconds each):

| Sequence | Theme | Source URL | Creator / Platform | Licence | Original Size |
|---|---|---|---|---|---|
| 00–05s | Students walking in a university | https://mixkit.co/free-stock-video/students-walking-in-a-university-4519/ | Mixkit | Mixkit Stock Video Free License | 57.47 MB (1080p) |
| 05–10s | Students walking on a university campus | https://mixkit.co/free-stock-video/students-walking-on-a-university-campus-4503/ | Mixkit | Mixkit Stock Video Free License | 33.52 MB (1080p) |
| 10–15s | University lecture hall | https://mixkit.co/free-stock-video/medical-lecture-at-a-university-27729/ | Mixkit | Mixkit Stock Video Free License | 8.69 MB (1080p) |
| 15–20s | University library study corridor | https://mixkit.co/free-stock-video/walking-down-a-library-corridor-with-tables-and-bookcases-21589/ | Mixkit | Mixkit Stock Video Free License | 54.65 MB (1080p) |
| 20–25s | Student in graduation cap and gown | https://mixkit.co/free-stock-video/young-student-posing-in-graduation-cap-and-gown-49460/ | Mixkit | Mixkit Stock Video Free License | 3.80 MB (720p) |

### Optimised Hero Outputs

- `client/public/media/videos/hero-campus-desktop.mp4` — 1280×720 H.264, 30fps, 25s, **4.3 MB**
- `client/public/media/videos/hero-campus-mobile.mp4` — 854×480 H.264, 24fps, 25s, **1.2 MB**
- `client/public/media/posters/hero-campus-poster.webp` — 1280×720 WebP poster, **51 KB**

## 2. University & Destination Showcase Assets

| Destination | Asset Type | Source URL | Creator / Platform | Licence | Local File (Optimised Size) |
|---|---|---|---|---|---|
| United Kingdom | Location-verified video (London) | https://mixkit.co/free-stock-video/tower-bridge-in-london-during-sunset-4457/ | Mixkit | Mixkit Stock Video Free License | `client/public/media/videos/dest-uk.mp4` (**1.0 MB**) + `dest-uk.webp` (**39 KB**) |
| Canada | Location-verified video (Toronto) | https://mixkit.co/free-stock-video/time-lapse-of-the-toronto-skyline-11010/ | Mixkit | Mixkit Stock Video Free License | `client/public/media/videos/dest-canada.mp4` (**1.7 MB**) + `dest-canada.webp` (**24 KB**) |
| Australia | Location-verified video (Brisbane) | https://mixkit.co/free-stock-video/time-lapse-of-the-brisbane-skyline-10984/ | Mixkit | Mixkit Stock Video Free License | `client/public/media/videos/dest-australia.mp4` (**1.1 MB**) + `dest-australia.webp` (**41 KB**) |
| Germany | Location-verified video (Berlin) | https://mixkit.co/free-stock-video/river-through-the-city-of-berlin-30427/ | Mixkit | Mixkit Stock Video Free License | `client/public/media/videos/dest-germany.mp4` (**702 KB**) + `dest-germany.webp` (**55 KB**) |
| New Zealand | Verified licensed campus/city photograph | Unsplash (`photo-1507699622108-4be3abd695ad`) | Unsplash | Unsplash License | Linked destination card |
| USA | Verified licensed campus/city photograph | Unsplash (`photo-1485738422979-f5c462d49f74`) | Unsplash | Unsplash License | Linked destination card |

*Note: Per editorial policy, New Zealand and USA use verified licensed photographs with destination links rather than mislabelling footage from another country.*
