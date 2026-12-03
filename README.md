# PadhoLite — Offline-First, Bilingual & Accessible Learning Companion

**Live Demo:** https://harshbhardwaj27092005-del.github.io/padholite/

PadhoLite is a zero-dependency Progressive Web App (PWA) built with pure HTML, CSS, and JavaScript so first-year students can study anytime—even in airplane mode or on slow mobile data.

---

## Problem Statement
Many students face everyday barriers while studying online:
- **Connectivity & Cost:** Heavy video apps and cloud platforms fail when mobile data or Wi-Fi recharge runs out.
- **Language Barrier:** Dense English textbooks can slow down comprehension for students transitioning from Hindi-medium schooling.
- **Accessibility:** Small fonts, harsh contrast, and text-only notes create friction for low-vision, dyslexic, and auditory learners.

---

## Features
- **True Offline PWA:** Installs on mobile or desktop and runs 100% offline using a cache-first Service Worker (`sw.js`) and `manifest.json`.
- **Bilingual (EN / हिंदी) Mode:** Instant header toggle switches all UI labels, study decks, flashcards, quizzes, and speech output between English and Hindi (`en-US` / `hi-IN`).
- **30 Built-In Bilingual Flashcards (3 Decks × 10 Cards):**
  1. *Web Basics (1st Year)*
  2. *Biotech & Life Science*
  3. *Smart Study & Digital Skills*
- **Accessibility Controls:**
  - **Easy-Read Mode:** Warm cream background, wider letter spacing, and taller line height.
  - **High Contrast Mode:** Dark accessible palette with WCAG-friendly button/text contrast.
  - **Text Size Slider:** Adjustable `15px–22px` typography with visible focus outlines.
  - **Listen (`R`):** Offline browser speech synthesis (`hi-IN` in Hindi mode, `en-US` in English mode).
  - **Keyboard Shortcuts:** `Space` to flip, `←` / `→` to navigate, `R` to listen.
- **Simple Bridge Mode:** Toggleable everyday/Hinglish hints under each explanation.
- **Active Recall Quick Quiz:** Auto-generated multiple-choice quiz in both English and Hindi.
- **Study Engagement:** Persistent **Study Streak**, **Cards Reviewed Today** counter, and **Today's Goal (10 cards)** progress bar.
- **Low-Data Deck Sharing:** Export and import custom study decks as tiny (~2 KB) `.json` files via WhatsApp or Bluetooth.

---

## How It Works Offline
1. On your first visit over HTTPS (GitHub Pages) or `localhost`, `app.js` registers `./sw.js`.
2. During installation, `sw.js` precaches `./`, `./index.html`, `./app.js`, `./styles.css`, `./manifest.json`, and app icons inside a versioned cache (`padholite-v1`).
3. Once active, the sidebar badge updates to **"Ready for offline use"** (**"ऑफ़लाइन उपयोग के लिए तैयार"** in Hindi).
4. Every request uses a **cache-first** strategy, while your decks, language preference, accessibility settings, streak, and daily progress are saved locally in `localStorage`.

---

## How to Install as an App
- **On Android (Chrome):** Open the [live link](https://harshbhardwaj27092005-del.github.io/padholite/), tap **Install App** in the header (or browser menu **⋮ → Add to Home screen / Install app**).
- **On Desktop (Chrome / Edge):** Click the **Install App** button in the PadhoLite toolbar or the install icon in the address bar.
- **On iPhone / iPad (Safari):** Tap **Share → Add to Home Screen**.

---

## How to Run Locally
1. Clone or download this repository.
2. Because Service Workers require `http://` or `https://`, serve the folder with any static server, for example:
   ```bash
   npx serve .
   ```
   *(Or use the VS Code **Live Server** extension on `index.html`.)*
3. Open the local URL in your browser. *(Opening `index.html` directly via `file://` still works for flashcards, quiz, and `localStorage`, without Service Worker caching.)*

---

## Tech Stack (Zero Dependencies)
- **HTML5** (Semantic layout, ARIA attributes, Web App Manifest)
- **CSS3** (Custom Properties, Grid, Flexbox, Devanagari system font stack, Responsive `360px+` layout)
- **Vanilla JavaScript** (Service Worker Cache API, `localStorage`, Web Speech API `speechSynthesis`, `FileReader` / `Blob`)
- **Zero frameworks, zero build step, zero npm packages, zero external CDNs**

---

**Built by Harsh Bhardwaj**
