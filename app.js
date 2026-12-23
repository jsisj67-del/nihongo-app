const STORAGE_KEY = "nihongo_words_v1";
const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Tải dữ liệu từ localStorage hoặc dùng dữ liệu mẫu
let words = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_WORDS.map(w => ({
  ...w,
  nextReview: 0
}));

let dueWords = [];
let currentWord = null;
let isFlipped = false;

function saveWords() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
}

function loadDueWords() {
  const now = Date.now();
  dueWords = words.filter(w => !w.nextReview || w.nextReview <= now);
  document.getElementById("stats").textContent =
    `Cần ôn hôm nay: ${dueWords.length} từ | Tổng: ${words.length} từ`;

  if (dueWords.length === 0) {
    document.getElementById("flashcard").classList.add("hidden");
    document.getElementById("srs-controls").classList.add("hidden");
    document.querySelector(".btn-audio").classList.add("hidden");
    document.getElementById("done-message").classList.remove("hidden");
    return;
  }

  document.getElementById("flashcard").classList.remove("hidden");
  document.querySelector(".btn-audio").classList.remove("hidden");
  document.getElementById("done-message").classList.add("hidden");

  currentWord = dueWords[0];
  isFlipped = false;

  document.getElementById("card-level").textContent = currentWord.level || "N4";
  document.getElementById("word-kanji").textContent = currentWord.kanji;
  document.getElementById("word-kana").textContent = currentWord.kana;
  document.getElementById("word-hanviet").textContent = currentWord.hanviet || "";
  document.getElementById("word-meaning").textContent = currentWord.meaning;

  document.getElementById("card-front").classList.remove("hidden");
  document.getElementById("card-back").classList.add("hidden");
  document.getElementById("srs-controls").classList.add("hidden");
}

function flipCard() {
  if (!currentWord) return;
  isFlipped = !isFlipped;
  document.getElementById("card-front").classList.toggle("hidden", isFlipped);
  document.getElementById("card-back").classList.toggle("hidden", !isFlipped);
  document.getElementById("srs-controls").classList.toggle("hidden", !isFlipped);
  if (isFlipped) speakWord();
}

function speakWord(event) {
  if (event) event.stopPropagation();
  if (!currentWord || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(currentWord.kana || currentWord.kanji);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

function rateWord(days) {
  if (!currentWord) return;
  const target = words.find(w => w.id === currentWord.id);
  if (target) {
    target.nextReview = Date.now() + days * MS_PER_DAY;
    saveWords();
  }
  loadDueWords();
}

function resetProgress() {
  words.forEach(w => w.nextReview = 0);
  saveWords();
  loadDueWords();
}

function addWord(event) {
  event.preventDefault();
  const newWord = {
    id: Date.now(),
    kanji: document.getElementById("in-kanji").value.trim(),
    kana: document.getElementById("in-kana").value.trim(),
    hanviet: document.getElementById("in-hanviet").value.trim().toUpperCase(),
    meaning: document.getElementById("in-meaning").value.trim(),
    level: document.getElementById("in-level").value.trim() || "N4",
    nextReview: 0
  };
  words.push(newWord);
  saveWords();
  event.target.reset();
  loadDueWords();
}

function exportData() {
  const blob = new Blob([JSON.stringify(words, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "nihongo-backup.json";
  a.click();
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (Array.isArray(parsed)) {
        words = parsed;
        saveWords();
        loadDueWords();
        alert("Đã nhập dữ liệu thành công!");
      }
    } catch {
      alert("File JSON không hợp lệ.");
    }
  };
  reader.readAsText(file);
}

// Khởi chạy
loadDueWords();
