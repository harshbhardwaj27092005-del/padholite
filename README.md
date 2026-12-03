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
- **True Offline PWA:** Installs on mobile or desktop and runs 100% offline using a cache-first Service Worker (`sw.js`, cache `padholite-v4`) and `manifest.json`.
- **Custom Study Decks:** Create unlimited custom decks (`+ New Deck` or inside `+ Add Card`), rename or delete any deck, and export/import single decks or all decks as JSON.
- **Notebook Flashcard UI:** Cream paper, blue ruled lines, red margin line, spiral holes, subtle doodles, and 3D page-turn flip (`prefers-reduced-motion` aware), automatically simplified in Easy-Read & High Contrast modes.
- **Pomodoro Study Timer:** Presets (`25/5`, `50/10`, and `Custom`), timestamp-accurate countdown even in background tabs, Web Audio API soft beep, browser notification, and automatic focus/break switching.
- **Focus Mode:** Full-screen distraction-free view showing only the current flashcard and Pomodoro timer (`Esc` or **Exit Focus** to return).
- **Study Tracker:** Automatically logs completed Pomodoro focus minutes per day and per subject, with Today's Minutes, Total Minutes, and a 7-day CSS bar chart.
- **Exam Countdown & Reminders:** Add, edit, and delete exams with sorted **"X days left"** cards, an in-app reminder banner for exams within 14 days, and optional browser notifications (requested only after user click; reminders appear when the app is opened or running—no server push).
- **Bilingual (EN / हिंदी) Mode:** Instant header toggle switches all UI labels, study decks, flashcards, timer/tracker/exam messages, quizzes, and speech output between English and Hindi (`en-US` / `hi-IN`).
- **30 Built-In Bilingual Flashcards (3 Decks × 10 Cards):**
  1. *Web Basics (1st Year)*
  2. *Biotech & Life Science*
  3. *Smart Study & Digital Skills*
- **Optional AI Quiz (Online Only):** Inside **Quick Quiz**, enter a topic (5–10 questions) and your own Google Gemini API key (saved only in `localStorage` on your device) to generate bilingual flashcards saved directly into a deck for offline study later. Service worker never caches or intercepts API calls.
- **Accessibility Controls:** Easy-Read mode, High Contrast mode, adjustable text size (`15px–22px`), Simple Bridge explanations, Listen (`R`) speech synthesis, and full keyboard navigation.
- **Low-Data Deck Sharing:** Export and import custom study decks as tiny (~2 KB) `.json` files via WhatsApp or Bluetooth.

---

## How It Works Offline
1. On your first visit over HTTPS (GitHub Pages) or `localhost`, `app.js` registers `./sw.js`.
2. During installation, `sw.js` precaches `./`, `./index.html`, `./app.js`, `./styles.css`, `./manifest.json`, and app icons inside a versioned cache (`padholite-v4`).
3. Once active, the sidebar badge updates to **"Ready for offline use"** (**"ऑफ़लाइन उपयोग के लिए तैयार"** in Hindi).
4. Local app requests use a **cache-first** strategy (cross-origin API requests are never intercepted), while your decks, timer stats, exams, language preference, and API key are stored locally in `localStorage`.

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
3. Open the local URL in your browser. *(Opening `index.html` directly via `file://` still works for flashcards, quiz, timer, tracker, exams, and `localStorage`, without Service Worker caching.)*

---

## Tech Stack (Zero Dependencies)
- **HTML5** (Semantic layout, ARIA attributes, Web App Manifest)
- **CSS3** (Custom Properties, Grid, Flexbox, CSS Bar Chart, Devanagari system font stack, Responsive `360px+` layout)
- **Vanilla JavaScript** (Service Worker Cache API, `localStorage`, Web Audio API, Notification API, Fullscreen API, Web Speech API, Fetch API for optional Gemini Quiz)
- **Zero frameworks, zero build step, zero npm packages, zero external CDNs**

---

**Built by Harsh Bhardwaj**
