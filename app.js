"use strict";

const STORAGE_DECKS = "padholite_decks_v1";
const STORAGE_PREFS = "padholite_prefs_v1";

const DEFAULT_DECKS = [
  {
    id: "web-basics",
    name: "Web Basics (1st Year)",
    cards: [
      {
        id: "wb-1",
        term: "What is HTML?",
        meaning: "HyperText Markup Language defines the structure and content of a webpage using elements like headings, paragraphs, and buttons.",
        bridge: "HTML webpage ka skeleton (dhancha) hota hai — jaise ghar ki deewarein aur darwaze.",
        mastered: false
      },
      {
        id: "wb-2",
        term: "CSS Box Model",
        meaning: "Every HTML element is a rectangular box made of Content, Padding (inner space), Border, and Margin (outer space).",
        bridge: "Photo frame ki tarah samjho: photo = content, andar ka gap = padding, frame = border, bahar ki jagah = margin.",
        mastered: false
      },
      {
        id: "wb-3",
        term: "JavaScript DOM",
        meaning: "The Document Object Model represents HTML elements as a tree of objects so JavaScript can read, change, add, or remove page content dynamically.",
        bridge: "DOM browser ka map hai jisse JS kisi bhi button ya text ko pakad kar live badal sakti hai.",
        mastered: false
      },
      {
        id: "wb-4",
        term: "localStorage",
        meaning: "A built-in browser storage (~5 MB) that saves key-value strings locally on the device even after refreshing or closing the tab.",
        bridge: "Browser ki pocket diary jisme data bina internet aur bina database ke save rehta hai.",
        mastered: false
      }
    ]
  },
  {
    id: "biotech-science",
    name: "Biotech & Life Science",
    cards: [
      {
        id: "bt-1",
        term: "Enzyme Catalysis",
        meaning: "Enzymes are biological catalysts (usually proteins) that speed up chemical reactions by lowering activation energy without being consumed.",
        bridge: "Enzyme ek fast helper ki tarah hai jo body ke reactions ko tezi se karwata hai aur khud khatam nahi hota.",
        mastered: false
      },
      {
        id: "bt-2",
        term: "PCR (Polymerase Chain Reaction)",
        meaning: "A lab technique that makes millions of copies of a specific DNA segment using repeated cycles of denaturation, annealing, and extension.",
        bridge: "DNA ki ek chhoti copy se lakho photocopies banane wali molecular machine.",
        mastered: false
      },
      {
        id: "bt-3",
        term: "DNA vs RNA",
        meaning: "DNA is double-stranded with deoxyribose sugar and stores genetic code; RNA is usually single-stranded with ribose sugar and helps build proteins.",
        bridge: "DNA master blueprint book hai, aur RNA uska working message jo cell mein kaam karwata hai.",
        mastered: false
      },
      {
        id: "bt-4",
        term: "Osmosis",
        meaning: "Movement of water molecules across a semi-permeable membrane from a region of higher water concentration to lower water concentration.",
        bridge: "Paani ka patli jhilli (membrane) ke paar kam namak/sugar se zyada gaadhe solution ki taraf jaana.",
        mastered: false
      }
    ]
  },
  {
    id: "study-skills",
    name: "Smart Study & Digital Skills",
    cards: [
      {
        id: "ss-1",
        term: "Active Recall",
        meaning: "Testing yourself on a concept from memory (like flashcards or quizzes) instead of passively re-reading notes.",
        bridge: "Sirf baar-baar padhne ke bajaye khud se sawal pooch ke yaad karna — exam ke liye sabse fast tarika.",
        mastered: false
      },
      {
        id: "ss-2",
        term: "20-20-20 Eye Rule",
        meaning: "Every 20 minutes of screen work, look at an object at least 20 feet away for 20 seconds to relax eye strain.",
        bridge: "Har 20 minute laptop dekhne ke baad 20 second door khidki ke bahar dekho taaki aankhein na thakein.",
        mastered: false
      },
      {
        id: "ss-3",
        term: "Phishing Attack",
        meaning: "A cyber scam where fake emails, messages, or websites trick users into revealing passwords, OTPs, or bank details.",
        bridge: "Nakli link bhej kar password ya OTP churane ka jaal — hamesha URL check karke hi login karein.",
        mastered: false
      }
    ]
  }
];

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_DECKS));
}

function loadDecks() {
  try {
    const raw = localStorage.getItem(STORAGE_DECKS);
    if (!raw) return cloneDefaults();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : cloneDefaults();
  } catch {
    return cloneDefaults();
  }
}

function loadPrefs() {
  const defaults = { dyslexia: false, contrast: false, fontSize: 17, bridge: true };
  try {
    const raw = localStorage.getItem(STORAGE_PREFS);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

const state = {
  decks: loadDecks(),
  prefs: loadPrefs(),
  activeDeckId: null,
  cardIndex: 0,
  flipped: false,
  mode: "study",
  quizScore: 0,
  quizAttempts: 0,
  quizCurrent: null,
  quizAnswered: false
};
state.activeDeckId = state.decks[0].id;

const el = {
  deckList: document.getElementById("deck-list"),
  activeDeckTitle: document.getElementById("active-deck-title"),
  statMastered: document.getElementById("stat-mastered"),
  statTotal: document.getElementById("stat-total"),
  progressFill: document.getElementById("progress-fill"),
  progressText: document.getElementById("progress-text"),
  cardCounter: document.getElementById("card-counter"),
  cardStatusTag: document.getElementById("card-status-tag"),
  flashcard: document.getElementById("flashcard"),
  cardFront: document.getElementById("card-front"),
  cardBack: document.getElementById("card-back"),
  frontTerm: document.getElementById("front-term"),
  backMeaning: document.getElementById("back-meaning"),
  bridgeBox: document.getElementById("bridge-box"),
  backBridge: document.getElementById("back-bridge"),
  masterBtn: document.getElementById("master-btn"),
  toggleDyslexia: document.getElementById("toggle-dyslexia"),
  toggleContrast: document.getElementById("toggle-contrast"),
  toggleBridge: document.getElementById("toggle-bridge"),
  fontRange: document.getElementById("font-size-range"),
  tabStudy: document.getElementById("tab-study"),
  tabQuiz: document.getElementById("tab-quiz"),
  tabAdd: document.getElementById("tab-add"),
  viewStudy: document.getElementById("view-study"),
  viewQuiz: document.getElementById("view-quiz"),
  viewAdd: document.getElementById("view-add"),
  quizScore: document.getElementById("quiz-score"),
  quizQuestion: document.getElementById("quiz-question"),
  quizOptions: document.getElementById("quiz-options"),
  quizFeedback: document.getElementById("quiz-feedback"),
  addForm: document.getElementById("add-card-form"),
  inputDeck: document.getElementById("input-deck"),
  inputTerm: document.getElementById("input-term"),
  inputMeaning: document.getElementById("input-meaning"),
  inputBridge: document.getElementById("input-bridge"),
  formMsg: document.getElementById("form-msg"),
  shareStatus: document.getElementById("share-status"),
  importInput: document.getElementById("import-input")
};

function getActiveDeck() {
  return state.decks.find((d) => d.id === state.activeDeckId) || state.decks[0];
}

function saveDecks() {
  localStorage.setItem(STORAGE_DECKS, JSON.stringify(state.decks));
}

function savePrefs() {
  localStorage.setItem(STORAGE_PREFS, JSON.stringify(state.prefs));
}

function applyPrefs() {
  document.body.dataset.dyslexia = String(state.prefs.dyslexia);
  document.body.dataset.theme = state.prefs.contrast ? "contrast" : "light";
  document.documentElement.style.setProperty("--base-size", `${state.prefs.fontSize}px`);

  el.toggleDyslexia.setAttribute("aria-pressed", String(state.prefs.dyslexia));
  el.toggleDyslexia.classList.toggle("active", state.prefs.dyslexia);

  el.toggleContrast.setAttribute("aria-pressed", String(state.prefs.contrast));
  el.toggleContrast.classList.toggle("active", state.prefs.contrast);

  el.toggleBridge.setAttribute("aria-pressed", String(state.prefs.bridge));
  el.toggleBridge.classList.toggle("active", state.prefs.bridge);
  el.toggleBridge.textContent = `Simple Bridge: ${state.prefs.bridge ? "ON" : "OFF"}`;

  el.fontRange.value = String(state.prefs.fontSize);
  el.bridgeBox.classList.toggle("hidden", !state.prefs.bridge);
}

function renderSidebar() {
  const activeDeck = getActiveDeck();
  el.deckList.innerHTML = "";

  state.decks.forEach((deck) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "deck-item" + (deck.id === activeDeck.id ? " active" : "");

    const nameSpan = document.createElement("span");
    nameSpan.textContent = deck.name;

    const countSpan = document.createElement("span");
    countSpan.className = "muted small";
    countSpan.textContent = `${deck.cards.length}`;

    btn.append(nameSpan, countSpan);
    btn.addEventListener("click", () => {
      state.activeDeckId = deck.id;
      state.cardIndex = 0;
      state.flipped = false;
      renderAll();
      if (state.mode === "quiz") loadQuizQuestion();
    });
    el.deckList.appendChild(btn);
  });

  const total = activeDeck.cards.length;
  const mastered = activeDeck.cards.filter((c) => c.mastered).length;
  const pct = total === 0 ? 0 : Math.round((mastered / total) * 100);

  el.activeDeckTitle.textContent = activeDeck.name;
  el.statMastered.textContent = String(mastered);
  el.statTotal.textContent = String(total);
  el.progressFill.style.width = `${pct}%`;
  el.progressText.textContent = `${pct}% mastered in active deck`;
}

function renderCard() {
  const deck = getActiveDeck();
  if (deck.cards.length === 0) {
    el.cardCounter.textContent = "0 cards";
    el.cardStatusTag.textContent = "Empty";
    el.frontTerm.textContent = "No cards in this deck yet. Click '+ Add Card' to create one!";
    el.cardFront.classList.remove("hidden");
    el.cardBack.classList.add("hidden");
    return;
  }

  if (state.cardIndex >= deck.cards.length) state.cardIndex = deck.cards.length - 1;
  if (state.cardIndex < 0) state.cardIndex = 0;

  const card = deck.cards[state.cardIndex];
  el.cardCounter.textContent = `Card ${state.cardIndex + 1} of ${deck.cards.length}`;
  el.cardStatusTag.textContent = card.mastered ? "Mastered ✓" : "Learning";
  el.masterBtn.textContent = card.mastered ? "Mark Unread" : "Got It ✓";

  el.frontTerm.textContent = card.term;
  el.backMeaning.textContent = card.meaning;
  el.backBridge.textContent = card.bridge || "Add a simple everyday example in '+ Add Card'!";

  el.cardFront.classList.toggle("hidden", state.flipped);
  el.cardBack.classList.toggle("hidden", !state.flipped);
}

function renderAll() {
  applyPrefs();
  renderSidebar();
  renderCard();
}

function setMode(mode) {
  state.mode = mode;
  el.viewStudy.classList.toggle("hidden", mode !== "study");
  el.viewQuiz.classList.toggle("hidden", mode !== "quiz");
  el.viewAdd.classList.toggle("hidden", mode !== "add");

  el.tabStudy.classList.toggle("active", mode === "study");
  el.tabQuiz.classList.toggle("active", mode === "quiz");
  el.tabAdd.classList.toggle("active", mode === "add");

  el.tabStudy.setAttribute("aria-selected", String(mode === "study"));
  el.tabQuiz.setAttribute("aria-selected", String(mode === "quiz"));
  el.tabAdd.setAttribute("aria-selected", String(mode === "add"));

  if (mode === "quiz") loadQuizQuestion();
  if (mode === "add") el.inputDeck.value = getActiveDeck().name;
}

function flipCard() {
  if (getActiveDeck().cards.length === 0) return;
  state.flipped = !state.flipped;
  renderCard();
}

function moveCard(delta) {
  const len = getActiveDeck().cards.length;
  if (len === 0) return;
  state.cardIndex = (state.cardIndex + delta + len) % len;
  state.flipped = false;
  renderCard();
}

function speakText(text) {
  if (!("speechSynthesis" in window) || !text) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

function speakActiveCard() {
  const deck = getActiveDeck();
  if (deck.cards.length === 0) return;
  const card = deck.cards[state.cardIndex];
  const text = state.flipped
    ? `${card.meaning}${state.prefs.bridge && card.bridge ? ". Simple tip: " + card.bridge : ""}`
    : card.term;
  speakText(text);
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadQuizQuestion() {
  const deck = getActiveDeck();
  const allCards = state.decks.flatMap((d) => d.cards);
  el.quizOptions.innerHTML = "";
  el.quizFeedback.textContent = "";
  state.quizAnswered = false;

  if (deck.cards.length === 0 || allCards.length < 2) {
    el.quizQuestion.textContent = "Add at least 2 cards to start Active Recall Quiz!";
    return;
  }

  const target = deck.cards[Math.floor(Math.random() * deck.cards.length)];
  const distractors = shuffle(allCards.filter((c) => c.id !== target.id)).slice(0, 3);
  const options = shuffle([target, ...distractors]);

  state.quizCurrent = target;
  el.quizQuestion.textContent = `Which explanation matches: "${target.term}"?`;
  el.quizScore.textContent = `Score: ${state.quizScore} / ${state.quizAttempts}`;

  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-opt";
    btn.textContent = opt.meaning;
    btn.addEventListener("click", () => handleQuizAnswer(btn, opt.id === target.id));
    el.quizOptions.appendChild(btn);
  });
}

function handleQuizAnswer(clickedBtn, isCorrect) {
  if (state.quizAnswered) return;
  state.quizAnswered = true;
  state.quizAttempts++;

  if (isCorrect) {
    state.quizScore++;
    clickedBtn.classList.add("correct");
    el.quizFeedback.textContent = "Correct! Great recall.";
  } else {
    clickedBtn.classList.add("wrong");
    el.quizFeedback.textContent = `Not quite — Correct answer: "${state.quizCurrent.meaning}"`;
    Array.from(el.quizOptions.children).forEach((b) => {
      if (b.textContent === state.quizCurrent.meaning) b.classList.add("correct");
    });
  }
  el.quizScore.textContent = `Score: ${state.quizScore} / ${state.quizAttempts}`;
}

function exportActiveDeck() {
  const deck = getActiveDeck();
  const payload = JSON.stringify(deck, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${deck.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
  a.click();
  URL.revokeObjectURL(url);
  el.shareStatus.textContent = `Exported "${deck.name}" (~${Math.max(1, Math.round(payload.length / 1024))} KB).`;
}

function importDeckFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      if (!data || typeof data.name !== "string" || !Array.isArray(data.cards)) {
        throw new Error("Invalid format");
      }
      const cleanCards = data.cards
        .filter((c) => c && typeof c.term === "string" && typeof c.meaning === "string")
        .map((c, idx) => ({
          id: `imp-${Date.now()}-${idx}`,
          term: c.term.trim(),
          meaning: c.meaning.trim(),
          bridge: typeof c.bridge === "string" ? c.bridge.trim() : "",
          mastered: Boolean(c.mastered)
        }));
      if (cleanCards.length === 0) throw new Error("No valid cards");

      const newDeck = {
        id: `deck-${Date.now()}`,
        name: data.name.trim() || "Imported Deck",
        cards: cleanCards
      };
      state.decks.push(newDeck);
      state.activeDeckId = newDeck.id;
      state.cardIndex = 0;
      state.flipped = false;
      saveDecks();
      renderAll();
      el.shareStatus.textContent = `Imported "${newDeck.name}" (${cleanCards.length} cards).`;
    } catch {
      el.shareStatus.textContent = "Could not import file — please select a valid PadhoLite JSON deck.";
    }
  };
  reader.readAsText(file);
}

// Event bindings
el.flashcard.addEventListener("click", flipCard);
document.getElementById("flip-btn").addEventListener("click", flipCard);
document.getElementById("prev-btn").addEventListener("click", () => moveCard(-1));
document.getElementById("next-btn").addEventListener("click", () => moveCard(1));
document.getElementById("speak-btn").addEventListener("click", speakActiveCard);

el.masterBtn.addEventListener("click", () => {
  const deck = getActiveDeck();
  if (deck.cards.length === 0) return;
  const card = deck.cards[state.cardIndex];
  card.mastered = !card.mastered;
  saveDecks();
  renderAll();
});

document.getElementById("delete-card-btn").addEventListener("click", () => {
  const deck = getActiveDeck();
  if (deck.cards.length === 0) return;
  deck.cards.splice(state.cardIndex, 1);
  if (state.cardIndex >= deck.cards.length) state.cardIndex = Math.max(0, deck.cards.length - 1);
  state.flipped = false;
  saveDecks();
  renderAll();
});

el.toggleDyslexia.addEventListener("click", () => {
  state.prefs.dyslexia = !state.prefs.dyslexia;
  savePrefs();
  applyPrefs();
});

el.toggleContrast.addEventListener("click", () => {
  state.prefs.contrast = !state.prefs.contrast;
  savePrefs();
  applyPrefs();
});

el.toggleBridge.addEventListener("click", () => {
  state.prefs.bridge = !state.prefs.bridge;
  savePrefs();
  applyPrefs();
});

el.fontRange.addEventListener("input", (e) => {
  state.prefs.fontSize = Number(e.target.value);
  savePrefs();
  applyPrefs();
});

el.tabStudy.addEventListener("click", () => setMode("study"));
el.tabQuiz.addEventListener("click", () => setMode("quiz"));
el.tabAdd.addEventListener("click", () => setMode("add"));

document.getElementById("quiz-next-btn").addEventListener("click", loadQuizQuestion);
document.getElementById("quiz-speak-btn").addEventListener("click", () => {
  if (state.quizCurrent) speakText(`Which explanation matches: ${state.quizCurrent.term}?`);
});

document.getElementById("export-btn").addEventListener("click", exportActiveDeck);
el.importInput.addEventListener("change", (e) => {
  importDeckFile(e.target.files[0]);
  e.target.value = "";
});

el.addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const deckName = el.inputDeck.value.trim();
  const term = el.inputTerm.value.trim();
  const meaning = el.inputMeaning.value.trim();
  const bridge = el.inputBridge.value.trim();

  if (!deckName || !term || !meaning) {
    el.formMsg.textContent = "Please fill in Deck Name, Concept, and Explanation.";
    return;
  }

  let targetDeck = state.decks.find((d) => d.name.toLowerCase() === deckName.toLowerCase());
  if (!targetDeck) {
    targetDeck = { id: `deck-${Date.now()}`, name: deckName, cards: [] };
    state.decks.push(targetDeck);
  }

  targetDeck.cards.push({
    id: `card-${Date.now()}`,
    term,
    meaning,
    bridge,
    mastered: false
  });

  state.activeDeckId = targetDeck.id;
  state.cardIndex = targetDeck.cards.length - 1;
  state.flipped = false;
  saveDecks();
  renderAll();

  el.inputTerm.value = "";
  el.inputMeaning.value = "";
  el.inputBridge.value = "";
  el.formMsg.textContent = `Saved card to "${targetDeck.name}" offline!`;
});

document.addEventListener("keydown", (e) => {
  const tag = document.activeElement ? document.activeElement.tagName : "";
  if (tag === "INPUT" || tag === "TEXTAREA" || state.mode !== "study") return;

  if (e.code === "Space") {
    e.preventDefault();
    flipCard();
  } else if (e.code === "ArrowRight") {
    moveCard(1);
  } else if (e.code === "ArrowLeft") {
    moveCard(-1);
  } else if (e.key.toLowerCase() === "r") {
    speakActiveCard();
  }
});

renderAll();
