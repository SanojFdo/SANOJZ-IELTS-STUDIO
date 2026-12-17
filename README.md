# Sanojz IELTS Studio

A complete, beginner-friendly, multi-page **IELTS Mastery & Teaching Portal** built purely with **HTML, CSS, Tailwind CSS (CDN), and Vanilla JavaScript** — zero Node.js, zero build tools required.

## Quick Start

1. Open `index.html` (or `access.html`) directly in Chrome/Edge/Firefox, **or** serve the folder with any static server (e.g., VS Code Live Server, Netlify, GitHub Pages, Cloudflare Pages).
2. Enter your **Default Private Key**:
   ```
   SANOJZ-IELTS-2026
   ```

## How to Change Your Private Access Key

1. Open `access.html` in your browser.
2. Expand **"Change / Generate Your Own Private Key Hash"** at the bottom of the login card.
3. Type your new secret key and click **Generate Hash**.
4. Copy the generated `PRIVATE_KEY_HASH` line into `assets/js/config.js`.

> **Security Note:** Because this site is 100% static HTML/CSS/JS with no Node.js backend, the Private Key gate provides client-side access gating suitable for personal/private studio links. If you deploy publicly and need server-enforced authentication later, add host-level password protection (e.g. Cloudflare Access or Netlify Password Protection) on top.

## Pages Included

- `access.html` — Private Access Key gate + SHA-256 hash generator
- `index.html` — Studio Dashboard, 4-Skill Matrix, Beginner 5-Step Roadmap & Overall Band Calculator
- `reading.html` — Reading Approach, Time Management & all 11 Reading Question Types (including Matching Headings, TFNG, YNNG, MCQ, Matching Information, etc.)
- `writing.html` — Writing Approach, Task 1 (Academic & GT) + Task 2 Essays (15 types) + Live Essay Practice Pad & Timer
- `listening.html` — Listening Approach, Parts 1–4 Question Types + Interactive Audio Studio & Local MP3 Player
- `speaking.html` — Speaking Parts 1–3, Cue Card 1m/2m Timers & Browser Voice Recorder
- `daily-quiz.html` — Daily Challenge Quiz, Beginner Filter & Streak Tracker
- `resources.html` — Printable/Downloadable PDF Cheat Sheets, Video Theater, Audio Studio & Instructor Custom Links
