/* =========================================================
   雅思 7000 · Airy Storybook Learning Engine (v5 Parity + Surpass)
   5-Col 1-Screen Directory -> Integrated 3-Col Book Card -> 3-Chapter Essay -> Full 117-Word Rich Table
   Zero Emojis · Thin-Line SVG · Context-Locked IELTS Engine
   ========================================================= */

const STORAGE_KEY = "ielts7000_storybook_v5";
const ASSET_VER = "20261230a";
const _loadedDynamicScripts = new Set();

function loadScriptOnce(src) {
  if (!src) return Promise.resolve();
  const full = `${src}?v=${ASSET_VER}`;
  if (_loadedDynamicScripts.has(src)) return Promise.resolve();
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = full;
    s.async = false;
    s.onload = () => { _loadedDynamicScripts.add(src); resolve(); };
    s.onerror = () => { resolve(); };
    document.body.appendChild(s);
  });
}

async function ensureLessonAssetsLoaded(id) {
  const reg = window.IELTS7000_RICH_REGISTRY && window.IELTS7000_RICH_REGISTRY[String(id)];
  if (!reg) return;
  const tasks = [];
  if (!getRichLesson(id) && reg.rich) tasks.push(loadScriptOnce(reg.rich));
  if (reg.audio && !_loadedDynamicScripts.has(reg.audio)) tasks.push(loadScriptOnce(reg.audio));
  if (tasks.length) await Promise.all(tasks);
}

const ICO = {
  book: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
  doc: '<svg class="ui-ico sm" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  back: '<svg class="ui-ico" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>',
  chevRight: '<svg class="ui-ico" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>',
  vol: '<svg class="ui-ico sm" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  volXs: '<svg class="ui-ico xs" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
  play: '<svg class="ui-ico sm" viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
  pause: '<svg class="ui-ico sm" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  stop: '<svg class="ui-ico sm" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  lock: '<svg class="ui-ico sm" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  search: '<svg class="ui-ico sm" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  mark: '<svg class="ui-ico sm" viewBox="0 0 24 24"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  markFill: '<svg class="ui-ico sm" viewBox="0 0 24 24" style="fill:currentColor;"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  close: '<svg class="ui-ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  img: '<svg class="ui-ico lg" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>',
  head: '<svg class="ui-ico sm" viewBox="0 0 24 24"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>',
  link: '<svg class="ui-ico sm" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  up: '<svg class="ui-ico sm" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  eye: '<svg class="ui-ico sm" viewBox="0 0 24 24"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg class="ui-ico sm" viewBox="0 0 24 24"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
  pin: '<svg class="ui-ico sm" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  check: '<svg class="ui-ico sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  zap: '<svg class="ui-ico sm" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  clock: '<svg class="ui-ico sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  refresh: '<svg class="ui-ico sm" viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',
  repeat: '<svg class="ui-ico sm" viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
  copy: '<svg class="ui-ico sm" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  layers: '<svg class="ui-ico sm" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  pen: '<svg class="ui-ico sm" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  grid: '<svg class="ui-ico sm" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
  expand: '<svg class="ui-ico sm" viewBox="0 0 24 24"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  zoom: '<svg class="ui-ico sm" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
  bulb: '<svg class="ui-ico sm" viewBox="0 0 24 24"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>'
};

const CN_NUM = ["", "一", "二", "三", "四", "五", "六"];
const SCENE_GROUP_NAMES = {
  1: "第一幕 · 反常的荒原（The Abnormal Wilderness）",
  2: "第二幕 · 突如其来的灾难（A Sudden Calamity）",
  3: "第三幕 · 劫后余生与反思（Aftermath & Reflection）"
};
const PASTEL_PALETTE = ["c-coral", "c-sky", "c-amber", "c-mint", "c-violet", "c-teal"];

const DEFAULT_STATE = {
  theme: "mint",
  view: "directory",
  activeChapter: 1,
  activeLessonId: 1,
  pageIdx: 0,
  selectedWord: "altitude",
  showSceneCn: true,
  showHotspots: true,
  passageMode: "en_flow",
  storyLoop: false,
  vocabFilter: "all",
  vocabQuery: "",
  dictationInline: false,
  accent: "en-GB",
  speed: 1.0,
  points: 0,
  completedLessons: [1],
  wrongWords: ["aggravate", "jeopardise", "deteriorate", "debris", "irreversible"]
};

let state = loadState();
const localImgOverrides = {};
const brokenImgSet = new Set();
const revealedMaskIds = new Set();
const clozeValues = {};
const clozeStatus = {};
let storyPlayState = { active: false, paraIdx: -1 };
let modalGame = null;
let studySeconds = 0;

const audioState = {
  playing: false, mode: "shadow", queue: [], idx: 0, timer: null, countdownTimer: null, peekDictate: false
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c])); }
function escJs(s) { return String(s ?? "").replace(/\\/g, "\\\\").replace(/'/g, "\\'"); }

function showToast(msg) {
  const box = document.getElementById("toastContainer");
  if (!box) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function addPoints(n, reason) {
  state.points = (state.points || 0) + n;
  saveState();
  const el = document.getElementById("studyPtsDisplay");
  if (el) el.textContent = `${state.points}分`;
  if (reason) showToast(`${reason} +${n}分`);
}

function setTheme(t) { state.theme = t; document.documentElement.setAttribute("data-theme", t); saveState(); render(); }
function formatMMSS(sec) { return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`; }
function wordColorClass(idx) { return PASTEL_PALETTE[idx % PASTEL_PALETTE.length]; }

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => showToast("浏览器暂不支持全屏"));
  } else {
    document.exitFullscreen?.();
  }
}

function makeEditorialPatternSvg(seed) {
  const shift = ((seed || 1) * 19) % 40;
  return `
    <svg class="tile-pattern" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="grid_${seed}" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.20"/>
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#grid_${seed})" color="var(--primary)"/>
      <path d="M-20 ${210 + (shift % 22)} Q 90 ${140 - (shift % 18)}, 195 ${195 + (shift % 16)} T 420 ${160 + (shift % 20)}" fill="none" stroke="var(--primary)" stroke-width="1.3" opacity="0.24"/>
      <path d="M-20 ${245 + (shift % 14)} Q 115 ${185 - (shift % 14)}, 225 ${230 + (shift % 12)} T 420 ${205 + (shift % 14)}" fill="none" stroke="var(--primary)" stroke-width="1" opacity="0.16"/>
      <circle cx="${315 - (shift % 35)}" cy="${64 + (shift % 24)}" r="${28 + (shift % 12)}" fill="none" stroke="var(--primary)" stroke-width="1" opacity="0.16"/>
    </svg>
  `;
}

/* ===== 3-Tier Neural Speech Engine (Local Edge Neural MP3 -> Youdao Dict -> Smart Browser Voice) ===== */
const audioPlayer = new Audio();
audioPlayer.preload = "auto";
let speakToken = 0;
let audioFallbackTimer = null;
let cachedVoices = [];

const ROBOT_VOICE_RE = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Eddy|Flo|Fred|Good News|Grandma|Grandpa|Jester|Junior|Kathy|Organ|Ralph|Reed|Rocko|Sandy|Shelley|Superstar|Trinoids|Whisper|Wobble|Zarvox|eSpeak/i;

function refreshVoiceCache() {
  if ("speechSynthesis" in window) {
    cachedVoices = window.speechSynthesis.getVoices() || [];
  }
}
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  refreshVoiceCache();
  try { window.speechSynthesis.addEventListener("voiceschanged", refreshVoiceCache); } catch {}
}

function stopSpeech() {
  speakToken++;
  if (audioFallbackTimer) { clearTimeout(audioFallbackTimer); audioFallbackTimer = null; }
  audioPlayer.onended = null;
  audioPlayer.onerror = null;
  audioPlayer.onplaying = null;
  audioPlayer.oncanplaythrough = null;
  try { audioPlayer.pause(); } catch {}
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch {}
  }
}

function normalizeSpeechKey(text) {
  return String(text || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function resolveLocalAudioUrl(text) {
  const map = window.IELTS7000_AUDIO_MANIFEST;
  if (!map) return null;
  const ref = map[normalizeSpeechKey(text)];
  if (!ref) return null;
  const [dir, hash] = ref.split("/");
  if (!dir || !hash) return null;
  const acc = state.accent === "en-GB" ? "uk" : "us";
  return `audio/${dir}/${acc}/${hash}.mp3?v=${ASSET_VER}`;
}

function playAudioUrl(url, token, onEnd, onFail) {
  let settled = false;
  const clearTimer = () => {
    if (audioFallbackTimer) { clearTimeout(audioFallbackTimer); audioFallbackTimer = null; }
  };
  const finishOk = () => {
    if (settled || token !== speakToken) return;
    settled = true;
    clearTimer();
    if (onEnd) onEnd();
  };
  const finishFail = () => {
    if (settled || token !== speakToken) return;
    settled = true;
    clearTimer();
    audioPlayer.onended = null;
    audioPlayer.onerror = null;
    audioPlayer.onplaying = null;
    audioPlayer.oncanplaythrough = null;
    if (onFail) onFail();
  };
  clearTimer();
  audioFallbackTimer = setTimeout(finishFail, 5000);
  audioPlayer.onplaying = clearTimer;
  audioPlayer.oncanplaythrough = clearTimer;
  audioPlayer.onended = finishOk;
  audioPlayer.onerror = finishFail;
  try {
    audioPlayer.src = url;
    audioPlayer.playbackRate = state.speed || 1.0;
    const p = audioPlayer.play();
    if (p && typeof p.catch === "function") p.catch(finishFail);
  } catch {
    finishFail();
  }
}

function scoreBrowserVoice(v, wantUk) {
  const name = v.name || "";
  const lang = v.lang || "";
  if (!/^en[-_]/i.test(lang)) return -999;
  if (ROBOT_VOICE_RE.test(name)) return -500;
  let score = 0;
  if (wantUk && /^en[-_]GB/i.test(lang)) score += 60;
  else if (!wantUk && /^en[-_]US/i.test(lang)) score += 60;
  else if (/^en[-_](GB|US|AU|CA|IE)/i.test(lang)) score += 20;
  if (/Natural|Neural|Online/i.test(name)) score += 50;
  if (/Premium|Enhanced/i.test(name)) score += 35;
  if (wantUk && /Google UK English/i.test(name)) score += 45;
  if (!wantUk && /Google US English/i.test(name)) score += 45;
  if (/Sonia|Ryan|Libby|Daniel|Serena|Martha|Oliver|Hollie|Ava|Brian|Samantha|Alex|Jenny|Guy|Aria|Emma/i.test(name)) score += 25;
  if (v.localService === false) score += 8;
  return score;
}

function speakWithBrowserFallback(text, token, onEnd) {
  if (token !== speakToken) return;
  if (!("speechSynthesis" in window)) { if (onEnd) onEnd(); return; }
  if (!cachedVoices.length) refreshVoiceCache();
  const wantUk = state.accent === "en-GB";
  let best = null, bestScore = -1000;
  for (const v of cachedVoices) {
    const s = scoreBrowserVoice(v, wantUk);
    if (s > bestScore) { bestScore = s; best = v; }
  }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = state.accent;
  u.rate = Math.max(0.75, Math.min(1.25, (state.speed || 1.0) * 0.96));
  if (best && bestScore > -100) u.voice = best;
  u.onend = () => { if (token === speakToken && onEnd) onEnd(); };
  u.onerror = () => { if (token === speakToken && onEnd) onEnd(); };
  try { window.speechSynthesis.speak(u); } catch { if (token === speakToken && onEnd) onEnd(); }
}

function speakText(text, onEnd) {
  const clean = String(text || "").trim();
  if (!clean) { if (onEnd) onEnd(); return; }
  stopSpeech();
  const token = speakToken;

  const tryYoudaoOrBrowser = () => {
    const yClean = clean.replace(/\s*\([^)]*\)/g, "").trim();
    const isSingleWord = yClean.length > 0 && yClean.length <= 32 && !/[\s.!?]/.test(yClean);
    if (isSingleWord) {
      const yType = state.accent === "en-GB" ? 1 : 2;
      const yUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(yClean)}&type=${yType}`;
      playAudioUrl(yUrl, token, onEnd, () => speakWithBrowserFallback(yClean || clean, token, onEnd));
    } else {
      speakWithBrowserFallback(yClean || clean, token, onEnd);
    }
  };

  const localUrl = resolveLocalAudioUrl(clean);
  if (localUrl) {
    playAudioUrl(localUrl, token, onEnd, tryYoudaoOrBrowser);
  } else {
    tryYoudaoOrBrowser();
  }
}

function setAccent(acc) {
  if (state.accent === acc) return;
  state.accent = acc; saveState(); updateAudioDockAccentUI(); render();
  showToast(acc === "en-GB" ? "已切换：英式真人神经语音 (UK)" : "已切换：美式真人神经语音 (US)");
}
function toggleAccent() { setAccent(state.accent === "en-GB" ? "en-US" : "en-GB"); }
function cycleSpeed() {
  const arr = [0.8, 1.0, 1.2];
  state.speed = arr[(arr.indexOf(state.speed) + 1) % arr.length];
  saveState(); render(); showToast(`朗读倍速：${state.speed.toFixed(1)}x`);
}
function updateAudioDockAccentUI() {
  const btn = document.getElementById("audioAccentBtn");
  if (btn) btn.textContent = state.accent === "en-GB" ? "UK" : "US";
}

/* ===== Floating Audio Dock ===== */
function startAudioDock(lessonId, mode = "shadow", source = "lesson") {
  stopFullStory(true);
  let queue = [];
  if (source === "wrong" && state.wrongWords.length) {
    queue = state.wrongWords.map(w => ({ word: w, meaning: findWordInfo(w).meaning }));
  } else {
    const lesson = getLesson(lessonId);
    const rich = getRichLesson(lessonId);
    if (rich?.lexicon) queue = Object.values(rich.lexicon).map(e => ({ word: e.word, meaning: e.contextMeaning }));
    else queue = (lesson.words?.length ? lesson.words : getLesson(1).words).map(w => ({ word: w[1], meaning: w[2] }));
  }
  if (!queue.length) { showToast("暂无可朗读词汇"); return; }
  audioState.queue = queue; audioState.idx = 0; audioState.mode = mode; audioState.playing = true; audioState.peekDictate = false;
  document.getElementById("audioDock").classList.remove("hidden");
  document.getElementById("audioModeSelect").value = mode;
  updateAudioDockAccentUI();
  playAudioStep();
}

function clearAudioTimers() {
  clearTimeout(audioState.timer); clearInterval(audioState.countdownTimer);
  document.getElementById("audioCountdown")?.classList.add("hidden");
}

function playAudioStep() {
  clearAudioTimers();
  const btn = document.getElementById("audioPlayPauseBtn"), pulse = document.getElementById("audioPulse");
  if (!audioState.playing || !audioState.queue.length) { if (btn) btn.innerHTML = ICO.play; if (pulse) pulse.classList.remove("playing"); return; }
  const it = audioState.queue[audioState.idx];
  const pct = Math.round(((audioState.idx + 1) / audioState.queue.length) * 100);
  const fill = document.getElementById("audioProgressFill"); if (fill) fill.style.width = `${pct}%`;
  const titleEl = document.getElementById("audioTitle"), badgeEl = document.getElementById("audioCountBadge"), subEl = document.getElementById("audioSub");
  const isDictate = audioState.mode === "dictate";
  if (badgeEl) badgeEl.textContent = `${audioState.idx + 1} / ${audioState.queue.length}`;
  if (titleEl) titleEl.textContent = isDictate && !audioState.peekDictate ? "听写中（点击下方释义查看拼写）" : it.word;
  if (subEl) {
    subEl.textContent = isDictate && !audioState.peekDictate ? `中文提示：${it.meaning.replace(/（.*?）/g, "")}` : it.meaning;
    subEl.style.cursor = isDictate ? "pointer" : "default";
    subEl.onclick = isDictate ? () => {
      audioState.peekDictate = !audioState.peekDictate;
      if (titleEl) titleEl.textContent = audioState.peekDictate ? it.word : "听写中（点击下方释义查看拼写）";
    } : null;
  }
  if (btn) btn.innerHTML = ICO.pause;
  if (pulse) pulse.classList.add("playing");

  const gapMs = audioState.mode === "dictate" ? 6000 : audioState.mode === "shadow" ? 3000 : 1500;
  const label = audioState.mode === "dictate" ? "听写" : audioState.mode === "shadow" ? "跟读" : "连播";
  speakText(it.word, () => {
    if (!audioState.playing) return;
    if (pulse) pulse.classList.remove("playing");
    let remain = Math.ceil(gapMs / 1000);
    const cd = document.getElementById("audioCountdown");
    if (cd && gapMs >= 2000) {
      cd.textContent = `${label} ${remain}s`; cd.classList.remove("hidden");
      audioState.countdownTimer = setInterval(() => { remain--; if (remain > 0 && cd) cd.textContent = `${label} ${remain}s`; else clearInterval(audioState.countdownTimer); }, 1000);
    }
    audioState.timer = setTimeout(() => {
      if (!audioState.playing) return;
      audioState.idx = (audioState.idx + 1) % audioState.queue.length;
      audioState.peekDictate = false; playAudioStep();
    }, gapMs);
  });
}

function toggleAudioPlay() {
  audioState.playing = !audioState.playing;
  if (audioState.playing) playAudioStep();
  else { clearAudioTimers(); stopSpeech(); document.getElementById("audioPlayPauseBtn").innerHTML = ICO.play; document.getElementById("audioPulse")?.classList.remove("playing"); }
}
function audioNext() { if (!audioState.queue.length) return; audioState.idx = (audioState.idx + 1) % audioState.queue.length; audioState.playing = true; audioState.peekDictate = false; playAudioStep(); }
function audioPrev() { if (!audioState.queue.length) return; audioState.idx = (audioState.idx - 1 + audioState.queue.length) % audioState.queue.length; audioState.playing = true; audioState.peekDictate = false; playAudioStep(); }
function updateAudioMode(m) { audioState.mode = m; audioState.peekDictate = false; if (audioState.playing) playAudioStep(); }
function closeAudioDock() { audioState.playing = false; clearAudioTimers(); stopSpeech(); document.getElementById("audioPulse")?.classList.remove("playing"); document.getElementById("audioDock").classList.add("hidden"); }

/* ===== Data & Asset Helpers ===== */
function getLesson(id) { return window.IELTS7000_LESSONS.find(l => l.lesson === id) || window.IELTS7000_LESSONS[0]; }
function getRichLesson(id) {
  if (id === 1 && window.IELTS7000_LESSON1_RICH) return window.IELTS7000_LESSON1_RICH;
  if (window.IELTS7000_RICH_MAP && window.IELTS7000_RICH_MAP[id]) return window.IELTS7000_RICH_MAP[id];
  return null;
}
function getManifestSlot(path) { return (window.IELTS7000_IMAGE_MANIFEST || []).find(s => s.file === path) || null; }
function getLessonManifestSlots(lessonId) { return (window.IELTS7000_IMAGE_MANIFEST || []).filter(s => s.lesson === lessonId); }

function resolveImg(path) {
  if (!path) return null;
  if (localImgOverrides[path]) return localImgOverrides[path];
  const base = path.split("/").pop();
  if (localImgOverrides[base]) return localImgOverrides[base];
  if (brokenImgSet.has(path)) return null;
  const slot = getManifestSlot(path);
  if (slot && slot.exists === true) return `${path}?v=${ASSET_VER}`;
  if (path === "assets/lesson1_scene1.jpg" || path === "assets/lesson1_scene2.jpg" || path === "assets/lesson1_scene3.jpg" || path === "assets/cover_hero.jpg") return `${path}?v=${ASSET_VER}`;
  return null;
}

function handleImgError(imgEl, path) { brokenImgSet.add(path); render(); }
function isLessonUnlocked(lesson) { return lesson.lesson === 1 || (lesson.words && lesson.words.length > 0); }

function openLightbox(src, caption) {
  const ov = document.getElementById("lightboxOverlay");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  if (!ov || !img) return;
  img.src = src;
  img.alt = caption || "";
  if (cap) cap.textContent = caption || "";
  ov.classList.remove("hidden");
}
function closeLightbox() { document.getElementById("lightboxOverlay")?.classList.add("hidden"); }

function findWordInfo(word) {
  const lw = String(word || "").toLowerCase();
  const rich = getRichLesson(state.activeLessonId) || getRichLesson(1);
  if (rich?.lexicon) {
    for (const k of Object.keys(rich.lexicon)) {
      if (k.toLowerCase() === lw) {
        const e = rich.lexicon[k];
        return {
          word: e.word, pos: e.pos, ipaUk: e.ipaUk, ipaUs: e.ipaUs, band: e.band, awl: e.awl,
          skills: e.skills || [], meaning: e.contextMeaning, extra: e.extraMeanings,
          paraphrases: e.paraphrases || [], collocations: e.collocations || [],
          exampleEn: e.exampleEn, exampleCn: e.exampleCn, isRich: true, isGlossary: false
        };
      }
    }
  }
  if (rich?.storyGlossary && rich.storyGlossary[lw]) {
    const g = rich.storyGlossary[lw];
    return {
      word, pos: g.pos, ipaUk: g.ipa, ipaUs: g.ipa, band: "", awl: false, skills: [],
      meaning: g.cn, extra: "", paraphrases: [], collocations: [],
      exampleEn: g.ex || "", exampleCn: "", isRich: false, isGlossary: true
    };
  }
  for (const l of window.IELTS7000_LESSONS) {
    for (const r of l.words || []) {
      if (r[1].toLowerCase() === lw) {
        return {
          word: r[1], pos: "", ipaUk: "", ipaUs: "", band: r[3], awl: r[4] === 1, skills: [],
          meaning: r[2], extra: "", paraphrases: [], collocations: [],
          exampleEn: "", exampleCn: "", isRich: false, isGlossary: false
        };
      }
    }
  }
  return {
    word, pos: "", ipaUk: "", ipaUs: "", band: "", awl: false, skills: [],
    meaning: "文中叙事词汇（点击下方播放跟读发音）", extra: "", paraphrases: [], collocations: [],
    exampleEn: "", exampleCn: "", isRich: false, isGlossary: false
  };
}

function matchFeaturedWord(clean, featuredWords) {
  if (!clean) return null;
  const singles = featuredWords.filter(fw => !fw.includes(" "));
  // Pass 1: exact match first (prevents sand/sandy, nature/natural, polar/pole, petrol/petroleum collisions)
  for (const fw of singles) {
    if (clean === fw.toLowerCase()) return fw;
  }
  // Pass 2: safe inflection match, longest base word first
  const sorted = [...singles].sort((a, b) => b.length - a.length);
  for (const fw of sorted) {
    const f = fw.toLowerCase();
    if (clean === f + "s" || clean === f + "es" || clean === f + "ed" || clean === f + "d" || clean === f + "ing") return fw;
    if (clean.startsWith(f + "-")) return fw;
    if (f.endsWith("e") && (clean === f.slice(0, -1) + "ing" || clean === f.slice(0, -1) + "ed")) return fw;
    if (f.endsWith("y") && f.length > 2 && (clean === f.slice(0, -1) + "ies" || clean === f.slice(0, -1) + "ied")) return fw;
    if (f.length >= 3 && (clean === f + f[f.length - 1] + "ed" || clean === f + f[f.length - 1] + "ing")) return fw;
    if (f === "atmosphere" && clean === "atmospheric") return fw;
    if (f === "coast" && clean === "coastal") return fw;
  }
  return null;
}

/* ===== Navigation ===== */
function openDirectory() {
  stopFullStory(true); stopSpeech(); state.view = "directory"; closeWordPopover(); saveState(); render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openLesson(id) {
  const lesson = getLesson(id);
  if (!isLessonUnlocked(lesson)) { openModal("unlockModal", lesson); return; }
  const reg = window.IELTS7000_RICH_REGISTRY && window.IELTS7000_RICH_REGISTRY[String(id)];
  if (!getRichLesson(id) && reg && reg.rich) {
    showToast(`正在加载第 ${id} 课精读数据...`);
    ensureLessonAssetsLoaded(id).then(() => finishOpenLesson(id, lesson));
    return;
  }
  finishOpenLesson(id, lesson);
}

function finishOpenLesson(id, lesson) {
  stopFullStory(true);
  state.activeLessonId = id; state.activeChapter = lesson.chapter; state.view = "lesson";
  state.pageIdx = 0; state.dictationInline = false; state.vocabFilter = "all"; state.vocabQuery = "";
  revealedMaskIds.clear();
  Object.keys(clozeValues).forEach(k => delete clozeValues[k]);
  Object.keys(clozeStatus).forEach(k => delete clozeStatus[k]);
  const rich = getRichLesson(id);
  state.selectedWord = rich ? rich.pages[0].featuredWords[0] : (lesson.words[0]?.[1] || "");
  closeWordPopover(); saveState(); render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleLessonDone(id) {
  const i = state.completedLessons.indexOf(id);
  if (i >= 0) { state.completedLessons.splice(i, 1); showToast(`已取消第 ${id} 课完成标记`); }
  else { state.completedLessons.push(id); addPoints(5, `完成第 ${id} 课学习打卡`); }
  saveState(); render();
}

function renderThemeDots() {
  return `
    <div class="theme-dots" role="group" aria-label="护眼配色切换">
      <button class="theme-dot ${state.theme === 'mint' ? 'active' : ''}" data-t="mint" title="清雅薄荷" aria-label="清雅薄荷" onclick="setTheme('mint')"></button>
      <button class="theme-dot ${state.theme === 'parchment' ? 'active' : ''}" data-t="parchment" title="纸书暖白" aria-label="纸书暖白" onclick="setTheme('parchment')"></button>
      <button class="theme-dot ${state.theme === 'dark' ? 'active' : ''}" data-t="dark" title="深夜护眼" aria-label="深夜护眼" onclick="setTheme('dark')"></button>
    </div>
  `;
}

function render() {
  const root = document.getElementById("appRoot");
  if (!root) return;
  if (state.view === "lesson") root.innerHTML = renderLessonView();
  else root.innerHTML = renderDirectoryView();
}

/* =========================================================
   VIEW 1: Clean 2-Column Directory Page (5-Col = 2 Rows Above Fold)
   ========================================================= */
function renderDirectoryView() {
  const chapters = [1, 2, 3, 4, 5, 6].map(n => {
    const items = window.IELTS7000_LESSONS.filter(l => l.chapter === n);
    return { num: n, name: items[0].chapterName, items, wordTotal: items.reduce((s, l) => s + l.wordCount, 0) };
  });
  const active = chapters.find(c => c.num === state.activeChapter) || chapters[0];
  const doneCnt = state.completedLessons.length;
  const pct = Math.round((doneCnt / 60) * 100);
  const backUrl = location.pathname.includes("/words/ielts-7000") ? "/words/study/learn/" : "#";
  const firstOpenLesson = active.items.find(l => isLessonUnlocked(l)) || window.IELTS7000_LESSONS[0];

  return `
    <header class="topbar">
      <div class="topbar-left">
        ${backUrl !== "#" ? `<a class="back-link" href="${backUrl}">${ICO.back} 返回</a><span class="topbar-sep"></span>` : ""}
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
          <span>${doneCnt}/60</span>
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
                  <div class="chapter-sub"><span>${chDone}/10 课</span><span>${ch.wordTotal} 词</span></div>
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
            const hasRich = Boolean(getRichLesson(l.lesson) || (unlocked && window.IELTS7000_RICH_REGISTRY && window.IELTS7000_RICH_REGISTRY[String(l.lesson)]));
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
                  ${hasRich ? '<span class="tile-corner-left">100% 精读</span>' : ''}
                  ${l.lesson === 1
                    ? '<span class="tile-corner free">试看</span>'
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
                    <span class="tabular">${l.wordCount} 词</span>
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

function selectChapter(num) { state.activeChapter = num; saveState(); render(); }

/* =========================================================
   VIEW 2: Airy Single-Lesson Page (Integrated Card + Fullscreen)
   ========================================================= */
function renderLessonView() {
  const lesson = getLesson(state.activeLessonId);
  const rich = getRichLesson(lesson.lesson);
  const done = state.completedLessons.includes(lesson.lesson);

  return `
    <header class="topbar topbar-lesson">
      <div class="topbar-left">
        <button class="back-link" onclick="openDirectory()">${ICO.back} 返回</button>
        <span class="topbar-sep"></span>
        <div class="topbar-title-wrap">
          <span class="topbar-title">${esc(rich ? rich.titleCn : lesson.titleCn)}</span>
          <span class="topbar-sub">第 ${lesson.lesson} 课 · ${esc(lesson.theme)}</span>
        </div>
      </div>

      <div class="topbar-right">
        <button class="timer-pill" onclick="openModal('timerModal')" title="专注计时与学习积分">
          ${ICO.clock} <span id="studyTimerDisplay">${formatMMSS(studySeconds)}</span>
          <span class="pts-dot" id="studyPtsDisplay">${state.points || 0}分</span>
        </button>
        <button class="btn btn-sm btn-soft" onclick="openModal('sprintModal')" title="3分钟错词与核心词快刷">
          ${ICO.zap}<span class="btn-label-hide"> 3分钟快刷</span>
        </button>
        <button class="icon-square-btn fs-btn" onclick="toggleFullscreen()" title="全屏沉浸学习" aria-label="全屏沉浸学习">${ICO.expand}</button>
        ${renderThemeDots()}
      </div>
    </header>

    <main class="lesson-wrap view-fade">
      ${rich ? renderBookSpreadSection(rich, lesson, done) : renderPlaceholderReaderSection(lesson, done)}
      ${rich ? renderPassageSection(rich) : ""}
      ${renderVocabSection(lesson, rich)}
    </main>
  `;
}

/* ===== SECTION 1: Integrated 3-Column Book Card ===== */
function renderBookSpreadSection(rich, lesson, done) {
  const page = rich.pages[state.pageIdx] || rich.pages[0];
  const activeKey = page.featuredWords.includes(state.selectedWord) ? state.selectedWord : page.featuredWords[0];
  const activeIdx = Math.max(0, page.featuredWords.indexOf(activeKey));
  const activeColor = wordColorClass(activeIdx);
  const activeEntry = rich.lexicon[activeKey] || findWordInfo(activeKey);
  const imgSrc = resolveImg(page.image);
  const isOverridden = Boolean(localImgOverrides[page.image] || localImgOverrides[page.image.split("/").pop()]);
  const inWrong = state.wrongWords.includes(activeKey);

  const colorMap = {};
  page.featuredWords.forEach((fw, i) => { colorMap[fw] = wordColorClass(i); });
  const enHtml = renderColoredSentence(page.sentenceEn, page.featuredWords, colorMap, activeKey, "onOriginalWordClick");

  return `
    <section class="book-card" aria-label="图文点读区">
      <!-- Integrated Top Header Inside White Book Card -->
      <div class="book-card-head">
        <div class="book-head-left">
          <span class="book-en-title">${esc(rich.titleEn)}</span>
          <span class="chip green">${esc(rich.seriesTag || "环球 60 站")} · ${Object.keys(rich.lexicon).length} 词全覆盖</span>
          ${rich.cast ? `<span class="chip">${esc(rich.cast)}</span>` : ""}
        </div>
        <div class="audio-pill-strip">
          <div class="accent-seg" role="group" aria-label="英美发音切换">
            <button class="${state.accent === 'en-GB' ? 'active' : ''}" onclick="setAccent('en-GB')">英音</button>
            <button class="${state.accent === 'en-US' ? 'active' : ''}" onclick="setAccent('en-US')">美音</button>
          </div>
          <button class="pill-ctrl primary" onclick="toggleFullStory()">
            ${storyPlayState.active ? ICO.stop : ICO.play} ${storyPlayState.active ? '停止连读' : '整段连读'}
          </button>
          <button class="pill-ctrl tabular" onclick="cycleSpeed()" title="切换倍速">${state.speed.toFixed(1)}x</button>
          <button class="pill-ctrl" onclick="startAudioDock(${lesson.lesson}, 'shadow')">${ICO.head} 磨耳朵</button>
        </div>
      </div>

      <div class="book-spread">
        <!-- Column 1: 本页原文 + 句子语法解析 -->
        <div class="book-col col-original">
          <div class="col-head">
            <div>
              <div class="col-title">本页原文</div>
              <div class="col-sub">第 ${state.pageIdx + 1} / ${rich.pages.length} 页 · 点击任意单词可查释义</div>
            </div>
            <button class="micro-link" onclick="toggleSceneCn()">
              ${state.showSceneCn ? ICO.eye : ICO.eyeOff} ${state.showSceneCn ? '隐中文' : '显中文'}
            </button>
          </div>

          <div class="orig-en">${enHtml}<button class="inline-speak-btn" onclick="speakText('${escJs(page.sentenceEn)}')" aria-label="朗读本句" title="朗读本句">${ICO.vol}</button></div>

          <div class="orig-cn ${state.showSceneCn ? '' : 'masked'}"
               onclick="${state.showSceneCn ? '' : 'toggleSceneCn()'}"
               title="${state.showSceneCn ? '' : '点击显示译文'}">
            ${esc(page.sentenceCn)}
          </div>

          ${page.grammar ? `
            <div class="grammar-box">
              <div class="grammar-head">${ICO.doc} 句子语法解析</div>
              <div class="grammar-formula">${esc(page.grammar.formula)}</div>
              ${page.grammar.items.map(g => `
                <div class="grammar-item">
                  <div class="grammar-item-title">${esc(g.title)}</div>
                  <div class="grammar-item-desc">${esc(g.desc)}</div>
                  <div class="grammar-item-quote">${esc(g.quote)}</div>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </div>

        <!-- Column 2: 1:1 Interactive 3:4 Storybook Point-to-Read Poster (Zero Baked Text, Zero Clipping!) -->
        <div class="book-col col-canvas">
          <div class="poster-sheet">
            <div class="poster-ribbon">
              <span class="poster-brand-tag">雅思 7000 · 点读绘本</span>
              <span class="poster-title">${esc(rich.titleEn)} · Part ${state.pageIdx + 1}</span>
              <div class="plate-tools">
                ${imgSrc ? `<button class="micro-link" onclick="openLightbox('${escJs(imgSrc)}','${escJs(page.sceneTitle)}')">${ICO.zoom} 放大</button>` : ""}
                <button class="micro-link" onclick="toggleHotspots()">${ICO.pin} ${state.showHotspots ? '隐热区' : '显热区'}</button>
                ${isOverridden ? `<button class="micro-link" onclick="clearLocalImg('${escJs(page.image)}')">原图</button>` : ""}
                <label class="micro-link">
                  ${ICO.up} 换图
                  <input type="file" accept="image/*" style="display:none;" onchange="uploadPreview('${escJs(page.image)}', this)" />
                </label>
              </div>
            </div>

            <div class="art-stage"
                 id="artStage"
                 ondragover="onArtDragOver(event)"
                 ondragleave="onArtDragLeave(event)"
                 ondrop="onArtDrop(event, '${escJs(page.image)}')">
              <div class="art-drop-overlay">${ICO.up}<span>松手预览 4:3 插画并同步热区</span></div>
              ${state.pageIdx > 0 ? `<button class="stage-nav prev" onclick="stepPage(-1)" aria-label="上一页">${ICO.back}</button>` : ""}
              ${state.pageIdx < rich.pages.length - 1 ? `<button class="stage-nav next" onclick="stepPage(1)" aria-label="下一页">${ICO.chevRight}</button>` : ""}
              ${imgSrc ? `
                <img src="${imgSrc}" alt="${esc(page.sceneTitle)}" onclick="openLightbox('${escJs(imgSrc)}','${escJs(page.sceneTitle)}')" onerror="handleImgError(this,'${escJs(page.image)}')" />
                ${state.showHotspots ? page.hotspots.map(hs => `
                  <button class="hotspot ${hs.word === activeKey ? 'active' : ''}"
                          style="left:${hs.x}%;top:${hs.y}%;"
                          onclick="selectWord('${escJs(hs.word)}')">
                    ${esc(hs.word)}
                  </button>
                `).join("") : ""}
              ` : renderArtEmptyInner(page.image, page.sceneTitle, lesson.lesson)}
            </div>

            <!-- Interactive Sentence Point-to-Read Zone (Click anywhere on block to speak full sentence!) -->
            <div class="poster-sentence-box" onclick="speakText('${escJs(page.sentenceEn)}')" title="点击整块区域朗读整句，或点击彩色词点读精讲">
              <div class="poster-sentence-text">${renderColoredSentence(page.sentenceEn, page.featuredWords, colorMap, activeKey, "onPosterWordClick")}</div>
              <span class="poster-spk-badge" aria-label="点读整句">${ICO.vol}</span>
            </div>

            <!-- Interactive 2-Col Pastel Point-to-Read Word Cards (Every card speaks + syncs right panel!) -->
            <div class="poster-word-grid">
              ${page.featuredWords.map((fw, idx) => {
                const e = rich.lexicon[fw] || findWordInfo(fw);
                const cc = wordColorClass(idx);
                const ipa = state.accent === "en-GB" ? (e.ipaUk || "") : (e.ipaUs || "");
                const shortCn = (e.contextMeaning || e.meaning || "").replace(/（.*?）/g, "");
                return `
                  <button class="poster-word-card ${cc} ${fw === activeKey ? 'active' : ''}" onclick="selectWord('${escJs(fw)}')">
                    <div class="pw-row">
                      <span class="pw-word">${esc(e.word)}</span>
                      <span class="pc-vol">${ICO.vol}</span>
                    </div>
                    ${ipa ? `<div class="pw-ipa">${esc(ipa)}</div>` : ""}
                    <div class="pw-cn">${e.pos ? `<span class="pw-pos">${esc(e.pos)}</span>` : ""}${esc(shortCn)}</div>
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        </div>

        <!-- Column 3: Dedicated IELTS Score-Boosting Deep-Dive Panel (Zero Duplication!) -->
        <div class="book-col col-words">
          <div class="col-head">
            <div>
              <div class="col-title">雅思提分精讲</div>
              <div class="col-sub">点击中栏海报词卡切换 · 本页 ${page.featuredWords.length} 词</div>
            </div>
            <label class="micro-link" title="一次多选本地配图按文件名批量预览">
              ${ICO.up} 批量导图
              <input type="file" accept="image/*" multiple style="display:none;" onchange="batchUploadPreview(this)" />
            </label>
          </div>

          <div class="ielts-switch-strip" role="tablist" aria-label="快速切换本页精讲词">
            ${page.featuredWords.map((fw, idx) => `
              <button class="ielts-mini-tab ${wordColorClass(idx)} ${fw === activeKey ? 'active' : ''}" onclick="selectWord('${escJs(fw)}')">
                <span class="ielts-mini-dot"></span>${esc(fw)}
              </button>
            `).join("")}
          </div>

          <div class="ielts-panel-card ${activeColor}">
            <div class="fd-head">
              <div>
                <div class="fd-word-row">
                  <span class="fd-word">${esc(activeEntry.word)}</span>
                  ${activeEntry.pos ? `<span class="fd-pos">${esc(activeEntry.pos)}</span>` : ""}
                </div>
                <div class="fd-ipa" style="margin-top:2px;">
                  英 ${esc(activeEntry.ipaUk || "")}${activeEntry.ipaUs && activeEntry.ipaUs !== activeEntry.ipaUk ? ` · 美 ${esc(activeEntry.ipaUs)}` : ""}
                </div>
                <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;">
                  <span class="chip amber">${esc(activeEntry.band || "Band 7.0")}</span>
                  ${activeEntry.awl ? '<span class="chip violet">AWL 学术核心</span>' : ""}
                  ${(activeEntry.skills || []).map(sk => `<span class="chip">${esc(sk)}</span>`).join("")}
                </div>
              </div>
              <div style="display:flex;gap:5px;flex-shrink:0;">
                <button class="btn btn-xs btn-soft" onclick="speakText('${escJs(activeEntry.word)}')" aria-label="发音">${ICO.vol}</button>
                <button class="btn btn-xs ${inWrong ? 'btn-primary' : 'btn-outline'}" onclick="toggleWrong('${escJs(activeKey)}')">
                  ${inWrong ? ICO.markFill : ICO.mark} ${inWrong ? '已加' : '错词'}
                </button>
              </div>
            </div>

            <div class="ielts-ctx-callout">
              <div class="ielts-sec-lbl">${ICO.pin} 本课语境锁定释义</div>
              <div class="fd-context">${esc(activeEntry.contextMeaning || activeEntry.meaning)}</div>
            </div>

            ${activeEntry.paraphrases?.length ? `
              <div>
                <div class="ielts-sec-lbl violet">${ICO.link} 雅思真题同义替换链（点击发音）</div>
                <div class="fd-chips-row">
                  ${activeEntry.paraphrases.map(p => `<button class="speak-chip para" onclick="speakText('${escJs(p)}')">${esc(p)}</button>`).join("")}
                </div>
              </div>
            ` : ""}

            ${activeEntry.collocations?.length ? `
              <div>
                <div class="ielts-sec-lbl">${ICO.layers} 高频雅思词伙搭配</div>
                <div class="fd-chips-row">
                  ${activeEntry.collocations.map(c => `<button class="speak-chip colloc" onclick="speakText('${escJs(c)}')">${esc(c)}</button>`).join("")}
                </div>
              </div>
            ` : ""}

            ${activeEntry.extraMeanings ? `
              <div class="ielts-root-box">
                <div class="ielts-sec-lbl amber">${ICO.bulb} 构词拆解 &amp; 熟词僻义</div>
                <div>${esc(activeEntry.extraMeanings)}</div>
              </div>
            ` : ""}

            ${activeEntry.exampleEn ? `
              <div class="ielts-ex-box">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px;">
                  <span class="ielts-sec-lbl" style="margin-bottom:0;">${ICO.doc} 雅思真题级例句</span>
                  <button class="btn btn-xs btn-soft" onclick="speakText('${escJs(activeEntry.exampleEn)}')" aria-label="朗读例句">${ICO.vol} 朗读</button>
                </div>
                <div class="fd-ex-en">${esc(activeEntry.exampleEn)}</div>
                <div class="fd-ex-cn">${esc(activeEntry.exampleCn)}</div>
              </div>
            ` : ""}
          </div>
        </div>
      </div>

      <!-- Bottom Centered Sleek Dot Pager -->
      <div class="book-pager">
        <div class="pager-side-meta">第 ${state.pageIdx + 1}/${rich.pages.length} 页 · ← / →</div>
        <div class="pager-center">
          <button class="pager-arrow" ${state.pageIdx <= 0 ? 'disabled' : ''} onclick="stepPage(-1)" aria-label="上一页">${ICO.back}</button>
          <div class="dot-track" role="tablist" aria-label="页面导航">
            ${rich.pages.map((p, i) => `
              <button class="dot-pip ${i === state.pageIdx ? 'active' : ''}"
                      title="第 ${i + 1} 页 · ${esc(p.sceneTitle)}"
                      aria-label="第 ${i + 1} 页"
                      onclick="goPage(${i})"></button>
            `).join("")}
          </div>
          <button class="pager-arrow" ${state.pageIdx >= rich.pages.length - 1 ? 'disabled' : ''} onclick="stepPage(1)" aria-label="下一页">${ICO.chevRight}</button>
        </div>
        <div class="pager-side-right">
          <button class="btn btn-xs ${done ? 'btn-soft' : 'btn-outline'}" onclick="toggleLessonDone(${lesson.lesson})">
            ${ICO.check} ${done ? '已学' : '打卡'}
          </button>
        </div>
      </div>
    </section>
  `;
}

function renderPlaceholderReaderSection(lesson, done) {
  const slots = getLessonManifestSlots(lesson.lesson);
  const sceneIdx = Math.min(state.pageIdx, Math.max(0, (slots.length || 3) - 1));
  const sceneNum = sceneIdx + 1;
  const imgPath = slots[sceneIdx]?.file || `assets/lesson${lesson.lesson}_scene${sceneNum}.jpg`;
  const sceneTitle = slots[sceneIdx]?.title || `第 ${lesson.lesson} 课 · 第 ${sceneNum} 幕`;
  const imgSrc = resolveImg(imgPath);

  return `
    <section class="book-card" aria-label="图文配图预留区">
      <div class="book-card-head">
        <div class="book-head-left">
          <span class="book-en-title">${esc(lesson.titleEn)}</span>
          <span class="chip green">${esc(lesson.theme)} · ${lesson.wordCount} 实词</span>
        </div>
        <div class="audio-pill-strip">
          <div class="accent-seg">
            <button class="${state.accent === 'en-GB' ? 'active' : ''}" onclick="setAccent('en-GB')">英音</button>
            <button class="${state.accent === 'en-US' ? 'active' : ''}" onclick="setAccent('en-US')">美音</button>
          </div>
          <button class="pill-ctrl" onclick="startAudioDock(${lesson.lesson}, 'shadow')">${ICO.head} 磨耳朵</button>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));">
        <div class="book-col">
          <div class="col-head">
            <div><div class="col-title">情景绘本槽位（放图即生效）</div><div class="col-sub">AWL ${lesson.awlCount} 词 · 4:3 无字画框</div></div>
            <button class="btn btn-xs ${done ? 'btn-soft' : 'btn-outline'}" onclick="toggleLessonDone(${lesson.lesson})">${ICO.check} ${done ? '已学' : '打卡'}</button>
          </div>
          <p style="font-size:13.8px;color:var(--text-secondary);line-height:1.8;margin-bottom:14px;">
            ${slots[sceneIdx]?.cnBrief ? esc(slots[sceneIdx].cnBrief) : `将 4:3 无字插画保存为 ${esc(imgPath)} 即可自动生效，或直接拖入右侧画框即时预览。`}
          </p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-primary" onclick="openModal('cnEnModal')">${ICO.grid} 分组中英配对</button>
            <button class="btn btn-sm btn-soft" onclick="openModal('sprintModal')">${ICO.zap} 3分钟快刷</button>
          </div>
        </div>
        <div class="book-col">
          <div class="art-stage" ondragover="onArtDragOver(event)" ondragleave="onArtDragLeave(event)" ondrop="onArtDrop(event, '${escJs(imgPath)}')">
            <div class="art-drop-overlay">${ICO.up}<span>松手即可预览 4:3 插画</span></div>
            ${imgSrc ? `<img src="${imgSrc}" alt="${esc(sceneTitle)}" onclick="openLightbox('${escJs(imgSrc)}','${escJs(sceneTitle)}')" onerror="handleImgError(this,'${escJs(imgPath)}')" />` : renderArtEmptyInner(imgPath, sceneTitle, lesson.lesson)}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderArtEmptyInner(imgPath, sceneTitle, seed) {
  return `
    <div class="art-empty">
      ${makeEditorialPatternSvg(seed || 1)}
      <div class="art-empty-inner">
        <div class="art-empty-icon">${ICO.img}</div>
        <div style="font-size:13.5px;font-weight:800;color:var(--text);">待放入 4:3 无字情景插画</div>
        <div class="art-slot-code">${esc(imgPath)}</div>
        <div style="display:flex;gap:7px;margin-top:3px;flex-wrap:wrap;justify-content:center;">
          <label class="btn btn-xs btn-primary" style="cursor:pointer;">
            ${ICO.up} 拖入或选择预览
            <input type="file" accept="image/*" style="display:none;" onchange="uploadPreview('${escJs(imgPath)}', this)" />
          </label>
          <button class="btn btn-xs btn-outline" onclick="copyText('${escJs(imgPath)}')">${ICO.copy} 复制路径</button>
        </div>
      </div>
    </div>
  `;
}

/* Phrase-aware colored tokenizer (handles multi-word terms like "carbon dioxide" & "El Niño") */
function renderColoredSentence(sentence, featuredWords, colorMap, activeKey, clickFn) {
  const multi = featuredWords.filter(w => w.includes(" ")).sort((a, b) => b.length - a.length);
  const placeholders = [];
  let work = sentence;
  for (const phrase of multi) {
    const re = new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    work = work.replace(re, m => {
      const idx = placeholders.length;
      const cc = colorMap[phrase] || "c-mint";
      placeholders.push(`<span class="w-tok cw ${cc} ${phrase === activeKey ? 'active' : ''}" onclick="${clickFn}('${escJs(phrase)}', event)">${esc(m)}</span>`);
      return `__PH${idx}__`;
    });
  }
  const html = work.split(/(\s+)/).map(tok => {
    if (/^\s+$/.test(tok)) return tok;
    const phm = tok.match(/^(.*?)__PH(\d+)__(.*)$/);
    if (phm) return `${esc(phm[1])}${placeholders[Number(phm[2])]}${esc(phm[3])}`;
    const m = tok.match(/^([^a-zA-Z]*)([a-zA-Z-]+)([^a-zA-Z]*)$/);
    if (!m) return esc(tok);
    const [, lead, wordPart, trail] = m;
    const clean = wordPart.toLowerCase();
    const hit = matchFeaturedWord(clean, featuredWords);
    if (hit) {
      const cc = colorMap[hit] || "c-mint";
      return `${esc(lead)}<span class="w-tok cw ${cc} ${hit === activeKey ? 'active' : ''}" onclick="${clickFn}('${escJs(hit)}', event)">${esc(wordPart)}</span>${esc(trail)}`;
    }
    if (clean.length > 1) {
      return `${esc(lead)}<span class="w-tok" onclick="showWordPopover('${escJs(clean)}', event)">${esc(wordPart)}</span>${esc(trail)}`;
    }
    return esc(tok);
  }).join("");
  return html;
}

function onOriginalWordClick(w, ev) {
  state.selectedWord = w;
  speakText(w);
  render();
  if (ev) showWordPopover(w, ev, true);
}

function onPosterWordClick(w, ev) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  state.selectedWord = w;
  closeWordPopover();
  speakText(w);
  render();
}

function selectWord(w) {
  state.selectedWord = w;
  closeWordPopover();
  speakText(w);
  render();
}

function toggleSceneCn() { state.showSceneCn = !state.showSceneCn; saveState(); render(); }
function toggleHotspots() { state.showHotspots = !state.showHotspots; saveState(); render(); }
function goPage(i) {
  const rich = getRichLesson(state.activeLessonId);
  if (!rich) return;
  closeWordPopover();
  state.pageIdx = Math.max(0, Math.min(rich.pages.length - 1, i));
  state.selectedWord = rich.pages[state.pageIdx].featuredWords[0];
  render();
}
function stepPage(d) { goPage(state.pageIdx + d); }

/* ===== Drag & Drop Local Image Preview ===== */
function onArtDragOver(e) { e.preventDefault(); e.currentTarget.classList.add("drag-over"); }
function onArtDragLeave(e) { e.currentTarget.classList.remove("drag-over"); }
function onArtDrop(e, targetPath) {
  e.preventDefault(); e.currentTarget.classList.remove("drag-over");
  const files = e.dataTransfer?.files;
  if (!files || !files.length) return;
  if (files.length === 1) bindLocalImage(targetPath, files[0]); else bindBatchLocalImages(files);
}
function uploadPreview(path, input) { const f = input.files && input.files[0]; if (f) bindLocalImage(path, f); }
function bindLocalImage(path, file) {
  if (!file.type.startsWith("image/")) { showToast("请拖入 JPG / PNG / WebP 图片"); return; }
  if (localImgOverrides[path]) URL.revokeObjectURL(localImgOverrides[path]);
  localImgOverrides[path] = URL.createObjectURL(file); brokenImgSet.delete(path);
  showToast(`已加载本地预览图：${file.name}`); render();
}
function batchUploadPreview(input) { if (input.files && input.files.length) bindBatchLocalImages(input.files); }
function bindBatchLocalImages(fileList) {
  let count = 0;
  for (const f of fileList) {
    if (!f.type.startsWith("image/")) continue;
    const key = `assets/${f.name}`;
    if (localImgOverrides[key]) URL.revokeObjectURL(localImgOverrides[key]);
    const url = URL.createObjectURL(f);
    localImgOverrides[key] = url; localImgOverrides[f.name] = url; brokenImgSet.delete(key); count++;
  }
  showToast(count ? `已批量绑定 ${count} 张本地插画` : "未检测到图片文件"); render();
}
function clearLocalImg(path) {
  if (localImgOverrides[path]) { URL.revokeObjectURL(localImgOverrides[path]); delete localImgOverrides[path]; }
  const base = path.split("/").pop(); if (localImgOverrides[base]) delete localImgOverrides[base];
  showToast("已恢复默认插画"); render();
}
function copyText(txt) {
  if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => showToast(`已复制：${txt}`)).catch(() => showToast(txt));
  else showToast(txt);
}

/* =========================================================
   SECTION 2: 3-Chapter Magazine Essay + Per-Blank Cloze Speaker
   ========================================================= */
function renderPassageSection(rich) {
  const mode = state.passageMode;
  let totalMask = 0, revealedCnt = 0, totalCloze = 0, okCloze = 0;

  // Group 25 pages into 3 breathable scene chapters
  const groups = [1, 2, 3].map(g => ({
    id: g,
    title: (rich.sceneGroups && rich.sceneGroups[g]) || SCENE_GROUP_NAMES[g] || `第 ${g} 幕`,
    pages: rich.pages.map((p, idx) => ({ p, idx })).filter(x => (x.p.sceneGroup || 1) === g)
  })).filter(g => g.pages.length > 0);

  let bodyHtml = "";

  if (mode === "cn_flow") {
    bodyHtml = `<div class="essay-flow">${groups.map(gr => `
      <div class="essay-block">
        <div class="essay-chapter-tag">${esc(gr.title)}</div>
        <p>${gr.pages.map(({ p, idx }) => `<span class="essay-sent ${storyPlayState.active && storyPlayState.paraIdx === idx ? 'speaking' : ''}">${esc(p.sentenceCn)}</span>`).join(" ")}</p>
      </div>
    `).join("")}</div>`;
  } else if (mode === "bilingual") {
    bodyHtml = `<div class="bilingual-list">${rich.pages.map((p, pIdx) => {
      const cmap = {}; p.featuredWords.forEach((fw, i) => { cmap[fw] = wordColorClass(i); });
      const enHtml = renderColoredSentence(p.sentenceEn, p.featuredWords, cmap, "", "showWordPopover");
      return `
        <div class="bilingual-row ${storyPlayState.active && storyPlayState.paraIdx === pIdx ? 'speaking' : ''}">
          <div class="bilingual-en">${enHtml}</div>
          <div class="bilingual-cn">${esc(p.sentenceCn)}</div>
        </div>
      `;
    }).join("")}</div>`;
  } else if (mode === "mask_words" || mode === "cloze") {
    bodyHtml = `<div class="essay-flow">${groups.map(gr => `
      <div class="essay-block">
        <div class="essay-chapter-tag">${esc(gr.title)}</div>
        <p>${gr.pages.map(({ p, idx: pIdx }) => {
          const used = new Set();
          const multi = p.featuredWords.filter(w => w.includes(" "));
          const phs = [];
          let work = p.sentenceEn;
          for (const phrase of multi) {
            const re = new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
            work = work.replace(re, m => {
              used.add(phrase);
              const pid = `p${pIdx}_ph${phs.length}`;
              if (mode === "mask_words") {
                totalMask++;
                const rev = revealedMaskIds.has(pid); if (rev) revealedCnt++;
                phs.push(`<button class="mask-pill ${rev ? 'revealed' : ''}" onclick="toggleMaskWord('${pid}','${escJs(phrase)}')">${rev ? esc(m) : `${phrase[0]}_____`}</button>`);
              } else {
                totalCloze++;
                const val = clozeValues[pid] || "", st = clozeStatus[pid] || ""; if (st === "ok") okCloze++;
                phs.push(`<span class="cloze-slot"><input class="cloze-input ${st}" style="width:136px;" data-id="${pid}" data-ans="${esc(phrase.toLowerCase())}" data-core="${esc(phrase)}" value="${esc(val)}" placeholder="${phrase[0]}___" oninput="checkCloze(this)" /><button class="cloze-spk" onclick="speakText('${escJs(phrase)}')" aria-label="听音拼写">${ICO.volXs}</button></span>`);
              }
              return `__CPH${phs.length - 1}__`;
            });
          }
          return work.split(/(\s+)/).map((tok, tIdx) => {
            if (/^\s+$/.test(tok)) return tok;
            const pm = tok.match(/^(.*?)__CPH(\d+)__(.*)$/);
            if (pm) return `${esc(pm[1])}${phs[Number(pm[2])]}${esc(pm[3])}`;
            const m = tok.match(/^([^a-zA-Z]*)([a-zA-Z-]+)([^a-zA-Z]*)$/);
            if (!m) return esc(tok);
            const [, lead, wordPart, trail] = m;
            const clean = wordPart.toLowerCase();
            const hit = matchFeaturedWord(clean, p.featuredWords);
            if (hit && !used.has(hit)) {
              used.add(hit);
              const id = `p${pIdx}_t${tIdx}`;
              if (mode === "mask_words") {
                totalMask++;
                const rev = revealedMaskIds.has(id); if (rev) revealedCnt++;
                const maskTxt = `${clean[0]}${"_".repeat(Math.min(6, Math.max(3, clean.length - 1)))}`;
                return `${esc(lead)}<button class="mask-pill ${rev ? 'revealed' : ''}" onclick="toggleMaskWord('${id}','${escJs(hit)}')">${rev ? esc(wordPart) : maskTxt}</button>${esc(trail)}`;
              } else {
                totalCloze++;
                const val = clozeValues[id] || "", st = clozeStatus[id] || ""; if (st === "ok") okCloze++;
                return `${esc(lead)}<span class="cloze-slot"><input class="cloze-input ${st}" data-id="${id}" data-ans="${esc(clean)}" data-core="${esc(hit)}" value="${esc(val)}" placeholder="${clean[0]}___" oninput="checkCloze(this)" /><button class="cloze-spk" onclick="speakText('${escJs(wordPart)}')" aria-label="听音拼写">${ICO.volXs}</button></span>${esc(trail)}`;
              }
            }
            return esc(tok);
          }).join("");
        }).join(" ")}</p>
      </div>
    `).join("")}</div>`;
  } else {
    bodyHtml = `<div class="essay-flow">${groups.map(gr => `
      <div class="essay-block">
        <div class="essay-chapter-tag">${esc(gr.title)}</div>
        <p>${gr.pages.map(({ p, idx }) => {
          const cmap = {}; p.featuredWords.forEach((fw, i) => { cmap[fw] = wordColorClass(i); });
          const enHtml = renderColoredSentence(p.sentenceEn, p.featuredWords, cmap, "", "showWordPopover");
          return `<span class="essay-sent ${storyPlayState.active && storyPlayState.paraIdx === idx ? 'speaking' : ''}">${enHtml}</span>`;
        }).join(" ")}</p>
      </div>
    `).join("")}</div>`;
  }

  return `
    <section class="panel" aria-label="整篇短文与自测">
      <div class="panel-head">
        <div class="seg-tabs" role="tablist" aria-label="短文视图切换">
          <button class="seg-tab ${mode === 'en_flow' ? 'active' : ''}" onclick="setPassageMode('en_flow')">英文原文</button>
          <button class="seg-tab ${mode === 'cn_flow' ? 'active' : ''}" onclick="setPassageMode('cn_flow')">中文原文</button>
          <button class="seg-tab ${mode === 'bilingual' ? 'active' : ''}" onclick="setPassageMode('bilingual')">双语对照</button>
          <button class="seg-tab ${mode === 'mask_words' ? 'active' : ''}" onclick="setPassageMode('mask_words')">遮重点词</button>
          <button class="seg-tab ${mode === 'cloze' ? 'active' : ''}" onclick="setPassageMode('cloze')">挖空默写</button>
        </div>
        <div class="panel-tools">
          <button class="btn btn-sm ${storyPlayState.active ? 'btn-primary' : 'btn-outline'}" onclick="toggleFullStory()">
            ${storyPlayState.active ? ICO.stop : ICO.play} ${storyPlayState.active ? '停止播放' : '原文播放'}
          </button>
          <button class="btn btn-sm ${state.storyLoop ? 'btn-soft' : 'btn-outline'}" onclick="toggleStoryLoop()">${ICO.repeat} 循环</button>
          <button class="btn btn-sm btn-outline tabular" onclick="cycleSpeed()">${state.speed.toFixed(1)}x</button>
        </div>
      </div>

      ${mode === "mask_words" ? `
        <div class="passage-status-bar">
          <span>点击虚线胶囊揭晓并朗读本课核心词 · 已揭晓 <strong class="tabular">${revealedCnt} / ${totalMask}</strong></span>
          <div style="display:flex;gap:7px;">
            <button class="btn btn-xs btn-outline" onclick="revealAllMasks()">全部揭晓</button>
            <button class="btn btn-xs btn-soft" onclick="resetAllMasks()">全部重遮</button>
          </div>
        </div>
      ` : ""}

      ${mode === "cloze" ? `
        <div class="passage-status-bar">
          <span>点击每空右侧小喇叭听音默拼，核对后错词自动入错词本 · 正确 <strong class="tabular" id="clozeScoreNum">${okCloze} / ${totalCloze}</strong></span>
          <div style="display:flex;gap:7px;">
            <button class="btn btn-xs btn-primary" onclick="gradeAllCloze()">一键核对</button>
            <button class="btn btn-xs btn-outline" onclick="resetAllCloze()">清空重练</button>
          </div>
        </div>
      ` : ""}

      ${bodyHtml}
    </section>
  `;
}

function setPassageMode(m) { state.passageMode = m; saveState(); render(); }
function toggleStoryLoop() { state.storyLoop = !state.storyLoop; saveState(); render(); showToast(state.storyLoop ? "已开启全文单课循环" : "已关闭循环播放"); }
function toggleMaskWord(itemId, coreWord) { if (revealedMaskIds.has(itemId)) revealedMaskIds.delete(itemId); else { revealedMaskIds.add(itemId); speakText(coreWord); } render(); }
function revealAllMasks() {
  const rich = getRichLesson(state.activeLessonId); if (!rich) return;
  rich.pages.forEach((p, pIdx) => {
    const used = new Set();
    let phCount = 0;
    for (const phrase of p.featuredWords.filter(w => w.includes(" "))) {
      used.add(phrase); revealedMaskIds.add(`p${pIdx}_ph${phCount++}`);
    }
    p.sentenceEn.split(/(\s+)/).forEach((tok, tIdx) => {
      const m = tok.match(/^([^a-zA-Z]*)([a-zA-Z-]+)([^a-zA-Z]*)$/);
      if (!m) return;
      const hit = matchFeaturedWord(m[2].toLowerCase(), p.featuredWords);
      if (hit && !used.has(hit)) { used.add(hit); revealedMaskIds.add(`p${pIdx}_t${tIdx}`); }
    });
  });
  render();
}
function resetAllMasks() { revealedMaskIds.clear(); render(); }

function checkCloze(el) {
  const id = el.dataset.id, ans = el.dataset.ans.toLowerCase(), core = el.dataset.core;
  const v = el.value.trim().toLowerCase();
  clozeValues[id] = el.value; el.classList.remove("ok", "err"); delete clozeStatus[id];
  if (!v) return;
  if (v === ans || v === core.toLowerCase()) { el.classList.add("ok"); clozeStatus[id] = "ok"; speakText(ans); }
  else if (v.length >= ans.length) {
    el.classList.add("err"); clozeStatus[id] = "err";
    if (!state.wrongWords.includes(core)) { state.wrongWords.push(core); saveState(); }
  }
  updateClozeScoreLabel();
}
function updateClozeScoreLabel() {
  const el = document.getElementById("clozeScoreNum"); if (!el) return;
  const inputs = document.querySelectorAll(".cloze-input");
  let ok = 0; inputs.forEach(i => { if (i.classList.contains("ok")) ok++; });
  el.textContent = `${ok} / ${inputs.length}`;
}
function gradeAllCloze() {
  const inputs = document.querySelectorAll(".cloze-input");
  let ok = 0, wrongAdded = 0;
  inputs.forEach(inp => {
    const id = inp.dataset.id, ans = inp.dataset.ans.toLowerCase(), core = inp.dataset.core;
    const v = inp.value.trim().toLowerCase();
    if (v === ans || v === core.toLowerCase()) { inp.classList.remove("err"); inp.classList.add("ok"); clozeStatus[id] = "ok"; ok++; }
    else { inp.classList.remove("ok"); inp.classList.add("err"); clozeStatus[id] = "err"; if (!state.wrongWords.includes(core)) { state.wrongWords.push(core); wrongAdded++; } }
  });
  if (wrongAdded) saveState();
  updateClozeScoreLabel();
  if (ok > 0 && ok === inputs.length) addPoints(5, "挖空默写全对通关");
  else showToast(`核对完成：正确 ${ok}/${inputs.length}${wrongAdded ? `，收录 ${wrongAdded} 词至错词本` : ""}`);
}
function resetAllCloze() { Object.keys(clozeValues).forEach(k => delete clozeValues[k]); Object.keys(clozeStatus).forEach(k => delete clozeStatus[k]); render(); }

function toggleFullStory() {
  if (storyPlayState.active) { stopFullStory(false); return; }
  const rich = getRichLesson(state.activeLessonId); if (!rich) return;
  closeAudioDock(); storyPlayState = { active: true, paraIdx: 0 }; playStoryPara(0);
}
function playStoryPara(idx) {
  const rich = getRichLesson(state.activeLessonId); if (!rich || !storyPlayState.active) return;
  if (idx >= rich.pages.length) {
    if (state.storyLoop) { playStoryPara(0); return; }
    stopFullStory(false); showToast("全文连读已完成"); return;
  }
  storyPlayState.paraIdx = idx; render();
  speakText(rich.pages[idx].sentenceEn, () => {
    if (!storyPlayState.active) return;
    setTimeout(() => { if (storyPlayState.active) playStoryPara(idx + 1); }, 380);
  });
}
function stopFullStory(silent) {
  if (!storyPlayState.active) return;
  storyPlayState = { active: false, paraIdx: -1 };
  stopSpeech();
  if (!silent) render();
}

/* =========================================================
   SECTION 3: Full 117-Word Rich Table + Grouped Games (+2分)
   ========================================================= */
function getFilteredVocabRows(lesson, rich) {
  const words = lesson.words || [];
  const lexMap = {};
  if (rich?.lexicon) for (const k of Object.keys(rich.lexicon)) lexMap[k.toLowerCase()] = rich.lexicon[k];
  const q = (state.vocabQuery || "").trim().toLowerCase();
  return words.filter(r => {
    const w = r[1], m = r[2], band = r[3], awl = r[4] === 1;
    const lw = w.toLowerCase();
    if (state.vocabFilter === "band7" && band === "Band 6.5") return false;
    if (state.vocabFilter === "awl" && !awl) return false;
    if (state.vocabFilter === "wrong" && !state.wrongWords.includes(w)) return false;
    if (q) {
      const lex = lexMap[lw];
      const paraStr = lex?.paraphrases?.join(" ").toLowerCase() || "";
      const exStr = lex?.exampleEn?.toLowerCase() || "";
      if (!lw.includes(q) && !m.toLowerCase().includes(q) && !paraStr.includes(q) && !exStr.includes(q)) return false;
    }
    return true;
  });
}

function renderVocabSection(lesson, rich) {
  const words = lesson.words || [];
  const band7Count = words.filter(r => r[3] !== "Band 6.5").length;
  const awlCount = words.filter(r => r[4] === 1).length;
  const wrongInLesson = words.filter(r => state.wrongWords.includes(r[1])).length;

  return `
    <section class="panel" aria-label="本课重点词表与巩固练习">
      <div class="panel-head">
        <div class="panel-title-group">
          <h2 class="panel-title">本课重点词表与巩固</h2>
          <span class="chip green tabular">${words.length} 词全配音标与例句</span>
        </div>

        <div class="practice-strip">
          ${rich?.paraphrasePairs?.length ? `<button class="btn btn-sm btn-primary" onclick="openModal('paraModal')">${ICO.link} 同义替换连连看<span class="pts-tag">+2分</span></button>` : ""}
          <button class="btn btn-sm btn-outline" onclick="openModal('cnEnModal')">${ICO.grid} 分组中英配对<span class="pts-tag">+2分</span></button>
          <button class="btn btn-sm btn-violet" onclick="openModal('sprintModal')">${ICO.zap} 3分钟快刷</button>
          <button class="btn btn-sm btn-outline" onclick="openModal('flipModal')">${ICO.layers} 记忆翻牌<span class="pts-tag">+2分</span></button>
          <button class="btn btn-sm ${state.dictationInline ? 'btn-primary' : 'btn-outline'}" onclick="toggleDictation()">${ICO.pen} ${state.dictationInline ? '结束默写' : '列表默写'}</button>
          <button class="btn btn-sm btn-soft" onclick="startAudioDock(${lesson.lesson}, 'shadow')">${ICO.head} 朗读全部</button>
        </div>
      </div>

      <div class="vocab-filter-bar">
        <div class="filter-pills">
          <button class="filter-pill ${state.vocabFilter === 'all' ? 'active' : ''}" onclick="setVocabFilter('all')">全部 (${words.length})</button>
          <button class="filter-pill ${state.vocabFilter === 'band7' ? 'active' : ''}" onclick="setVocabFilter('band7')">Band 7.0+ (${band7Count})</button>
          <button class="filter-pill ${state.vocabFilter === 'awl' ? 'active' : ''}" onclick="setVocabFilter('awl')">AWL 学术词 (${awlCount})</button>
          <button class="filter-pill ${state.vocabFilter === 'wrong' ? 'active' : ''}" onclick="setVocabFilter('wrong')">本课错词 (${wrongInLesson})</button>
        </div>
        <div class="inline-search">
          ${ICO.search}
          <input type="text" id="vocabSearchInput" value="${esc(state.vocabQuery)}" placeholder="筛选单词、释义或同义词..." oninput="onVocabQueryInput(this.value)" />
        </div>
      </div>

      <div class="table-scroll">
        <table class="v-table">
          <thead>
            <tr>
              <th style="width:40px;">#</th>
              <th style="width:175px;">单词 / 音标</th>
              <th style="width:280px;">本课语境释义 · 同义替换</th>
              <th>雅思学术例句</th>
              <th style="width:128px;">分级 / 操作</th>
            </tr>
          </thead>
          <tbody id="vocabTbody">${renderVocabTbodyHtml(lesson, rich)}</tbody>
        </table>
      </div>
    </section>
  `;
}

function renderVocabTbodyHtml(lesson, rich) {
  const rows = getFilteredVocabRows(lesson, rich);
  const lexMap = {};
  if (rich?.lexicon) for (const k of Object.keys(rich.lexicon)) lexMap[k.toLowerCase()] = rich.lexicon[k];
  if (!rows.length) return `<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--text-muted);">当前筛选条件下暂无词汇</td></tr>`;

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
              <button class="v-word-btn" onclick="showWordPopover('${escJs(w)}', event)">
                <span>${esc(w)}</span>
                ${lex?.pos ? `<span style="font-size:11px;color:var(--primary);font-weight:700;">${esc(lex.pos)}</span>` : ""}
              </button>
              ${ipa ? `<span class="v-ipa">${esc(ipa)}</span>` : ""}
            `}
        </td>
        <td>
          <div class="v-meaning">${esc(meaningText)}</div>
          ${lex ? `
            <div class="v-sub-tags">
              ${(lex.paraphrases || []).slice(0, 3).map(p => `<span class="v-mini-tag para">≈ ${esc(p)}</span>`).join("")}
              ${(lex.collocations || []).slice(0, 1).map(c => `<span class="v-mini-tag colloc">${esc(c)}</span>`).join("")}
            </div>
          ` : ""}
        </td>
        <td class="v-ex-cell">
          ${lex?.exampleEn ? `
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:6px;">
              <div>
                <div class="v-ex-en">${esc(lex.exampleEn)}</div>
                <div class="v-ex-cn">${esc(lex.exampleCn)}</div>
              </div>
              <button class="btn btn-xs btn-soft" onclick="speakText('${escJs(lex.exampleEn)}')" aria-label="朗读例句" title="朗读例句">${ICO.vol}</button>
            </div>
          ` : `<span style="color:var(--text-faint);font-size:12px;">—</span>`}
        </td>
        <td>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px;">
            <span class="chip amber">${esc(b)}</span>
            ${awl ? '<span class="chip violet">AWL</span>' : ''}
          </div>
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

function setVocabFilter(f) { state.vocabFilter = f; render(); }
function onVocabQueryInput(val) {
  state.vocabQuery = val;
  const tbody = document.getElementById("vocabTbody");
  if (tbody) { const l = getLesson(state.activeLessonId); tbody.innerHTML = renderVocabTbodyHtml(l, getRichLesson(l.lesson)); }
}
function toggleDictation() { state.dictationInline = !state.dictationInline; render(); }
function checkTableDict(el) {
  const ans = el.dataset.ans.toLowerCase(), v = el.value.trim().toLowerCase();
  el.classList.remove("ok", "err");
  if (!v) return;
  if (v === ans) { el.classList.add("ok"); speakText(ans); }
  else if (v.length >= ans.length) {
    el.classList.add("err");
    if (!state.wrongWords.includes(el.dataset.ans)) { state.wrongWords.push(el.dataset.ans); saveState(); }
  }
}
function toggleWrong(w) {
  const i = state.wrongWords.indexOf(w);
  if (i >= 0) { state.wrongWords.splice(i, 1); showToast(`已将 ${w} 移出错词本`); }
  else { state.wrongWords.push(w); showToast(`已将 ${w} 加入错词本`); }
  saveState(); render();
}

/* ===== Anchored Near-Word Dictionary Popover (All Words!) ===== */
function showWordPopover(w, ev, skipSpeak) {
  if (ev && ev.stopPropagation) ev.stopPropagation();
  if (!skipSpeak) speakText(w);
  const e = findWordInfo(w);
  const inW = state.wrongWords.includes(e.word);
  const pop = document.getElementById("wordPopover");
  if (!pop) return;

  pop.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
      <div>
        <div style="display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;">
          <strong style="font-size:18px;">${esc(e.word)}</strong>
          ${e.pos ? `<span style="font-size:12px;color:var(--primary);font-weight:700;">${esc(e.pos)}</span>` : ""}
        </div>
        ${e.ipaUk || e.ipaUs ? `
          <div style="font-size:11.5px;color:var(--text-faint);font-family:ui-monospace,monospace;margin-top:2px;">
            英 ${esc(e.ipaUk || e.ipaUs)}${e.ipaUs && e.ipaUs !== e.ipaUk ? ` · 美 ${esc(e.ipaUs)}` : ""}
          </div>
        ` : ""}
        <div style="display:flex;gap:5px;margin-top:5px;flex-wrap:wrap;">
          ${e.isRich ? '<span class="chip green">本课语境锁定</span>' : (e.isGlossary ? '<span class="chip green">本句语境释义</span>' : '')}
          ${e.band ? `<span class="chip amber">${esc(e.band)}</span>` : ''}
          ${e.awl ? '<span class="chip violet">AWL</span>' : ''}
        </div>
      </div>
      <button class="dock-close" onclick="closeWordPopover()" aria-label="关闭">${ICO.close}</button>
    </div>

    <div style="font-size:13.2px;font-weight:700;margin-bottom:7px;line-height:1.5;">${esc(e.meaning)}</div>
    ${e.extra ? `<div style="font-size:11.8px;color:var(--text-muted);margin-bottom:7px;">${esc(e.extra)}</div>` : ""}

    ${e.paraphrases?.length ? `
      <div style="margin-bottom:7px;">
        <div style="font-size:11px;font-weight:800;color:var(--violet);margin-bottom:4px;">雅思同义替换</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;">
          ${e.paraphrases.map(p => `<button class="speak-chip para" onclick="speakText('${escJs(p)}')">${esc(p)}</button>`).join("")}
        </div>
      </div>
    ` : ""}

    ${e.collocations?.length ? `
      <div style="margin-bottom:7px;">
        <div style="font-size:11px;font-weight:800;color:var(--text-muted);margin-bottom:4px;">高频词伙</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;">
          ${e.collocations.map(c => `<button class="speak-chip colloc" onclick="speakText('${escJs(c)}')">${esc(c)}</button>`).join("")}
        </div>
      </div>
    ` : ""}

    ${e.exampleEn ? `
      <div style="font-size:12px;color:var(--text-secondary);background:var(--bg-elevated);border:1px solid var(--border-soft);padding:8px 10px;border-radius:9px;margin-bottom:9px;">
        <div style="font-weight:600;color:var(--text);">${esc(e.exampleEn)}</div>
        ${e.exampleCn ? `<div style="margin-top:2px;color:var(--text-muted);">${esc(e.exampleCn)}</div>` : ""}
      </div>
    ` : ""}

    <div style="display:flex;justify-content:space-between;gap:8px;">
      <button class="btn btn-xs btn-primary" style="flex:1;" onclick="speakText('${escJs(e.word)}')">${ICO.vol} 播放发音</button>
      ${e.isRich || e.band ? `
        <button class="btn btn-xs ${inW ? 'btn-soft' : 'btn-outline'}" onclick="toggleWrong('${escJs(e.word)}');showWordPopover('${escJs(e.word)}', null, true)">
          ${inW ? ICO.markFill : ICO.mark} ${inW ? '已在错词本' : '加入错词'}
        </button>
      ` : ""}
    </div>
  `;

  pop.classList.remove("hidden");

  // Smart anchored positioning right near the clicked word!
  if (ev && ev.target && window.innerWidth > 640) {
    const rect = ev.target.getBoundingClientRect();
    const popW = Math.min(350, window.innerWidth - 24);
    const popH = Math.min(pop.offsetHeight || 280, window.innerHeight * 0.7);
    let left = Math.max(12, Math.min(rect.left, window.innerWidth - popW - 12));
    let top = rect.bottom + 8;
    if (top + popH > window.innerHeight - 16) {
      top = Math.max(62, rect.top - popH - 8);
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    pop.style.right = "auto";
    pop.style.bottom = "auto";
  } else if (!ev) {
    pop.style.left = "auto"; pop.style.top = "auto"; pop.style.right = "22px"; pop.style.bottom = "86px";
  }
}

function closeWordPopover() { document.getElementById("wordPopover")?.classList.add("hidden"); }

/* ===== Modals ===== */
function openModal(type, payload) {
  if (modalGame?.timer) clearInterval(modalGame.timer);
  modalGame = null;
  closeWordPopover();
  const ov = document.getElementById("modalOverlay");
  const card = document.getElementById("modalCard");
  ov.classList.remove("hidden");

  if (type === "timerModal") {
    card.innerHTML = `
      <div class="modal-head">
        <div><h3>本次专注学习详情</h3><div class="modal-sub">坚持每日 1 课情景精读，60 课稳拿雅思 7,000 词</div></div>
        <button class="dock-close" onclick="closeModal()" aria-label="关闭">${ICO.close}</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px;">
        <div class="list-row" style="flex-direction:column;align-items:flex-start;">
          <span style="font-size:11.5px;color:var(--text-muted);">本次计时</span>
          <strong class="tabular" style="font-size:20px;color:var(--primary);">${formatMMSS(studySeconds)}</strong>
        </div>
        <div class="list-row" style="flex-direction:column;align-items:flex-start;">
          <span style="font-size:11.5px;color:var(--text-muted);">累计积分</span>
          <strong class="tabular" style="font-size:20px;color:var(--amber);">${state.points || 0} 分</strong>
        </div>
        <div class="list-row" style="flex-direction:column;align-items:flex-start;">
          <span style="font-size:11.5px;color:var(--text-muted);">错词本待刷</span>
          <strong class="tabular" style="font-size:20px;color:var(--violet);">${state.wrongWords.length} 词</strong>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-sm btn-primary" onclick="openModal('sprintModal')">${ICO.zap} 去刷错词本</button>
        <button class="btn btn-sm btn-outline" onclick="studySeconds=0;closeModal();render();showToast('本次计时已归零')">重置本次计时</button>
      </div>
    `;
  } else if (type === "unlockModal") {
    const l = payload;
    const buyHref = location.pathname.includes("/words/ielts-7000") ? "/words/ielts-7000/#activate" : "#";
    card.innerHTML = `
      <div class="modal-head">
        <div><h3>解锁完整 60 课词库</h3><div class="modal-sub">第 ${l.lesson} 课 · ${esc(l.titleCn)}（${esc(l.theme)} · ${l.wordCount} 实词）</div></div>
        <button class="dock-close" onclick="closeModal()" aria-label="关闭">${ICO.close}</button>
      </div>
      <p style="font-size:14px;color:var(--text-secondary);line-height:1.75;margin-bottom:18px;">
        免费试看已开放第 1 课「峡谷初探」完整 25 页情景精读（117 词 100% 情景全覆盖 + 逐页语法解析 + 全词点查 + 分组配对通关）。第 2 至 60 课属于完整版 7,000 词授权内容。
      </p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="closeModal();openLesson(1)">${ICO.play} 免费试看第 1 课</button>
        ${buyHref !== "#" ? `<a class="btn btn-outline" href="${buyHref}">前往开通 / 激活码兑换</a>` : `<button class="btn btn-outline" onclick="closeModal()">返回目录</button>`}
      </div>
    `;
  } else if (type === "searchModal") {
    card.innerHTML = `
      <div class="modal-head">
        <div><h3>全库查词</h3><div class="modal-sub">在已开放课程中即时检索英文单词、释义或同义词</div></div>
        <button class="dock-close" onclick="closeModal()" aria-label="关闭">${ICO.close}</button>
      </div>
      <input id="quickSearchInp" class="input-field" placeholder="输入英文单词或中文释义，如 altitude / 海拔..." oninput="renderQuickSearch(this.value)" />
      <div id="quickSearchResults" style="margin-top:12px;"></div>
    `;
    renderQuickSearch("");
    setTimeout(() => document.getElementById("quickSearchInp")?.focus(), 40);
  } else if (type === "sprintModal") {
    initSprint(state.wrongWords.length >= 2 ? "wrong" : "core");
  } else if (type === "cnEnModal") {
    initGroupedMatch("cnen", 0);
  } else if (type === "paraModal") {
    initGroupedMatch("para", 0);
  } else if (type === "flipModal") {
    initFlip();
  }
}

function renderQuickSearch(q) {
  const box = document.getElementById("quickSearchResults"); if (!box) return;
  const kw = q.trim().toLowerCase(), hits = [];
  for (const l of window.IELTS7000_LESSONS) {
    for (const w of l.words || []) {
      if (!kw || w[1].toLowerCase().includes(kw) || w[2].toLowerCase().includes(kw)) {
        hits.push({ lesson: l.lesson, w }); if (hits.length >= 20) break;
      }
    }
    if (hits.length >= 20) break;
  }
  box.innerHTML = hits.length ? hits.map(h => `
    <div class="list-row">
      <div><strong>${esc(h.w[1])}</strong><span style="font-size:12.5px;color:var(--text-muted);margin-left:8px;">${esc(h.w[2])}</span></div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
        <button class="chip green" style="cursor:pointer;" onclick="closeModal();openLesson(${h.lesson})">第${h.lesson}课</button>
        <button class="btn btn-xs btn-soft" onclick="speakText('${escJs(h.w[1])}')" aria-label="发音">${ICO.vol}</button>
      </div>
    </div>
  `).join("") : '<p style="color:var(--text-muted);font-size:13px;padding:10px 0;">未找到匹配词条</p>';
}

function closeModal() {
  if (modalGame?.timer) clearInterval(modalGame.timer);
  modalGame = null;
  document.getElementById("modalOverlay").classList.add("hidden");
}
function handleModalOverlayClick(e) { if (e.target.id === "modalOverlay") closeModal(); }

/* ===== Grouped Progression Match Games (第 1/12 组 + 进度条 + 提示 + 积分) ===== */
function initGroupedMatch(kind, groupIdx = 0) {
  const rich = getRichLesson(state.activeLessonId);
  const lesson = getLesson(state.activeLessonId);
  let allPairs = [], groupSize = 10;

  if (kind === "para" && rich?.paraphrasePairs?.length) {
    groupSize = 8;
    allPairs = rich.paraphrasePairs.map((p, i) => ({ id: i, left: p.core, right: `${p.target}（${p.hint}）` }));
  } else {
    const src = lesson.words?.length ? lesson.words : getLesson(1).words;
    allPairs = src.map((w, i) => ({ id: i, left: w[1], right: w[2].replace(/（.*?）/g, "").slice(0, 20) }));
  }

  const totalGroups = Math.max(1, Math.ceil(allPairs.length / groupSize));
  const safeG = Math.max(0, Math.min(totalGroups - 1, groupIdx));
  const slice = allPairs.slice(safeG * groupSize, (safeG + 1) * groupSize);
  const sh = a => [...a].sort(() => Math.random() - 0.5);

  modalGame = {
    type: "match", kind, groupIdx: safeG, totalGroups,
    clearedGroups: modalGame?.kind === kind ? (modalGame.clearedGroups || new Set()) : new Set(),
    L: sh(slice.map(p => ({ id: p.id, t: p.left }))),
    R: sh(slice.map(p => ({ id: p.id, t: p.right }))),
    sL: null, sR: null, hintId: null, wrongPair: null,
    done: new Set(), tries: 0, streak: 0, awarded: false
  };
  drawMatch();
}

function drawMatch() {
  const card = document.getElementById("modalCard"), g = modalGame;
  if (!card || !g) return;
  const finished = g.done.size === g.L.length;
  if (finished && !g.awarded) {
    g.awarded = true;
    g.clearedGroups.add(g.groupIdx);
    addPoints(2, `完成第 ${g.groupIdx + 1} 组配对`);
  }

  card.innerHTML = `
    <div class="modal-head">
      <div>
        <h3>${g.kind === 'para' ? '雅思真题同义替换连连看' : '分组中英配对通关'} · 第 ${g.groupIdx + 1} / ${g.totalGroups} 组</h3>
        <div class="modal-sub">已匹配 ${g.done.size}/${g.L.length} · 尝试 ${g.tries} 次 · 连击 ${g.streak}</div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
        ${!finished ? `<button class="btn btn-xs btn-outline" onclick="hintMatch()">${ICO.bulb} 提示</button>` : ""}
        <button class="btn btn-xs btn-outline" onclick="initGroupedMatch('${g.kind}', ${g.groupIdx})">${ICO.refresh} 重玩</button>
        <button class="dock-close" onclick="closeModal()" aria-label="关闭">${ICO.close}</button>
      </div>
    </div>

    <div class="group-seg-bar" title="分组通关进度">
      ${Array.from({ length: g.totalGroups }, (_, i) => `
        <button class="group-seg ${g.clearedGroups.has(i) ? 'done' : (i === g.groupIdx ? 'cur' : '')}"
                onclick="initGroupedMatch('${g.kind}', ${i})"
                title="切换到第 ${i + 1} 组"></button>
      `).join("")}
    </div>

    ${finished ? `
      <div style="text-align:center;padding:24px 12px;">
        <h3 style="font-size:19px;margin-bottom:8px;">第 ${g.groupIdx + 1} 组通关完成（+2分）</h3>
        <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:16px;">共尝试 ${g.tries} 次，已通关 ${g.clearedGroups.size} / ${g.totalGroups} 组。</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          ${g.groupIdx < g.totalGroups - 1
            ? `<button class="btn btn-primary" onclick="initGroupedMatch('${g.kind}', ${g.groupIdx + 1})">进入第 ${g.groupIdx + 2} 组 ${ICO.chevRight}</button>`
            : `<button class="btn btn-primary" onclick="initGroupedMatch('${g.kind}', 0)">从第 1 组再刷一轮</button>`}
          <button class="btn btn-outline" onclick="closeModal()">返回学习</button>
        </div>
      </div>
    ` : `
      <div class="match-grid">
        <div class="match-col">
          ${g.L.map(it => `<button class="match-item ${g.done.has(it.id) ? 'matched' : ''} ${g.sL === it.id ? 'selected' : ''} ${g.hintId === it.id ? 'hinted' : ''} ${g.wrongPair && g.wrongPair[0] === it.id ? 'wrong shake' : ''}" onclick="pickM('L',${it.id},'${escJs(it.t)}')">${ICO.vol} ${esc(it.t)}</button>`).join("")}
        </div>
        <div class="match-col">
          ${g.R.map(it => `<button class="match-item ${g.done.has(it.id) ? 'matched' : ''} ${g.sR === it.id ? 'selected' : ''} ${g.hintId === it.id ? 'hinted' : ''} ${g.wrongPair && g.wrongPair[1] === it.id ? 'wrong shake' : ''}" onclick="pickM('R',${it.id},'')">${esc(it.t)}</button>`).join("")}
        </div>
      </div>
    `}
  `;
}

function hintMatch() {
  const g = modalGame; if (!g || g.type !== "match") return;
  const target = g.L.find(it => !g.done.has(it.id));
  if (!target) return;
  g.hintId = target.id;
  speakText(target.t);
  drawMatch();
}

function pickM(side, id, speakW) {
  const g = modalGame; if (!g || g.type !== "match") return;
  if (speakW) speakText(speakW);
  g.wrongPair = null; g.hintId = null;
  if (side === "L") g.sL = id; else g.sR = id;
  if (g.sL !== null && g.sR !== null) {
    g.tries++;
    if (g.sL === g.sR) { g.done.add(g.sL); g.streak++; g.sL = null; g.sR = null; drawMatch(); }
    else {
      g.streak = 0; g.wrongPair = [g.sL, g.sR];
      const wL = g.L.find(x => x.id === g.sL)?.t;
      if (wL && !state.wrongWords.includes(wL)) { state.wrongWords.push(wL); saveState(); }
      g.sL = null; g.sR = null; drawMatch();
      setTimeout(() => { if (modalGame?.type === "match") { modalGame.wrongPair = null; drawMatch(); } }, 380);
    }
  } else drawMatch();
}

/* ===== 3-Minute Flashcard Sprint ===== */
function initSprint(deckType) {
  if (modalGame?.timer) clearInterval(modalGame.timer);
  const rich = getRichLesson(state.activeLessonId) || getRichLesson(1);
  const lesson = getLesson(state.activeLessonId);
  let words = [];
  if (deckType === "wrong" && state.wrongWords.length) words = [...state.wrongWords];
  else if (rich?.lexicon) words = Object.keys(rich.lexicon);
  else words = (lesson.words?.length ? lesson.words : getLesson(1).words).slice(0, 24).map(r => r[1]);

  const deck = [...words].sort(() => Math.random() - 0.5);
  modalGame = { type: "sprint", deckType, queue: deck, revealed: false, reviewed: 0, mastered: 0, secLeft: 180, finished: false, timer: null };
  modalGame.timer = setInterval(() => {
    if (!modalGame || modalGame.type !== "sprint" || modalGame.finished) return;
    modalGame.secLeft = Math.max(0, modalGame.secLeft - 1);
    const tEl = document.getElementById("sprintTimerVal");
    if (tEl) tEl.textContent = formatMMSS(modalGame.secLeft);
    if (modalGame.secLeft <= 0) { modalGame.finished = true; clearInterval(modalGame.timer); drawSprint(); }
  }, 1000);
  drawSprint();
  if (deck.length) speakText(deck[0]);
}

function drawSprint() {
  const card = document.getElementById("modalCard"), g = modalGame;
  if (!card || !g) return;
  const curWord = g.queue[0];
  const richSprint = getRichLesson(state.activeLessonId) || getRichLesson(1);
  const coreCount = richSprint?.lexicon ? Object.keys(richSprint.lexicon).length : getLesson(state.activeLessonId).wordCount;
  card.innerHTML = `
    <div class="modal-head">
      <div><h3>3 分钟错词 / 生词快刷</h3><div class="modal-sub">忘光自动插队重刷，秒认一键移出错词本</div></div>
      <button class="dock-close" onclick="closeModal()" aria-label="关闭">${ICO.close}</button>
    </div>
    <div class="sprint-topbar">
      <div class="seg-tabs">
        <button class="seg-tab ${g.deckType === 'wrong' ? 'active' : ''}" onclick="initSprint('wrong')">错词本 (${state.wrongWords.length})</button>
        <button class="seg-tab ${g.deckType === 'core' ? 'active' : ''}" onclick="initSprint('core')">全课 ${coreCount} 词</button>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span class="chip tabular">已刷 ${g.reviewed} · 剩余 ${g.queue.length}</span>
        <span class="sprint-timer">${ICO.clock} <span id="sprintTimerVal">${formatMMSS(g.secLeft)}</span></span>
      </div>
    </div>
    ${g.finished || !curWord ? `
      <div style="text-align:center;padding:26px 12px;">
        <h3 style="font-size:19px;margin-bottom:8px;">${g.secLeft <= 0 ? '3 分钟快刷时间到' : '本轮词汇全部刷完'}</h3>
        <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:16px;">共刷过 <strong class="tabular">${g.reviewed}</strong> 词，秒认掌握 <strong class="tabular">${g.mastered}</strong> 词。</p>
        <div style="display:flex;gap:10px;justify-content:center;">
          <button class="btn btn-primary" onclick="initSprint('${g.deckType}')">${ICO.refresh} 再刷 3 分钟</button>
          <button class="btn btn-outline" onclick="closeModal()">返回学习</button>
        </div>
      </div>
    ` : (() => {
      const info = findWordInfo(curWord);
      const ipa = state.accent === "en-GB" ? info.ipaUk : info.ipaUs;
      return `
        <div class="sprint-card" onclick="revealSprintCard()">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;">
            ${info.band ? `<span class="chip amber">${esc(info.band)}</span>` : ""}
            ${info.awl ? '<span class="chip violet">AWL</span>' : ''}
            <button class="btn btn-xs btn-soft" onclick="event.stopPropagation();speakText('${escJs(info.word)}')">${ICO.vol} 朗读</button>
          </div>
          <div class="sprint-word">${esc(info.word)}</div>
          ${ipa ? `<div class="sprint-ipa">${esc(info.pos)} ${esc(ipa)}</div>` : ""}
          ${g.revealed ? `
            <div class="sprint-answer">
              <div style="font-size:14px;font-weight:700;color:var(--text);">${esc(info.meaning)}</div>
              ${info.paraphrases?.length ? `<div style="font-size:12.5px;color:var(--violet);">同义替换：${esc(info.paraphrases.join(" / "))}</div>` : ""}
              ${info.collocations?.length ? `<div style="font-size:12px;color:var(--text-muted);">高频词伙：${esc(info.collocations.join(" · "))}</div>` : ""}
            </div>
          ` : `<div style="margin-top:15px;font-size:12.5px;color:var(--text-faint);">先回忆语境义与同义替换，点击卡片揭晓答案</div>`}
        </div>
        <div class="sprint-ratings">
          <button class="rate-btn hard" onclick="rateSprint('hard')"><span>彻底忘光</span><small>2 词后重刷</small></button>
          <button class="rate-btn vague" onclick="rateSprint('vague')"><span>有点模糊</span><small>保留错词本</small></button>
          <button class="rate-btn easy" onclick="rateSprint('easy')"><span>秒认掌握</span><small>移出错词本</small></button>
        </div>
      `;
    })()}
  `;
}

function revealSprintCard() { if (modalGame?.type === "sprint") { modalGame.revealed = !modalGame.revealed; drawSprint(); } }
function rateSprint(level) {
  if (!modalGame || modalGame.type !== "sprint" || !modalGame.queue.length) return;
  const word = modalGame.queue.shift();
  modalGame.reviewed++; modalGame.revealed = false;
  if (level === "hard") { if (!state.wrongWords.includes(word)) state.wrongWords.push(word); modalGame.queue.splice(Math.min(2, modalGame.queue.length), 0, word); }
  else if (level === "vague") { if (!state.wrongWords.includes(word)) state.wrongWords.push(word); }
  else if (level === "easy") { modalGame.mastered++; const idx = state.wrongWords.indexOf(word); if (idx >= 0) state.wrongWords.splice(idx, 1); }
  saveState();
  if (!modalGame.queue.length) { modalGame.finished = true; clearInterval(modalGame.timer); addPoints(2, "完成快刷一轮"); }
  else speakText(modalGame.queue[0]);
  drawSprint(); render();
}

/* ===== Flip Memory Game ===== */
function initFlip() {
  const lesson = getLesson(state.activeLessonId);
  const src = [...(lesson.words?.length ? lesson.words : getLesson(1).words)].sort(() => Math.random() - 0.5).slice(0, 8);
  const tiles = [];
  src.forEach((w, i) => { tiles.push({ pid: i, t: w[1], en: true }); tiles.push({ pid: i, t: w[2].replace(/（.*?）/g, "").slice(0, 14), en: false }); });
  tiles.sort(() => Math.random() - 0.5);
  modalGame = { type: "flip", totalPairs: 8, tiles, sec: 6, open: [], done: new Set(), steps: 0, awarded: false, timer: null };
  modalGame.timer = setInterval(() => {
    if (!modalGame || modalGame.type !== "flip") return;
    modalGame.sec = Math.max(0, modalGame.sec - 1);
    if (modalGame.sec === 0) clearInterval(modalGame.timer);
    drawFlip();
  }, 1000);
  drawFlip();
}

function drawFlip() {
  const card = document.getElementById("modalCard"), g = modalGame;
  if (!card || !g) return;
  const fin = g.done.size === g.totalPairs;
  if (fin && !g.awarded) { g.awarded = true; addPoints(2, "记忆翻牌通关"); }
  card.innerHTML = `
    <div class="modal-head">
      <div><h3>记忆翻牌配对（8 对 / 16 牌）</h3><div class="modal-sub">${g.sec > 0 ? `记忆倒计时 · ${g.sec} 秒` : `已配对 ${g.done.size}/${g.totalPairs} · 共翻 ${g.steps} 步`}</div></div>
      <button class="dock-close" onclick="closeModal()" aria-label="关闭">${ICO.close}</button>
    </div>
    ${fin ? `
      <div style="text-align:center;padding:24px 12px;">
        <h3 style="font-size:19px;margin-bottom:8px;">配对全部完成（+2分）</h3>
        <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:16px;">本次共用 ${g.steps} 步完成 ${g.totalPairs} 组配对。</p>
        <div style="display:flex;gap:10px;justify-content:center;">
          <button class="btn btn-primary" onclick="initFlip()">${ICO.refresh} 换词再玩</button>
          <button class="btn btn-outline" onclick="closeModal()">返回学习</button>
        </div>
      </div>
    ` : `
      <div class="flip-grid">
        ${g.tiles.map((t, i) => {
          const isD = g.done.has(t.pid), isR = g.sec > 0 || g.open.includes(i);
          return `<button class="flip-tile ${isD ? 'done' : (isR ? 'revealed' : '')}" onclick="tapFlip(${i})">${isR || isD ? esc(t.t) : '词'}</button>`;
        }).join("")}
      </div>
    `}
  `;
}

function tapFlip(i) {
  const g = modalGame; if (!g || g.type !== "flip" || g.sec > 0 || g.open.includes(i) || g.open.length >= 2) return;
  const tile = g.tiles[i]; if (g.done.has(tile.pid)) return;
  if (tile.en) speakText(tile.t);
  g.open.push(i); drawFlip();
  if (g.open.length === 2) {
    g.steps++;
    const [a, b] = g.open;
    if (g.tiles[a].pid === g.tiles[b].pid) { g.done.add(g.tiles[a].pid); g.open = []; drawFlip(); }
    else setTimeout(() => { if (modalGame?.type === "flip") { modalGame.open = []; drawFlip(); } }, 650);
  }
}

/* ===== Global Click-Outside + Keyboard + Timer ===== */
document.addEventListener("click", e => {
  const pop = document.getElementById("wordPopover");
  if (pop && !pop.classList.contains("hidden") && !pop.contains(e.target) && !e.target.closest(".w-tok") && !e.target.closest(".v-word-btn")) {
    closeWordPopover();
  }
});

window.addEventListener("keydown", e => {
  const tag = (e.target && e.target.tagName) || "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  const lbOpen = !document.getElementById("lightboxOverlay")?.classList.contains("hidden");
  const modalOpen = !document.getElementById("modalOverlay")?.classList.contains("hidden");
  if (e.key === "Escape") {
    if (lbOpen) closeLightbox();
    else if (modalOpen) closeModal();
    else closeWordPopover();
    return;
  }
  if (modalOpen || lbOpen) return;
  if (state.view === "lesson") {
    const rich = getRichLesson(state.activeLessonId);
    if (rich) {
      if (e.key === "ArrowLeft" && state.pageIdx > 0) { e.preventDefault(); stepPage(-1); }
      else if (e.key === "ArrowRight" && state.pageIdx < rich.pages.length - 1) { e.preventDefault(); stepPage(1); }
    }
  }
});

window.addEventListener("DOMContentLoaded", () => {
  document.documentElement.setAttribute("data-theme", state.theme);
  updateAudioDockAccentUI();
  render();
  setInterval(() => {
    if (state.view === "lesson") {
      studySeconds++;
      const el = document.getElementById("studyTimerDisplay");
      if (el) el.textContent = formatMMSS(studySeconds);
    }
  }, 1000);
});
