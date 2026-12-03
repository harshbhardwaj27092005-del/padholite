"use strict";

const GEMINI_MODEL = "gemini-2.5-flash";

const STORAGE_DECKS = "padholite_decks_v1";
const STORAGE_PREFS = "padholite_prefs_v1";
const STORAGE_STATS = "padholite_stats_v1";
const STORAGE_STARTER_FLAG = "padholite_starter_v2";
const STORAGE_STUDY_LOG = "padholite_study_log_v1";
const STORAGE_EXAMS = "padholite_exams_v1";
const STORAGE_GEMINI_KEY = "padholite_gemini_key_v1";
const STORAGE_NOTIF_DAY = "padholite_exam_notif_day_v1";
const DAILY_GOAL = 10;

const I18N = {
  en: {
    skip: "Skip to main content",
    tagline: "Zero-Data · Accessible · Bilingual Study Tool",
    easyRead: "Easy-Read",
    contrast: "High Contrast",
    textLabel: "Text",
    bridgeOn: "Simple Bridge: ON",
    bridgeOff: "Simple Bridge: OFF",
    focusBtn: "Focus Mode",
    exitFocusBtn: "Exit Focus (Esc)",
    focusActiveLabel: "Focus Mode Active",
    langBtn: "EN / हिंदी",
    installBtn: "Install App",
    decksHeading: "Study Decks",
    offlineDefault: "Works 100% Offline",
    offlineReady: "Ready for offline use",
    newDeckBtn: "+ New Deck",
    newDeckPlaceholder: "e.g., Maths, Physics...",
    createBtn: "Create",
    cancelBtn: "Cancel",
    deckEmptyErr: "Please enter a deck name.",
    deckDupErr: "A deck with this name already exists.",
    renameTitle: "Rename deck",
    deleteDeckTitle: "Delete deck",
    renamePrompt: "Enter new deck name:",
    confirmDeleteDeck: (name) => `Delete "${name}" and all its cards?`,
    noDecksMsg: "No decks yet. Click '+ New Deck' to create one!",
    timerHeading: "Pomodoro Timer",
    phaseFocus: "Focus",
    phaseBreak: "Break",
    presetCustom: "Custom",
    customFocusLabel: "Focus (m)",
    customBreakLabel: "Break (m)",
    setBtn: "Set",
    startBtn: "Start",
    pauseBtn: "Pause",
    resetBtn: "Reset",
    timerFocusDone: (m) => `Focus session (${m}m) logged! Break started.`,
    timerBreakDone: "Break finished! Back to focus.",
    timerCustomSaved: (f, b) => `Custom timer set: ${f}m focus / ${b}m break.`,
    progressHeading: "Your Progress",
    masteredLabel: "Mastered",
    totalLabel: "Total Cards",
    streakLabel: "Study Streak (Days)",
    reviewedLabel: "Reviewed Today",
    progressPct: (pct) => `${pct}% mastered in active deck`,
    trackerHeading: "Study Tracker",
    minsTodayLabel: "Today's Minutes",
    minsTotalLabel: "Total Minutes",
    last7Label: "Last 7 Days (Minutes)",
    perDeckLabel: "Minutes by Subject",
    noMinutesYet: "Complete a Pomodoro session to log study minutes.",
    examsHeading: "Exam Countdown",
    notifyBtn: "Notify",
    notifyGranted: "Alerts On",
    examSubjectPh: "Subject (e.g., Maths)",
    addExamBtn: "Add Exam",
    updateExamBtn: "Update Exam",
    examMissingErr: "Enter both subject name and exam date.",
    confirmDeleteExam: (sub) => `Delete "${sub}" exam?`,
    examHonestNote: "Reminders appear when the app is opened or running. No server push.",
    daysLeft: (d) => (d === 0 ? "Today!" : d === 1 ? "Tomorrow (1 day left)" : `${d} days left`),
    pastExam: "Completed / Past",
    reminderMsg: (sub, d) =>
      d === 0
        ? `${sub} exam is today. Stay calm and focused.`
        : d === 1
          ? `${sub} exam is tomorrow. Review key concepts today.`
          : `${sub} exam in ${d} days. Plan today's revision.`,
    dismissBtn: "Dismiss",
    notifUnsupported: "Browser notifications are not supported here.",
    notifBlocked: "Notification permission blocked by browser.",
    notifEnabled: "Exam & timer notifications enabled!",
    shareHeading: "Low-Data Share",
    shareDesc: "Share or back up decks as tiny (~2 KB) JSON files over WhatsApp or Bluetooth.",
    exportBtn: "Export Deck",
    exportAllBtn: "Export All",
    importBtn: "Import Deck",
    tabStudy: "Flashcards",
    tabQuiz: "Quick Quiz",
    tabAdd: "+ Add Card",
    noDeckBadge: "No Deck",
    cardCounter: (i, total) => `Card ${i} of ${total}`,
    zeroCards: "0 cards",
    emptyTag: "Empty",
    emptyCardMsg: "No cards in this deck yet. Click '+ Add Card' to create one!",
    masteredTag: "Mastered ✓",
    learningTag: "Learning",
    frontFace: "CONCEPT (Click or press Space to reveal)",
    backFace: "EXPLANATION",
    bridgeTitle: "Simple Bridge (Easy Language):",
    bridgeFallback: "Add a simple everyday example in '+ Add Card'!",
    prevBtn: "Prev (←)",
    flipBtn: "Flip (Space)",
    nextBtn: "Next (→)",
    speakBtn: "Listen (R)",
    gotItBtn: "Got It ✓",
    markUnreadBtn: "Mark Unread",
    deleteBtn: "Delete",
    goalText: (count, goal) => `Today's goal: ${count} / ${goal} cards`,
    quizHeading: "Active Recall Quiz",
    quizScore: (s, a) => `Score: ${s} / ${a}`,
    quizNeedMore: "Add at least 2 cards in this deck to start Quick Quiz!",
    quizPrompt: (term) => `Which explanation matches: "${term}"?`,
    quizCorrect: "Correct! Great recall.",
    quizWrong: (ans) => `Not quite — Correct answer: "${ans}"`,
    quizListen: "Listen Question",
    quizNext: "Next Question →",
    aiHeading: "Generate with AI (Optional)",
    aiOnlineNote: "Optional feature, needs internet. Your key stays on your device.",
    aiKeyLabel: "Google Gemini API Key",
    aiKeyPh: "Paste your Gemini API key...",
    saveKeyBtn: "Save Key",
    clearKeyBtn: "Clear",
    aiTopicLabel: "Topic",
    aiTopicPh: "e.g., Newton's Laws, Operating Systems...",
    aiCountLabel: "Questions (5-10)",
    aiDeckLabel: "Save Generated Cards To Deck",
    aiNewTopicDeck: "+ Create new deck from topic",
    aiGenBtn: "Generate Quiz & Save Offline",
    aiGenerating: "Generating questions...",
    aiKeySaved: "API key saved locally on this device.",
    aiKeyCleared: "API key cleared from this device.",
    aiNeedKey: "Please enter and save your Gemini API key first.",
    aiNeedTopic: "Please enter a topic and choose 5 to 10 questions.",
    aiOfflineErr: "You are offline. AI Quiz needs internet, while existing decks work offline.",
    aiApiErr: (msg) => `Could not generate quiz: ${msg}`,
    aiSuccess: (count, name) => `Saved ${count} bilingual cards to "${name}" for offline study!`,
    addHeading: "Add New Study Card (Saved Offline)",
    inputDeckSelect: "Select Deck",
    createNewDeckOpt: "+ Create new deck",
    inputNewDeck: "New Deck Name",
    inputNewDeckPh: "e.g., Engineering Maths",
    inputTerm: "Concept / Question (English)",
    inputMeaning: "Clear Explanation (English)",
    inputTermHi: "Concept in Hindi (Optional)",
    inputMeaningHi: "Explanation in Hindi (Optional)",
    inputBridge: "Simple Bridge / Everyday Language (Optional)",
    saveCardBtn: "Save Card Offline",
    formMissing: "Please enter a Deck Name, Concept, and Explanation.",
    formSaved: (name) => `Saved card to "${name}" offline!`,
    noDeckExport: "No active deck to export.",
    exportedMsg: (name, kb) => `Exported "${name}" (~${kb} KB).`,
    exportedAllMsg: (count, kb) => `Exported all ${count} decks (~${kb} KB).`,
    importedMsg: (name, count) => `Imported "${name}" (${count} cards).`,
    importedMultiMsg: (count) => `Imported ${count} decks successfully.`,
    importErr: "Could not import file — please select a valid PadhoLite JSON deck.",
    footer: "Built by <strong>Harsh Bhardwaj</strong> · Runs 100% offline in browser · Zero paid APIs or heavy downloads"
  },
  hi: {
    skip: "मुख्य सामग्री पर जाएं",
    tagline: "बिना इंटरनेट · सुलभ · द्विभाषी अध्ययन ऐप",
    easyRead: "आसान पठन",
    contrast: "हाई कॉन्ट्रास्ट",
    textLabel: "फ़ॉन्ट",
    bridgeOn: "सरल उदाहरण: चालू",
    bridgeOff: "सरल उदाहरण: बंद",
    focusBtn: "फोकस मोड",
    exitFocusBtn: "फोकस बंद (Esc)",
    focusActiveLabel: "फोकस मोड चालू है",
    langBtn: "हिंदी / EN",
    installBtn: "ऐप इंस्टॉल करें",
    decksHeading: "अध्ययन डेक",
    offlineDefault: "100% ऑफ़लाइन चलता है",
    offlineReady: "ऑफ़लाइन उपयोग के लिए तैयार",
    newDeckBtn: "+ नया डेक",
    newDeckPlaceholder: "जैसे: गणित, भौतिकी...",
    createBtn: "बनाएं",
    cancelBtn: "रद्द करें",
    deckEmptyErr: "कृपया डेक का नाम लिखें।",
    deckDupErr: "इस नाम का डेक पहले से मौजूद है।",
    renameTitle: "डेक का नाम बदलें",
    deleteDeckTitle: "डेक हटाएं",
    renamePrompt: "डेक का नया नाम लिखें:",
    confirmDeleteDeck: (name) => `क्या आप "${name}" और उसके सभी कार्ड हटाना चाहते हैं?`,
    noDecksMsg: "अभी कोई डेक नहीं है। बनाने के लिए '+ नया डेक' दबाएं!",
    timerHeading: "पोमोडोरो टाइमर",
    phaseFocus: "पढ़ाई (Focus)",
    phaseBreak: "ब्रेक",
    presetCustom: "कस्टम",
    customFocusLabel: "पढ़ाई (मि.)",
    customBreakLabel: "ब्रेक (मि.)",
    setBtn: "सेट",
    startBtn: "शुरू",
    pauseBtn: "रोकें",
    resetBtn: "रीसेट",
    timerFocusDone: (m) => `पढ़ाई सत्र (${m} मि.) सेव हुआ! अब ब्रेक लें।`,
    timerBreakDone: "ब्रेक पूरा हुआ! फिर पढ़ाई शुरू।",
    timerCustomSaved: (f, b) => `कस्टम टाइमर सेट: ${f} मि. पढ़ाई / ${b} मि. ब्रेक।`,
    progressHeading: "आपकी प्रगति",
    masteredLabel: "याद किए",
    totalLabel: "कुल कार्ड",
    streakLabel: "अध्ययन स्ट्रीक (दिन)",
    reviewedLabel: "आज पढ़े गए",
    progressPct: (pct) => `इस डेक में ${pct}% याद हो गया`,
    trackerHeading: "अध्ययन ट्रैकर",
    minsTodayLabel: "आज के मिनट",
    minsTotalLabel: "कुल मिनट",
    last7Label: "पिछले 7 दिन (मिनट)",
    perDeckLabel: "विषय के अनुसार मिनट",
    noMinutesYet: "मिनट लॉग करने के लिए एक पोमोडोरो सत्र पूरा करें।",
    examsHeading: "परीक्षा काउंटडाउन",
    notifyBtn: "सूचनाएं",
    notifyGranted: "अलर्ट चालू",
    examSubjectPh: "विषय (जैसे: गणित)",
    addExamBtn: "परीक्षा जोड़ें",
    updateExamBtn: "अपडेट करें",
    examMissingErr: "कृपया विषय और परीक्षा की तारीख दोनों भरें।",
    confirmDeleteExam: (sub) => `क्या आप "${sub}" परीक्षा हटाना चाहते हैं?`,
    examHonestNote: "रिमाइंडर केवल ऐप खोलने या चलने के दौरान दिखते हैं। कोई सर्वर पुश नहीं है।",
    daysLeft: (d) => (d === 0 ? "आज!" : d === 1 ? "कल (1 दिन शेष)" : `${d} दिन शेष`),
    pastExam: "बीत चुकी परीक्षा",
    reminderMsg: (sub, d) =>
      d === 0
        ? `${sub} की परीक्षा आज है। शांत रहें और ध्यान केंद्रित करें।`
        : d === 1
          ? `${sub} की परीक्षा कल है। आज मुख्य बिंदुओं का रिवीजन करें।`
          : `${sub} की परीक्षा ${d} दिनों में है। आज का रिवीजन प्लान करें।`,
    dismissBtn: "बंद करें",
    notifUnsupported: "यह ब्राउज़र नोटिफिकेशन सपोर्ट नहीं करता।",
    notifBlocked: "ब्राउज़र ने नोटिफिकेशन अनुमति ब्लॉक की है।",
    notifEnabled: "परीक्षा और टाइमर नोटिफिकेशन चालू हो गए!",
    shareHeading: "कम डेटा शेयर",
    shareDesc: "WhatsApp या Bluetooth से छोटे (~2 KB) JSON फ़ाइल में डेक शेयर या बैकअप करें।",
    exportBtn: "डेक एक्सपोर्ट करें",
    exportAllBtn: "सभी एक्सपोर्ट",
    importBtn: "डेक इम्पोर्ट करें",
    tabStudy: "फ़्लैशकार्ड",
    tabQuiz: "क्विक क्विज़",
    tabAdd: "+ नया कार्ड",
    noDeckBadge: "कोई डेक नहीं",
    cardCounter: (i, total) => `कार्ड ${i} / ${total}`,
    zeroCards: "0 कार्ड",
    emptyTag: "खाली",
    emptyCardMsg: "इस डेक में अभी कोई कार्ड नहीं है। जोड़ने के लिए '+ नया कार्ड' दबाएं!",
    masteredTag: "याद हो गया ✓",
    learningTag: "सीख रहे हैं",
    frontFace: "विषय / प्रश्न (उत्तर देखने के लिए क्लिक या Space दबाएं)",
    backFace: "सरल व्याख्या",
    bridgeTitle: "सरल भाषा में समझें:",
    bridgeFallback: "'+ नया कार्ड' में कोई सरल उदाहरण जोड़ें!",
    prevBtn: "पिछला (←)",
    flipBtn: "पलटें (Space)",
    nextBtn: "अगला (→)",
    speakBtn: "सुनें (R)",
    gotItBtn: "समझ आ गया ✓",
    markUnreadBtn: "फिर से पढ़ें",
    deleteBtn: "हटाएं",
    goalText: (count, goal) => `आज का लक्ष्य: ${count} / ${goal} कार्ड`,
    quizHeading: "एक्टिव रिकॉल क्विज़",
    quizScore: (s, a) => `स्कोर: ${s} / ${a}`,
    quizNeedMore: "क्विज़ शुरू करने के लिए इस डेक में कम से कम 2 कार्ड जोड़ें!",
    quizPrompt: (term) => `इनमें से "${term}" की सही व्याख्या कौन सी है?`,
    quizCorrect: "सही जवाब! बहुत बढ़िया।",
    quizWrong: (ans) => `सही उत्तर है: "${ans}"`,
    quizListen: "प्रश्न सुनें",
    quizNext: "अगला प्रश्न →",
    aiHeading: "AI से क्विज़ बनाएं (वैकल्पिक)",
    aiOnlineNote: "वैकल्पिक सुविधा, इंटरनेट आवश्यक है। आपकी कुंजी केवल आपके डिवाइस पर रहती है।",
    aiKeyLabel: "Google Gemini API कुंजी (Key)",
    aiKeyPh: "अपनी Gemini API कुंजी डालें...",
    saveKeyBtn: "सेव करें",
    clearKeyBtn: "हटाएं",
    aiTopicLabel: "विषय (Topic)",
    aiTopicPh: "जैसे: न्यूटन के नियम, ऑपरेटिंग सिस्टम...",
    aiCountLabel: "प्रश्न संख्या (5-10)",
    aiDeckLabel: "बने हुए कार्ड किस डेक में सेव करें",
    aiNewTopicDeck: "+ विषय के नाम से नया डेक बनाएं",
    aiGenBtn: "क्विज़ बनाएं और ऑफ़लाइन सेव करें",
    aiGenerating: "प्रश्न बनाए जा रहे हैं...",
    aiKeySaved: "API कुंजी आपके डिवाइस पर सेव हो गई।",
    aiKeyCleared: "API कुंजी हटा दी गई।",
    aiNeedKey: "कृपया पहले अपनी Gemini API कुंजी सेव करें।",
    aiNeedTopic: "कृपया विषय लिखें और 5 से 10 प्रश्न चुनें।",
    aiOfflineErr: "आप ऑफ़लाइन हैं। AI क्विज़ के लिए इंटरनेट चाहिए, बाकी डेक ऑफ़लाइन चलते हैं।",
    aiApiErr: (msg) => `क्विज़ नहीं बन सका: ${msg}`,
    aiSuccess: (count, name) => `${count} द्विभाषी कार्ड "${name}" में ऑफ़लाइन पढ़ाई के लिए सेव हो गए!`,
    addHeading: "नया अध्ययन कार्ड जोड़ें (ऑफ़लाइन सेव)",
    inputDeckSelect: "डेक चुनें",
    createNewDeckOpt: "+ नया डेक बनाएं",
    inputNewDeck: "नए डेक का नाम",
    inputNewDeckPh: "जैसे: इंजीनियरिंग गणित",
    inputTerm: "विषय / प्रश्न (English)",
    inputMeaning: "स्पष्ट व्याख्या (English)",
    inputTermHi: "हिंदी में विषय (वैकल्पिक)",
    inputMeaningHi: "हिंदी में व्याख्या (वैकल्पिक)",
    inputBridge: "सरल उदाहरण / रोज़मर्रा की भाषा (वैकल्पिक)",
    saveCardBtn: "कार्ड ऑफ़लाइन सेव करें",
    formMissing: "कृपया डेक का नाम, विषय और व्याख्या भरें।",
    formSaved: (name) => `"${name}" में नया कार्ड ऑफ़लाइन सेव हो गया!`,
    noDeckExport: "एक्सपोर्ट करने के लिए कोई डेक नहीं है।",
    exportedMsg: (name, kb) => `"${name}" (~${kb} KB) एक्सपोर्ट हो गया।`,
    exportedAllMsg: (count, kb) => `सभी ${count} डेक (~${kb} KB) एक्सपोर्ट हो गए।`,
    importedMsg: (name, count) => `"${name}" (${count} कार्ड) इम्पोर्ट हो गए।`,
    importedMultiMsg: (count) => `${count} डेक सफलतापूर्वक इम्पोर्ट हो गए।`,
    importErr: "फ़ाइल इम्पोर्ट नहीं हो सकी — कृपया सही PadhoLite JSON फ़ाइल चुनें।",
    footer: "निर्माता: <strong>हर्ष भारद्वाज</strong> · ब्राउज़र में 100% ऑफ़लाइन · बिना किसी पेड API के"
  }
};

const DEFAULT_DECKS = [
  {
    id: "web-basics",
    name: "Web Basics (1st Year)",
    name_hi: "वेब बेसिक्स (प्रथम वर्ष)",
    cards: [
      {
        id: "wb-1",
        term: "What is HTML?",
        meaning: "HyperText Markup Language defines the structure and content of a webpage using elements like headings, paragraphs, and buttons.",
        front_hi: "HTML क्या है?",
        back_hi: "हाइपरटेक्स्ट मार्कअप लैंग्वेज (HTML) हेडिंग, पैराग्राफ और बटन जैसे टैग्स से वेबपेज का ढांचा बनाती है।",
        bridge: "HTML webpage ka skeleton (dhancha) hota hai — jaise ghar ki deewarein aur darwaze.",
        mastered: false
      },
      {
        id: "wb-2",
        term: "CSS Box Model",
        meaning: "Every HTML element is a rectangular box made of Content, Padding (inner space), Border, and Margin (outer space).",
        front_hi: "CSS बॉक्स मॉडल क्या है?",
        back_hi: "हर HTML तत्व एक बॉक्स होता है जिसमें सामग्री (Content), अंदरूनी जगह (Padding), बॉर्डर और बाहरी जगह (Margin) होती है।",
        bridge: "Photo frame ki tarah samjho: photo = content, andar ka gap = padding, frame = border, bahar ki jagah = margin.",
        mastered: false
      },
      {
        id: "wb-3",
        term: "JavaScript DOM",
        meaning: "The Document Object Model represents HTML elements as a tree of objects so JavaScript can read, change, add, or remove page content dynamically.",
        front_hi: "JavaScript DOM क्या होता है?",
        back_hi: "DOM वेबपेज के HTML तत्वों को एक ट्री स्ट्रक्चर में बदलता है ताकि JavaScript उन्हें लाइव बदल सके।",
        bridge: "DOM browser ka map hai jisse JS kisi bhi button ya text ko pakad kar live badal sakti hai.",
        mastered: false
      },
      {
        id: "wb-4",
        term: "localStorage",
        meaning: "A built-in browser storage (~5 MB) that saves key-value strings locally on the device even after refreshing or closing the tab.",
        front_hi: "localStorage क्या है?",
        back_hi: "यह ब्राउज़र की लोकल स्टोरेज (~5 MB) है जो पेज रीफ़्रेश या बंद करने के बाद भी डेटा डिवाइस में सेव रखती है।",
        bridge: "Browser ki pocket diary jisme data bina internet aur bina database ke save rehta hai.",
        mastered: false
      },
      {
        id: "wb-5",
        term: "Flexbox vs CSS Grid",
        meaning: "Flexbox arranges items in one dimension (either a row or a column), while CSS Grid controls two dimensions (rows and columns together).",
        front_hi: "Flexbox और CSS Grid में क्या अंतर है?",
        back_hi: "Flexbox एक दिशा (row या column) में लेआउट बनाता है, जबकि CSS Grid दो दिशाओं (rows और columns दोनों) को एक साथ संभालता है।",
        bridge: "Ek line mein cheezein lagani ho toh Flexbox; poora table/matrix grid banana ho toh CSS Grid.",
        mastered: false
      },
      {
        id: "wb-6",
        term: "Semantic HTML5 Tags",
        meaning: "Tags like <header>, <nav>, <main>, <article>, and <footer> clearly describe their meaning to browsers, screen readers, and search engines.",
        front_hi: "Semantic HTML5 टैग्स क्या हैं?",
        back_hi: "<header>, <nav>, <main> और <footer> जैसे टैग अपने नाम से ही बताते हैं कि वे पेज के किस हिस्से का काम कर रहे हैं।",
        bridge: "Har jagah <div> likhne ke bajaye sahi naam wale dabbe use karne se code aur accessibility dono behtar hote hain.",
        mastered: false
      },
      {
        id: "wb-7",
        term: "var vs let vs const",
        meaning: "var is function-scoped and re-declarable; let is block-scoped and reassignable; const is block-scoped and cannot be reassigned.",
        front_hi: "var, let और const में अंतर?",
        back_hi: "var फ़ंक्शन-स्कोप होता है; let ब्लॉक-स्कोप है और बदला जा सकता है; const भी ब्लॉक-स्कोप है पर दोबारा असाइन नहीं होता।",
        bridge: "Aajkal JS mein var avoid karte hain — value badalni ho toh let, fix rakhni ho toh const.",
        mastered: false
      },
      {
        id: "wb-8",
        term: "Event Delegation",
        meaning: "Attaching a single event listener to a parent element instead of every child element, using event.target to identify which child was clicked.",
        front_hi: "Event Delegation क्या है?",
        back_hi: "हर चाइल्ड बटन पर अलग listener लगाने के बजाय पैरेंट पर एक listener लगाकर event.target से क्लिक पहचानना।",
        bridge: "100 bachon ko alag-alag watchman dene ke bajaye main gate par ek smart watchman bithana.",
        mastered: false
      },
      {
        id: "wb-9",
        term: "CSS Media Queries",
        meaning: "@media rules apply different CSS layouts based on screen width or device features so websites adapt smoothly across phones, tablets, and laptops.",
        front_hi: "CSS Media Queries क्या करती हैं?",
        back_hi: "@media नियम स्क्रीन की चौड़ाई के हिसाब से CSS बदलते हैं ताकि वेबसाइट मोबाइल, टैबलेट और लैपटॉप पर सही दिखे।",
        bridge: "Paani ki tarah website screen ke size ke hisaab se dhal jaati hai.",
        mastered: false
      },
      {
        id: "wb-10",
        term: "Service Worker (PWA)",
        meaning: "A background browser script that caches app files locally and intercepts network requests so a web app loads offline like a native app.",
        front_hi: "Service Worker क्या होता है?",
        back_hi: "यह ब्राउज़र के बैकग्राउंड में चलने वाली स्क्रिप्ट है जो ऐप की फ़ाइलें कैश करती है ताकि वेब ऐप बिना इंटरनेट भी खुल सके।",
        bridge: "Browser ka helper jo pehle se files device mein save kar leta hai taaki airplane mode mein bhi app chale.",
        mastered: false
      }
    ]
  },
  {
    id: "biotech-science",
    name: "Biotech & Life Science",
    name_hi: "बायोटेक और जीवन विज्ञान",
    cards: [
      {
        id: "bt-1",
        term: "Enzyme Catalysis",
        meaning: "Enzymes are biological catalysts (usually proteins) that speed up chemical reactions by lowering activation energy without being consumed.",
        front_hi: "एंजाइम उत्प्रेरण (Enzyme Catalysis) क्या है?",
        back_hi: "एंजाइम जैविक उत्प्रेरक (अधिकतर प्रोटीन) हैं जो सक्रियण ऊर्जा कम करके रासायनिक अभिक्रिया को तेज़ करते हैं और स्वयं खर्च नहीं होते।",
        bridge: "Enzyme ek fast helper ki tarah hai jo body ke reactions ko tezi se karwata hai aur khud khatam nahi hota.",
        mastered: false
      },
      {
        id: "bt-2",
        term: "PCR (Polymerase Chain Reaction)",
        meaning: "A lab technique that makes millions of copies of a specific DNA segment using repeated cycles of denaturation, annealing, and extension.",
        front_hi: "PCR तकनीक क्या है?",
        back_hi: "यह एक लैब तकनीक है जो बार-बार तापमान चक्रों की मदद से किसी छोटे DNA हिस्से की लाखों कॉपी बनाती है।",
        bridge: "DNA ki ek chhoti copy se lakho photocopies banane wali molecular machine.",
        mastered: false
      },
      {
        id: "bt-3",
        term: "DNA vs RNA",
        meaning: "DNA is double-stranded with deoxyribose sugar and stores genetic code; RNA is usually single-stranded with ribose sugar and helps build proteins.",
        front_hi: "DNA और RNA में क्या अंतर है?",
        back_hi: "DNA डबल-स्ट्रैंडेड होता है और आनुवंशिक जानकारी रखता है; RNA आमतौर पर सिंगल-स्ट्रैंडेड होता है और प्रोटीन बनाने में मदद करता है।",
        bridge: "DNA master blueprint book hai, aur RNA uska working message jo cell mein kaam karwata hai.",
        mastered: false
      },
      {
        id: "bt-4",
        term: "Osmosis",
        meaning: "Movement of water molecules across a semi-permeable membrane from a region of higher water concentration to lower water concentration.",
        front_hi: "परासरण (Osmosis) क्या है?",
        back_hi: "अर्ध-पारगम्य झिल्ली के आर-पार पानी का अधिक जल सांद्रता से कम जल सांद्रता की ओर जाना परासरण कहलाता है।",
        bridge: "Paani ka patli jhilli (membrane) ke paar kam namak/sugar se zyada gaadhe solution ki taraf jaana.",
        mastered: false
      },
      {
        id: "bt-5",
        term: "Mitosis vs Meiosis",
        meaning: "Mitosis produces 2 identical diploid cells for growth and repair; Meiosis produces 4 genetically unique haploid gametes for reproduction.",
        front_hi: "माइटोसिस और मीओसिस में अंतर?",
        back_hi: "माइटोसिस वृद्धि व मरम्मत के लिए 2 समान कोशिकाएं बनाता है; मीओसिस जनन के लिए 4 अलग युग्मक (gametes) बनाता है।",
        bridge: "Body ki chot bharne ke liye Mitosis (exact copy), aur nayi generation ke liye Meiosis.",
        mastered: false
      },
      {
        id: "bt-6",
        term: "ATP (Energy Currency)",
        meaning: "Adenosine Triphosphate stores and delivers chemical energy inside cells; breaking its phosphate bond releases energy for cellular work.",
        front_hi: "ATP को कोशिका की ऊर्जा मुद्रा क्यों कहते हैं?",
        back_hi: "एडेनोसिन ट्राइफॉस्फेट (ATP) कोशिका के अंदर ऊर्जा जमा करता है और आवश्यकता पड़ने पर तुरंत ऊर्जा प्रदान करता है।",
        bridge: "Cell ki rechargeable battery — har kaam ke liye body ATP kharch karti hai.",
        mastered: false
      },
      {
        id: "bt-7",
        term: "CRISPR-Cas9",
        meaning: "A precise gene-editing tool that uses a guide RNA and the Cas9 enzyme to cut and modify DNA at a targeted sequence.",
        front_hi: "CRISPR-Cas9 क्या है?",
        back_hi: "यह एक सटीक जीन-एडिटिंग तकनीक है जो गाइड RNA और Cas9 एंजाइम की मदद से DNA को तय स्थान से काटती व बदलती है।",
        bridge: "DNA ke liye molecular scissors (kainchi) jisse kharab gene ko cut ya fix kiya ja sakta hai.",
        mastered: false
      },
      {
        id: "bt-8",
        term: "Fermentation",
        meaning: "An anaerobic process where microbes like yeast or bacteria convert sugars into alcohol, acids, or gases without oxygen.",
        front_hi: "किण्वन (Fermentation) क्या है?",
        back_hi: "ऑक्सीजन की अनुपस्थिति में यीस्ट या बैक्टीरिया द्वारा शर्करा को अल्कोहल, अम्ल या गैस में बदलने की प्रक्रिया।",
        bridge: "Dahi jamna ya idli/bread ka phoolna fermentation ka sabse aam example hai.",
        mastered: false
      },
      {
        id: "bt-9",
        term: "Antigen vs Antibody",
        meaning: "An antigen is a foreign substance (like a virus protein) that triggers an immune response; an antibody is a protective Y-shaped protein made to neutralize it.",
        front_hi: "एंटीजन और एंटीबॉडी में क्या अंतर है?",
        back_hi: "एंटीजन बाहरी हानिकारक कण है जो प्रतिरक्षा प्रतिक्रिया जगाता है; एंटीबॉडी शरीर द्वारा बनाया गया रक्षक प्रोटीन है।",
        bridge: "Antigen matlab ghuspaithiya (virus/bacteria), aur Antibody matlab body ka security guard.",
        mastered: false
      },
      {
        id: "bt-10",
        term: "Bioreactor",
        meaning: "A controlled vessel used in biotechnology to grow cells or microbes at scale by regulating temperature, pH, oxygen, and nutrients.",
        front_hi: "बायोरिएक्टर (Bioreactor) क्या होता है?",
        back_hi: "यह एक नियंत्रित टैंक है जिसमें तापमान, pH और ऑक्सीजन नियंत्रित रखकर बड़े पैमाने पर कोशिकाओं या दवाओं का उत्पादन होता है।",
        bridge: "Microbes ke liye smart automated factory tank jahan vaccine ya insulin banti hai.",
        mastered: false
      }
    ]
  },
  {
    id: "study-skills",
    name: "Smart Study & Digital Skills",
    name_hi: "स्मार्ट अध्ययन और डिजिटल कौशल",
    cards: [
      {
        id: "ss-1",
        term: "Active Recall",
        meaning: "Testing yourself on a concept from memory (like flashcards or quizzes) instead of passively re-reading notes.",
        front_hi: "एक्टिव रिकॉल (Active Recall) क्या है?",
        back_hi: "नोट्स को बार-बार पढ़ने के बजाय फ़्लैशकार्ड या क्विज़ से खुद को याद दिलाकर परीक्षण करना।",
        bridge: "Sirf baar-baar padhne ke bajaye khud se sawal pooch ke yaad karna — exam ke liye sabse fast tarika.",
        mastered: false
      },
      {
        id: "ss-2",
        term: "20-20-20 Eye Rule",
        meaning: "Every 20 minutes of screen work, look at an object at least 20 feet away for 20 seconds to relax eye strain.",
        front_hi: "20-20-20 नेत्र नियम क्या है?",
        back_hi: "हर 20 मिनट स्क्रीन देखने के बाद 20 सेकंड के लिए कम से कम 20 फीट दूर किसी वस्तु को देखना ताकि आंखों को आराम मिले।",
        bridge: "Har 20 minute laptop dekhne ke baad 20 second door khidki ke bahar dekho taaki aankhein na thakein.",
        mastered: false
      },
      {
        id: "ss-3",
        term: "Phishing Attack",
        meaning: "A cyber scam where fake emails, messages, or websites trick users into revealing passwords, OTPs, or bank details.",
        front_hi: "फ़िशिंग अटैक (Phishing) क्या है?",
        back_hi: "एक साइबर धोखाधड़ी जिसमें नकली ईमेल, संदेश या वेबसाइट से पासवर्ड, OTP या बैंक जानकारी चुराई जाती है।",
        bridge: "Nakli link bhej kar password ya OTP churane ka jaal — hamesha URL check karke hi login karein.",
        mastered: false
      },
      {
        id: "ss-4",
        term: "Spaced Repetition",
        meaning: "Reviewing material at gradually increasing intervals (Day 1, Day 3, Day 7) to move facts into long-term memory.",
        front_hi: "स्पेस्ड रिपीटिशन क्या है?",
        back_hi: "पढ़ी हुई जानकारी को बढ़ते अंतराल (जैसे 1, 3, 7 दिन बाद) पर दोहराना ताकि वह लंबे समय तक याद रहे।",
        bridge: "Ek hi din ratta maarne ke bajaye thode-thode gap par revise karna exam mein sab yaad rakhta hai.",
        mastered: false
      },
      {
        id: "ss-5",
        term: "Pomodoro Technique",
        meaning: "A time-management method of studying in focused 25-minute blocks separated by 5-minute rest breaks.",
        front_hi: "पोमोडोरो तकनीक क्या है?",
        back_hi: "25 मिनट पूरी एकाग्रता से पढ़ाई करने और फिर 5 मिनट का छोटा ब्रेक लेने की समय-प्रबंधन विधि।",
        bridge: "25 min bina phone padho + 5 min break lo — thakaan kam aur focus double.",
        mastered: false
      },
      {
        id: "ss-6",
        term: "Git & Version Control",
        meaning: "Git tracks every saved change (commit) in your code so you can collaborate with teammates and roll back mistakes safely.",
        front_hi: "Git और वर्ज़न कंट्रोल क्या है?",
        back_hi: "Git कोड में किए गए हर बदलाव (commit) का रिकॉर्ड रखता है जिससे टीम के साथ काम करना और पुरानी स्थिति पर लौटना आसान होता है।",
        bridge: "Code ka Time Machine — galti ho toh purane working version par wapas ja sakte ho.",
        mastered: false
      },
      {
        id: "ss-7",
        term: "Two-Factor Authentication (2FA)",
        meaning: "An extra security step requiring both your password and a second verification (OTP or authenticator code) to log in.",
        front_hi: "2FA (दो-स्तरीय सुरक्षा) क्या है?",
        back_hi: "लॉगिन के समय पासवर्ड के साथ एक अतिरिक्त कोड (OTP या ऐप कोड) मांगने वाली सुरक्षा परत।",
        bridge: "Darwaze par double lock — password leak hone par bhi bina OTP koi login nahi kar sakta.",
        mastered: false
      },
      {
        id: "ss-8",
        term: "HTTP vs HTTPS",
        meaning: "HTTP sends web data in plain text, whereas HTTPS encrypts data using TLS/SSL so hackers on public Wi-Fi cannot read it.",
        front_hi: "HTTP और HTTPS में क्या अंतर है?",
        back_hi: "HTTP डेटा को बिना एन्क्रिप्ट किए भेजता है, जबकि HTTPS डेटा को सुरक्षित और एन्क्रिप्टेड रूप में भेजता है।",
        bridge: "Browser mein lock icon (HTTPS) ka matlab aapka password aur data secure tunnel se ja raha hai.",
        mastered: false
      },
      {
        id: "ss-9",
        term: "Time Complexity (Big-O)",
        meaning: "Big-O notation measures how an algorithm's running time grows as input size increases, e.g., O(1) instant vs O(n) linear.",
        front_hi: "टाइम कॉम्प्लेक्सिटी (Big-O) क्या है?",
        back_hi: "यह बताती है कि इनपुट का आकार बढ़ने पर किसी प्रोग्राम या एल्गोरिद्म को चलने में लगने वाला समय किस गति से बढ़ता है।",
        bridge: "Algorithm kitna fast hai naapne ka scale — jaise dictionary mein seedha page kholna O(1)/O(log n) hai.",
        mastered: false
      },
      {
        id: "ss-10",
        term: "JSON Data Format",
        meaning: "JavaScript Object Notation is a lightweight text format using key-value pairs to store and exchange structured data.",
        front_hi: "JSON डेटा फ़ॉर्मेट क्या है?",
        back_hi: "JSON एक हल्का टेक्स्ट फ़ॉर्मेट है जो key-value जोड़ों में डेटा को सेव करने और ऐप्स के बीच भेजने के काम आता है।",
        bridge: "PadhoLite bhi aapke flashcard decks ko chhoti si .json file mein save aur share karta hai.",
        mastered: false
      }
    ]
  }
];

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_DECKS));
}

function mergeStarterContent(savedDecks) {
  const defaults = cloneDefaults();
  const byId = new Map(savedDecks.map((d) => [d.id, d]));

  defaults.forEach((defDeck) => {
    const existing = byId.get(defDeck.id);
    if (!existing) {
      savedDecks.push(defDeck);
      return;
    }
    if (!existing.name_hi && defDeck.name_hi) existing.name_hi = defDeck.name_hi;
    const cardMap = new Map(existing.cards.map((c) => [c.id, c]));
    defDeck.cards.forEach((defCard) => {
      const savedCard = cardMap.get(defCard.id);
      if (!savedCard) {
        existing.cards.push(defCard);
      } else {
        if (!savedCard.front_hi && defCard.front_hi) savedCard.front_hi = defCard.front_hi;
        if (!savedCard.back_hi && defCard.back_hi) savedCard.back_hi = defCard.back_hi;
      }
    });
  });

  return savedDecks;
}

function markStarterInitialized() {
  try {
    localStorage.setItem(STORAGE_STARTER_FLAG, "1");
  } catch {
    // Ignore storage errors cleanly
  }
}

function loadDecks() {
  try {
    const raw = localStorage.getItem(STORAGE_DECKS);
    if (!raw) {
      markStarterInitialized();
      return cloneDefaults();
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      markStarterInitialized();
      return cloneDefaults();
    }
    if (!localStorage.getItem(STORAGE_STARTER_FLAG)) {
      const merged = mergeStarterContent(parsed);
      markStarterInitialized();
      return merged;
    }
    return parsed;
  } catch {
    return cloneDefaults();
  }
}

function loadPrefs() {
  const defaults = { dyslexia: false, contrast: false, fontSize: 17, bridge: true, lang: "en" };
  try {
    const raw = localStorage.getItem(STORAGE_PREFS);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

function getLocalDateKey(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getYesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateKey(d);
}

function loadStats() {
  const today = getLocalDateKey();
  const yesterday = getYesterdayKey();
  const defaults = {
    streak: 0,
    lastActiveDate: null,
    reviewedDate: today,
    reviewedIdsToday: []
  };
  try {
    const raw = localStorage.getItem(STORAGE_STATS);
    if (!raw) return defaults;
    const parsed = { ...defaults, ...JSON.parse(raw) };
    if (parsed.reviewedDate !== today) {
      parsed.reviewedDate = today;
      parsed.reviewedIdsToday = [];
    }
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today && parsed.lastActiveDate !== yesterday) {
      parsed.streak = 0;
    }
    if (!Array.isArray(parsed.reviewedIdsToday)) parsed.reviewedIdsToday = [];
    return parsed;
  } catch {
    return defaults;
  }
}

function loadStudyLog() {
  const defaults = { dailyMinutes: {}, deckMinutes: {}, sessions: 0 };
  try {
    const raw = localStorage.getItem(STORAGE_STUDY_LOG);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      dailyMinutes: parsed && typeof parsed.dailyMinutes === "object" ? parsed.dailyMinutes : {},
      deckMinutes: parsed && typeof parsed.deckMinutes === "object" ? parsed.deckMinutes : {},
      sessions: Number(parsed && parsed.sessions) || 0
    };
  } catch {
    return defaults;
  }
}

function loadExams() {
  try {
    const raw = localStorage.getItem(STORAGE_EXAMS);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadApiKey() {
  try {
    return localStorage.getItem(STORAGE_GEMINI_KEY) || "";
  } catch {
    return "";
  }
}

const state = {
  decks: loadDecks(),
  prefs: loadPrefs(),
  stats: loadStats(),
  studyLog: loadStudyLog(),
  exams: loadExams(),
  editingExamId: null,
  bannerDismissed: false,
  activeDeckId: null,
  cardIndex: 0,
  flipped: false,
  isTurning: false,
  focusMode: false,
  mode: "study",
  quizScore: 0,
  quizAttempts: 0,
  quizCurrent: null,
  quizAnswered: false,
  swReady: false,
  deferredPrompt: null,
  timer: {
    preset: "25-5",
    focusMins: 25,
    breakMins: 5,
    phase: "focus",
    running: false,
    remainingMs: 25 * 60 * 1000,
    endAt: null,
    intervalId: null
  }
};
state.activeDeckId = state.decks.length > 0 ? state.decks[0].id : null;

const el = {
  skipLink: document.getElementById("skip-link"),
  tagline: document.getElementById("tagline"),
  toggleLang: document.getElementById("toggle-lang"),
  toggleDyslexia: document.getElementById("toggle-dyslexia"),
  toggleContrast: document.getElementById("toggle-contrast"),
  fontLabel: document.getElementById("font-label"),
  fontRange: document.getElementById("font-size-range"),
  toggleBridge: document.getElementById("toggle-bridge"),
  focusModeBtn: document.getElementById("focus-mode-btn"),
  installBtn: document.getElementById("install-btn"),
  reminderBanner: document.getElementById("exam-reminder-banner"),
  examReminderList: document.getElementById("exam-reminder-list"),
  dismissBannerBtn: document.getElementById("dismiss-banner-btn"),
  focusExitBar: document.getElementById("focus-exit-bar"),
  focusBarLabel: document.getElementById("focus-bar-label"),
  exitFocusBtn: document.getElementById("exit-focus-btn"),
  headingDecks: document.getElementById("heading-decks"),
  offlinePill: document.getElementById("offline-pill"),
  newDeckBtn: document.getElementById("new-deck-btn"),
  newDeckForm: document.getElementById("new-deck-form"),
  newDeckInput: document.getElementById("new-deck-input"),
  createDeckSubmit: document.getElementById("create-deck-submit"),
  createDeckCancel: document.getElementById("create-deck-cancel"),
  newDeckMsg: document.getElementById("new-deck-msg"),
  deckList: document.getElementById("deck-list"),
  headingTimer: document.getElementById("heading-timer"),
  timerPhaseBadge: document.getElementById("timer-phase-badge"),
  preset25: document.getElementById("preset-25"),
  preset50: document.getElementById("preset-50"),
  presetCustom: document.getElementById("preset-custom"),
  customTimerInputs: document.getElementById("custom-timer-inputs"),
  labelCustomFocus: document.getElementById("label-custom-focus"),
  customFocusMin: document.getElementById("custom-focus-min"),
  labelCustomBreak: document.getElementById("label-custom-break"),
  customBreakMin: document.getElementById("custom-break-min"),
  applyCustomTimer: document.getElementById("apply-custom-timer"),
  timerDisplay: document.getElementById("timer-display"),
  timerStartBtn: document.getElementById("timer-start-btn"),
  timerPauseBtn: document.getElementById("timer-pause-btn"),
  timerResetBtn: document.getElementById("timer-reset-btn"),
  timerStatus: document.getElementById("timer-status"),
  headingProgress: document.getElementById("heading-progress"),
  statMastered: document.getElementById("stat-mastered"),
  labelMastered: document.getElementById("label-mastered"),
  statTotal: document.getElementById("stat-total"),
  labelTotal: document.getElementById("label-total"),
  statStreak: document.getElementById("stat-streak"),
  labelStreak: document.getElementById("label-streak"),
  statReviewed: document.getElementById("stat-reviewed"),
  labelReviewed: document.getElementById("label-reviewed"),
  progressFill: document.getElementById("progress-fill"),
  progressText: document.getElementById("progress-text"),
  headingTracker: document.getElementById("heading-tracker"),
  statMinsToday: document.getElementById("stat-mins-today"),
  labelMinsToday: document.getElementById("label-mins-today"),
  statMinsTotal: document.getElementById("stat-mins-total"),
  labelMinsTotal: document.getElementById("label-mins-total"),
  labelLast7: document.getElementById("label-last7"),
  weeklyChart: document.getElementById("weekly-chart"),
  labelPerDeck: document.getElementById("label-per-deck"),
  deckMinutesList: document.getElementById("deck-minutes-list"),
  headingExams: document.getElementById("heading-exams"),
  enableNotifBtn: document.getElementById("enable-notif-btn"),
  examForm: document.getElementById("exam-form"),
  examSubjectInput: document.getElementById("exam-subject-input"),
  examDateInput: document.getElementById("exam-date-input"),
  examSaveBtn: document.getElementById("exam-save-btn"),
  examCancelEdit: document.getElementById("exam-cancel-edit"),
  examMsg: document.getElementById("exam-msg"),
  examList: document.getElementById("exam-list"),
  examHonestNote: document.getElementById("exam-honest-note"),
  headingShare: document.getElementById("heading-share"),
  shareDesc: document.getElementById("share-desc"),
  exportBtn: document.getElementById("export-btn"),
  exportAllBtn: document.getElementById("export-all-btn"),
  importLabel: document.getElementById("import-label"),
  importInput: document.getElementById("import-input"),
  shareStatus: document.getElementById("share-status"),
  tabStudy: document.getElementById("tab-study"),
  tabQuiz: document.getElementById("tab-quiz"),
  tabAdd: document.getElementById("tab-add"),
  activeDeckTitle: document.getElementById("active-deck-title"),
  viewStudy: document.getElementById("view-study"),
  viewQuiz: document.getElementById("view-quiz"),
  viewAdd: document.getElementById("view-add"),
  cardCounter: document.getElementById("card-counter"),
  cardStatusTag: document.getElementById("card-status-tag"),
  flashcard: document.getElementById("flashcard"),
  cardFront: document.getElementById("card-front"),
  cardBack: document.getElementById("card-back"),
  labelFrontFace: document.getElementById("label-front-face"),
  labelBackFace: document.getElementById("label-back-face"),
  frontTerm: document.getElementById("front-term"),
  backMeaning: document.getElementById("back-meaning"),
  bridgeBox: document.getElementById("bridge-box"),
  labelBridgeTitle: document.getElementById("label-bridge-title"),
  backBridge: document.getElementById("back-bridge"),
  prevBtn: document.getElementById("prev-btn"),
  flipBtn: document.getElementById("flip-btn"),
  nextBtn: document.getElementById("next-btn"),
  speakBtn: document.getElementById("speak-btn"),
  masterBtn: document.getElementById("master-btn"),
  deleteCardBtn: document.getElementById("delete-card-btn"),
  goalLabel: document.getElementById("goal-label"),
  goalPct: document.getElementById("goal-pct"),
  goalFill: document.getElementById("goal-fill"),
  headingQuiz: document.getElementById("heading-quiz"),
  quizScore: document.getElementById("quiz-score"),
  quizQuestion: document.getElementById("quiz-question"),
  quizOptions: document.getElementById("quiz-options"),
  quizFeedback: document.getElementById("quiz-feedback"),
  quizSpeakBtn: document.getElementById("quiz-speak-btn"),
  quizNextBtn: document.getElementById("quiz-next-btn"),
  headingAiQuiz: document.getElementById("heading-ai-quiz"),
  aiOnlineNote: document.getElementById("ai-online-note"),
  aiQuizForm: document.getElementById("ai-quiz-form"),
  labelAiKey: document.getElementById("label-ai-key"),
  aiApiKey: document.getElementById("ai-api-key"),
  saveAiKeyBtn: document.getElementById("save-ai-key-btn"),
  clearAiKeyBtn: document.getElementById("clear-ai-key-btn"),
  labelAiTopic: document.getElementById("label-ai-topic"),
  aiTopicInput: document.getElementById("ai-topic-input"),
  labelAiCount: document.getElementById("label-ai-count"),
  aiCountInput: document.getElementById("ai-count-input"),
  labelAiDeck: document.getElementById("label-ai-deck"),
  aiDeckSelect: document.getElementById("ai-deck-select"),
  aiStatusMsg: document.getElementById("ai-status-msg"),
  aiGenerateBtn: document.getElementById("ai-generate-btn"),
  headingAdd: document.getElementById("heading-add"),
  addForm: document.getElementById("add-card-form"),
  labelInputDeck: document.getElementById("label-input-deck"),
  inputDeckSelect: document.getElementById("input-deck-select"),
  newDeckFieldWrap: document.getElementById("new-deck-field-wrap"),
  labelInputNewDeck: document.getElementById("label-input-new-deck"),
  inputNewDeck: document.getElementById("input-new-deck"),
  labelInputTerm: document.getElementById("label-input-term"),
  inputTerm: document.getElementById("input-term"),
  labelInputMeaning: document.getElementById("label-input-meaning"),
  inputMeaning: document.getElementById("input-meaning"),
  labelInputTermHi: document.getElementById("label-input-term-hi"),
  inputTermHi: document.getElementById("input-term-hi"),
  labelInputMeaningHi: document.getElementById("label-input-meaning-hi"),
  inputMeaningHi: document.getElementById("input-meaning-hi"),
  labelInputBridge: document.getElementById("label-input-bridge"),
  inputBridge: document.getElementById("input-bridge"),
  saveCardBtn: document.getElementById("save-card-btn"),
  formMsg: document.getElementById("form-msg"),
  footerText: document.getElementById("footer-text")
};

function t() {
  return I18N[state.prefs.lang] || I18N.en;
}

function getCardFront(card) {
  if (state.prefs.lang === "hi" && card.front_hi && card.front_hi.trim()) {
    return card.front_hi;
  }
  return card.term;
}

function getCardBack(card) {
  if (state.prefs.lang === "hi" && card.back_hi && card.back_hi.trim()) {
    return card.back_hi;
  }
  return card.meaning;
}

function getDeckDisplayName(deck) {
  if (state.prefs.lang === "hi" && deck.name_hi && deck.name_hi.trim()) {
    return deck.name_hi;
  }
  return deck.name;
}

function getActiveDeck() {
  if (state.decks.length === 0) return null;
  return state.decks.find((d) => d.id === state.activeDeckId) || state.decks[0];
}

function saveDecks() {
  try {
    localStorage.setItem(STORAGE_DECKS, JSON.stringify(state.decks));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function savePrefs() {
  try {
    localStorage.setItem(STORAGE_PREFS, JSON.stringify(state.prefs));
  } catch {
    // Ignore storage errors cleanly
  }
}

function saveStats() {
  try {
    localStorage.setItem(STORAGE_STATS, JSON.stringify(state.stats));
  } catch {
    // Ignore storage errors cleanly
  }
}

function saveStudyLog() {
  try {
    localStorage.setItem(STORAGE_STUDY_LOG, JSON.stringify(state.studyLog));
  } catch {
    // Ignore storage errors cleanly
  }
}

function saveExams() {
  try {
    localStorage.setItem(STORAGE_EXAMS, JSON.stringify(state.exams));
  } catch {
    // Ignore storage errors cleanly
  }
}

function recordCardReview(cardId) {
  if (!cardId) return;
  const today = getLocalDateKey();
  const yesterday = getYesterdayKey();

  if (state.stats.reviewedDate !== today) {
    state.stats.reviewedDate = today;
    state.stats.reviewedIdsToday = [];
  }

  if (!state.stats.reviewedIdsToday.includes(cardId)) {
    state.stats.reviewedIdsToday.push(cardId);
  }

  if (state.stats.lastActiveDate !== today) {
    state.stats.streak = state.stats.lastActiveDate === yesterday ? state.stats.streak + 1 : 1;
    state.stats.lastActiveDate = today;
  }

  saveStats();
}

function logStudyMinutes(minutes) {
  if (!minutes || minutes <= 0) return;
  const today = getLocalDateKey();
  const deck = getActiveDeck();
  const subjectKey = deck ? deck.name : "General";

  state.studyLog.dailyMinutes[today] = (state.studyLog.dailyMinutes[today] || 0) + minutes;
  state.studyLog.deckMinutes[subjectKey] = (state.studyLog.deckMinutes[subjectKey] || 0) + minutes;
  state.studyLog.sessions = (state.studyLog.sessions || 0) + 1;
  saveStudyLog();
}

// --- Web Audio API soft beep & Notification helper ---
function playSoftBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.56);
    window.setTimeout(() => ctx.close().catch(() => {}), 700);
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

function sendBrowserNotification(title, body) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  try {
    new Notification(title, { body, icon: "icons/icon-192.png" });
  } catch {
    // Ignore notification restrictions
  }
}

// --- Pomodoro Timer (Timestamp-based for background tab accuracy) ---
function formatMs(ms) {
  const totalSec = Math.ceil(ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function renderTimer() {
  const tr = t();
  const isFocus = state.timer.phase === "focus";
  el.timerPhaseBadge.textContent = isFocus ? tr.phaseFocus : tr.phaseBreak;
  el.timerDisplay.textContent = formatMs(state.timer.remainingMs);
  el.timerStartBtn.disabled = state.timer.running;
  el.timerPauseBtn.disabled = !state.timer.running;

  el.preset25.classList.toggle("active", state.timer.preset === "25-5");
  el.preset50.classList.toggle("active", state.timer.preset === "50-10");
  el.presetCustom.classList.toggle("active", state.timer.preset === "custom");
  el.customTimerInputs.classList.toggle("hidden", state.timer.preset !== "custom");
}

function handleSessionComplete() {
  const tr = t();
  playSoftBeep();

  if (state.timer.phase === "focus") {
    logStudyMinutes(state.timer.focusMins);
    renderStudyTracker();
    const msg = tr.timerFocusDone(state.timer.focusMins);
    el.timerStatus.textContent = msg;
    sendBrowserNotification("PadhoLite", msg);
    state.timer.phase = "break";
    state.timer.remainingMs = state.timer.breakMins * 60 * 1000;
  } else {
    el.timerStatus.textContent = tr.timerBreakDone;
    sendBrowserNotification("PadhoLite", tr.timerBreakDone);
    state.timer.phase = "focus";
    state.timer.remainingMs = state.timer.focusMins * 60 * 1000;
  }

  state.timer.endAt = Date.now() + state.timer.remainingMs;
  renderTimer();
}

function tickTimer() {
  if (!state.timer.running || !state.timer.endAt) return;
  const left = Math.max(0, state.timer.endAt - Date.now());
  state.timer.remainingMs = left;
  if (left === 0) {
    handleSessionComplete();
    return;
  }
  el.timerDisplay.textContent = formatMs(left);
}

function startTimer() {
  if (state.timer.running) return;
  if (state.timer.remainingMs <= 0) {
    state.timer.remainingMs =
      (state.timer.phase === "focus" ? state.timer.focusMins : state.timer.breakMins) * 60 * 1000;
  }
  state.timer.running = true;
  state.timer.endAt = Date.now() + state.timer.remainingMs;
  if (!state.timer.intervalId) {
    state.timer.intervalId = window.setInterval(tickTimer, 500);
  }
  el.timerStatus.textContent = "";
  renderTimer();
}

function pauseTimer() {
  if (!state.timer.running) return;
  tickTimer();
  state.timer.running = false;
  state.timer.endAt = null;
  if (state.timer.intervalId) {
    window.clearInterval(state.timer.intervalId);
    state.timer.intervalId = null;
  }
  renderTimer();
}

function resetTimer() {
  pauseTimer();
  state.timer.phase = "focus";
  state.timer.remainingMs = state.timer.focusMins * 60 * 1000;
  el.timerStatus.textContent = "";
  renderTimer();
}

function setTimerPreset(presetKey, focusMins, breakMins) {
  pauseTimer();
  state.timer.preset = presetKey;
  state.timer.focusMins = focusMins;
  state.timer.breakMins = breakMins;
  state.timer.phase = "focus";
  state.timer.remainingMs = focusMins * 60 * 1000;
  renderTimer();
}

// --- Focus Mode ---
function setFocusMode(enabled) {
  state.focusMode = enabled;
  if (enabled) setMode("study");
  document.body.classList.toggle("focus-mode", enabled);
  el.focusExitBar.classList.toggle("hidden", !enabled);
  el.focusModeBtn.setAttribute("aria-pressed", String(enabled));
  el.focusModeBtn.classList.toggle("active", enabled);

  try {
    if (enabled && document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!enabled && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  } catch {
    // Fallback CSS focus-mode still works smoothly without Fullscreen API
  }
}

// --- Study Tracker ---
function renderStudyTracker() {
  const tr = t();
  const today = getLocalDateKey();
  const todayMins = state.studyLog.dailyMinutes[today] || 0;
  const totalMins = Object.values(state.studyLog.dailyMinutes).reduce((sum, v) => sum + Number(v || 0), 0);

  el.statMinsToday.textContent = `${todayMins}m`;
  el.labelMinsToday.textContent = tr.minsTodayLabel;
  el.statMinsTotal.textContent = `${totalMins}m`;
  el.labelMinsTotal.textContent = tr.minsTotalLabel;

  // Last 7 days bar chart
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = getLocalDateKey(d);
    const label = d.toLocaleDateString(state.prefs.lang === "hi" ? "hi-IN" : "en-US", {
      weekday: "short"
    });
    days.push({ key, label: label.slice(0, 3), mins: state.studyLog.dailyMinutes[key] || 0 });
  }
  const maxMins = Math.max(10, ...days.map((x) => x.mins));

  el.weeklyChart.innerHTML = "";
  days.forEach((day) => {
    const col = document.createElement("div");
    col.className = "bar-col";
    col.title = `${day.key}: ${day.mins}m`;

    const val = document.createElement("span");
    val.className = "bar-val";
    val.textContent = day.mins > 0 ? `${day.mins}` : "";

    const track = document.createElement("div");
    track.className = "bar-track";

    const fill = document.createElement("div");
    fill.className = "bar-fill";
    const pct = day.mins === 0 ? 4 : Math.max(10, Math.round((day.mins / maxMins) * 100));
    fill.style.height = `${pct}%`;

    const lbl = document.createElement("span");
    lbl.className = "bar-day";
    lbl.textContent = day.label;

    track.appendChild(fill);
    col.append(val, track, lbl);
    el.weeklyChart.appendChild(col);
  });

  // Per-deck minutes
  el.deckMinutesList.innerHTML = "";
  const entries = Object.entries(state.studyLog.deckMinutes).sort((a, b) => b[1] - a[1]);
  if (entries.length === 0) {
    const li = document.createElement("li");
    li.className = "muted";
    li.textContent = tr.noMinutesYet;
    el.deckMinutesList.appendChild(li);
  } else {
    entries.forEach(([subject, mins]) => {
      const li = document.createElement("li");
      const nameSpan = document.createElement("span");
      nameSpan.textContent = subject;
      const minSpan = document.createElement("strong");
      minSpan.textContent = `${mins}m`;
      li.append(nameSpan, minSpan);
      el.deckMinutesList.appendChild(li);
    });
  }
}

// --- Exam Countdown + Reminders ---
function getDaysUntilExam(dateStr) {
  const parts = String(dateStr).split("-").map(Number);
  if (parts.length !== 3) return 999;
  const examDate = new Date(parts[0], parts[1] - 1, parts[2]);
  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((examDate.getTime() - todayMidnight.getTime()) / (24 * 60 * 60 * 1000));
}

function getSortedExams() {
  return [...state.exams].sort((a, b) => a.date.localeCompare(b.date));
}

function renderExams() {
  const tr = t();
  const sorted = getSortedExams();
  el.examList.innerHTML = "";

  const notifGranted = "Notification" in window && Notification.permission === "granted";
  el.enableNotifBtn.textContent = notifGranted ? tr.notifyGranted : tr.notifyBtn;

  // Upcoming banner (within 14 days)
  const upcoming = sorted
    .map((ex) => ({ ex, days: getDaysUntilExam(ex.date) }))
    .filter((item) => item.days >= 0 && item.days <= 14);

  if (upcoming.length > 0 && !state.bannerDismissed && !state.focusMode) {
    el.examReminderList.innerHTML = "";
    upcoming.forEach(({ ex, days }) => {
      const line = document.createElement("div");
      line.textContent = tr.reminderMsg(ex.subject, days);
      el.examReminderList.appendChild(line);
    });
    el.reminderBanner.classList.remove("hidden");
  } else {
    el.reminderBanner.classList.add("hidden");
  }

  sorted.forEach((ex) => {
    const days = getDaysUntilExam(ex.date);
    const card = document.createElement("div");
    card.className = "exam-card" + (days >= 0 && days <= 14 ? " urgent" : "");

    const info = document.createElement("div");
    info.className = "exam-info";

    const title = document.createElement("div");
    title.className = "exam-title";
    title.textContent = ex.subject;

    const meta = document.createElement("div");
    meta.className = "exam-meta";
    meta.textContent = `${ex.date} · ${days < 0 ? tr.pastExam : tr.daysLeft(days)}`;

    info.append(title, meta);

    const actions = document.createElement("div");
    actions.className = "exam-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "deck-icon-btn";
    editBtn.textContent = "✎";
    editBtn.setAttribute("aria-label", `Edit ${ex.subject}`);
    editBtn.addEventListener("click", () => {
      state.editingExamId = ex.id;
      el.examSubjectInput.value = ex.subject;
      el.examDateInput.value = ex.date;
      el.examSaveBtn.textContent = tr.updateExamBtn;
      el.examCancelEdit.classList.remove("hidden");
      el.examSubjectInput.focus();
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "deck-icon-btn danger";
    delBtn.textContent = "✕";
    delBtn.setAttribute("aria-label", `Delete ${ex.subject}`);
    delBtn.addEventListener("click", () => {
      if (!window.confirm(tr.confirmDeleteExam(ex.subject))) return;
      state.exams = state.exams.filter((item) => item.id !== ex.id);
      if (state.editingExamId === ex.id) {
        state.editingExamId = null;
        el.examForm.reset();
        el.examCancelEdit.classList.add("hidden");
      }
      saveExams();
      renderExams();
    });

    actions.append(editBtn, delBtn);
    card.append(info, actions);
    el.examList.appendChild(card);
  });
}

function sendDailyExamNotifications() {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const today = getLocalDateKey();
  try {
    if (localStorage.getItem(STORAGE_NOTIF_DAY) === today) return;
  } catch {
    // Ignore storage read failure
  }
  const upcoming = getSortedExams()
    .map((ex) => ({ ex, days: getDaysUntilExam(ex.date) }))
    .filter((item) => item.days >= 0 && item.days <= 14);
  if (upcoming.length === 0) return;

  const first = upcoming[0];
  sendBrowserNotification("PadhoLite Exam Reminder", t().reminderMsg(first.ex.subject, first.days));
  try {
    localStorage.setItem(STORAGE_NOTIF_DAY, today);
  } catch {
    // Ignore storage write failure
  }
}

// --- Custom Decks ---
function createDeckByName(rawName) {
  const cleanName = rawName.trim();
  const duplicate = state.decks.find(
    (d) =>
      d.name.toLowerCase() === cleanName.toLowerCase() ||
      (d.name_hi && d.name_hi.toLowerCase() === cleanName.toLowerCase())
  );
  if (duplicate) return { deck: duplicate, created: false };

  const newDeck = {
    id: `deck-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name: cleanName,
    cards: []
  };
  state.decks.push(newDeck);
  saveDecks();
  return { deck: newDeck, created: true };
}

function renameDeck(deck) {
  const tr = t();
  const currentName = getDeckDisplayName(deck);
  const nextName = window.prompt(tr.renamePrompt, currentName);
  if (nextName === null) return;
  const trimmed = nextName.trim();
  if (!trimmed) return;

  if (state.prefs.lang === "hi" && deck.name_hi) {
    deck.name_hi = trimmed;
  } else {
    deck.name = trimmed;
    if (deck.name_hi) deck.name_hi = trimmed;
  }
  saveDecks();
  renderAll();
}

function deleteDeck(deck) {
  const tr = t();
  if (!window.confirm(tr.confirmDeleteDeck(getDeckDisplayName(deck)))) return;
  state.decks = state.decks.filter((d) => d.id !== deck.id);
  if (state.activeDeckId === deck.id) {
    state.activeDeckId = state.decks.length > 0 ? state.decks[0].id : null;
    state.cardIndex = 0;
    state.flipped = false;
  }
  saveDecks();
  renderAll();
}

function syncDeckSelect() {
  const tr = t();
  const previousVal = el.inputDeckSelect.value;
  el.inputDeckSelect.innerHTML = "";

  const prevAiVal = el.aiDeckSelect.value;
  el.aiDeckSelect.innerHTML = "";

  state.decks.forEach((deck) => {
    const opt = document.createElement("option");
    opt.value = deck.id;
    opt.textContent = getDeckDisplayName(deck);
    el.inputDeckSelect.appendChild(opt);

    const aiOpt = document.createElement("option");
    aiOpt.value = deck.id;
    aiOpt.textContent = getDeckDisplayName(deck);
    el.aiDeckSelect.appendChild(aiOpt);
  });

  const createOpt = document.createElement("option");
  createOpt.value = "__new__";
  createOpt.textContent = tr.createNewDeckOpt;
  el.inputDeckSelect.appendChild(createOpt);

  const aiTopicOpt = document.createElement("option");
  aiTopicOpt.value = "__topic__";
  aiTopicOpt.textContent = tr.aiNewTopicDeck;
  el.aiDeckSelect.appendChild(aiTopicOpt);

  if (previousVal === "__new__" || state.decks.length === 0) {
    el.inputDeckSelect.value = "__new__";
  } else if (state.decks.some((d) => d.id === previousVal)) {
    el.inputDeckSelect.value = previousVal;
  } else if (state.activeDeckId && state.decks.some((d) => d.id === state.activeDeckId)) {
    el.inputDeckSelect.value = state.activeDeckId;
  } else {
    el.inputDeckSelect.value = "__new__";
  }

  if (prevAiVal && (prevAiVal === "__topic__" || state.decks.some((d) => d.id === prevAiVal))) {
    el.aiDeckSelect.value = prevAiVal;
  } else if (state.activeDeckId && state.decks.some((d) => d.id === state.activeDeckId)) {
    el.aiDeckSelect.value = state.activeDeckId;
  } else {
    el.aiDeckSelect.value = "__topic__";
  }

  toggleNewDeckInputVisibility();
}

function toggleNewDeckInputVisibility() {
  const isNew = el.inputDeckSelect.value === "__new__" || state.decks.length === 0;
  el.newDeckFieldWrap.classList.toggle("hidden", !isNew);
}

function applyTranslations() {
  const tr = t();
  const isHi = state.prefs.lang === "hi";
  document.documentElement.lang = isHi ? "hi" : "en";

  el.skipLink.textContent = tr.skip;
  el.tagline.textContent = tr.tagline;
  el.toggleLang.textContent = tr.langBtn;
  el.toggleLang.setAttribute("aria-pressed", String(isHi));
  el.toggleLang.classList.toggle("active", isHi);

  el.toggleDyslexia.textContent = tr.easyRead;
  el.toggleContrast.textContent = tr.contrast;
  el.fontLabel.textContent = tr.textLabel;
  el.toggleBridge.textContent = state.prefs.bridge ? tr.bridgeOn : tr.bridgeOff;
  el.focusModeBtn.textContent = tr.focusBtn;
  el.exitFocusBtn.textContent = tr.exitFocusBtn;
  el.focusBarLabel.textContent = tr.focusActiveLabel;
  el.installBtn.textContent = tr.installBtn;

  el.headingDecks.textContent = tr.decksHeading;
  el.offlinePill.textContent = state.swReady ? tr.offlineReady : tr.offlineDefault;
  el.offlinePill.classList.toggle("offline-ready", state.swReady);

  el.newDeckBtn.textContent = tr.newDeckBtn;
  el.newDeckInput.placeholder = tr.newDeckPlaceholder;
  el.createDeckSubmit.textContent = tr.createBtn;
  el.createDeckCancel.textContent = tr.cancelBtn;

  el.headingTimer.textContent = tr.timerHeading;
  el.presetCustom.textContent = tr.presetCustom;
  el.labelCustomFocus.textContent = tr.customFocusLabel;
  el.labelCustomBreak.textContent = tr.customBreakLabel;
  el.applyCustomTimer.textContent = tr.setBtn;
  el.timerStartBtn.textContent = tr.startBtn;
  el.timerPauseBtn.textContent = tr.pauseBtn;
  el.timerResetBtn.textContent = tr.resetBtn;

  el.headingProgress.textContent = tr.progressHeading;
  el.labelMastered.textContent = tr.masteredLabel;
  el.labelTotal.textContent = tr.totalLabel;
  el.labelStreak.textContent = tr.streakLabel;
  el.labelReviewed.textContent = tr.reviewedLabel;
  el.headingTracker.textContent = tr.trackerHeading;
  el.labelLast7.textContent = tr.last7Label;
  el.labelPerDeck.textContent = tr.perDeckLabel;

  el.headingExams.textContent = tr.examsHeading;
  el.examSubjectInput.placeholder = tr.examSubjectPh;
  el.examSaveBtn.textContent = state.editingExamId ? tr.updateExamBtn : tr.addExamBtn;
  el.examCancelEdit.textContent = tr.cancelBtn;
  el.examHonestNote.textContent = tr.examHonestNote;
  el.dismissBannerBtn.textContent = tr.dismissBtn;

  el.headingShare.textContent = tr.shareHeading;
  el.shareDesc.textContent = tr.shareDesc;
  el.exportBtn.textContent = tr.exportBtn;
  el.exportAllBtn.textContent = tr.exportAllBtn;
  el.importLabel.textContent = tr.importBtn;

  el.tabStudy.textContent = tr.tabStudy;
  el.tabQuiz.textContent = tr.tabQuiz;
  el.tabAdd.textContent = tr.tabAdd;

  el.labelFrontFace.textContent = tr.frontFace;
  el.labelBackFace.textContent = tr.backFace;
  el.labelBridgeTitle.textContent = tr.bridgeTitle;

  el.prevBtn.textContent = tr.prevBtn;
  el.flipBtn.textContent = tr.flipBtn;
  el.nextBtn.textContent = tr.nextBtn;
  el.speakBtn.textContent = tr.speakBtn;
  el.deleteCardBtn.textContent = tr.deleteBtn;

  el.headingQuiz.textContent = tr.quizHeading;
  el.quizSpeakBtn.textContent = tr.quizListen;
  el.quizNextBtn.textContent = tr.quizNext;

  el.headingAiQuiz.textContent = tr.aiHeading;
  el.aiOnlineNote.textContent = tr.aiOnlineNote;
  el.labelAiKey.textContent = tr.aiKeyLabel;
  el.aiApiKey.placeholder = tr.aiKeyPh;
  el.saveAiKeyBtn.textContent = tr.saveKeyBtn;
  el.clearAiKeyBtn.textContent = tr.clearKeyBtn;
  el.labelAiTopic.textContent = tr.aiTopicLabel;
  el.aiTopicInput.placeholder = tr.aiTopicPh;
  el.labelAiCount.textContent = tr.aiCountLabel;
  el.labelAiDeck.textContent = tr.aiDeckLabel;
  el.aiGenerateBtn.textContent = tr.aiGenBtn;

  el.headingAdd.textContent = tr.addHeading;
  el.labelInputDeck.textContent = tr.inputDeckSelect;
  el.labelInputNewDeck.textContent = tr.inputNewDeck;
  el.inputNewDeck.placeholder = tr.inputNewDeckPh;
  el.labelInputTerm.textContent = tr.inputTerm;
  el.labelInputMeaning.textContent = tr.inputMeaning;
  el.labelInputTermHi.textContent = tr.inputTermHi;
  el.labelInputMeaningHi.textContent = tr.inputMeaningHi;
  el.labelInputBridge.textContent = tr.inputBridge;
  el.saveCardBtn.textContent = tr.saveCardBtn;

  el.footerText.innerHTML = tr.footer;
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

  el.fontRange.value = String(state.prefs.fontSize);
  el.bridgeBox.classList.toggle("hidden", !state.prefs.bridge);
}

function renderSidebar() {
  const tr = t();
  const activeDeck = getActiveDeck();
  el.deckList.innerHTML = "";

  if (state.decks.length === 0) {
    const emptyP = document.createElement("p");
    emptyP.className = "muted small";
    emptyP.textContent = tr.noDecksMsg;
    el.deckList.appendChild(emptyP);
  } else {
    state.decks.forEach((deck) => {
      const row = document.createElement("div");
      row.className = "deck-row";
      row.setAttribute("role", "listitem");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "deck-item" + (activeDeck && deck.id === activeDeck.id ? " active" : "");

      const nameSpan = document.createElement("span");
      nameSpan.className = "deck-name-text";
      nameSpan.textContent = getDeckDisplayName(deck);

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

      const renameBtn = document.createElement("button");
      renameBtn.type = "button";
      renameBtn.className = "deck-icon-btn";
      renameBtn.textContent = "✎";
      renameBtn.title = tr.renameTitle;
      renameBtn.setAttribute("aria-label", `${tr.renameTitle}: ${getDeckDisplayName(deck)}`);
      renameBtn.addEventListener("click", () => renameDeck(deck));

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "deck-icon-btn danger";
      deleteBtn.textContent = "✕";
      deleteBtn.title = tr.deleteDeckTitle;
      deleteBtn.setAttribute("aria-label", `${tr.deleteDeckTitle}: ${getDeckDisplayName(deck)}`);
      deleteBtn.addEventListener("click", () => deleteDeck(deck));

      row.append(btn, renameBtn, deleteBtn);
      el.deckList.appendChild(row);
    });
  }

  const total = activeDeck ? activeDeck.cards.length : 0;
  const mastered = activeDeck ? activeDeck.cards.filter((c) => c.mastered).length : 0;
  const pct = total === 0 ? 0 : Math.round((mastered / total) * 100);

  const reviewedToday = state.stats.reviewedIdsToday.length;
  const goalPct = Math.min(100, Math.round((reviewedToday / DAILY_GOAL) * 100));

  el.activeDeckTitle.textContent = activeDeck ? getDeckDisplayName(activeDeck) : tr.noDeckBadge;
  el.statMastered.textContent = String(mastered);
  el.statTotal.textContent = String(total);
  el.statStreak.textContent = String(state.stats.streak);
  el.statReviewed.textContent = String(reviewedToday);
  el.progressFill.style.width = `${pct}%`;
  el.progressText.textContent = tr.progressPct(pct);

  el.goalLabel.textContent = tr.goalText(reviewedToday, DAILY_GOAL);
  el.goalPct.textContent = `${goalPct}%`;
  el.goalFill.style.width = `${goalPct}%`;
}

function renderCard() {
  const tr = t();
  const deck = getActiveDeck();
  if (!deck || deck.cards.length === 0) {
    el.cardCounter.textContent = tr.zeroCards;
    el.cardStatusTag.textContent = tr.emptyTag;
    el.frontTerm.textContent = deck ? tr.emptyCardMsg : tr.noDecksMsg;
    el.masterBtn.textContent = tr.gotItBtn;
    el.cardFront.classList.remove("hidden");
    el.cardBack.classList.add("hidden");
    return;
  }

  if (state.cardIndex >= deck.cards.length) state.cardIndex = deck.cards.length - 1;
  if (state.cardIndex < 0) state.cardIndex = 0;

  const card = deck.cards[state.cardIndex];
  el.cardCounter.textContent = tr.cardCounter(state.cardIndex + 1, deck.cards.length);
  el.cardStatusTag.textContent = card.mastered ? tr.masteredTag : tr.learningTag;
  el.masterBtn.textContent = card.mastered ? tr.markUnreadBtn : tr.gotItBtn;

  el.frontTerm.textContent = getCardFront(card);
  el.backMeaning.textContent = getCardBack(card);
  el.backBridge.textContent = card.bridge || tr.bridgeFallback;

  el.cardFront.classList.toggle("hidden", state.flipped);
  el.cardBack.classList.toggle("hidden", !state.flipped);
}

function renderAll() {
  applyPrefs();
  applyTranslations();
  renderSidebar();
  renderTimer();
  renderStudyTracker();
  renderExams();
  syncDeckSelect();
  renderCard();
  if (state.mode === "quiz") {
    loadQuizQuestion();
  }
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
  if (mode === "add") {
    syncDeckSelect();
    if (state.activeDeckId && state.decks.some((d) => d.id === state.activeDeckId)) {
      el.inputDeckSelect.value = state.activeDeckId;
      toggleNewDeckInputVisibility();
    }
  }
}

function flipCard() {
  const deck = getActiveDeck();
  if (!deck || deck.cards.length === 0 || state.isTurning) return;

  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const completeFlip = () => {
    state.flipped = !state.flipped;
    if (state.flipped) {
      recordCardReview(deck.cards[state.cardIndex].id);
      renderSidebar();
    }
    renderCard();
  };

  if (prefersReduced) {
    completeFlip();
    return;
  }

  state.isTurning = true;
  el.flashcard.classList.add("is-turning");
  window.setTimeout(() => {
    completeFlip();
    el.flashcard.classList.remove("is-turning");
    state.isTurning = false;
  }, 175);
}

function moveCard(delta) {
  const deck = getActiveDeck();
  if (!deck || deck.cards.length === 0) return;
  const len = deck.cards.length;
  state.cardIndex = (state.cardIndex + delta + len) % len;
  state.flipped = false;
  renderCard();
}

function speakText(text) {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined" || !text) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = state.prefs.lang === "hi" ? "hi-IN" : "en-US";
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore browser speech errors gracefully
  }
}

function speakActiveCard() {
  const deck = getActiveDeck();
  if (!deck || deck.cards.length === 0) return;
  const card = deck.cards[state.cardIndex];
  const backText = getCardBack(card);
  const text = state.flipped
    ? `${backText}${state.prefs.bridge && card.bridge ? ". " + card.bridge : ""}`
    : getCardFront(card);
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
  const tr = t();
  const deck = getActiveDeck();
  el.quizOptions.innerHTML = "";
  el.quizFeedback.textContent = "";
  state.quizAnswered = false;
  state.quizCurrent = null;

  if (!deck || deck.cards.length < 2) {
    el.quizQuestion.textContent = tr.quizNeedMore;
    el.quizScore.textContent = tr.quizScore(state.quizScore, state.quizAttempts);
    return;
  }

  const target = deck.cards[Math.floor(Math.random() * deck.cards.length)];
  const distractors = shuffle(deck.cards.filter((c) => c.id !== target.id)).slice(0, 3);
  const options = shuffle([target, ...distractors]);

  state.quizCurrent = target;
  el.quizQuestion.textContent = tr.quizPrompt(getCardFront(target));
  el.quizScore.textContent = tr.quizScore(state.quizScore, state.quizAttempts);

  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-opt";
    btn.dataset.cardId = opt.id;
    btn.textContent = getCardBack(opt);
    btn.addEventListener("click", () => handleQuizAnswer(btn, opt.id === target.id));
    el.quizOptions.appendChild(btn);
  });
}

function handleQuizAnswer(clickedBtn, isCorrect) {
  if (state.quizAnswered || !state.quizCurrent) return;
  const tr = t();
  state.quizAnswered = true;
  state.quizAttempts++;
  recordCardReview(state.quizCurrent.id);
  renderSidebar();

  if (isCorrect) {
    state.quizScore++;
    clickedBtn.classList.add("correct");
    el.quizFeedback.textContent = tr.quizCorrect;
  } else {
    clickedBtn.classList.add("wrong");
    el.quizFeedback.textContent = tr.quizWrong(getCardBack(state.quizCurrent));
    Array.from(el.quizOptions.children).forEach((b) => {
      if (b.dataset.cardId === state.quizCurrent.id) b.classList.add("correct");
    });
  }
  el.quizScore.textContent = tr.quizScore(state.quizScore, state.quizAttempts);
}

// --- Optional AI Quiz Generator (Online Only via Google Gemini REST API) ---
function stripMarkdownFences(text) {
  return String(text)
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
}

function validateAiQuizArray(parsed) {
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("Empty or non-array JSON");
  }
  return parsed.map((item, idx) => {
    if (
      !item ||
      typeof item.question !== "string" ||
      typeof item.answer !== "string" ||
      !Array.isArray(item.wrong) ||
      item.wrong.length < 3 ||
      typeof item.hi_question !== "string" ||
      typeof item.hi_answer !== "string"
    ) {
      throw new Error(`Invalid item at index ${idx}`);
    }
    return {
      question: item.question.trim(),
      answer: item.answer.trim(),
      wrong: item.wrong.slice(0, 3).map((w) => String(w).trim()),
      hi_question: item.hi_question.trim(),
      hi_answer: item.hi_answer.trim()
    };
  });
}

async function generateAiQuiz(topic, count, apiKey) {
  const prompt = [
    `Generate ${count} concise, accurate multiple-choice study flashcards for a B.Tech / college beginner on the topic "${topic}".`,
    `Return ONLY a valid JSON array with no markdown, no explanation, and no code fences.`,
    `Each array element must strictly match this shape:`,
    `{"question":"...","answer":"...","wrong":["...","...","..."],"hi_question":"...","hi_answer":"..."}`,
    `Keep answers clear and 1-2 sentences max. Provide accurate simple Hindi in hi_question and hi_answer.`
  ].join("\n");

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.5 }
    })
  });

  if (!response.ok) {
    let errText = `HTTP ${response.status}`;
    try {
      const errJson = await response.json();
      if (errJson && errJson.error && errJson.error.message) {
        errText = errJson.error.message;
      }
    } catch {
      // Keep HTTP status fallback
    }
    throw new Error(errText);
  }

  const data = await response.json();
  const rawText =
    data &&
    data.candidates &&
    data.candidates[0] &&
    data.candidates[0].content &&
    data.candidates[0].content.parts &&
    data.candidates[0].content.parts[0] &&
    data.candidates[0].content.parts[0].text;

  if (!rawText) throw new Error("Empty model response");

  const cleaned = stripMarkdownFences(rawText);
  const startIdx = cleaned.indexOf("[");
  const endIdx = cleaned.lastIndexOf("]");
  const jsonSlice = startIdx !== -1 && endIdx !== -1 ? cleaned.slice(startIdx, endIdx + 1) : cleaned;
  const parsed = JSON.parse(jsonSlice);
  return validateAiQuizArray(parsed);
}

// --- Export / Import ---
function downloadJson(filename, obj) {
  const payload = JSON.stringify(obj, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  return Math.max(1, Math.round(payload.length / 1024));
}

function exportActiveDeck() {
  const tr = t();
  const deck = getActiveDeck();
  if (!deck) {
    el.shareStatus.textContent = tr.noDeckExport;
    return;
  }
  const slug = deck.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "deck";
  const kb = downloadJson(`${slug}.json`, deck);
  el.shareStatus.textContent = tr.exportedMsg(getDeckDisplayName(deck), kb);
}

function exportAllDecks() {
  const tr = t();
  if (state.decks.length === 0) {
    el.shareStatus.textContent = tr.noDeckExport;
    return;
  }
  const kb = downloadJson("padholite-all-decks.json", {
    app: "PadhoLite",
    version: 4,
    decks: state.decks
  });
  el.shareStatus.textContent = tr.exportedAllMsg(state.decks.length, kb);
}

function sanitizeImportedDeck(rawDeck, offset = 0) {
  if (!rawDeck || typeof rawDeck.name !== "string" || !Array.isArray(rawDeck.cards)) {
    return null;
  }
  const cleanCards = rawDeck.cards
    .filter((c) => c && typeof c.term === "string" && typeof c.meaning === "string")
    .map((c, idx) => ({
      id: `imp-${Date.now()}-${offset}-${idx}`,
      term: c.term.trim(),
      meaning: c.meaning.trim(),
      front_hi: typeof c.front_hi === "string" ? c.front_hi.trim() : "",
      back_hi: typeof c.back_hi === "string" ? c.back_hi.trim() : "",
      bridge: typeof c.bridge === "string" ? c.bridge.trim() : "",
      wrong: Array.isArray(c.wrong) ? c.wrong.map(String) : undefined,
      mastered: Boolean(c.mastered)
    }));
  if (cleanCards.length === 0 && rawDeck.cards.length > 0) return null;

  return {
    id: `deck-${Date.now()}-${offset}`,
    name: rawDeck.name.trim() || "Imported Deck",
    name_hi: typeof rawDeck.name_hi === "string" ? rawDeck.name_hi.trim() : "",
    cards: cleanCards
  };
}

function importDeckFile(file) {
  if (!file) return;
  const tr = t();
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      if (data && Array.isArray(data.decks)) {
        const importedDecks = data.decks.map((d, i) => sanitizeImportedDeck(d, i)).filter(Boolean);
        if (importedDecks.length === 0) throw new Error("No valid decks");

        state.decks.push(...importedDecks);
        state.activeDeckId = importedDecks[0].id;
        state.cardIndex = 0;
        state.flipped = false;
        saveDecks();
        renderAll();
        el.shareStatus.textContent = tr.importedMultiMsg(importedDecks.length);
        return;
      }

      const newDeck = sanitizeImportedDeck(data, 0);
      if (!newDeck || newDeck.cards.length === 0) throw new Error("Invalid format");

      state.decks.push(newDeck);
      state.activeDeckId = newDeck.id;
      state.cardIndex = 0;
      state.flipped = false;
      saveDecks();
      renderAll();
      el.shareStatus.textContent = tr.importedMsg(getDeckDisplayName(newDeck), newDeck.cards.length);
    } catch {
      el.shareStatus.textContent = tr.importErr;
    }
  };
  reader.readAsText(file);
}

function initPWA() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    el.installBtn.classList.remove("hidden");
  });

  window.addEventListener("appinstalled", () => {
    state.deferredPrompt = null;
    el.installBtn.classList.add("hidden");
  });

  el.installBtn.addEventListener("click", async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
    el.installBtn.classList.add("hidden");
  });

  if (!("serviceWorker" in navigator)) return;
  if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;

  navigator.serviceWorker
    .register("./sw.js")
    .then((reg) => {
      const markReady = () => {
        state.swReady = true;
        applyTranslations();
      };

      if (reg.active || navigator.serviceWorker.controller) {
        markReady();
      }
      if (reg.installing) {
        reg.installing.addEventListener("statechange", (e) => {
          if (e.target.state === "activated") markReady();
        });
      }
      navigator.serviceWorker.ready.then(markReady).catch(() => {});
    })
    .catch(() => {
      // Service worker registration skipped if unsupported
    });
}

// --- Event Bindings ---
el.newDeckBtn.addEventListener("click", () => {
  el.newDeckMsg.textContent = "";
  el.newDeckForm.classList.toggle("hidden");
  if (!el.newDeckForm.classList.contains("hidden")) {
    el.newDeckInput.focus();
  }
});

el.createDeckCancel.addEventListener("click", () => {
  el.newDeckInput.value = "";
  el.newDeckMsg.textContent = "";
  el.newDeckForm.classList.add("hidden");
});

el.newDeckForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const tr = t();
  const name = el.newDeckInput.value.trim();
  if (!name) {
    el.newDeckMsg.textContent = tr.deckEmptyErr;
    return;
  }
  const { deck, created } = createDeckByName(name);
  if (!created) {
    el.newDeckMsg.textContent = tr.deckDupErr;
    return;
  }
  state.activeDeckId = deck.id;
  state.cardIndex = 0;
  state.flipped = false;
  el.newDeckInput.value = "";
  el.newDeckForm.classList.add("hidden");
  el.newDeckMsg.textContent = "";
  renderAll();
});

// Timer events
el.preset25.addEventListener("click", () => setTimerPreset("25-5", 25, 5));
el.preset50.addEventListener("click", () => setTimerPreset("50-10", 50, 10));
el.presetCustom.addEventListener("click", () => {
  pauseTimer();
  state.timer.preset = "custom";
  renderTimer();
});
el.applyCustomTimer.addEventListener("click", () => {
  const f = Math.min(180, Math.max(1, Number(el.customFocusMin.value) || 25));
  const b = Math.min(60, Math.max(1, Number(el.customBreakMin.value) || 5));
  el.customFocusMin.value = String(f);
  el.customBreakMin.value = String(b);
  setTimerPreset("custom", f, b);
  el.timerStatus.textContent = t().timerCustomSaved(f, b);
});
el.timerStartBtn.addEventListener("click", startTimer);
el.timerPauseBtn.addEventListener("click", pauseTimer);
el.timerResetBtn.addEventListener("click", resetTimer);

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && state.timer.running) tickTimer();
});

// Focus mode events
el.focusModeBtn.addEventListener("click", () => setFocusMode(!state.focusMode));
el.exitFocusBtn.addEventListener("click", () => setFocusMode(false));
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && state.focusMode) {
    setFocusMode(false);
  }
});

// Exam events
el.examForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const tr = t();
  const subject = el.examSubjectInput.value.trim();
  const date = el.examDateInput.value;
  if (!subject || !date) {
    el.examMsg.textContent = tr.examMissingErr;
    return;
  }

  if (state.editingExamId) {
    const target = state.exams.find((x) => x.id === state.editingExamId);
    if (target) {
      target.subject = subject;
      target.date = date;
    }
    state.editingExamId = null;
    el.examCancelEdit.classList.add("hidden");
  } else {
    state.exams.push({ id: `exam-${Date.now()}`, subject, date });
  }

  el.examForm.reset();
  el.examMsg.textContent = "";
  saveExams();
  applyTranslations();
  renderExams();
});

el.examCancelEdit.addEventListener("click", () => {
  state.editingExamId = null;
  el.examForm.reset();
  el.examCancelEdit.classList.add("hidden");
  applyTranslations();
});

el.dismissBannerBtn.addEventListener("click", () => {
  state.bannerDismissed = true;
  el.reminderBanner.classList.add("hidden");
});

el.enableNotifBtn.addEventListener("click", async () => {
  const tr = t();
  if (!("Notification" in window)) {
    el.examMsg.textContent = tr.notifUnsupported;
    return;
  }
  if (Notification.permission === "granted") {
    el.examMsg.textContent = tr.notifEnabled;
    sendDailyExamNotifications();
    return;
  }
  if (Notification.permission === "denied") {
    el.examMsg.textContent = tr.notifBlocked;
    return;
  }
  const result = await Notification.requestPermission();
  if (result === "granted") {
    el.examMsg.textContent = tr.notifEnabled;
    renderExams();
    sendDailyExamNotifications();
  } else {
    el.examMsg.textContent = tr.notifBlocked;
  }
});

// AI Quiz events
el.aiApiKey.value = loadApiKey();

el.saveAiKeyBtn.addEventListener("click", () => {
  const key = el.aiApiKey.value.trim();
  try {
    localStorage.setItem(STORAGE_GEMINI_KEY, key);
  } catch {
    // Ignore storage error
  }
  el.aiStatusMsg.textContent = key ? t().aiKeySaved : t().aiNeedKey;
});

el.clearAiKeyBtn.addEventListener("click", () => {
  el.aiApiKey.value = "";
  try {
    localStorage.removeItem(STORAGE_GEMINI_KEY);
  } catch {
    // Ignore storage error
  }
  el.aiStatusMsg.textContent = t().aiKeyCleared;
});

el.aiQuizForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const tr = t();
  const key = (el.aiApiKey.value.trim() || loadApiKey()).trim();
  const topic = el.aiTopicInput.value.trim();
  const count = Number(el.aiCountInput.value);

  if (!key) {
    el.aiStatusMsg.textContent = tr.aiNeedKey;
    return;
  }
  if (!topic || Number.isNaN(count) || count < 5 || count > 10) {
    el.aiStatusMsg.textContent = tr.aiNeedTopic;
    return;
  }
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    el.aiStatusMsg.textContent = tr.aiOfflineErr;
    return;
  }

  try {
    localStorage.setItem(STORAGE_GEMINI_KEY, key);
  } catch {
    // Ignore storage error
  }

  el.aiGenerateBtn.disabled = true;
  el.aiStatusMsg.textContent = tr.aiGenerating;

  try {
    const items = await generateAiQuiz(topic, count, key);
    let destDeck = null;
    if (el.aiDeckSelect.value === "__topic__" || state.decks.length === 0) {
      destDeck = createDeckByName(topic).deck;
    } else {
      destDeck = state.decks.find((d) => d.id === el.aiDeckSelect.value) || createDeckByName(topic).deck;
    }

    items.forEach((item, idx) => {
      destDeck.cards.push({
        id: `ai-${Date.now()}-${idx}`,
        term: item.question,
        meaning: item.answer,
        front_hi: item.hi_question,
        back_hi: item.hi_answer,
        bridge: "",
        wrong: item.wrong,
        mastered: false
      });
    });

    state.activeDeckId = destDeck.id;
    state.cardIndex = 0;
    state.flipped = false;
    saveDecks();
    renderAll();
    el.aiStatusMsg.textContent = tr.aiSuccess(items.length, getDeckDisplayName(destDeck));
    el.aiTopicInput.value = "";
  } catch (err) {
    const msg =
      typeof navigator !== "undefined" && !navigator.onLine
        ? tr.aiOfflineErr
        : tr.aiApiErr(err && err.message ? err.message : "Unknown error");
    el.aiStatusMsg.textContent = msg;
  } finally {
    el.aiGenerateBtn.disabled = false;
  }
});

// Card & UI events
el.inputDeckSelect.addEventListener("change", toggleNewDeckInputVisibility);
el.flashcard.addEventListener("click", flipCard);
el.prevBtn.addEventListener("click", () => moveCard(-1));
el.flipBtn.addEventListener("click", flipCard);
el.nextBtn.addEventListener("click", () => moveCard(1));
el.speakBtn.addEventListener("click", speakActiveCard);

el.masterBtn.addEventListener("click", () => {
  const deck = getActiveDeck();
  if (!deck || deck.cards.length === 0) return;
  const card = deck.cards[state.cardIndex];
  card.mastered = !card.mastered;
  if (card.mastered) recordCardReview(card.id);
  saveDecks();
  renderAll();
});

el.deleteCardBtn.addEventListener("click", () => {
  const deck = getActiveDeck();
  if (!deck || deck.cards.length === 0) return;
  deck.cards.splice(state.cardIndex, 1);
  if (state.cardIndex >= deck.cards.length) state.cardIndex = Math.max(0, deck.cards.length - 1);
  state.flipped = false;
  saveDecks();
  renderAll();
});

el.toggleLang.addEventListener("click", () => {
  state.prefs.lang = state.prefs.lang === "en" ? "hi" : "en";
  savePrefs();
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
  applyTranslations();
});

el.fontRange.addEventListener("input", (e) => {
  state.prefs.fontSize = Number(e.target.value);
  savePrefs();
  applyPrefs();
});

el.tabStudy.addEventListener("click", () => setMode("study"));
el.tabQuiz.addEventListener("click", () => setMode("quiz"));
el.tabAdd.addEventListener("click", () => setMode("add"));

el.quizNextBtn.addEventListener("click", loadQuizQuestion);
el.quizSpeakBtn.addEventListener("click", () => {
  if (state.quizCurrent) speakText(t().quizPrompt(getCardFront(state.quizCurrent)));
});

el.exportBtn.addEventListener("click", exportActiveDeck);
el.exportAllBtn.addEventListener("click", exportAllDecks);
el.importInput.addEventListener("change", (e) => {
  importDeckFile(e.target.files[0]);
  e.target.value = "";
});

document.querySelector(".file-label").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.code === "Space") {
    e.preventDefault();
    el.importInput.click();
  }
});

el.addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const tr = t();
  const selectedId = el.inputDeckSelect.value;
  const term = el.inputTerm.value.trim();
  const meaning = el.inputMeaning.value.trim();
  const frontHi = el.inputTermHi.value.trim();
  const backHi = el.inputMeaningHi.value.trim();
  const bridge = el.inputBridge.value.trim();

  let targetDeck = null;
  if (selectedId === "__new__" || state.decks.length === 0) {
    const newName = el.inputNewDeck.value.trim();
    if (!newName || !term || !meaning) {
      el.formMsg.textContent = tr.formMissing;
      return;
    }
    targetDeck = createDeckByName(newName).deck;
  } else {
    targetDeck = state.decks.find((d) => d.id === selectedId);
    if (!targetDeck || !term || !meaning) {
      el.formMsg.textContent = tr.formMissing;
      return;
    }
  }

  targetDeck.cards.push({
    id: `card-${Date.now()}`,
    term,
    meaning,
    front_hi: frontHi,
    back_hi: backHi,
    bridge,
    mastered: false
  });

  state.activeDeckId = targetDeck.id;
  state.cardIndex = targetDeck.cards.length - 1;
  state.flipped = false;
  saveDecks();
  renderAll();
  el.inputDeckSelect.value = targetDeck.id;
  toggleNewDeckInputVisibility();

  el.inputNewDeck.value = "";
  el.inputTerm.value = "";
  el.inputMeaning.value = "";
  el.inputTermHi.value = "";
  el.inputMeaningHi.value = "";
  el.inputBridge.value = "";
  el.formMsg.textContent = tr.formSaved(getDeckDisplayName(targetDeck));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && state.focusMode) {
    setFocusMode(false);
    return;
  }
  const tag = document.activeElement ? document.activeElement.tagName : "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || state.mode !== "study") return;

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
sendDailyExamNotifications();
initPWA();
