# PadhoLite — Offline-First & Accessible Learning Companion

An offline-first, accessible, and bilingual study flashcard & quiz web app built to remove **Connectivity, Cost, Ability, and Language** barriers for students.

## The Barrier Addressed
Many first-year college and school students face:
- **Connectivity & Cost:** Unstable or limited mobile/Wi-Fi data makes heavy video platforms and cloud study apps unusable.
- **Ability:** Small fonts, harsh contrast, and dense paragraphs create friction for low-vision, dyslexic, and auditory learners.
- **Language:** Pure academic English definitions are hard to grasp quickly for students transitioning from regional-medium schooling.

## What PadhoLite Does
- **100% Offline & Lightweight (< 30 KB):** Pure HTML, CSS, and JavaScript with zero external CDNs or paid APIs. Saves all decks and progress in `localStorage`.
- **Inclusive Accessibility Controls:**
  - **Easy-Read (Dyslexia-Friendly) Mode:** Warm cream palette, wider letter spacing, and taller line height.
  - **High Contrast Mode & Text Size Slider:** Adjustable `15px–22px` typography and accessible keyboard focus outlines.
  - **Offline Audio Read-Aloud:** Uses browser-native Web Speech API (`speechSynthesis`) so learners can listen to cards (`R` shortcut).
  - **Keyboard Navigation:** `Space` to flip, `←`/`→` to move cards, `R` to listen.
- **Simple Bridge Mode (Bilingual Support):** Pairs concise academic definitions with simple everyday/Hinglish explanations.
- **Active Recall Quiz & Progress Tracking:** Auto-generates multiple-choice questions from any deck and tracks mastery percentage.
- **Low-Data Deck Sharing:** Export and import study decks as tiny (~2 KB) `.json` files via WhatsApp or Bluetooth.

## Run Locally (Zero Internet Needed)
1. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox), **or**
2. Serve the folder locally with any static server.

## Built With & AI Disclosure
- **Tech Stack:** HTML5, CSS3 (Custom Properties, Grid, Flexbox), Vanilla JavaScript (`localStorage`, Web Speech API, FileReader/Blob API).
- **AI Disclosure:** Built with AI pair-programming assistance (Antigravity / Gemini) for rapid UI prototyping, accessibility CSS tokens, and boilerplate structuring, with project concept, starter content, and review customized for 1st-year college learners.
