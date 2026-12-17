# Sanojz IELTS Studio

A complete, beginner-friendly, multi-page **IELTS Mastery & Teaching Portal** built purely with **HTML, CSS, Tailwind CSS (CDN), and Vanilla JavaScript** — zero Node.js, zero build tools required.

## Quick Start

1. Open `index.html` (or `access.html`) directly in Chrome/Edge/Firefox, or serve the folder with any static server.
2. Enter your **Default Private Key**:
   ```
   SANOJZ-IELTS-2026
   ```

## How to Change Your Private Access Key

1. Open `access.html` in your browser and expand **"Change / Generate Your Own Private Key Hash"**.
2. Type your new secret key and click **Generate Hash**.
3. Paste the generated `PRIVATE_KEY_HASH` into `assets/js/config.js`.

## Highlights

- **Visual Explanations**: Inline SVG diagrams for Reading paragraph anatomy, TFNG decision trees, Writing trend curves, Process flows, Map compasses, Task 2 PEEL structure, Listening distractor timelines & maps, and Speaking Parts 1–3.
- **Special IELTS Writing Terms Bank**: Searchable Band 7–9 vocabulary bank on `writing.html` (trend verbs, `by` vs `to` vs `at` prepositions, proportions, map/process verbs, Task 2 academic terms, GT register switches, and common traps).
- **Daily Rotating Tasks & Quizzes (Infinite Engine)**: Built-in procedural IELTS generator (`assets/js/infinite-daily.js`) creates fresh Writing Task 1 SVG charts, Essay prompts, Speaking Cue Cards, playable Listening distractor drills, and Reading TFNG/Headings questions every single day (`YYYY-MM-DD`) forever offline, with an optional Bring-Your-Own Gemini API Key mode inside `daily-quiz.html`.
