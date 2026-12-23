const KEYS = {
  words: "nihongo_words_v1",
  migrated: "nihongo_migrated_v2",
  kanjiDone: "nihongo_kanji_done_v1",
  grammarDone: "nihongo_grammar_done_v1",
  reflexDone: "nihongo_reflex_done_v1",
  daily: "nihongo_daily_v1",
  ai: "nihongo_ai_config_v1"
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const DAILY_MISSIONS = [
  { key: "vocab", label: "📚 Ôn 15 từ vựng SRS", target: 15, xp: 5, tab: "vocab", filter: "ALL", mode: "due", cta: "Ôn từ ngay →" },
  { key: "vocabAudio", label: "🔊 Nghe phát âm 10 từ vựng", target: 10, xp: 3, tab: "vocab", filter: "ALL", mode: "all", cta: "Luyện nghe →" },
  { key: "kanji", label: "漢 Học / đánh dấu nhớ 5 chữ Kanji", target: 5, xp: 10, tab: "kanji", filter: "ALL", cta: "Học Kanji →" },
  { key: "kanjiWrite", label: "🖌️ Tập viết tay 3 chữ Kanji trên khung", target: 3, xp: 8, tab: "kanji", filter: "ALL", cta: "Tập viết →" },
  { key: "grammar", label: "📖 Làm đúng 3 câu trắc nghiệm Ngữ pháp", target: 3, xp: 15, tab: "grammar", filter: "ALL", cta: "Học ngữ pháp →" },
  { key: "grammarN4", label: "🎯 Chinh phục 2 mẫu Ngữ pháp N4/N3", target: 2, xp: 20, tab: "grammar", filter: "N4", cta: "Luyện N4/N3 →" },
  { key: "reflex", label: "✍️ Dịch phản xạ Việt → Nhật 4 câu (≥60 điểm)", target: 4, xp: 15, tab: "reflex", filter: "ALL", cta: "Luyện phản xạ →" },
  { key: "reflexHard", label: "🔥 Đạt ≥80 điểm 2 câu phản xạ bất kỳ", target: 2, xp: 25, tab: "reflex", filter: "N3", cta: "Thử thách cao →" }
];

function getTodayKey(offsetDays = 0) {
  const d = new Date(Date.now() + offsetDays * MS_PER_DAY);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.add("hidden"), 2300);
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function speakJa(text) {
  if (!text || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  u.rate = 0.92;
  window.speechSynthesis.speak(u);
}

/* ---------- STATE & SAFE MIGRATION ---------- */
let words = readJson(KEYS.words, null);
if (!Array.isArray(words) || words.length === 0) {
  words = DEFAULT_WORDS.map(w => ({ ...w, nextReview: 0 }));
  writeJson(KEYS.words, words);
  localStorage.setItem(KEYS.migrated, "1");
} else if (!localStorage.getItem(KEYS.migrated)) {
  const existingKanji = new Set(words.map(w => w.kanji));
  DEFAULT_WORDS.forEach(def => {
    const match = words.find(w => w.kanji === def.kanji);
    if (match) {
      match.category = match.category || def.category;
      match.example = match.example || def.example;
      match.level = match.level || def.level;
    } else if (!existingKanji.has(def.kanji)) {
      words.push({ ...def, nextReview: 0 });
    }
  });
  writeJson(KEYS.words, words);
  localStorage.setItem(KEYS.migrated, "1");
}

let kanjiDone = new Set(readJson(KEYS.kanjiDone, []));
let grammarDone = new Set(readJson(KEYS.grammarDone, []));
let reflexDone = new Set(readJson(KEYS.reflexDone, []));

function freshDaily(prev = {}) {
  const yesterday = getTodayKey(-1);
  const keepStreak = prev.lastCompleteDate === yesterday || prev.lastCompleteDate === getTodayKey();
  return {
    date: getTodayKey(),
    streak: keepStreak ? (prev.streak || 0) : 0,
    lastCompleteDate: prev.lastCompleteDate || null,
    xp: prev.xp || 0,
    bonusClaimed: false,
    progress: { vocab: 0, vocabAudio: 0, kanji: 0, kanjiWrite: 0, grammar: 0, grammarN4: 0, reflex: 0, reflexHard: 0 },
    dailyIds: { kanji: [], kanjiWrite: [], reflex: [], reflexHard: [], grammar: [], grammarN4: [] }
  };
}

let daily = readJson(KEYS.daily, null);
if (!daily || daily.date !== getTodayKey()) {
  daily = freshDaily(daily || {});
  writeJson(KEYS.daily, daily);
} else {
  daily.progress = { vocab: 0, vocabAudio: 0, kanji: 0, kanjiWrite: 0, grammar: 0, grammarN4: 0, reflex: 0, reflexHard: 0, ...(daily.progress || {}) };
  daily.dailyIds = { kanji: [], kanjiWrite: [], reflex: [], reflexHard: [], grammar: [], grammarN4: [], ...(daily.dailyIds || {}) };
}

function addMissionProgress(type, uniqueId = null, xpGain = 5) {
  if (daily.date !== getTodayKey()) daily = freshDaily(daily);
  if (uniqueId !== null && daily.dailyIds[type]) {
    if (daily.dailyIds[type].includes(uniqueId)) return;
    daily.dailyIds[type].push(uniqueId);
  }
  daily.progress[type] = (daily.progress[type] || 0) + 1;
  daily.xp = (daily.xp || 0) + xpGain;

  const allDone = DAILY_MISSIONS.every(m => (daily.progress[m.key] || 0) >= m.target);
  if (allDone && !daily.bonusClaimed) {
    daily.bonusClaimed = true;
    daily.xp += 100;
    if (daily.lastCompleteDate !== getTodayKey()) {
      daily.streak = (daily.streak || 0) + 1;
      daily.lastCompleteDate = getTodayKey();
    }
    showToast("🎉 Hoàn thành hết 8 nhiệm vụ! +100 XP & +1 Streak");
  }
  writeJson(KEYS.daily, daily);
  renderDaily();
}

function jumpToMission(tab, level = "ALL", mode = null) {
  const navBtn = document.querySelector(`.nav-btn[data-tab="${tab}"]`);
  if (navBtn) navBtn.click();

  if (tab === "vocab") {
    document.getElementById("vocab-level-filter").value = level;
    if (mode) document.getElementById("vocab-mode-filter").value = mode;
    loadVocabQueue();
  } else if (tab === "kanji") {
    document.getElementById("kanji-level-filter").value = level;
    kanjiIndex = 0;
    clearCanvas();
    renderKanji();
    resizeCanvasAndDraw();
  } else if (tab === "reflex") {
    document.getElementById("reflex-level-filter").value = level;
    reflexIndex = 0;
    renderReflex();
  } else if (tab === "grammar") {
    document.getElementById("grammar-level-filter").value = level;
    renderGrammar();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- NAVIGATION ---------- */
document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tab}`));
    if (tab === "kanji") resizeCanvasAndDraw();
    if (tab === "daily") renderDaily();
  });
});

/* ---------- TAB 1: ROADMAP & DAILY MISSIONS ---------- */
function renderRoadmap() {
  const stages = [
    {
      level: "N5",
      title: "Chặng 1: Nền tảng (N5)",
      desc: "Nắm chắc từ vựng cơ bản, Kanji thông dụng và cấu trúc câu giao tiếp hàng ngày.",
      items: [
        { done: [...kanjiDone].filter(id => KANJI_DATA.find(k => k.id === id && k.level === "N5")).length, total: KANJI_DATA.filter(k => k.level === "N5").length },
        { done: [...grammarDone].filter(id => GRAMMAR_DATA.find(g => g.id === id && g.level === "N5")).length, total: GRAMMAR_DATA.filter(g => g.level === "N5").length },
        { done: [...reflexDone].filter(id => REFLEX_DATA.find(r => r.id === id && r.level === "N5")).length, total: REFLEX_DATA.filter(r => r.level === "N5").length }
      ]
    },
    {
      level: "N4",
      title: "Chặng 2: Sơ trung cấp (N4)",
      desc: "Phản xạ các mẫu kinh nghiệm (〜たことがある), dự định (〜つもり), điều kiện (〜たら) và hội thoại công việc.",
      items: [
        { done: [...kanjiDone].filter(id => KANJI_DATA.find(k => k.id === id && k.level === "N4")).length, total: KANJI_DATA.filter(k => k.level === "N4").length },
        { done: [...grammarDone].filter(id => GRAMMAR_DATA.find(g => g.id === id && g.level === "N4")).length, total: GRAMMAR_DATA.filter(g => g.level === "N4").length },
        { done: [...reflexDone].filter(id => REFLEX_DATA.find(r => r.id === id && r.level === "N4")).length, total: REFLEX_DATA.filter(r => r.level === "N4").length }
      ]
    },
    {
      level: "N3",
      title: "Chặng 3: Trung cấp (N3)",
      desc: "Luyện diễn đạt tự nhiên (〜ようにする, 〜わけではない) và viết câu kỹ thuật/email công việc.",
      items: [
        { done: [...kanjiDone].filter(id => KANJI_DATA.find(k => k.id === id && k.level === "N3")).length, total: KANJI_DATA.filter(k => k.level === "N3").length },
        { done: [...grammarDone].filter(id => GRAMMAR_DATA.find(g => g.id === id && g.level === "N3")).length, total: GRAMMAR_DATA.filter(g => g.level === "N3").length },
        { done: [...reflexDone].filter(id => REFLEX_DATA.find(r => r.id === id && r.level === "N3")).length, total: REFLEX_DATA.filter(r => r.level === "N3").length }
      ]
    }
  ];

  let currentStageIdx = stages.findIndex(s => s.items.some(it => it.done < it.total));
  if (currentStageIdx === -1) currentStageIdx = 2;
  const badge = document.getElementById("roadmap-stage-badge");
  if (badge) badge.textContent = `Đang ở Chặng ${currentStageIdx + 1}`;

  const el = document.getElementById("roadmap-list");
  if (!el) return;
  el.innerHTML = stages.map(s => {
    const doneSum = s.items.reduce((acc, it) => acc + it.done, 0);
    const totalSum = s.items.reduce((acc, it) => acc + it.total, 0);
    const pct = totalSum ? Math.round((doneSum / totalSum) * 100) : 0;
    const isDone = totalSum > 0 && doneSum >= totalSum;
    return `
      <div class="roadmap-stage ${isDone ? "done" : ""}">
        <div class="roadmap-head">
          <span>${isDone ? "✅ " : ""}${s.title}</span>
          <span>${doneSum}/${totalSum} (${pct}%)</span>
        </div>
        <p class="roadmap-desc">${s.desc}</p>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="roadmap-actions">
          <button class="btn-secondary" data-jump-tab="vocab" data-jump-level="${s.level}">📚 Từ vựng ${s.level}</button>
          <button class="btn-secondary" data-jump-tab="kanji" data-jump-level="${s.level}">漢 Kanji ${s.level}</button>
          <button class="btn-secondary" data-jump-tab="grammar" data-jump-level="${s.level}">📖 Ngữ pháp ${s.level}</button>
          <button class="btn-secondary" data-jump-tab="reflex" data-jump-level="${s.level}">✍️ Phản xạ ${s.level}</button>
        </div>
      </div>`;
  }).join("");

  el.querySelectorAll("[data-jump-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      jumpToMission(btn.dataset.jumpTab, btn.dataset.jumpLevel, btn.dataset.jumpTab === "vocab" ? "all" : null);
    });
  });
}

function renderDaily() {
  document.getElementById("top-streak").textContent = `🔥 ${daily.streak || 0} ngày`;
  document.getElementById("top-xp").textContent = `⭐ ${daily.xp || 0} XP`;
  document.getElementById("daily-date").textContent = daily.date;

  const now = Date.now();
  const dueCount = words.filter(w => !w.nextReview || w.nextReview <= now).length;
  document.getElementById("stat-vocab-due").textContent = dueCount;
  document.getElementById("stat-kanji-done").textContent = `${kanjiDone.size}/${KANJI_DATA.length}`;
  document.getElementById("stat-grammar-done").textContent = `${grammarDone.size}/${GRAMMAR_DATA.length}`;
  document.getElementById("stat-reflex-done").textContent = `${reflexDone.size}/${REFLEX_DATA.length}`;

  renderRoadmap();

  const list = document.getElementById("daily-missions-list");
  list.innerHTML = DAILY_MISSIONS.map(m => {
    const val = Math.min(daily.progress[m.key] || 0, m.target);
    const pct = Math.round((val / m.target) * 100);
    const done = val >= m.target;
    return `
      <div class="mission-item clickable ${done ? "done" : ""}" data-m-tab="${m.tab}" data-m-level="${m.filter}" data-m-mode="${m.mode || ""}">
        <div class="mission-top">
          <span>${done ? "✅ " : ""}${m.label}</span>
          <span>${val} / ${m.target}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="mission-meta">
          <span>+${m.xp} XP mỗi lượt</span>
          <span class="mission-go">${done ? "Đã xong · Làm thêm →" : m.cta}</span>
        </div>
      </div>`;
  }).join("");

  list.querySelectorAll(".mission-item.clickable").forEach(card => {
    card.addEventListener("click", () => {
      jumpToMission(card.dataset.mTab, card.dataset.mLevel, card.dataset.mMode || null);
    });
  });
}

/* ---------- BACKUP EXPORT / IMPORT ---------- */
document.getElementById("btn-export").addEventListener("click", () => {
  const payload = {
    version: 2,
    exportedAt: new Date().toISOString(),
    words,
    kanjiDone: [...kanjiDone],
    grammarDone: [...grammarDone],
    reflexDone: [...reflexDone],
    daily
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `nihongo-backup-${getTodayKey()}.json`;
  a.click();
});

document.getElementById("input-import").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (Array.isArray(parsed)) {
        words = parsed;
      } else if (parsed && Array.isArray(parsed.words)) {
        words = parsed.words;
        if (Array.isArray(parsed.kanjiDone)) kanjiDone = new Set(parsed.kanjiDone);
        if (Array.isArray(parsed.grammarDone)) grammarDone = new Set(parsed.grammarDone);
        if (Array.isArray(parsed.reflexDone)) reflexDone = new Set(parsed.reflexDone);
        if (parsed.daily) daily = parsed.daily;
      } else {
        throw new Error("invalid");
      }
      writeJson(KEYS.words, words);
      writeJson(KEYS.kanjiDone, [...kanjiDone]);
      writeJson(KEYS.grammarDone, [...grammarDone]);
      writeJson(KEYS.reflexDone, [...reflexDone]);
      writeJson(KEYS.daily, daily);
      populateCategoryFilter();
      loadVocabQueue();
      renderKanji();
      renderGrammar();
      renderDaily();
      showToast("Đã nhập dữ liệu thành công!");
    } catch {
      alert("File JSON không hợp lệ.");
    }
    e.target.value = "";
  };
  reader.readAsText(file);
});

/* ---------- TAB 2: VOCABULARY ---------- */
let vocabQueue = [];
let currentWord = null;
let vocabFlipped = false;
let showFurigana = true;

function populateCategoryFilter() {
  const sel = document.getElementById("vocab-cat-filter");
  const cur = sel.value || "ALL";
  const cats = [...new Set(words.map(w => w.category || "Khác"))].sort();
  sel.innerHTML = `<option value="ALL">Mọi chủ đề</option>` +
    cats.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
  if (cats.includes(cur)) sel.value = cur;
}

function loadVocabQueue(keepOrder = false) {
  const lv = document.getElementById("vocab-level-filter").value;
  const cat = document.getElementById("vocab-cat-filter").value;
  const mode = document.getElementById("vocab-mode-filter").value;
  const now = Date.now();

  if (!keepOrder) {
    vocabQueue = words.filter(w => {
      if (lv !== "ALL" && w.level !== lv) return false;
      if (cat !== "ALL" && (w.category || "Khác") !== cat) return false;
      if (mode === "due" && w.nextReview && w.nextReview > now) return false;
      return true;
    });
  }
  renderVocabCard();
}

function renderVocabCard() {
  document.getElementById("vocab-stats").textContent =
    `Còn lại: ${vocabQueue.length} từ | Kho từ: ${words.length} từ`;

  const card = document.getElementById("vocab-card");
  const audioBtn = document.getElementById("btn-vocab-audio");
  const srs = document.getElementById("vocab-srs-controls");
  const done = document.getElementById("vocab-done");

  if (vocabQueue.length === 0) {
    currentWord = null;
    card.classList.add("hidden");
    audioBtn.classList.add("hidden");
    srs.classList.add("hidden");
    done.classList.remove("hidden");
    return;
  }

  currentWord = vocabQueue[0];
  vocabFlipped = false;
  card.classList.remove("hidden");
  audioBtn.classList.remove("hidden");
  done.classList.add("hidden");
  srs.classList.add("hidden");

  document.getElementById("vocab-level-badge").textContent = currentWord.level || "N4";
  document.getElementById("vocab-cat-badge").textContent = currentWord.category || "Khác";
  document.getElementById("vocab-kanji").textContent = currentWord.kanji;
  document.getElementById("vocab-kana").textContent = currentWord.kana;
  document.getElementById("vocab-hanviet").textContent = currentWord.hanviet || "";
  document.getElementById("vocab-meaning").textContent = currentWord.meaning;

  const exEl = document.getElementById("vocab-example");
  exEl.classList.toggle("hide-furigana", !showFurigana);
  if (currentWord.example) {
    exEl.classList.remove("hidden");
    if (currentWord.isCustom) exEl.textContent = currentWord.example;
    else exEl.innerHTML = currentWord.example;
  } else {
    exEl.classList.add("hidden");
  }

  document.getElementById("vocab-front").classList.remove("hidden");
  document.getElementById("vocab-back").classList.add("hidden");
}

document.getElementById("vocab-card").addEventListener("click", () => {
  if (!currentWord) return;
  vocabFlipped = !vocabFlipped;
  document.getElementById("vocab-front").classList.toggle("hidden", vocabFlipped);
  document.getElementById("vocab-back").classList.toggle("hidden", !vocabFlipped);
  document.getElementById("vocab-srs-controls").classList.toggle("hidden", !vocabFlipped);
  if (vocabFlipped) speakJa(currentWord.kana || currentWord.kanji);
});

document.getElementById("btn-vocab-audio").addEventListener("click", () => {
  if (currentWord) {
    speakJa(currentWord.kana || currentWord.kanji);
    addMissionProgress("vocabAudio", null, 3);
  }
});

document.getElementById("btn-toggle-furigana").addEventListener("click", e => {
  showFurigana = !showFurigana;
  e.target.textContent = showFurigana ? "Ẩn Furigana" : "Hiện Furigana";
  document.getElementById("vocab-example").classList.toggle("hide-furigana", !showFurigana);
});

document.querySelectorAll("#vocab-srs-controls .btn-srs").forEach(btn => {
  btn.addEventListener("click", () => {
    if (!currentWord) return;
    const days = Number(btn.dataset.days);
    const popped = vocabQueue.shift();
    if (days === 0) {
      vocabQueue.push(popped);
      showToast("Đã đưa từ này về cuối phiên để ôn lại.");
    } else {
      const target = words.find(w => w.id === popped.id);
      if (target) target.nextReview = Date.now() + days * MS_PER_DAY;
      writeJson(KEYS.words, words);
      addMissionProgress("vocab", null, 5);
    }
    renderVocabCard();
    renderDaily();
  });
});

document.getElementById("btn-vocab-review-all").addEventListener("click", () => {
  document.getElementById("vocab-mode-filter").value = "all";
  loadVocabQueue();
});

["vocab-level-filter", "vocab-cat-filter", "vocab-mode-filter"].forEach(id => {
  document.getElementById(id).addEventListener("change", () => loadVocabQueue());
});

document.getElementById("vocab-add-form").addEventListener("submit", e => {
  e.preventDefault();
  const item = {
    id: Date.now(),
    kanji: document.getElementById("in-kanji").value.trim(),
    kana: document.getElementById("in-kana").value.trim(),
    hanviet: document.getElementById("in-hanviet").value.trim().toUpperCase(),
    meaning: document.getElementById("in-meaning").value.trim(),
    level: document.getElementById("in-level").value.trim().toUpperCase() || "N4",
    category: document.getElementById("in-category").value.trim() || "Tự thêm",
    example: document.getElementById("in-example").value.trim(),
    isCustom: true,
    nextReview: 0
  };
  words.push(item);
  writeJson(KEYS.words, words);
  e.target.reset();
  populateCategoryFilter();
  loadVocabQueue();
  showToast(`Đã thêm "${item.kanji}"!`);
});

function parseCsvLine(line) {
  const res = [];
  let cur = "", inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
    else if (ch === '"') inQuotes = !inQuotes;
    else if (ch === "," && !inQuotes) { res.push(cur.trim()); cur = ""; }
    else cur += ch;
  }
  res.push(cur.trim());
  return res;
}

document.getElementById("input-vocab-csv").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const lines = ev.target.result.split(/\r?\n/).filter(l => l.trim());
    let added = 0;
    const existing = new Set(words.map(w => w.kanji));
    lines.forEach((line, idx) => {
      const cols = parseCsvLine(line);
      if (idx === 0 && /kanji|từ/i.test(cols[0])) return;
      if (cols.length < 4 || !cols[0] || existing.has(cols[0])) return;
      words.push({
        id: Date.now() + idx,
        kanji: cols[0],
        kana: cols[1] || cols[0],
        hanviet: (cols[2] || "").toUpperCase(),
        meaning: cols[3],
        level: (cols[4] || "N4").toUpperCase(),
        category: cols[5] || "CSV",
        example: cols[6] || "",
        isCustom: true,
        nextReview: 0
      });
      existing.add(cols[0]);
      added++;
    });
    writeJson(KEYS.words, words);
    populateCategoryFilter();
    loadVocabQueue();
    renderDaily();
    showToast(`Đã nạp ${added} từ mới từ CSV!`);
    e.target.value = "";
  };
  reader.readAsText(file, "UTF-8");
});

/* ---------- TAB 3: KANJI + CANVAS ---------- */
let kanjiIndex = 0;
function getFilteredKanji() {
  const lv = document.getElementById("kanji-level-filter").value;
  return lv === "ALL" ? KANJI_DATA : KANJI_DATA.filter(k => k.level === lv);
}

function renderKanji() {
  const list = getFilteredKanji();
  if (kanjiIndex >= list.length) kanjiIndex = 0;
  if (kanjiIndex < 0) kanjiIndex = list.length - 1;
  const k = list[kanjiIndex];
  if (!k) return;

  document.getElementById("kanji-counter").textContent = `${kanjiIndex + 1} / ${list.length}`;
  document.getElementById("kanji-char").textContent = k.char;
  document.getElementById("kanji-hanviet").textContent = k.hanviet;
  document.getElementById("kanji-meaning").textContent = k.meaning;
  document.getElementById("kanji-on").textContent = k.on;
  document.getElementById("kanji-kun").textContent = k.kun;
  document.getElementById("kanji-strokes").textContent = `${k.strokes} nét`;
  document.getElementById("kanji-level-badge").textContent = k.level;
  document.getElementById("kanji-tip").textContent = `Mẹo nhớ: ${k.tip}`;

  document.getElementById("kanji-examples").innerHTML = k.examples
    .map(ex => `<span class="kanji-ex-chip"><strong>${ex.w}</strong> (${ex.k}): ${ex.m}</span>`)
    .join("");

  const btn = document.getElementById("kanji-status-btn");
  const done = kanjiDone.has(k.id);
  btn.textContent = done ? "✅ Đã nhớ (bấm để bỏ)" : "Đánh dấu đã nhớ";
  btn.style.background = done ? "var(--ok)" : "var(--primary)";
}

document.getElementById("kanji-level-filter").addEventListener("change", () => {
  kanjiIndex = 0;
  clearCanvas();
  renderKanji();
});
document.getElementById("btn-kanji-prev").addEventListener("click", () => { kanjiIndex--; clearCanvas(); renderKanji(); });
document.getElementById("btn-kanji-next").addEventListener("click", () => { kanjiIndex++; clearCanvas(); renderKanji(); });
document.getElementById("kanji-status-btn").addEventListener("click", () => {
  const k = getFilteredKanji()[kanjiIndex];
  if (!k) return;
  if (kanjiDone.has(k.id)) {
    kanjiDone.delete(k.id);
  } else {
    kanjiDone.add(k.id);
    addMissionProgress("kanji", k.id, 10);
  }
  writeJson(KEYS.kanjiDone, [...kanjiDone]);
  renderKanji();
  renderDaily();
});

const canvas = document.getElementById("kanji-canvas");
const ctx = canvas.getContext("2d");
let strokes = [];
let drawing = false;
const CANVAS_CSS = 280;

function resizeCanvasAndDraw() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = CANVAS_CSS * dpr;
  canvas.height = CANVAS_CSS * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  redrawCanvas();
}

function redrawCanvas() {
  ctx.clearRect(0, 0, CANVAS_CSS, CANVAS_CSS);
  ctx.save();
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(CANVAS_CSS / 2, 0); ctx.lineTo(CANVAS_CSS / 2, CANVAS_CSS);
  ctx.moveTo(0, CANVAS_CSS / 2); ctx.lineTo(CANVAS_CSS, CANVAS_CSS / 2);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  strokes.forEach(s => {
    if (s.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(s[0].x, s[0].y);
    for (let i = 1; i < s.length; i++) ctx.lineTo(s[i].x, s[i].y);
    ctx.stroke();
  });
}

function clearCanvas() { strokes = []; redrawCanvas(); }

function getCanvasPoint(e) {
  const r = canvas.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
}

canvas.addEventListener("pointerdown", e => {
  drawing = true;
  canvas.setPointerCapture(e.pointerId);
  strokes.push([getCanvasPoint(e)]);
});
canvas.addEventListener("pointermove", e => {
  if (!drawing) return;
  strokes[strokes.length - 1].push(getCanvasPoint(e));
  redrawCanvas();
});
canvas.addEventListener("pointerup", () => {
  drawing = false;
  const k = getFilteredKanji()[kanjiIndex];
  if (k && strokes.length >= 2) addMissionProgress("kanjiWrite", k.id, 8);
});
canvas.addEventListener("pointercancel", () => { drawing = false; });
document.getElementById("btn-canvas-clear").addEventListener("click", clearCanvas);
document.getElementById("btn-canvas-undo").addEventListener("click", () => { strokes.pop(); redrawCanvas(); });

/* ---------- TAB 4: REFLEX VIET -> JAPANESE ---------- */
let reflexIndex = 0;

function getFilteredReflex() {
  const lv = document.getElementById("reflex-level-filter").value;
  return lv === "ALL" ? REFLEX_DATA : REFLEX_DATA.filter(r => r.level === lv);
}

function normalizeJa(s) {
  return String(s || "").replace(/[\s\u3000。、.,!?！？「」『』()（）]/g, "");
}

function renderReflex() {
  const list = getFilteredReflex();
  if (reflexIndex >= list.length) reflexIndex = 0;
  if (reflexIndex < 0) reflexIndex = list.length - 1;
  const r = list[reflexIndex];
  if (!r) return;

  document.getElementById("reflex-counter").textContent = `${reflexIndex + 1} / ${list.length}`;
  document.getElementById("reflex-topic-badge").textContent = r.topic;
  document.getElementById("reflex-level-badge").textContent = r.level;
  document.getElementById("reflex-vi").textContent = r.vi;
  document.getElementById("reflex-hint-box").textContent = r.hint;
  document.getElementById("reflex-hint-box").classList.add("hidden");
  document.getElementById("reflex-input").value = "";
  document.getElementById("reflex-result").classList.add("hidden");
}

document.getElementById("reflex-level-filter").addEventListener("change", () => { reflexIndex = 0; renderReflex(); });
document.getElementById("btn-reflex-prev").addEventListener("click", () => { reflexIndex--; renderReflex(); });
document.getElementById("btn-reflex-next").addEventListener("click", () => { reflexIndex++; renderReflex(); });
document.getElementById("btn-reflex-hint").addEventListener("click", () => {
  document.getElementById("reflex-hint-box").classList.toggle("hidden");
});

function gradeLocal(item, rawInput) {
  const norm = normalizeJa(rawInput);
  if (!norm) return { error: "Bạn chưa nhập câu tiếng Nhật." };
  if (/^[a-zA-Z0-9À-ỹ]+$/.test(norm)) {
    return { error: "Hãy chuyển sang bàn phím tiếng Nhật (Hiragana/Kanji) để hệ thống chấm chính xác." };
  }

  const vocabRes = item.vocabChecks.map(v => ({
    label: v.label,
    ok: v.forms.some(f => norm.includes(f))
  }));
  const grammarRes = item.grammarChecks.map(g => ({
    label: g.label,
    tip: g.tip,
    ok: new RegExp(g.pattern).test(norm)
  }));
  const mistakes = (item.commonMistakes || []).filter(m => new RegExp(m.pattern).test(norm));

  const vScore = vocabRes.length ? Math.round((vocabRes.filter(x => x.ok).length / vocabRes.length) * 50) : 50;
  const gRaw = grammarRes.length ? Math.round((grammarRes.filter(x => x.ok).length / grammarRes.length) * 50) : 50;
  const gScore = Math.max(0, gRaw - mistakes.length * 10);

  const exact = item.modelAnswers.some(a => normalizeJa(a) === norm);
  const total = exact ? 100 : Math.min(100, vScore + gScore);

  return { total, vScore, gScore, vocabRes, grammarRes, mistakes, exact };
}

document.getElementById("btn-reflex-check").addEventListener("click", () => {
  const item = getFilteredReflex()[reflexIndex];
  const raw = document.getElementById("reflex-input").value;
  const res = gradeLocal(item, raw);
  const box = document.getElementById("reflex-result");
  box.classList.remove("hidden");

  if (res.error) {
    box.innerHTML = `<p class="check-miss">⚠️ ${escapeHtml(res.error)}</p>`;
    return;
  }

  const cls = res.total >= 80 ? "score-high" : res.total >= 60 ? "score-mid" : "score-low";
  const vHtml = res.vocabRes.map(v =>
    `<li class="${v.ok ? "check-ok" : "check-miss"}">${v.ok ? "✅" : "❌"} ${escapeHtml(v.label)}</li>`).join("");
  const gHtml = res.grammarRes.map(g =>
    `<li class="${g.ok ? "check-ok" : "check-miss"}">${g.ok ? "✅" : "❌"} ${escapeHtml(g.label)}${!g.ok ? ` — <em>${escapeHtml(g.tip)}</em>` : ""}</li>`).join("");
  const mHtml = res.mistakes.map(m => `<div class="warn-box">⚠️ ${escapeHtml(m.msg)}</div>`).join("");

  box.innerHTML = `
    <div class="score-header">
      <div>
        <strong>${res.exact ? "Xuất sắc! Khớp câu mẫu" : res.total >= 60 ? "Khá tốt, xem nhận xét bên dưới" : "Cần sửa thêm"}</strong>
        <div class="sub-text">Từ vựng: ${res.vScore}/50 · Ngữ pháp: ${res.gScore}/50</div>
      </div>
      <span class="score-pill ${cls}">${res.total}/100</span>
    </div>
    <strong>Từ vựng:</strong>
    <ul class="check-list">${vHtml}</ul>
    <strong class="mt-8" style="display:block">Ngữ pháp:</strong>
    <ul class="check-list">${gHtml}</ul>
    ${mHtml}
    <div class="model-box">
      <strong>Đáp án tham khảo:</strong> ${escapeHtml(item.modelAnswers[0])}
      <button class="btn-ghost" id="btn-speak-model" style="margin-left:8px">🔊 Nghe</button>
      <div class="sub-text mt-8">${escapeHtml(item.explanation)}</div>
    </div>
  `;
  document.getElementById("btn-speak-model").addEventListener("click", () => speakJa(item.modelAnswers[0]));

  if (res.total >= 60) {
    reflexDone.add(item.id);
    writeJson(KEYS.reflexDone, [...reflexDone]);
    addMissionProgress("reflex", item.id, 15);
    if (res.total >= 80) addMissionProgress("reflexHard", item.id, 25);
    renderDaily();
  }
});

// Optional AI config
function loadAiConfig() {
  const cfg = readJson(KEYS.ai, {});
  document.getElementById("ai-provider").value = cfg.provider || "gemini";
  document.getElementById("ai-model").value = cfg.model || "";
  document.getElementById("ai-key").value = cfg.key || "";
  document.getElementById("ai-endpoint").value = cfg.endpoint || "";
}
document.getElementById("btn-save-ai").addEventListener("click", () => {
  writeJson(KEYS.ai, {
    provider: document.getElementById("ai-provider").value,
    model: document.getElementById("ai-model").value.trim(),
    key: document.getElementById("ai-key").value.trim(),
    endpoint: document.getElementById("ai-endpoint").value.trim()
  });
  showToast("Đã lưu cấu hình AI trên trình duyệt!");
});

document.getElementById("btn-reflex-ai-check").addEventListener("click", async () => {
  const item = getFilteredReflex()[reflexIndex];
  const raw = document.getElementById("reflex-input").value.trim();
  const cfg = readJson(KEYS.ai, {});
  const box = document.getElementById("reflex-result");
  box.classList.remove("hidden");

  if (!raw) { box.innerHTML = `<p class="check-miss">Bạn chưa nhập câu tiếng Nhật.</p>`; return; }
  if (!cfg.model || (cfg.provider === "gemini" && !cfg.key)) {
    box.innerHTML = `<p class="warn-box">Hãy mở mục <strong>⚙️ Cấu hình chấm linh hoạt bằng AI</strong> bên dưới, điền tên model${cfg.provider === "gemini" ? " và API Key" : ""}, rồi bấm Lưu.</p>`;
    return;
  }

  const prompt = `Bạn là giáo viên tiếng Nhật JLPT N4-N3. Hãy chấm bài dịch Việt -> Nhật sau bằng tiếng Việt ngắn gọn, rõ ràng:
- Câu tiếng Việt: "${item.vi}"
- Câu học viên viết: "${raw}"
Trả về theo 4 mục:
1. Điểm tổng (0-100) + điểm Từ vựng (/50) + điểm Ngữ pháp (/50)
2. Đánh giá từ vựng đã dùng đúng chưa
3. Đánh giá ngữ pháp, trợ từ, chia thể
4. Gợi ý câu tiếng Nhật tự nhiên hơn (kèm đáp án mẫu)`;

  box.innerHTML = `<p class="sub-text">⏳ Đang chấm bằng AI...</p>`;
  try {
    let reply = "";
    if (cfg.provider === "gemini") {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cfg.model)}:generateContent?key=${encodeURIComponent(cfg.key)}`;
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data = await r.json();
      reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Không nhận được phản hồi.";
    } else {
      const ep = cfg.endpoint || "http://localhost:11434/v1/chat/completions";
      const headers = { "Content-Type": "application/json" };
      if (cfg.key) headers.Authorization = `Bearer ${cfg.key}`;
      const r = await fetch(ep, {
        method: "POST",
        headers,
        body: JSON.stringify({ model: cfg.model, messages: [{ role: "user", content: prompt }] })
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data = await r.json();
      reply = data?.choices?.[0]?.message?.content || "Không nhận được phản hồi.";
    }
    box.innerHTML = `<strong>✨ Nhận xét từ AI:</strong><div style="white-space:pre-wrap;margin-top:6px;font-size:0.9rem">${escapeHtml(reply)}</div>`;
    reflexDone.add(item.id);
    writeJson(KEYS.reflexDone, [...reflexDone]);
    addMissionProgress("reflex", item.id, 15);
    addMissionProgress("reflexHard", item.id, 25);
    renderDaily();
  } catch (err) {
    box.innerHTML = `<p class="check-miss">Lỗi gọi AI (${escapeHtml(err.message)}). Kiểm tra lại API key, tên model, CORS hoặc kết nối mạng.</p>`;
  }
});

/* ---------- TAB 5: GRAMMAR ---------- */
function renderGrammar() {
  const lv = document.getElementById("grammar-level-filter").value;
  const list = lv === "ALL" ? GRAMMAR_DATA : GRAMMAR_DATA.filter(g => g.level === lv);
  document.getElementById("grammar-count-label").textContent = `${list.length} mẫu`;
  const container = document.getElementById("grammar-list");

  container.innerHTML = list.map(g => {
    const mastered = grammarDone.has(g.id);
    const exHtml = g.examples.map((ex, i) => `
      <div class="grammar-ex">
        <div class="row-between">
          <div>${ex.ruby}</div>
          <button class="btn-ghost" data-speak-grammar="${g.id}:${i}">🔊</button>
        </div>
        <div class="sub-text">${escapeHtml(ex.vi)}</div>
      </div>`).join("");
    const optsHtml = g.quiz.options.map((opt, idx) =>
      `<button class="quiz-opt" data-gid="${g.id}" data-idx="${idx}">${escapeHtml(opt)}</button>`
    ).join("");

    return `
      <article class="grammar-card ${mastered ? "mastered" : ""}" id="card-${g.id}">
        <div class="row-between">
          <h3>${escapeHtml(g.title)}</h3>
          <span class="badge badge-blue">${g.level}${mastered ? " · Đã nắm" : ""}</span>
        </div>
        <div class="grammar-pattern">${escapeHtml(g.pattern)}</div>
        <p>${escapeHtml(g.meaning)}</p>
        <p class="hint-line">💡 ${escapeHtml(g.note)}</p>
        ${exHtml}
        <div class="quiz-box">
          <strong style="font-size:0.9rem">Kiểm tra nhanh: ${escapeHtml(g.quiz.q)}</strong>
          <div class="quiz-options">${optsHtml}</div>
          <div class="quiz-feedback hidden" id="qf-${g.id}"></div>
        </div>
      </article>`;
  }).join("");

  container.querySelectorAll("[data-speak-grammar]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [gid, idx] = btn.dataset.speakGrammar.split(":");
      const g = GRAMMAR_DATA.find(x => x.id === gid);
      const tmp = document.createElement("div");
      tmp.innerHTML = g.examples[Number(idx)].ruby;
      tmp.querySelectorAll("rt").forEach(rt => rt.remove());
      speakJa(tmp.textContent);
    });
  });

  container.querySelectorAll(".quiz-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const gid = btn.dataset.gid;
      const idx = Number(btn.dataset.idx);
      const g = GRAMMAR_DATA.find(x => x.id === gid);
      const card = document.getElementById(`card-${gid}`);
      card.querySelectorAll(".quiz-opt").forEach(b => b.classList.remove("correct", "wrong"));
      const fb = document.getElementById(`qf-${gid}`);
      fb.classList.remove("hidden");

      if (idx === g.quiz.answer) {
        btn.classList.add("correct");
        fb.innerHTML = `<span class="check-ok">✅ Chính xác! ${escapeHtml(g.quiz.explain)}</span>`;
        if (!grammarDone.has(gid)) {
          grammarDone.add(gid);
          writeJson(KEYS.grammarDone, [...grammarDone]);
        }
        addMissionProgress("grammar", gid, 15);
        if (g.level === "N4" || g.level === "N3") addMissionProgress("grammarN4", gid, 20);
        renderDaily();
      } else {
        btn.classList.add("wrong");
        fb.innerHTML = `<span class="check-miss">❌ Chưa đúng, thử chọn lại nhé!</span>`;
      }
    });
  });
}

document.getElementById("grammar-level-filter").addEventListener("change", renderGrammar);

/* ---------- DARK MODE ---------- */
const THEME_KEY = "nihongo_theme_v1";
const themeBtn = document.getElementById("btn-theme-toggle");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  if (themeBtn) themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
}

if (themeBtn) {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

/* ---------- INIT ---------- */
populateCategoryFilter();
loadVocabQueue();
renderKanji();
resizeCanvasAndDraw();
renderReflex();
loadAiConfig();
renderGrammar();
renderDaily();
