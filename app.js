/* =========================================================
   雅思 7000 · 极简清晰双层学习引擎（目录页 → 单课三板块）
   Zero Emojis · Thin-Line SVG · Context-Locked IELTS Engine
   ========================================================= */

const STORAGE_KEY = "ielts7000_editorial_v3";

const ICO = {
  book: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
  back: '<svg class="ui-ico" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>',
  chevRight: '<svg class="ui-ico" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>',
  vol: '<svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  play: '<svg class="ui-ico" viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
  pause: '<svg class="ui-ico" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  stop: '<svg class="ui-ico" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  lock: '<svg class="ui-ico sm" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  search: '<svg class="ui-ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  mark: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  markFill: '<svg class="ui-ico" viewBox="0 0 24 24" style="fill:currentColor;"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  close: '<svg class="ui-ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  img: '<svg class="ui-ico lg" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>',
  head: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>',
  link: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  up: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  eye: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
  pin: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  check: '<svg class="ui-ico sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  zap: '<svg class="ui-ico" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  clock: '<svg class="ui-ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  refresh: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',
  copy: '<svg class="ui-ico sm" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  layers: '<svg class="ui-ico" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  pen: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  grid: '<svg class="ui-ico" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>'
};

const CN_NUM = ["", "一", "二", "三", "四", "五", "六"];

const DEFAULT_STATE = {
  theme: "mint",
  view: "directory", // 'directory' | 'lesson'
  activeChapter: 1,
  activeLessonId: 1,
  pageIdx: 0,
  selectedWord: "altitude",
  showSceneCn: true,
  showHotspots: true,
  passageMode: "bilingual", // 'bilingual' | 'en_only' | 'mask_words' | 'cloze'
  vocabFilter: "all", // 'all' | 'core' | 'band7' | 'awl' | 'wrong'
  vocabQuery: "",
  dictationInline: false,
  accent: "en-GB",
  speed: 1.0,
  completedLessons: [1],
  wrongWords: ["aggravate", "jeopardise", "deteriorate", "debris", "irreversible"]
};

let state = loadState();

// Ephemeral UI states (not persisted)
const localImgOverrides = {};
const brokenImgSet = new Set();
const revealedMaskIds = new Set();
const peekedParaSet = new Set();
const clozeValues = {};
const clozeStatus = {};
let storyPlayState = { active: false, paraIdx: -1 };
let modalGame = null;

const audioState = {
  playing: false,
  mode: "shadow", // 'shadow' | 'dictate' | 'continuous'
  queue: [],
  idx: 0,
  timer: null,
  countdownTimer: null,
  remainingSec: 0,
  peekDictate: false
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(DEFAULT_STATE), ...parsed };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[c]));
}

function escJs(s) {
  return String(s ?? "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

function showToast(msg) {
  const box = document.getElementById("toastContainer");
  if (!box) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2400);
}

function setTheme(t) {
  state.theme = t;
  document.documentElement.setAttribute("data-theme", t);
  saveState();
  render();
}

/* ===== Subtle Topographic Pattern SVG for Pending 4:3 Art Slots (Zero 404s) ===== */
function makeEditorialPatternSvg(seed) {
  const shift = ((seed || 1) * 19) % 40;
  return `
    <svg class="tile-pattern" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="grid_${seed}" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.22"/>
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#grid_${seed})" color="var(--primary)"/>
      <path d="M-20 ${210 + (shift % 22)} Q 90 ${140 - (shift % 18)}, 195 ${195 + (shift % 16)} T 420 ${160 + (shift % 20)}" fill="none" stroke="var(--primary)" stroke-width="1.4" opacity="0.26"/>
      <path d="M-20 ${245 + (shift % 14)} Q 115 ${185 - (shift % 14)}, 225 ${230 + (shift % 12)} T 420 ${205 + (shift % 14)}" fill="none" stroke="var(--primary)" stroke-width="1" opacity="0.18"/>
      <circle cx="${315 - (shift % 35)}" cy="${64 + (shift % 24)}" r="${30 + (shift % 12)}" fill="none" stroke="var(--primary)" stroke-width="1.1" opacity="0.18"/>
    </svg>
  `;
}

/* ===== Speech Synthesis ===== */
function speakText(text, onEnd) {
  if (!text) { if (onEnd) onEnd(); return; }
  if (!("speechSynthesis" in window)) {
    if (onEnd) onEnd();
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = state.accent;
  u.rate = state.speed;
  const voices = window.speechSynthesis.getVoices();
  const pref = voices.find(v => v.lang === state.accent)
    || voices.find(v => v.lang.startsWith(state.accent.slice(0, 2)))
    || voices.find(v => v.lang.startsWith("en"));
  if (pref) u.voice = pref;
  u.onend = () => { if (onEnd) onEnd(); };
  u.onerror = () => { if (onEnd) onEnd(); };
  window.speechSynthesis.speak(u);
}

function toggleAccent() {
  state.accent = state.accent === "en-GB" ? "en-US" : "en-GB";
  saveState();
  updateAudioDockAccentUI();
  render();
  showToast(state.accent === "en-GB" ? "已切换：英式发音 (UK)" : "已切换：美式发音 (US)");
}

function cycleSpeed() {
  const arr = [0.8, 1.0, 1.2];
  state.speed = arr[(arr.indexOf(state.speed) + 1) % arr.length];
  saveState();
  render();
  showToast(`语速已调整为 ${state.speed.toFixed(1)}x`);
}

function updateAudioDockAccentUI() {
  const btn = document.getElementById("audioAccentBtn");
  if (btn) btn.textContent = state.accent === "en-GB" ? "UK" : "US";
}

/* ===== Floating Audio Dock (Ear-Training Mini-Bar) ===== */
function startAudioDock(lessonId, mode = "shadow", source = "lesson") {
  stopFullStory(true);
  let queue = [];
  if (source === "wrong" && state.wrongWords.length) {
    queue = state.wrongWords.map(w => {
      const info = findWordInfo(w);
      return { word: w, meaning: info.meaning };
    });
  } else {
    const lesson = getLesson(lessonId);
    const rich = getRichLesson(lessonId);
    if (rich) {
      const coreWords = Object.values(rich.lexicon);
      queue = coreWords.map(e => ({ word: e.word, meaning: e.contextMeaning }));
    } else {
      const words = lesson.words && lesson.words.length ? lesson.words : getLesson(1).words;
      queue = words.map(w => ({ word: w[1], meaning: w[2] }));
    }
  }
  if (!queue.length) {
    showToast("当前暂无可朗读词汇");
    return;
  }
  audioState.queue = queue;
  audioState.idx = 0;
  audioState.mode = mode;
  audioState.playing = true;
  audioState.peekDictate = false;
  document.getElementById("audioDock").classList.remove("hidden");
  document.getElementById("audioModeSelect").value = mode;
  updateAudioDockAccentUI();
  playAudioStep();
}

function clearAudioTimers() {
  clearTimeout(audioState.timer);
  clearInterval(audioState.countdownTimer);
  const cd = document.getElementById("audioCountdown");
  if (cd) cd.classList.add("hidden");
}

function playAudioStep() {
  clearAudioTimers();
  const btn = document.getElementById("audioPlayPauseBtn");
  const pulse = document.getElementById("audioPulse");
  if (!audioState.playing || !audioState.queue.length) {
    if (btn) btn.innerHTML = ICO.play;
    if (pulse) pulse.classList.remove("playing");
    return;
  }

  const it = audioState.queue[audioState.idx];
  const pct = Math.round(((audioState.idx + 1) / audioState.queue.length) * 100);
  const fill = document.getElementById("audioProgressFill");
  if (fill) fill.style.width = `${pct}%`;

  const titleEl = document.getElementById("audioTitle");
  const badgeEl = document.getElementById("audioCountBadge");
  const subEl = document.getElementById("audioSub");
  const isDictate = audioState.mode === "dictate";

  if (badgeEl) badgeEl.textContent = `${audioState.idx + 1} / ${audioState.queue.length}`;
  if (titleEl) titleEl.textContent = isDictate && !audioState.peekDictate ? "听写中（点击下方查看拼写）" : it.word;
  if (subEl) {
    subEl.textContent = isDictate && !audioState.peekDictate
      ? `中文提示：${it.meaning.replace(/（本课语境：.*?）/, "")}`
      : it.meaning;
    subEl.style.cursor = isDictate ? "pointer" : "default";
    subEl.onclick = isDictate ? () => {
      audioState.peekDictate = !audioState.peekDictate;
      if (titleEl) titleEl.textContent = audioState.peekDictate ? it.word : "听写中（点击下方查看拼写）";
    } : null;
  }

  if (btn) btn.innerHTML = ICO.pause;
  if (pulse) pulse.classList.add("playing");

  const gapMs = audioState.mode === "dictate" ? 6000 : audioState.mode === "shadow" ? 3000 : 1500;
  const label = audioState.mode === "dictate" ? "听写倒计时" : audioState.mode === "shadow" ? "跟读倒计时" : "即将切词";

  speakText(it.word, () => {
    if (!audioState.playing) return;
    if (pulse) pulse.classList.remove("playing");
    let remain = Math.ceil(gapMs / 1000);
    const cd = document.getElementById("audioCountdown");
    if (cd && gapMs >= 2000) {
      cd.textContent = `${label} ${remain}s`;
      cd.classList.remove("hidden");
      audioState.countdownTimer = setInterval(() => {
        remain--;
        if (remain > 0 && cd) cd.textContent = `${label} ${remain}s`;
        else clearInterval(audioState.countdownTimer);
      }, 1000);
    }
    audioState.timer = setTimeout(() => {
      if (!audioState.playing) return;
      audioState.idx = (audioState.idx + 1) % audioState.queue.length;
      audioState.peekDictate = false;
      playAudioStep();
    }, gapMs);
  });
}

function toggleAudioPlay() {
  audioState.playing = !audioState.playing;
  if (audioState.playing) {
    playAudioStep();
  } else {
    clearAudioTimers();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    document.getElementById("audioPlayPauseBtn").innerHTML = ICO.play;
    document.getElementById("audioPulse")?.classList.remove("playing");
  }
}

function audioNext() {
  if (!audioState.queue.length) return;
  audioState.idx = (audioState.idx + 1) % audioState.queue.length;
  audioState.playing = true;
  audioState.peekDictate = false;
  playAudioStep();
}

function audioPrev() {
  if (!audioState.queue.length) return;
  audioState.idx = (audioState.idx - 1 + audioState.queue.length) % audioState.queue.length;
  audioState.playing = true;
  audioState.peekDictate = false;
  playAudioStep();
}

function updateAudioMode(m) {
  audioState.mode = m;
  audioState.peekDictate = false;
  if (audioState.playing) playAudioStep();
}

function closeAudioDock() {
  audioState.playing = false;
  clearAudioTimers();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.getElementById("audioPulse")?.classList.remove("playing");
  document.getElementById("audioDock").classList.add("hidden");
}

/* ===== Data & Asset Helpers ===== */
function getLesson(id) {
  return window.IELTS7000_LESSONS.find(l => l.lesson === id) || window.IELTS7000_LESSONS[0];
}

function getRichLesson(id) {
  if (id === 1 && window.IELTS7000_LESSON1_RICH) return window.IELTS7000_LESSON1_RICH;
  if (window.IELTS7000_RICH_MAP && window.IELTS7000_RICH_MAP[id]) return window.IELTS7000_RICH_MAP[id];
  return null;
}

function getManifestSlot(path) {
  const list = window.IELTS7000_IMAGE_MANIFEST || [];
  return list.find(s => s.file === path) || null;
}

function getLessonManifestSlots(lessonId) {
  const list = window.IELTS7000_IMAGE_MANIFEST || [];
  return list.filter(s => s.lesson === lessonId);
}

// Zero-404 guaranteed image resolver
function resolveImg(path) {
  if (!path) return null;
  if (localImgOverrides[path]) return localImgOverrides[path];
  const base = path.split("/").pop();
  if (localImgOverrides[base]) return localImgOverrides[base];
  if (brokenImgSet.has(path)) return null;

  const slot = getManifestSlot(path);
  if (slot && slot.exists === true) return path;
  if (path === "assets/lesson1_scene1.jpg"
    || path === "assets/lesson1_scene2.jpg"
    || path === "assets/lesson1_scene3.jpg"
    || path === "assets/cover_hero.jpg") {
    return path;
  }
  return null;
}

function handleImgError(imgEl, path) {
  brokenImgSet.add(path);
  render();
}

function isLessonUnlocked(lesson) {
  return lesson.lesson === 1 || (lesson.words && lesson.words.length > 0);
}

function findWordInfo(word) {
  const lw = String(word || "").toLowerCase();
  const rich = getRichLesson(state.activeLessonId) || getRichLesson(1);
  if (rich?.lexicon) {
    for (const k of Object.keys(rich.lexicon)) {
      if (k.toLowerCase() === lw) {
        const e = rich.lexicon[k];
        return {
          word: e.word,
          pos: e.pos,
          ipaUk: e.ipaUk,
          ipaUs: e.ipaUs,
          band: e.band,
          awl: e.awl,
          meaning: e.contextMeaning,
          extra: e.extraMeanings,
          paraphrases: e.paraphrases || [],
          collocations: e.collocations || [],
          exampleEn: e.exampleEn,
          exampleCn: e.exampleCn,
          isRich: true
        };
      }
    }
  }
  for (const l of window.IELTS7000_LESSONS) {
    for (const r of l.words || []) {
      if (r[1].toLowerCase() === lw) {
        return {
          word: r[1],
          pos: "",
          ipaUk: "",
          ipaUs: "",
          band: r[3],
          awl: r[4] === 1,
          meaning: r[2],
          extra: "",
          paraphrases: [],
          collocations: [],
          exampleEn: "",
          exampleCn: "",
          isRich: false
        };
      }
    }
  }
  return {
    word,
    pos: "",
    ipaUk: "",
    ipaUs: "",
    band: "Band 7.0",
    awl: false,
    meaning: "本课重点词汇",
    extra: "",
    paraphrases: [],
    collocations: [],
    exampleEn: "",
    exampleCn: "",
    isRich: false
  };
}

/* ===== Navigation ===== */
function openDirectory() {
  stopFullStory(true);
  state.view = "directory";
  hidePopover();
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openLesson(id) {
  const lesson = getLesson(id);
  if (!isLessonUnlocked(lesson)) {
    openModal("unlockModal", lesson);
    return;
  }
  stopFullStory(true);
  state.activeLessonId = id;
  state.activeChapter = lesson.chapter;
  state.view = "lesson";
  state.pageIdx = 0;
  state.dictationInline = false;
  state.vocabFilter = "all";
  state.vocabQuery = "";
  revealedMaskIds.clear();
  peekedParaSet.clear();
  Object.keys(clozeValues).forEach(k => delete clozeValues[k]);
  Object.keys(clozeStatus).forEach(k => delete clozeStatus[k]);

  const rich = getRichLesson(id);
  state.selectedWord = rich ? rich.pages[0].featuredWords[0] : (lesson.words[0]?.[1] || "");
  hidePopover();
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleLessonDone(id) {
  const i = state.completedLessons.indexOf(id);
  if (i >= 0) {
    state.completedLessons.splice(i, 1);
    showToast(`已取消第 ${id} 课完成标记`);
  } else {
    state.completedLessons.push(id);
    showToast(`已完成第 ${id} 课学习打卡`);
  }
  saveState();
  render();
}

/* ===== Topbar Theme Dots Helper ===== */
function renderThemeDots() {
  return `
    <div class="theme-dots" role="group" aria-label="护眼配色切换">
      <button class="theme-dot ${state.theme === 'mint' ? 'active' : ''}" data-t="mint" title="清雅薄荷" aria-label="清雅薄荷" onclick="setTheme('mint')"></button>
      <button class="theme-dot ${state.theme === 'parchment' ? 'active' : ''}" data-t="parchment" title="纸书暖白" aria-label="纸书暖白" onclick="setTheme('parchment')"></button>
      <button class="theme-dot ${state.theme === 'dark' ? 'active' : ''}" data-t="dark" title="深夜护眼" aria-label="深夜护眼" onclick="setTheme('dark')"></button>
    </div>
  `;
}

/* ===== Render Router ===== */
function render() {
  const root = document.getElementById("appRoot");
  if (!root) return;
  if (state.view === "lesson") root.innerHTML = renderLessonView();
  else root.innerHTML = renderDirectoryView();
}

/* =========================================================
   VIEW 1: Clean 2-Column Directory Page (6 Chapters × 10 Lessons)
   ========================================================= */
function renderDirectoryView() {
  const chapters = [1, 2, 3, 4, 5, 6].map(n => {
    const items = window.IELTS7000_LESSONS.filter(l => l.chapter === n);
    return {
      num: n,
      name: items[0].chapterName,
      items,
      wordTotal: items.reduce((s, l) => s + l.wordCount, 0)
    };
  });
  const active = chapters.find(c => c.num === state.activeChapter) || chapters[0];
  const doneCnt = state.completedLessons.length;
  const pct = Math.round((doneCnt / 60) * 100);
  const backUrl = location.pathname.includes("/words/ielts-7000") ? "/words/study/learn/" : "#";
  const firstOpenLesson = active.items.find(l => isLessonUnlocked(l)) || window.IELTS7000_LESSONS[0];

  return `
    <header class="topbar">
      <div class="topbar-left">
        ${backUrl !== "#" ? `<a class="back-link" href="${backUrl}">${ICO.back} 返回</a>` : ""}
        <div class="brand-mark" aria-hidden="true">${ICO.book}</div>
        <div class="topbar-title-wrap">
          <span class="topbar-title">雅思 7000</span>
          <span class="topbar-sub">60 篇情景短文 · 7,000 零注水实词</span>
        </div>
      </div>

      <div class="topbar-right">
        <button class="btn btn-sm btn-outline" onclick="openModal('searchModal')">${ICO.search}<span class="btn-label-hide"> 查词</span></button>
        <button class="btn btn-sm btn-soft" onclick="openModal('sprintModal')">
          ${ICO.zap}<span class="btn-label-hide"> 3分钟快刷</span>
          <span class="badge-count">${state.wrongWords.length}</span>
        </button>
        <div class="progress-pill" title="全书学习进度">
          <span>${doneCnt}/60 课</span>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span>${pct}%</span>
        </div>
        ${renderThemeDots()}
      </div>
    </header>

    <main class="dir-wrap view-fade">
      <aside class="chapter-rail" aria-label="六大章节目录">
        <div class="rail-head">
          <span class="rail-head-title">课程目录</span>
          <span class="chip green">6 章 · 60 课</span>
        </div>
        <div class="chapter-list">
          ${chapters.map(ch => {
            const chDone = ch.items.filter(l => state.completedLessons.includes(l.lesson)).length;
            const chPct = Math.round((chDone / 10) * 100);
            return `
              <button class="chapter-item ${ch.num === state.activeChapter ? 'active' : ''}" onclick="selectChapter(${ch.num})">
                <div class="chapter-num">0${ch.num}</div>
                <div class="chapter-info">
                  <div class="chapter-title">第${CN_NUM[ch.num]}章 · ${esc(ch.name)}</div>
                  <div class="chapter-sub">
                    <span>${chDone}/10 课</span>
                    <span>${ch.wordTotal} 词</span>
                  </div>
                  <div class="chapter-mini-bar"><div class="chapter-mini-fill" style="width:${chPct}%"></div></div>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </aside>

      <section aria-label="本章课程卡片">
        <div class="dir-main-head">
          <div class="dir-ch-badge">
            <div class="dir-ch-num">0${active.num}</div>
            <div>
              <h1 class="dir-ch-name">第${CN_NUM[active.num]}章：${esc(active.name)}</h1>
              <div class="dir-ch-meta">10 个纯主题小节 · ${[...new Set(active.items.map(i => i.theme))].join(" / ")}</div>
            </div>
          </div>
          <div class="dir-head-right">
            <span class="chip">${active.wordTotal} 实词</span>
            <button class="btn btn-sm btn-primary" onclick="openLesson(${firstOpenLesson.lesson})">
              ${ICO.play} ${firstOpenLesson.lesson === 1 ? '试看第 1 课' : `进入第 ${firstOpenLesson.lesson} 课`}
            </button>
          </div>
        </div>

        <div class="lesson-grid">
          ${active.items.map(l => {
            const unlocked = isLessonUnlocked(l);
            const done = state.completedLessons.includes(l.lesson);
            const hasRich = Boolean(getRichLesson(l.lesson));
            const coverPath = `assets/lesson${l.lesson}_scene1.jpg`;
            const coverSrc = resolveImg(coverPath);
            return `
              <button class="lesson-tile" onclick="openLesson(${l.lesson})">
                <div class="tile-cover ${unlocked ? '' : 'locked'}">
                  ${coverSrc ? `
                    <img src="${coverSrc}" alt="${esc(l.titleCn)}" loading="lazy" onerror="handleImgError(this,'${escJs(coverPath)}')" />
                  ` : `
                    ${makeEditorialPatternSvg(l.lesson)}
                    <div class="tile-placeholder-content">
                      <div class="tile-index">${String(l.lesson).padStart(2, "0")}</div>
                      <span class="tile-theme-tag">${esc(l.theme)}</span>
                    </div>
                  `}
                  ${hasRich ? '<span class="tile-corner-left">情景精读</span>' : ''}
                  ${l.lesson === 1
                    ? '<span class="tile-corner free">免费试看</span>'
                    : (done
                      ? `<span class="tile-corner done">${ICO.check} 已学</span>`
                      : (unlocked
                        ? '<span class="tile-corner free">可学</span>'
                        : `<span class="tile-corner lock" aria-label="完整版解锁">${ICO.lock}</span>`))}
                </div>
                <div class="tile-body">
                  <div class="tile-title">${String(l.lesson).padStart(2, "0")}. ${esc(l.titleCn)}</div>
                  <div class="tile-en">${esc(l.titleEn)}</div>
                  <div class="tile-meta">
                    <span>${esc(l.theme)}</span>
                    <span class="tabular">${l.wordCount} 词 · AWL ${l.awlCount}</span>
                  </div>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </section>
    </main>
  `;
}

function selectChapter(num) {
  state.activeChapter = num;
  saveState();
  render();
}

/* =========================================================
   VIEW 2: Focused Single-Lesson Page (Strictly 3 Sections)
   ========================================================= */
function renderLessonView() {
  const lesson = getLesson(state.activeLessonId);
  const rich = getRichLesson(lesson.lesson);
  const done = state.completedLessons.includes(lesson.lesson);

  return `
    <header class="topbar topbar-lesson">
      <div class="topbar-left">
        <button class="back-link" onclick="openDirectory()">${ICO.back} 目录</button>
        <div class="topbar-title-wrap">
          <span class="topbar-title">第 ${lesson.lesson} 课 · ${esc(lesson.titleCn)}</span>
          <span class="topbar-sub">${esc(lesson.theme)} · ${lesson.wordCount} 实词</span>
        </div>
      </div>

      <div class="topbar-right">
        <button class="btn btn-sm btn-outline tabular" onclick="toggleAccent()" title="切换英音/美音">${state.accent === 'en-GB' ? 'UK<span class="btn-label-hide"> 英音</span>' : 'US<span class="btn-label-hide"> 美音</span>'}</button>
        <button class="btn btn-sm btn-outline tabular" onclick="cycleSpeed()" title="切换朗读语速">${state.speed.toFixed(1)}x</button>
        <button class="btn btn-sm btn-soft" onclick="openModal('sprintModal')" title="3分钟错词与核心词快刷">
          ${ICO.zap}<span class="btn-label-hide"> 快刷</span>
        </button>
        <button class="btn btn-sm btn-primary" onclick="startAudioDock(${lesson.lesson}, 'shadow')">
          ${ICO.head}<span class="btn-label-hide"> 磨耳朵</span>
        </button>
        ${renderThemeDots()}
      </div>
    </header>

    <main class="lesson-wrap view-fade">
      ${rich ? renderReaderSection(rich, lesson, done) : renderPlaceholderReaderSection(lesson, done)}
      ${rich ? renderPassageSection(rich) : ""}
      ${renderVocabSection(lesson, rich)}
    </main>
  `;
}

/* ===== Section 1 (Rich): Illustrated Tap-to-Read Zone ===== */
function renderReaderSection(rich, lesson, done) {
  const page = rich.pages[state.pageIdx] || rich.pages[0];
  const activeKey = page.featuredWords.includes(state.selectedWord) ? state.selectedWord : page.featuredWords[0];
  const activeEntry = rich.lexicon[activeKey] || findWordInfo(activeKey);
  const imgSrc = resolveImg(page.image);
  const isOverridden = Boolean(localImgOverrides[page.image] || localImgOverrides[page.image.split("/").pop()]);
  const inWrong = state.wrongWords.includes(activeKey);

  // Tokenize English sentence: highlight core words + make every word clickable
  let enHtml = renderInteractiveSentence(page.sentenceEn, page.featuredWords, activeKey);

  return `
    <section class="panel" aria-label="图文点读区">
      <div class="panel-head">
        <div class="panel-title-group">
          <span class="sec-num">01</span>
          <h1 class="panel-title">图文点读</h1>
          <span class="chip green">第 ${state.pageIdx + 1} / ${rich.pages.length} 幕 · ${esc(page.sceneTitle)}</span>
        </div>
        <div class="panel-tools">
          <button class="btn btn-sm btn-outline" onclick="toggleSceneCn()">
            ${state.showSceneCn ? ICO.eye : ICO.eyeOff} ${state.showSceneCn ? '隐藏中文' : '显示中文'}
          </button>
          <button class="btn btn-sm btn-outline" onclick="toggleHotspots()">
            ${ICO.pin} ${state.showHotspots ? '隐藏热区' : '显示热区'}
          </button>
          <button class="btn btn-sm btn-soft" onclick="speakText('${escJs(page.sentenceEn)}')">
            ${ICO.vol} 朗读本句
          </button>
        </div>
      </div>

      <div class="reader-split">
        <!-- Left Column: Sentence + Core Word Strip + Context-Locked Deep-Dive Card -->
        <div class="reader-left">
          <div class="sentence-card">
            <div class="sentence-en">${enHtml}</div>
            <div class="sentence-cn ${state.showSceneCn ? '' : 'masked'}"
                 onclick="${state.showSceneCn ? '' : 'toggleSceneCn()'}"
                 title="${state.showSceneCn ? '' : '点击显示中文译文'}">
              ${esc(page.sentenceCn)}
            </div>
          </div>

          <div class="kw-strip" role="tablist" aria-label="本幕核心词汇">
            ${page.featuredWords.map(fw => {
              const marked = state.wrongWords.includes(fw);
              return `
                <button class="kw-pill ${fw === activeKey ? 'active' : ''}"
                        role="tab"
                        aria-selected="${fw === activeKey ? 'true' : 'false'}"
                        onclick="selectWord('${escJs(fw)}')">
                  <span>${esc(fw)}</span>
                  ${marked ? '<span class="kw-pill-dot" title="已在错词本"></span>' : ''}
                </button>
              `;
            }).join("")}
          </div>

          <!-- Context-Locked IELTS Word Deep-Dive Card -->
          <div class="word-focus-card">
            <div class="wf-head">
              <div>
                <div class="wf-word-line">
                  <span class="wf-word">${esc(activeEntry.word)}</span>
                  ${activeEntry.pos ? `<span class="wf-pos">${esc(activeEntry.pos)}</span>` : ""}
                  <span class="wf-ipa">${esc(state.accent === "en-GB" ? (activeEntry.ipaUk || "") : (activeEntry.ipaUs || ""))}</span>
                </div>
                <div class="wf-tags">
                  <span class="chip amber">${esc(activeEntry.band || "Band 7.0")}</span>
                  ${activeEntry.awl ? '<span class="chip violet">AWL 学术核心</span>' : ""}
                  ${(activeEntry.skills || []).map(sk => `<span class="chip">${esc(sk)}</span>`).join("")}
                </div>
              </div>
              <div class="wf-actions">
                <button class="btn btn-sm btn-soft" onclick="speakText('${escJs(activeEntry.word)}')">${ICO.vol} 发音</button>
                <button class="btn btn-sm ${inWrong ? 'btn-primary' : 'btn-outline'}" onclick="toggleWrong('${escJs(activeKey)}')">
                  ${inWrong ? ICO.markFill : ICO.mark} ${inWrong ? '已加错词' : '加入错词'}
                </button>
              </div>
            </div>

            <div class="wf-context-box">
              <div class="wf-context-label">${ICO.pin} 本课语境锁定释义</div>
              <div class="wf-context-text">${esc(activeEntry.contextMeaning || activeEntry.meaning)}</div>
              ${activeEntry.extraMeanings ? `<div class="wf-extra">${esc(activeEntry.extraMeanings)}</div>` : ""}
            </div>

            ${activeEntry.paraphrases?.length ? `
              <div class="wf-row-block">
                <div class="wf-row-label violet">${ICO.link} 雅思真题同义替换链（点击发音）</div>
                <div class="wf-chip-list">
                  ${activeEntry.paraphrases.map(p => `
                    <button class="speak-chip para" onclick="speakText('${escJs(p)}')">${ICO.vol} ${esc(p)}</button>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            ${activeEntry.collocations?.length ? `
              <div class="wf-row-block">
                <div class="wf-row-label amber">${ICO.layers} 高频雅思词伙搭配</div>
                <div class="wf-chip-list">
                  ${activeEntry.collocations.map(c => `
                    <button class="speak-chip colloc" onclick="speakText('${escJs(c)}')">${esc(c)}</button>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            ${activeEntry.exampleEn ? `
              <div class="wf-example">
                <div>
                  <div class="wf-ex-en">${esc(activeEntry.exampleEn)}</div>
                  <div class="wf-ex-cn">${esc(activeEntry.exampleCn)}</div>
                </div>
                <button class="btn btn-xs btn-soft" onclick="speakText('${escJs(activeEntry.exampleEn)}')" aria-label="朗读例句">${ICO.vol}</button>
              </div>
            ` : ""}
          </div>
        </div>

        <!-- Right Column: Clean 4:3 Text-Free Artwork + Drag-and-Drop + Hotspots -->
        <div class="art-column">
          <div class="art-stage"
               id="artStage"
               ondragover="onArtDragOver(event)"
               ondragleave="onArtDragLeave(event)"
               ondrop="onArtDrop(event, '${escJs(page.image)}')">
            <div class="art-drop-overlay">
              ${ICO.up}
              <span>松手即可预览本幕 4:3 插画并同步热区</span>
            </div>
            ${imgSrc ? `
              <img src="${imgSrc}" alt="${esc(page.sceneTitle)}" onerror="handleImgError(this,'${escJs(page.image)}')" />
              ${state.showHotspots ? page.hotspots.map(hs => `
                <button class="hotspot ${hs.word === activeKey ? 'active' : ''}"
                        style="left:${hs.x}%;top:${hs.y}%;"
                        onclick="selectWord('${escJs(hs.word)}')">
                  ${esc(hs.word)}
                </button>
              `).join("") : ""}
            ` : renderArtEmptyInner(page.image, page.sceneTitle, lesson.lesson)}
          </div>

          <div class="art-caption-bar">
            <span>${isOverridden ? '已加载本地预览图（热区已自动联动）' : '纯无字 4:3 插画 · 点击画面热区或左侧高亮词即时点读'}</span>
            <div class="art-caption-actions">
              ${isOverridden ? `<button class="text-action" onclick="clearLocalImg('${escJs(page.image)}')">恢复默认图</button>` : ""}
              <label class="text-action">
                ${ICO.up} 拖入 / 替换预览图
                <input type="file" accept="image/*" style="display:none;" onchange="uploadPreview('${escJs(page.image)}', this)" />
              </label>
              <label class="text-action" title="可一次多选 lessonX_sceneY.jpg 按文件名自动配对">
                批量导图
                <input type="file" accept="image/*" multiple style="display:none;" onchange="batchUploadPreview(this)" />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div class="pager-bar">
        <button class="btn btn-sm btn-outline" ${state.pageIdx <= 0 ? 'disabled' : ''} onclick="stepPage(-1)">
          ${ICO.back} 上一幕
        </button>

        <div class="pager-center">
          <div class="pager-dots" aria-label="场景页码">
            ${rich.pages.map((p, i) => `
              <button class="p-dot ${i === state.pageIdx ? 'active' : ''}"
                      title="${esc(p.sceneTitle)}"
                      onclick="goPage(${i})">${i + 1}</button>
            `).join("")}
          </div>
          <span class="kbd-hint">键盘 ← / → 翻页</span>
        </div>

        <div style="display:flex;align-items:center;gap:8px;">
          ${state.pageIdx >= rich.pages.length - 1 ? `
            <button class="btn btn-sm ${done ? 'btn-soft' : 'btn-outline'}" onclick="toggleLessonDone(${lesson.lesson})">
              ${ICO.check} ${done ? '已完成本课' : '标记本课已学'}
            </button>
          ` : ""}
          <button class="btn btn-sm btn-primary" ${state.pageIdx >= rich.pages.length - 1 ? 'disabled' : ''} onclick="stepPage(1)">
            下一幕 ${ICO.chevRight}
          </button>
        </div>
      </div>
    </section>
  `;
}

/* ===== Section 1 (For Lessons 2-60 without Rich Script Yet, Still Drop-In Ready) ===== */
function renderPlaceholderReaderSection(lesson, done) {
  const slots = getLessonManifestSlots(lesson.lesson);
  const sceneIdx = Math.min(state.pageIdx, Math.max(0, (slots.length || 3) - 1));
  const sceneNum = sceneIdx + 1;
  const imgPath = slots[sceneIdx]?.file || `assets/lesson${lesson.lesson}_scene${sceneNum}.jpg`;
  const sceneTitle = slots[sceneIdx]?.title || `第 ${lesson.lesson} 课 · 第 ${sceneNum} 幕`;
  const imgSrc = resolveImg(imgPath);

  return `
    <section class="panel" aria-label="图文配图预留区">
      <div class="panel-head">
        <div class="panel-title-group">
          <span class="sec-num">01</span>
          <h1 class="panel-title">情景插画槽位（放图即生效）</h1>
          <span class="chip green">${esc(lesson.theme)}</span>
          <span class="chip">${lesson.wordCount} 实词 · AWL ${lesson.awlCount}</span>
        </div>
        <div class="panel-tools">
          <button class="btn btn-sm ${done ? 'btn-soft' : 'btn-outline'}" onclick="toggleLessonDone(${lesson.lesson})">
            ${ICO.check} ${done ? '已完成本课' : '标记已学'}
          </button>
        </div>
      </div>

      <div class="reader-split">
        <div class="reader-left">
          <div class="sentence-card">
            <div class="sentence-top">
              <span class="chip green">${esc(sceneTitle)}</span>
              <span class="chip">4:3 无字插画位</span>
            </div>
            <p style="font-size:14px;color:var(--text-secondary);line-height:1.75;">
              ${slots[sceneIdx]?.cnBrief ? esc(slots[sceneIdx].cnBrief) : `本课涵盖「${esc(lesson.theme)}」高频真题实词 ${lesson.wordCount} 个。将 Gemini 生成的 4:3 无字插画按命名放入 assets/ 目录即可自动生效，也可直接拖入右侧画框即时预览。`}
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-primary" onclick="openModal('cnEnModal')">${ICO.grid} 中英速配</button>
            <button class="btn btn-sm btn-soft" onclick="openModal('sprintModal')">${ICO.zap} 3分钟快刷</button>
            <button class="btn btn-sm btn-outline" onclick="startAudioDock(${lesson.lesson}, 'shadow')">${ICO.head} 磨耳朵跟读</button>
          </div>
        </div>

        <div class="art-column">
          <div class="art-stage"
               ondragover="onArtDragOver(event)"
               ondragleave="onArtDragLeave(event)"
               ondrop="onArtDrop(event, '${escJs(imgPath)}')">
            <div class="art-drop-overlay">
              ${ICO.up}
              <span>松手即可预览本幕 4:3 插画</span>
            </div>
            ${imgSrc
              ? `<img src="${imgSrc}" alt="${esc(sceneTitle)}" onerror="handleImgError(this,'${escJs(imgPath)}')" />`
              : renderArtEmptyInner(imgPath, sceneTitle, lesson.lesson)}
          </div>
          <div class="art-caption-bar">
            <span>拖入本地图片即可即时预览，放进项目目录即永久生效</span>
            <div class="art-caption-actions">
              <button class="text-action" onclick="copyText('${escJs(imgPath)}')">${ICO.copy} 复制路径</button>
              <label class="text-action">
                ${ICO.up} 选择本地图
                <input type="file" accept="image/*" style="display:none;" onchange="uploadPreview('${escJs(imgPath)}', this)" />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div class="pager-bar">
        <button class="btn btn-sm btn-outline" ${sceneIdx <= 0 ? 'disabled' : ''} onclick="goPlaceholderScene(${sceneIdx - 1})">${ICO.back} 上一幕</button>
        <div class="pager-dots">
          ${[0, 1, 2].map(i => `<button class="p-dot ${i === sceneIdx ? 'active' : ''}" onclick="goPlaceholderScene(${i})">${i + 1}</button>`).join("")}
        </div>
        <button class="btn btn-sm btn-primary" ${sceneIdx >= 2 ? 'disabled' : ''} onclick="goPlaceholderScene(${sceneIdx + 1})">下一幕 ${ICO.chevRight}</button>
      </div>
    </section>
  `;
}

function goPlaceholderScene(idx) {
  state.pageIdx = Math.max(0, Math.min(2, idx));
  render();
}

function renderArtEmptyInner(imgPath, sceneTitle, seed) {
  return `
    <div class="art-empty">
      ${makeEditorialPatternSvg(seed || 1)}
      <div class="art-empty-inner">
        <div class="art-empty-icon">${ICO.img}</div>
        <div style="font-size:14.5px;font-weight:800;color:var(--text);">待放入 4:3 无字情景插画</div>
        <div style="font-size:12px;color:var(--text-muted);">${esc(sceneTitle)}</div>
        <div class="art-slot-code">${esc(imgPath)}</div>
        <div style="display:flex;gap:8px;margin-top:4px;flex-wrap:wrap;justify-content:center;">
          <label class="btn btn-sm btn-primary" style="cursor:pointer;">
            ${ICO.up} 拖入或选择本地图预览
            <input type="file" accept="image/*" style="display:none;" onchange="uploadPreview('${escJs(imgPath)}', this)" />
          </label>
          <button class="btn btn-sm btn-outline" onclick="copyText('${escJs(imgPath)}')">${ICO.copy} 复制文件名</button>
        </div>
      </div>
    </div>
  `;
}

function renderInteractiveSentence(sentence, featuredWords, activeKey) {
  const tokens = sentence.split(/(\s+)/);
  const fwLowerMap = {};
  for (const fw of featuredWords) fwLowerMap[fw.toLowerCase()] = fw;

  return tokens.map(tok => {
    if (/^\s+$/.test(tok)) return tok;
    const clean = tok.toLowerCase().replace(/[^a-z-]/g, "");
    const hit = matchFeaturedWord(clean, featuredWords);
    if (hit) {
      return `<span class="w-tok key ${hit === activeKey ? 'active' : ''}" onclick="selectWord('${escJs(hit)}')">${esc(tok)}</span>`;
    }
    if (clean.length > 1) {
      return `<span class="w-tok" onclick="speakText('${escJs(clean)}')">${esc(tok)}</span>`;
    }
    return esc(tok);
  }).join("");
}

function matchFeaturedWord(clean, featuredWords) {
  if (!clean) return null;
  for (const fw of featuredWords) {
    const f = fw.toLowerCase();
    if (clean === f || clean === f + "s" || clean === f + "es" || clean === f + "ed" || clean === f + "d" || clean === f + "ing") {
      return fw;
    }
    // Handle stem forms like degradation -> degrade, deforestation -> deforest
    if (f.length >= 5 && clean.startsWith(f.slice(0, f.length - 1)) && clean.length <= f.length + 6) {
      return fw;
    }
  }
  return null;
}

function selectWord(w) {
  state.selectedWord = w;
  speakText(w);
  render();
}

function toggleSceneCn() {
  state.showSceneCn = !state.showSceneCn;
  saveState();
  render();
}

function toggleHotspots() {
  state.showHotspots = !state.showHotspots;
  saveState();
  render();
}

function goPage(i) {
  const rich = getRichLesson(state.activeLessonId);
  if (!rich) return;
  state.pageIdx = Math.max(0, Math.min(rich.pages.length - 1, i));
  state.selectedWord = rich.pages[state.pageIdx].featuredWords[0];
  render();
}

function stepPage(d) { goPage(state.pageIdx + d); }

/* ===== Drag & Drop + Batch Local Image Preview ===== */
function onArtDragOver(e) {
  e.preventDefault();
  e.currentTarget.classList.add("drag-over");
}

function onArtDragLeave(e) {
  e.currentTarget.classList.remove("drag-over");
}

function onArtDrop(e, targetPath) {
  e.preventDefault();
  e.currentTarget.classList.remove("drag-over");
  const files = e.dataTransfer?.files;
  if (!files || !files.length) return;
  if (files.length === 1) {
    bindLocalImage(targetPath, files[0]);
  } else {
    bindBatchLocalImages(files);
  }
}

function uploadPreview(path, input) {
  const f = input.files && input.files[0];
  if (!f) return;
  bindLocalImage(path, f);
}

function bindLocalImage(path, file) {
  if (!file.type.startsWith("image/")) {
    showToast("请拖入 JPG / PNG / WebP 图片文件");
    return;
  }
  if (localImgOverrides[path]) URL.revokeObjectURL(localImgOverrides[path]);
  localImgOverrides[path] = URL.createObjectURL(file);
  brokenImgSet.delete(path);
  showToast(`已预览本地图片：${file.name}`);
  render();
}

function batchUploadPreview(input) {
  if (!input.files || !input.files.length) return;
  bindBatchLocalImages(input.files);
}

function bindBatchLocalImages(fileList) {
  let count = 0;
  for (const f of fileList) {
    if (!f.type.startsWith("image/")) continue;
    const key = `assets/${f.name}`;
    if (localImgOverrides[key]) URL.revokeObjectURL(localImgOverrides[key]);
    const url = URL.createObjectURL(f);
    localImgOverrides[key] = url;
    localImgOverrides[f.name] = url;
    brokenImgSet.delete(key);
    count++;
  }
  showToast(count ? `已批量绑定 ${count} 张本地插画（按文件名自动生效）` : "未检测到图片文件");
  render();
}

function clearLocalImg(path) {
  if (localImgOverrides[path]) {
    URL.revokeObjectURL(localImgOverrides[path]);
    delete localImgOverrides[path];
  }
  const base = path.split("/").pop();
  if (localImgOverrides[base]) {
    delete localImgOverrides[base];
  }
  showToast("已恢复默认图片");
  render();
}

function copyText(txt) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(txt).then(() => showToast(`已复制：${txt}`)).catch(() => showToast(txt));
  } else {
    showToast(txt);
  }
}

/* =========================================================
   SECTION 2: Full Passage + 4-Mode One-Click Mask Self-Test
   ========================================================= */
function renderPassageSection(rich) {
  const mode = state.passageMode;
  let totalMask = 0;
  let revealedCnt = 0;
  let totalCloze = 0;
  let okCloze = 0;

  // Pre-calculate mask & cloze items across all pages
  const renderedParas = rich.pages.map((p, pIdx) => {
    const tokens = p.sentenceEn.split(/(\s+)/);
    const usedInPara = new Set();
    let enHtml = "";

    tokens.forEach((tok, tIdx) => {
      if (/^\s+$/.test(tok)) { enHtml += tok; return; }
      const clean = tok.toLowerCase().replace(/[^a-z-]/g, "");
      const hit = matchFeaturedWord(clean, p.featuredWords);
      const itemId = `p${pIdx}_t${tIdx}`;

      if (mode === "mask_words" && hit && !usedInPara.has(hit)) {
        usedInPara.add(hit);
        totalMask++;
        const isRev = revealedMaskIds.has(itemId);
        if (isRev) revealedCnt++;
        const firstLetter = clean[0] || hit[0];
        const hintMask = `${firstLetter}${"_".repeat(Math.min(6, Math.max(3, clean.length - 1)))}`;
        enHtml += `<button class="mask-pill ${isRev ? 'revealed' : ''}" onclick="toggleMaskWord('${itemId}','${escJs(hit)}','${escJs(tok)}')">${isRev ? esc(tok) : hintMask}</button>`;
      } else if (mode === "cloze" && hit && !usedInPara.has(hit)) {
        usedInPara.add(hit);
        totalCloze++;
        const val = clozeValues[itemId] || "";
        const st = clozeStatus[itemId] || "";
        if (st === "ok") okCloze++;
        const exactTarget = clean;
        const punctTrail = tok.slice(tok.toLowerCase().lastIndexOf(clean) + clean.length);
        enHtml += `<input class="cloze-input ${st}" data-id="${itemId}" data-ans="${esc(exactTarget)}" data-core="${esc(hit)}" value="${esc(val)}" placeholder="${exactTarget[0]}___ (${exactTarget.length})" oninput="checkCloze(this)" />${esc(punctTrail)}`;
      } else if (hit) {
        enHtml += `<span class="w-tok key" onclick="showWordPopover('${escJs(hit)}')">${esc(tok)}</span>`;
      } else if (clean.length > 1) {
        enHtml += `<span class="w-tok" onclick="speakText('${escJs(clean)}')">${esc(tok)}</span>`;
      } else {
        enHtml += esc(tok);
      }
    });

    const isSpeaking = storyPlayState.active && storyPlayState.paraIdx === pIdx;
    const isPeek = peekedParaSet.has(pIdx);
    const showCn = mode === "bilingual" || isPeek;

    return `
      <div class="passage-para ${isSpeaking ? 'speaking' : ''}">
        <div class="para-meta-row">
          <span>${esc(p.sceneTitle)}</span>
          <div style="display:flex;align-items:center;gap:8px;">
            ${mode !== "bilingual" ? `
              <button class="text-action" onclick="toggleParaPeek(${pIdx})">
                ${isPeek ? '收起译文' : '偷看译文'}
              </button>
            ` : ""}
            <button class="text-action" onclick="speakText('${escJs(p.sentenceEn)}')">${ICO.vol} 朗读</button>
          </div>
        </div>
        <div class="passage-para-en">${enHtml}</div>
        <div class="passage-para-cn ${showCn ? (mode !== 'bilingual' ? 'peek-open' : '') : 'hidden-cn'}">${esc(p.sentenceCn)}</div>
      </div>
    `;
  }).join("");

  return `
    <section class="panel" aria-label="整篇短文与自测">
      <div class="panel-head">
        <div class="panel-title-group">
          <span class="sec-num">02</span>
          <h2 class="panel-title">整篇短文与自测</h2>
        </div>

        <div class="panel-tools">
          <div class="seg-tabs" role="tablist" aria-label="短文自测模式">
            <button class="seg-tab ${mode === 'bilingual' ? 'active' : ''}" onclick="setPassageMode('bilingual')">全显双语</button>
            <button class="seg-tab ${mode === 'en_only' ? 'active' : ''}" onclick="setPassageMode('en_only')">隐中文</button>
            <button class="seg-tab ${mode === 'mask_words' ? 'active' : ''}" onclick="setPassageMode('mask_words')">遮重点词</button>
            <button class="seg-tab ${mode === 'cloze' ? 'active' : ''}" onclick="setPassageMode('cloze')">挖空默写</button>
          </div>
          <button class="btn btn-sm ${storyPlayState.active ? 'btn-primary' : 'btn-soft'}" onclick="toggleFullStory()">
            ${storyPlayState.active ? ICO.stop : ICO.vol} ${storyPlayState.active ? '停止连读' : '全文连读'}
          </button>
        </div>
      </div>

      ${mode === "mask_words" ? `
        <div class="passage-status-bar">
          <span>点击虚线胶囊揭晓并朗读重点词 · 已揭晓 <strong class="tabular">${revealedCnt} / ${totalMask}</strong></span>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-xs btn-outline" onclick="revealAllMasks()">全部揭晓</button>
            <button class="btn btn-xs btn-soft" onclick="resetAllMasks()">全部重遮</button>
          </div>
        </div>
      ` : ""}

      ${mode === "cloze" ? `
        <div class="passage-status-bar">
          <span>根据首字母与词长默写本课核心词 · 正确 <strong class="tabular" id="clozeScoreNum">${okCloze} / ${totalCloze}</strong></span>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-xs btn-primary" onclick="gradeAllCloze()">一键核对</button>
            <button class="btn btn-xs btn-outline" onclick="resetAllCloze()">清空重练</button>
          </div>
        </div>
      ` : ""}

      <div class="passage-list">${renderedParas}</div>
    </section>
  `;
}

function setPassageMode(m) {
  state.passageMode = m;
  peekedParaSet.clear();
  saveState();
  render();
}

function toggleParaPeek(idx) {
  if (peekedParaSet.has(idx)) peekedParaSet.delete(idx);
  else peekedParaSet.add(idx);
  render();
}

function toggleMaskWord(itemId, coreWord) {
  if (revealedMaskIds.has(itemId)) {
    revealedMaskIds.delete(itemId);
  } else {
    revealedMaskIds.add(itemId);
    speakText(coreWord);
  }
  render();
}

function revealAllMasks() {
  const rich = getRichLesson(state.activeLessonId);
  if (!rich) return;
  rich.pages.forEach((p, pIdx) => {
    const used = new Set();
    p.sentenceEn.split(/(\s+)/).forEach((tok, tIdx) => {
      if (/^\s+$/.test(tok)) return;
      const hit = matchFeaturedWord(tok.toLowerCase().replace(/[^a-z-]/g, ""), p.featuredWords);
      if (hit && !used.has(hit)) {
        used.add(hit);
        revealedMaskIds.add(`p${pIdx}_t${tIdx}`);
      }
    });
  });
  render();
}

function resetAllMasks() {
  revealedMaskIds.clear();
  render();
}

function checkCloze(el) {
  const id = el.dataset.id;
  const ans = el.dataset.ans.toLowerCase();
  const core = el.dataset.core;
  const v = el.value.trim().toLowerCase();
  clozeValues[id] = el.value;
  el.classList.remove("ok", "err");
  delete clozeStatus[id];
  if (!v) return;
  if (v === ans || v === core.toLowerCase()) {
    el.classList.add("ok");
    clozeStatus[id] = "ok";
    speakText(ans);
  } else if (v.length >= ans.length) {
    el.classList.add("err");
    clozeStatus[id] = "err";
    if (!state.wrongWords.includes(core)) {
      state.wrongWords.push(core);
      saveState();
      showToast(`拼写有误，已将 ${core} 加入错词本`);
    }
  }
  updateClozeScoreLabel();
}

function updateClozeScoreLabel() {
  const el = document.getElementById("clozeScoreNum");
  if (!el) return;
  const inputs = document.querySelectorAll(".cloze-input");
  let ok = 0;
  inputs.forEach(i => { if (i.classList.contains("ok")) ok++; });
  el.textContent = `${ok} / ${inputs.length}`;
}

function gradeAllCloze() {
  const inputs = document.querySelectorAll(".cloze-input");
  let ok = 0, wrongAdded = 0;
  inputs.forEach(inp => {
    const id = inp.dataset.id;
    const ans = inp.dataset.ans.toLowerCase();
    const core = inp.dataset.core;
    const v = inp.value.trim().toLowerCase();
    if (v === ans || v === core.toLowerCase()) {
      inp.classList.remove("err");
      inp.classList.add("ok");
      clozeStatus[id] = "ok";
      ok++;
    } else {
      inp.classList.remove("ok");
      inp.classList.add("err");
      clozeStatus[id] = "err";
      if (!state.wrongWords.includes(core)) {
        state.wrongWords.push(core);
        wrongAdded++;
      }
    }
  });
  if (wrongAdded) saveState();
  updateClozeScoreLabel();
  showToast(`核对完成：正确 ${ok}/${inputs.length}${wrongAdded ? `，已收录 ${wrongAdded} 词至错词本` : ""}`);
}

function resetAllCloze() {
  Object.keys(clozeValues).forEach(k => delete clozeValues[k]);
  Object.keys(clozeStatus).forEach(k => delete clozeStatus[k]);
  render();
}

function toggleFullStory() {
  if (storyPlayState.active) {
    stopFullStory(false);
    return;
  }
  const rich = getRichLesson(state.activeLessonId);
  if (!rich) return;
  closeAudioDock();
  storyPlayState = { active: true, paraIdx: 0 };
  playStoryPara(0);
}

function playStoryPara(idx) {
  const rich = getRichLesson(state.activeLessonId);
  if (!rich || !storyPlayState.active) return;
  if (idx >= rich.pages.length) {
    stopFullStory(false);
    showToast("全文连读已完成");
    return;
  }
  storyPlayState.paraIdx = idx;
  render();
  speakText(rich.pages[idx].sentenceEn, () => {
    if (!storyPlayState.active) return;
    setTimeout(() => {
      if (storyPlayState.active) playStoryPara(idx + 1);
    }, 450);
  });
}

function stopFullStory(silent) {
  if (!storyPlayState.active) return;
  storyPlayState = { active: false, paraIdx: -1 };
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (!silent) render();
}

/* =========================================================
   SECTION 3: Core Vocabulary Table & Consolidation Practice
   ========================================================= */
function getFilteredVocabRows(lesson, rich) {
  const words = lesson.words || [];
  const lexMap = {};
  if (rich?.lexicon) {
    for (const k of Object.keys(rich.lexicon)) lexMap[k.toLowerCase()] = rich.lexicon[k];
  }
  const q = (state.vocabQuery || "").trim().toLowerCase();

  return words.filter(r => {
    const w = r[1], m = r[2], band = r[3], awl = r[4] === 1;
    const lw = w.toLowerCase();
    const isCore = Boolean(lexMap[lw]);
    if (state.vocabFilter === "core" && !isCore) return false;
    if (state.vocabFilter === "band7" && band === "Band 6.5") return false;
    if (state.vocabFilter === "awl" && !awl) return false;
    if (state.vocabFilter === "wrong" && !state.wrongWords.includes(w)) return false;
    if (q) {
      const lex = lexMap[lw];
      const paraStr = lex?.paraphrases?.join(" ").toLowerCase() || "";
      if (!lw.includes(q) && !m.toLowerCase().includes(q) && !paraStr.includes(q)) return false;
    }
    return true;
  });
}

function renderVocabSection(lesson, rich) {
  const words = lesson.words || [];
  const lexCount = rich?.lexicon ? Object.keys(rich.lexicon).length : 0;
  const band7Count = words.filter(r => r[3] !== "Band 6.5").length;
  const awlCount = words.filter(r => r[4] === 1).length;
  const wrongInLesson = words.filter(r => state.wrongWords.includes(r[1])).length;

  return `
    <section class="panel" aria-label="本课重点词表与巩固练习">
      <div class="panel-head">
        <div class="panel-title-group">
          <span class="sec-num">03</span>
          <h2 class="panel-title">本课重点词表与巩固</h2>
          <span class="chip tabular">${words.length} 实词</span>
        </div>

        <div class="practice-strip">
          ${rich?.paraphrasePairs?.length ? `
            <button class="btn btn-sm btn-primary" onclick="openModal('paraModal')">
              ${ICO.link} 同义替换连连看
            </button>
          ` : ""}
          <button class="btn btn-sm btn-violet" onclick="openModal('sprintModal')">
            ${ICO.zap} 3分钟快刷
          </button>
          <button class="btn btn-sm btn-outline" onclick="openModal('cnEnModal')">
            ${ICO.grid} 中英速配
          </button>
          <button class="btn btn-sm btn-outline" onclick="openModal('flipModal')">
            ${ICO.layers} 记忆翻牌
          </button>
          <button class="btn btn-sm ${state.dictationInline ? 'btn-primary' : 'btn-outline'}" onclick="toggleDictation()">
            ${ICO.pen} ${state.dictationInline ? '结束默写' : '列表默写'}
          </button>
          <button class="btn btn-sm btn-soft" onclick="startAudioDock(${lesson.lesson}, 'shadow')">
            ${ICO.head} 磨耳朵
          </button>
        </div>
      </div>

      <div class="vocab-filter-bar">
        <div class="filter-pills">
          <button class="filter-pill ${state.vocabFilter === 'all' ? 'active' : ''}" onclick="setVocabFilter('all')">全部 (${words.length})</button>
          ${lexCount ? `<button class="filter-pill ${state.vocabFilter === 'core' ? 'active' : ''}" onclick="setVocabFilter('core')">本课精读核心 (${lexCount})</button>` : ""}
          <button class="filter-pill ${state.vocabFilter === 'band7' ? 'active' : ''}" onclick="setVocabFilter('band7')">Band 7.0+ (${band7Count})</button>
          <button class="filter-pill ${state.vocabFilter === 'awl' ? 'active' : ''}" onclick="setVocabFilter('awl')">AWL 学术词 (${awlCount})</button>
          <button class="filter-pill ${state.vocabFilter === 'wrong' ? 'active' : ''}" onclick="setVocabFilter('wrong')">本课错词 (${wrongInLesson})</button>
        </div>

        <div class="inline-search">
          ${ICO.search}
          <input type="text"
                 id="vocabSearchInput"
                 value="${esc(state.vocabQuery)}"
                 placeholder="筛选本课词或同义词..."
                 oninput="onVocabQueryInput(this.value)" />
        </div>
      </div>

      <div class="table-scroll">
        <table class="v-table">
          <thead>
            <tr>
              <th style="width:46px;">#</th>
              <th style="width:210px;">单词 / 音标</th>
              <th>本课释义 · 雅思同义替换与词伙</th>
              <th style="width:136px;">分级</th>
              <th style="width:128px;">操作</th>
            </tr>
          </thead>
          <tbody id="vocabTbody">
            ${renderVocabTbodyHtml(lesson, rich)}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderVocabTbodyHtml(lesson, rich) {
  const rows = getFilteredVocabRows(lesson, rich);
  const lexMap = {};
  if (rich?.lexicon) {
    for (const k of Object.keys(rich.lexicon)) lexMap[k.toLowerCase()] = rich.lexicon[k];
  }
  if (!rows.length) {
    return `<tr><td colspan="5" style="text-align:center;padding:28px;color:var(--text-muted);">当前筛选条件下暂无词汇</td></tr>`;
  }

  return rows.map((r, i) => {
    const w = r[1], m = r[2], b = r[3], awl = r[4] === 1;
    const lex = lexMap[w.toLowerCase()];
    const inW = state.wrongWords.includes(w);
    const ipa = lex ? (state.accent === "en-GB" ? lex.ipaUk : lex.ipaUs) : "";
    const meaningText = lex ? lex.contextMeaning : m;

    return `
      <tr>
        <td class="col-idx tabular" style="color:var(--text-faint);font-weight:700;">${i + 1}</td>
        <td>
          ${state.dictationInline
            ? `<input class="dict-input" data-ans="${esc(w)}" placeholder="拼写英文..." oninput="checkTableDict(this)" />`
            : `
              <button class="v-word-btn" onclick="${lex ? `showWordPopover('${escJs(lex.word)}')` : `speakText('${escJs(w)}')`}">
                <span>${esc(w)}</span>
                ${lex ? '<span class="chip green" style="font-size:10px;padding:1px 6px;">精读</span>' : ''}
              </button>
              ${ipa ? `<span class="v-ipa">${esc(ipa)}</span>` : ""}
            `}
        </td>
        <td>
          <div class="v-meaning">${esc(meaningText)}</div>
          ${lex ? `
            <div class="v-sub-tags">
              ${(lex.paraphrases || []).slice(0, 3).map(p => `<span class="v-mini-tag para">同义 · ${esc(p)}</span>`).join("")}
              ${(lex.collocations || []).slice(0, 1).map(c => `<span class="v-mini-tag colloc">${esc(c)}</span>`).join("")}
            </div>
          ` : ""}
        </td>
        <td>
          <div style="display:flex;gap:4px;flex-wrap:wrap;">
            <span class="chip amber">${esc(b)}</span>
            ${awl ? '<span class="chip violet">AWL</span>' : ''}
          </div>
        </td>
        <td>
          <div class="row-ops">
            <button class="btn btn-xs btn-soft" onclick="speakText('${escJs(w)}')" aria-label="发音">${ICO.vol}</button>
            <button class="btn btn-xs ${inW ? 'btn-primary' : 'btn-outline'}" onclick="toggleWrong('${escJs(w)}')">
              ${inW ? ICO.markFill : ICO.mark} ${inW ? '已加' : '错词'}
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function setVocabFilter(f) {
  state.vocabFilter = f;
  render();
}

function onVocabQueryInput(val) {
  state.vocabQuery = val;
  const tbody = document.getElementById("vocabTbody");
  if (tbody) {
    const lesson = getLesson(state.activeLessonId);
    const rich = getRichLesson(lesson.lesson);
    tbody.innerHTML = renderVocabTbodyHtml(lesson, rich);
  }
}

function toggleDictation() {
  state.dictationInline = !state.dictationInline;
  render();
}

function checkTableDict(el) {
  const ans = el.dataset.ans.toLowerCase();
  const v = el.value.trim().toLowerCase();
  el.classList.remove("ok", "err");
  if (!v) return;
  if (v === ans) {
    el.classList.add("ok");
    speakText(ans);
  } else if (v.length >= ans.length) {
    el.classList.add("err");
    if (!state.wrongWords.includes(el.dataset.ans)) {
      state.wrongWords.push(el.dataset.ans);
      saveState();
    }
  }
}

function toggleWrong(w) {
  const i = state.wrongWords.indexOf(w);
  if (i >= 0) {
    state.wrongWords.splice(i, 1);
    showToast(`已将 ${w} 移出错词本`);
  } else {
    state.wrongWords.push(w);
    showToast(`已将 ${w} 加入错词本`);
  }
  saveState();
  render();
}

/* ===== Context-Locked Word Popover ===== */
function showWordPopover(w) {
  speakText(w);
  const e = findWordInfo(w);
  const inW = state.wrongWords.includes(e.word);
  const pop = document.getElementById("wordPopover");
  pop.classList.remove("hidden");
  pop.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px;">
      <div>
        <div style="display:flex;align-items:baseline;gap:7px;flex-wrap:wrap;">
          <strong style="font-size:20px;">${esc(e.word)}</strong>
          ${e.pos ? `<span style="font-size:12px;color:var(--primary);font-weight:700;">${esc(e.pos)}</span>` : ""}
          <span style="font-size:12px;color:var(--text-faint);font-family:ui-monospace,monospace;">${esc(state.accent === 'en-GB' ? e.ipaUk : e.ipaUs)}</span>
        </div>
        <div style="display:flex;gap:5px;margin-top:5px;">
          <span class="chip amber">${esc(e.band)}</span>
          ${e.awl ? '<span class="chip violet">AWL</span>' : ''}
          <span class="chip green">本课语境锁定</span>
        </div>
      </div>
      <button class="dock-close" onclick="hidePopover()" aria-label="关闭">${ICO.close}</button>
    </div>

    <div style="font-size:13.5px;font-weight:700;margin-bottom:8px;line-height:1.55;">${esc(e.meaning)}</div>
    ${e.extra ? `<div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">${esc(e.extra)}</div>` : ""}

    ${e.paraphrases?.length ? `
      <div style="margin-bottom:8px;">
        <div style="font-size:11px;font-weight:800;color:var(--violet);margin-bottom:4px;">同义替换链</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          ${e.paraphrases.map(p => `<button class="speak-chip para" style="padding:3px 8px;font-size:11.5px;" onclick="speakText('${escJs(p)}')">${esc(p)}</button>`).join("")}
        </div>
      </div>
    ` : ""}

    ${e.collocations?.length ? `
      <div style="margin-bottom:8px;">
        <div style="font-size:11px;font-weight:800;color:var(--amber);margin-bottom:4px;">高频词伙</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          ${e.collocations.map(c => `<button class="speak-chip colloc" style="padding:3px 8px;font-size:11.5px;" onclick="speakText('${escJs(c)}')">${esc(c)}</button>`).join("")}
        </div>
      </div>
    ` : ""}

    ${e.exampleEn ? `
      <div style="font-size:12.5px;color:var(--text-secondary);background:var(--bg-elevated);border:1px solid var(--border);padding:9px 11px;border-radius:10px;margin-bottom:10px;">
        <div style="font-weight:600;color:var(--text);">${esc(e.exampleEn)}</div>
        <div style="margin-top:3px;color:var(--text-muted);">${esc(e.exampleCn)}</div>
      </div>
    ` : ""}

    <div style="display:flex;justify-content:space-between;gap:8px;">
      <button class="btn btn-xs btn-soft" onclick="speakText('${escJs(e.word)}')">${ICO.vol} 再读一遍</button>
      <button class="btn btn-xs ${inW ? 'btn-primary' : 'btn-outline'}" onclick="toggleWrong('${escJs(e.word)}');showWordPopover('${escJs(e.word)}')">
        ${inW ? ICO.markFill : ICO.mark} ${inW ? '已在错词本' : '加入错词本'}
      </button>
    </div>
  `;
}

function hidePopover() {
  const pop = document.getElementById("wordPopover");
  if (pop) pop.classList.add("hidden");
}

/* =========================================================
   MODALS: Search / Unlock / 3-Min Sprint / Synonym Match / CN-EN / Flip
   ========================================================= */
function openModal(type, payload) {
  if (modalGame?.timer) clearInterval(modalGame.timer);
  modalGame = null;
  const ov = document.getElementById("modalOverlay");
  const card = document.getElementById("modalCard");
  ov.classList.remove("hidden");

  if (type === "unlockModal") {
    const l = payload;
    const buyHref = location.pathname.includes("/words/ielts-7000") ? "/words/ielts-7000/#activate" : "#";
    card.innerHTML = `
      <div class="modal-head">
        <div>
          <h3>解锁完整 60 课词库</h3>
          <div class="modal-sub">第 ${l.lesson} 课 · ${esc(l.titleCn)}（${esc(l.theme)} · ${l.wordCount} 实词）</div>
        </div>
        <button class="dock-close" onclick="closeModal()" aria-label="关闭">${ICO.close}</button>
      </div>
      <p style="font-size:14px;color:var(--text-secondary);line-height:1.75;margin-bottom:18px;">
        公网预览版已开放第 1 课「峡谷初探」全部 6 幕图文点读、整篇短文四模式遮罩自测、雅思同义替换连连看、3 分钟错词快刷及悬浮磨耳朵功能。第 2 至 60 课属于完整版 7,000 词授权内容。
      </p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="closeModal();openLesson(1)">${ICO.play} 免费试看第 1 课</button>
        ${buyHref !== "#"
          ? `<a class="btn btn-outline" href="${buyHref}">前往开通 / 激活码兑换</a>`
          : `<button class="btn btn-outline" onclick="closeModal()">返回目录</button>`}
      </div>
    `;
  } else if (type === "searchModal") {
    card.innerHTML = `
      <div class="modal-head">
        <div>
          <h3>全库查词</h3>
          <div class="modal-sub">在已开放课程中即时检索英文单词、中文释义或同义词</div>
        </div>
        <button class="dock-close" onclick="closeModal()" aria-label="关闭">${ICO.close}</button>
      </div>
      <input id="quickSearchInp" class="input-field" placeholder="输入英文单词或中文释义，如 altitude / 海拔..." oninput="renderQuickSearch(this.value)" />
      <div id="quickSearchResults" style="margin-top:14px;"></div>
    `;
    renderQuickSearch("");
    setTimeout(() => document.getElementById("quickSearchInp")?.focus(), 40);
  } else if (type === "sprintModal") {
    initSprint(state.wrongWords.length >= 2 ? "wrong" : "core");
  } else if (type === "cnEnModal") {
    initMatch("cnen");
  } else if (type === "paraModal") {
    initMatch("para");
  } else if (type === "flipModal") {
    initFlip();
  }
}

function renderQuickSearch(q) {
  const box = document.getElementById("quickSearchResults");
  if (!box) return;
  const kw = q.trim().toLowerCase();
  const hits = [];
  for (const l of window.IELTS7000_LESSONS) {
    for (const w of l.words || []) {
      if (!kw || w[1].toLowerCase().includes(kw) || w[2].toLowerCase().includes(kw)) {
        hits.push({ lesson: l.lesson, title: l.titleCn, w });
        if (hits.length >= 20) break;
      }
    }
    if (hits.length >= 20) break;
  }
  box.innerHTML = hits.length ? hits.map(h => `
    <div class="list-row">
      <div>
        <strong>${esc(h.w[1])}</strong>
        <span style="font-size:12.5px;color:var(--text-muted);margin-left:8px;">${esc(h.w[2])}</span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
        <button class="chip green" style="cursor:pointer;" onclick="closeModal();openLesson(${h.lesson})">第${h.lesson}课</button>
        <button class="btn btn-xs btn-soft" onclick="speakText('${escJs(h.w[1])}')" aria-label="发音">${ICO.vol}</button>
      </div>
    </div>
  `).join("") : '<p style="color:var(--text-muted);font-size:13.5px;padding:12px 0;">未找到匹配词条</p>';
}

function closeModal() {
  if (modalGame?.timer) clearInterval(modalGame.timer);
  modalGame = null;
  document.getElementById("modalOverlay").classList.add("hidden");
}

function handleModalOverlayClick(e) {
  if (e.target.id === "modalOverlay") closeModal();
}

/* ===== 3-Minute Wrong/Core Words Quick Flashcard Sprint ===== */
function initSprint(deckType) {
  if (modalGame?.timer) clearInterval(modalGame.timer);
  const rich = getRichLesson(state.activeLessonId) || getRichLesson(1);
  const lesson = getLesson(state.activeLessonId);
  let words = [];
  if (deckType === "wrong" && state.wrongWords.length) {
    words = [...state.wrongWords];
  } else if (rich?.lexicon) {
    words = Object.keys(rich.lexicon);
  } else {
    words = (lesson.words?.length ? lesson.words : getLesson(1).words).slice(0, 24).map(r => r[1]);
  }
  const deck = [...words].sort(() => Math.random() - 0.5);
  modalGame = {
    type: "sprint",
    deckType,
    queue: deck,
    revealed: false,
    reviewed: 0,
    mastered: 0,
    secLeft: 180,
    finished: false,
    timer: null
  };
  modalGame.timer = setInterval(() => {
    if (!modalGame || modalGame.type !== "sprint" || modalGame.finished) return;
    modalGame.secLeft = Math.max(0, modalGame.secLeft - 1);
    const tEl = document.getElementById("sprintTimerVal");
    if (tEl) tEl.textContent = formatMMSS(modalGame.secLeft);
    if (modalGame.secLeft <= 0) {
      modalGame.finished = true;
      clearInterval(modalGame.timer);
      drawSprint();
    }
  }, 1000);
  drawSprint();
  if (deck.length) speakText(deck[0]);
}

function formatMMSS(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function drawSprint() {
  const card = document.getElementById("modalCard");
  if (!card || !modalGame) return;
  const g = modalGame;
  const curWord = g.queue[0];

  card.innerHTML = `
    <div class="modal-head">
      <div>
        <h3>3 分钟错词 / 生词快刷</h3>
        <div class="modal-sub">闪卡回忆自评：忘光自动插队重刷，秒认一键移出错词本</div>
      </div>
      <button class="dock-close" onclick="closeModal()" aria-label="关闭">${ICO.close}</button>
    </div>

    <div class="sprint-topbar">
      <div class="seg-tabs">
        <button class="seg-tab ${g.deckType === 'wrong' ? 'active' : ''}" onclick="initSprint('wrong')">错词本 (${state.wrongWords.length})</button>
        <button class="seg-tab ${g.deckType === 'core' ? 'active' : ''}" onclick="initSprint('core')">本课精读词</button>
      </div>
      <div style="display:flex;align-items:center;gap:14px;">
        <span class="chip tabular">已刷 ${g.reviewed} · 剩余 ${g.queue.length}</span>
        <span class="sprint-timer">${ICO.clock} <span id="sprintTimerVal">${formatMMSS(g.secLeft)}</span></span>
      </div>
    </div>

    ${g.finished || !curWord ? `
      <div style="text-align:center;padding:30px 12px;">
        <h3 style="font-size:20px;margin-bottom:8px;">${g.secLeft <= 0 ? '3 分钟快刷时间到' : '本轮词汇全部刷完'}</h3>
        <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:18px;">
          本轮共刷过 <strong class="tabular">${g.reviewed}</strong> 词，秒认掌握 <strong class="tabular">${g.mastered}</strong> 词，用时 <strong class="tabular">${180 - g.secLeft}</strong> 秒。
        </p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="initSprint('${g.deckType}')">${ICO.refresh} 再刷 3 分钟</button>
          <button class="btn btn-outline" onclick="closeModal()">返回学习</button>
        </div>
      </div>
    ` : (() => {
      const info = findWordInfo(curWord);
      const ipa = state.accent === "en-GB" ? info.ipaUk : info.ipaUs;
      return `
        <div class="sprint-card" onclick="revealSprintCard()">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:10px;">
            <span class="chip amber">${esc(info.band)}</span>
            ${info.awl ? '<span class="chip violet">AWL</span>' : ''}
            <button class="btn btn-xs btn-soft" onclick="event.stopPropagation();speakText('${escJs(info.word)}')">${ICO.vol} 朗读</button>
          </div>
          <div class="sprint-word">${esc(info.word)}</div>
          ${ipa ? `<div class="sprint-ipa">${esc(info.pos)} ${esc(ipa)}</div>` : ""}
          ${g.revealed ? `
            <div class="sprint-answer">
              <div style="font-size:14.5px;font-weight:700;color:var(--text);">${esc(info.meaning)}</div>
              ${info.paraphrases?.length ? `
                <div style="font-size:12.5px;color:var(--violet);">同义替换：${esc(info.paraphrases.join(" / "))}</div>
              ` : ""}
              ${info.collocations?.length ? `
                <div style="font-size:12.5px;color:var(--text-muted);">高频词伙：${esc(info.collocations.join(" · "))}</div>
              ` : ""}
            </div>
          ` : `
            <div style="margin-top:18px;font-size:12.5px;color:var(--text-faint);">先在脑中回想本课语境义与同义替换，点击卡片揭晓答案</div>
          `}
        </div>

        <div class="sprint-ratings">
          <button class="rate-btn hard" onclick="rateSprint('hard')">
            <span>彻底忘光</span>
            <small>2 词后立刻重刷</small>
          </button>
          <button class="rate-btn vague" onclick="rateSprint('vague')">
            <span>有点模糊</span>
            <small>保留在错词本</small>
          </button>
          <button class="rate-btn easy" onclick="rateSprint('easy')">
            <span>秒认掌握</span>
            <small>移出错词本</small>
          </button>
        </div>
      `;
    })()}
  `;
}

function revealSprintCard() {
  if (!modalGame || modalGame.type !== "sprint") return;
  modalGame.revealed = !modalGame.revealed;
  drawSprint();
}

function rateSprint(level) {
  if (!modalGame || modalGame.type !== "sprint" || !modalGame.queue.length) return;
  const word = modalGame.queue.shift();
  modalGame.reviewed++;
  modalGame.revealed = false;

  if (level === "hard") {
    if (!state.wrongWords.includes(word)) state.wrongWords.push(word);
    modalGame.queue.splice(Math.min(2, modalGame.queue.length), 0, word);
  } else if (level === "vague") {
    if (!state.wrongWords.includes(word)) state.wrongWords.push(word);
  } else if (level === "easy") {
    modalGame.mastered++;
    const idx = state.wrongWords.indexOf(word);
    if (idx >= 0) state.wrongWords.splice(idx, 1);
  }
  saveState();
  if (!modalGame.queue.length) {
    modalGame.finished = true;
    clearInterval(modalGame.timer);
  } else {
    speakText(modalGame.queue[0]);
  }
  drawSprint();
  render();
}

/* ===== Synonym Match & CN-EN Match Game ===== */
function initMatch(kind) {
  const rich = getRichLesson(state.activeLessonId);
  const lesson = getLesson(state.activeLessonId);
  let pairs = [];
  if (kind === "para" && rich?.paraphrasePairs?.length) {
    const pool = [...rich.paraphrasePairs].sort(() => Math.random() - 0.5).slice(0, 8);
    pairs = pool.map((p, i) => ({ id: i, left: p.core, right: `${p.target}（${p.hint}）` }));
  } else {
    const src = [...(lesson.words?.length ? lesson.words : getLesson(1).words)].sort(() => Math.random() - 0.5).slice(0, 8);
    pairs = src.map((w, i) => ({ id: i, left: w[1], right: w[2].slice(0, 20) }));
  }
  const sh = a => [...a].sort(() => Math.random() - 0.5);
  modalGame = {
    type: "match",
    kind,
    L: sh(pairs.map(p => ({ id: p.id, t: p.left }))),
    R: sh(pairs.map(p => ({ id: p.id, t: p.right }))),
    sL: null,
    sR: null,
    wrongPair: null,
    done: new Set(),
    tries: 0,
    streak: 0,
    maxStreak: 0
  };
  drawMatch();
}

function drawMatch() {
  const card = document.getElementById("modalCard");
  const g = modalGame;
  if (!card || !g) return;
  const finished = g.done.size === g.L.length;

  card.innerHTML = `
    <div class="modal-head">
      <div>
        <h3>${g.kind === 'para' ? '雅思真题同义替换连连看' : '中英词义速配'}</h3>
        <div class="modal-sub">已匹配 ${g.done.size}/${g.L.length} · 尝试 ${g.tries} 次 · 当前连击 ${g.streak}</div>
      </div>
      <button class="dock-close" onclick="closeModal()" aria-label="关闭">${ICO.close}</button>
    </div>

    ${finished ? `
      <div style="text-align:center;padding:28px 12px;">
        <h3 style="font-size:20px;margin-bottom:8px;">全部配对通关</h3>
        <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:18px;">
          共尝试 ${g.tries} 次，最高连击 ${g.maxStreak} 次。
        </p>
        <div style="display:flex;gap:10px;justify-content:center;">
          <button class="btn btn-primary" onclick="initMatch('${g.kind}')">${ICO.refresh} 换一组再来</button>
          <button class="btn btn-outline" onclick="closeModal()">返回学习</button>
        </div>
      </div>
    ` : `
      <div class="match-grid">
        <div class="match-col">
          ${g.L.map(it => {
            const isW = g.wrongPair && g.wrongPair[0] === it.id;
            return `<button class="match-item ${g.done.has(it.id) ? 'matched' : ''} ${g.sL === it.id ? 'selected' : ''} ${isW ? 'wrong shake' : ''}" onclick="pickM('L',${it.id},'${escJs(it.t)}')">${ICO.vol} ${esc(it.t)}</button>`;
          }).join("")}
        </div>
        <div class="match-col">
          ${g.R.map(it => {
            const isW = g.wrongPair && g.wrongPair[1] === it.id;
            return `<button class="match-item ${g.done.has(it.id) ? 'matched' : ''} ${g.sR === it.id ? 'selected' : ''} ${isW ? 'wrong shake' : ''}" onclick="pickM('R',${it.id},'')">${esc(it.t)}</button>`;
          }).join("")}
        </div>
      </div>
    `}
  `;
}

function pickM(side, id, speakW) {
  const g = modalGame;
  if (!g || g.type !== "match") return;
  if (speakW) speakText(speakW);
  g.wrongPair = null;
  if (side === "L") g.sL = id; else g.sR = id;
  if (g.sL !== null && g.sR !== null) {
    g.tries++;
    if (g.sL === g.sR) {
      g.done.add(g.sL);
      g.streak++;
      g.maxStreak = Math.max(g.maxStreak, g.streak);
      g.sL = null; g.sR = null;
      drawMatch();
    } else {
      g.streak = 0;
      g.wrongPair = [g.sL, g.sR];
      const wL = g.L.find(x => x.id === g.sL)?.t;
      if (wL && !state.wrongWords.includes(wL)) {
        state.wrongWords.push(wL);
        saveState();
      }
      g.sL = null; g.sR = null;
      drawMatch();
      setTimeout(() => {
        if (modalGame && modalGame.type === "match") {
          modalGame.wrongPair = null;
          drawMatch();
        }
      }, 420);
    }
  } else {
    drawMatch();
  }
}

/* ===== Flip Memory Game ===== */
function initFlip() {
  const lesson = getLesson(state.activeLessonId);
  const src = [...(lesson.words?.length ? lesson.words : getLesson(1).words)].sort(() => Math.random() - 0.5).slice(0, 6);
  const tiles = [];
  src.forEach((w, i) => {
    tiles.push({ pid: i, t: w[1], en: true });
    tiles.push({ pid: i, t: w[2].slice(0, 14), en: false });
  });
  tiles.sort(() => Math.random() - 0.5);
  modalGame = { type: "flip", tiles, sec: 5, open: [], done: new Set(), steps: 0, timer: null };
  modalGame.timer = setInterval(() => {
    if (!modalGame || modalGame.type !== "flip") return;
    modalGame.sec = Math.max(0, modalGame.sec - 1);
    if (modalGame.sec === 0) clearInterval(modalGame.timer);
    drawFlip();
  }, 1000);
  drawFlip();
}

function drawFlip() {
  const card = document.getElementById("modalCard");
  const g = modalGame;
  if (!card || !g) return;
  const fin = g.done.size === 6;

  card.innerHTML = `
    <div class="modal-head">
      <div>
        <h3>记忆翻牌配对</h3>
        <div class="modal-sub">${g.sec > 0 ? `先记住位置 · 倒计时 ${g.sec} 秒` : `已配对 ${g.done.size}/6 · 共翻 ${g.steps} 步`}</div>
      </div>
      <button class="dock-close" onclick="closeModal()" aria-label="关闭">${ICO.close}</button>
    </div>

    ${fin ? `
      <div style="text-align:center;padding:28px 12px;">
        <h3 style="font-size:20px;margin-bottom:8px;">配对全部完成</h3>
        <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:18px;">本次共用 ${g.steps} 步完成 6 组配对。</p>
        <div style="display:flex;gap:10px;justify-content:center;">
          <button class="btn btn-primary" onclick="initFlip()">${ICO.refresh} 换词再玩</button>
          <button class="btn btn-outline" onclick="closeModal()">返回学习</button>
        </div>
      </div>
    ` : `
      <div class="flip-grid">
        ${g.tiles.map((t, i) => {
          const isD = g.done.has(t.pid);
          const isR = g.sec > 0 || g.open.includes(i);
          return `<button class="flip-tile ${isD ? 'done' : (isR ? 'revealed' : '')}" onclick="tapFlip(${i})">${isR || isD ? esc(t.t) : '词'}</button>`;
        }).join("")}
      </div>
    `}
  `;
}

function tapFlip(i) {
  const g = modalGame;
  if (!g || g.type !== "flip" || g.sec > 0 || g.open.includes(i) || g.open.length >= 2) return;
  const tile = g.tiles[i];
  if (g.done.has(tile.pid)) return;
  if (tile.en) speakText(tile.t);
  g.open.push(i);
  drawFlip();
  if (g.open.length === 2) {
    g.steps++;
    const [a, b] = g.open;
    if (g.tiles[a].pid === g.tiles[b].pid) {
      g.done.add(g.tiles[a].pid);
      g.open = [];
      drawFlip();
    } else {
      setTimeout(() => {
        if (modalGame && modalGame.type === "flip") {
          modalGame.open = [];
          drawFlip();
        }
      }, 650);
    }
  }
}

/* ===== Keyboard Shortcuts ===== */
window.addEventListener("keydown", e => {
  const tag = (e.target && e.target.tagName) || "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  const modalOpen = !document.getElementById("modalOverlay")?.classList.contains("hidden");
  if (e.key === "Escape") {
    if (modalOpen) closeModal();
    else hidePopover();
    return;
  }
  if (modalOpen) return;
  if (state.view === "lesson") {
    const rich = getRichLesson(state.activeLessonId);
    if (rich) {
      if (e.key === "ArrowLeft" && state.pageIdx > 0) { e.preventDefault(); stepPage(-1); }
      else if (e.key === "ArrowRight" && state.pageIdx < rich.pages.length - 1) { e.preventDefault(); stepPage(1); }
    }
  }
});

/* ===== Boot ===== */
window.addEventListener("DOMContentLoaded", () => {
  document.documentElement.setAttribute("data-theme", state.theme);
  updateAudioDockAccentUI();
  render();
});
