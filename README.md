# Tarandeep Kaur — Portfolio

A responsive, single-page portfolio built with semantic HTML, CSS, and vanilla JavaScript. No build step or backend is required.

## Run locally

From this directory, run:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Structure

- `index.html` — page structure and content sections.
- `styles.css` — layout, visual system, responsive rules, motion, and reduced-motion support.
- `script.js` — component rendering, navigation, scroll reveals, and the interactive LeetCode chart.
- `data.js` — the central profile, projects, skills, and dated LeetCode snapshot.
- `assets/portrait.jpg` — optimized browser-ready copy of Tarandeep's supplied photograph.
- `assets/codebaseiq-screen.png`, `assets/seat-booking-screen.png`, and `assets/insight-cxr-sample.png` — project screenshots supplied for this portfolio.
- `assets/leetcode-activity.png` — crop from the supplied LeetCode screenshot.
- `assets/Tarandeep-Kaur-Resume.pdf` — downloadable résumé with the personal phone number omitted.

## Updating the portfolio

Edit `data.js` to update skill categories, project descriptions and links, or LeetCode figures. The LeetCode values are a historical snapshot from 25 December 2026, not live profile data. Replace the matching files in `assets/` to update the portrait, activity image, or downloadable résumé. Keep the résumé phone number omitted unless Tarandeep chooses to publish it.

Project descriptions, technologies, and results are based on the supplied résumé. The GitHub links shown for each project are the links embedded in that résumé.
