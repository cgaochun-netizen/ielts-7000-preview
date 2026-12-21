/* =========================================================
   雅思 7000 — Interactive SPA Engine
   ========================================================= */

const STORAGE_KEY = "ielts7000_v1";

const DEFAULT_STATE = {
  theme: "mint",
  view: "course",
  activeChapter: 1,
  activeLessonId: 1,
  lessonMode: "story", // 'story' | 'flashcard'
  storyPageIdx: 0,
  selectedWordKey: "altitude",
  passageTab: "bilingual", // 'bilingual' | 'en' | 'cn' | 'cloze'
  maskMode: "all", // 'all' | 'hideCn' | 'hideWords' | 'blind'
  dictationInline: false,
  accent: "en-GB", // 'en-GB' | 'en-US'
  speed: 1.0,
  points: 128,
  streak: 5,
  checkedDays: [1, 2, 3, 4, 5],
  wrongWords: ["aggravate", "jeopardise", "deteriorate", "debris"],
  favorites: ["dramatic", "inevitable", "irreversible"],
  srs: {
    altitude: { level: 2, nextLabel: "3天后复习" },
    dramatic: { level: 1, nextLabel: "明天复习" },
    erode: { level: 1, nextLabel: "明天复习" },
    aggravate: { level: 0, nextLabel: "今日待复习" },
    deteriorate: { level: 0, nextLabel: "今日待复习" },
    jeopardise: { level: 0, nextLabel: "今日待复习" }
  },
  notes: {},
  unlockedFull: false,
  wordbankQuery: "",
  wordbankTheme: "ALL",
  wordbankBand: "ALL",
  wordbankAwlOnly: false,
  wordbankPage: 1,
  openSyllabusChapters: [1],
  assetFilter: "all" // 'all' | 'pending' | 'ready'
};

// Runtime map of user-uploaded local image previews (file path -> objectURL)
const userImageOverrides = {};

function getRichLesson(lessonId) {
  const map = window.IELTS7000_RICH_MAP || {};
  return map[lessonId] || (lessonId === 1 ? window.IELTS7000_LESSON1_RICH : null);
}

function getManifestSlot(filePath) {
  const list = window.IELTS7000_IMAGE_MANIFEST || [];
  return list.find(s => s.file === filePath) || null;
}

function resolveImageSrc(filePath) {
  if (userImageOverrides[filePath]) return userImageOverrides[filePath];
  const slot = getManifestSlot(filePath);
  if (slot && slot.exists) return filePath;
  return null;
}

function lookupLexiconAny(word) {
  const map = window.IELTS7000_RICH_MAP || {};
  const low = String(word || "").toLowerCase();
  const active = getRichLesson(state.activeLessonId);
  if (active && active.lexicon) {
    if (active.lexicon[word]) return active.lexicon[word];
    const hit = Object.values(active.lexicon).find(x => x.word.toLowerCase() === low);
    if (hit) return hit;
  }
  for (const rich of Object.values(map)) {
    if (!rich || !rich.lexicon) continue;
    if (rich.lexicon[word]) return rich.lexicon[word];
    const hit = Object.values(rich.lexicon).find(x => x.word.toLowerCase() === low);
    if (hit) return hit;
  }
  return null;
}

let state = loadState();

// Audio player runtime state
const audioState = {
  active: false,
  playing: false,
  mode: "shadow", // shadow (3s), dictate (6s), continuous (1.5s)
  queue: [],
  idx: 0,
  timer: null
};

// Flashcard runtime state
let fcIdx = 0;
let fcRevealed = false;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
  syncSidebarBadges();
}

function syncSidebarBadges() {
  const ptsEl = document.getElementById("sidebarPoints");
  const stEl = document.getElementById("sidebarStreak");
  const wrongEl = document.getElementById("navWrongBadge");
  const dueEl = document.getElementById("navDueBadge");
  if (ptsEl) ptsEl.textContent = state.points;
  if (stEl) stEl.textContent = state.streak;
  if (wrongEl) wrongEl.textContent = state.wrongWords.length;
  const dueCount = Object.values(state.srs).filter(v => v.level === 0).length + Math.min(9, state.wrongWords.length);
  if (dueEl) dueEl.textContent = dueCount;
  const assetEl = document.getElementById("navAssetsBadge");
  if (assetEl && window.IELTS7000_IMAGE_MANIFEST) {
    const total = window.IELTS7000_IMAGE_MANIFEST.length;
    const ready = window.IELTS7000_IMAGE_MANIFEST.filter(s => s.status === "ready" || userImageOverrides[s.file]).length;
    assetEl.textContent = `${ready}/${total}`;
  }
}

function addPoints(delta, msg) {
  state.points += delta;
  saveState();
  if (msg) showToast(`${msg} (+${delta}分)`);
}

function showToast(msg) {
  const box = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

/* ===== Theme Management ===== */
function setTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelectorAll("[data-theme-btn]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.themeBtn === theme);
  });
  saveState();
}

function cycleTheme() {
  const order = ["mint", "parchment", "dark"];
  const next = order[(order.indexOf(state.theme) + 1) % order.length];
  setTheme(next);
  const labels = { mint: "清雅薄荷", parchment: "纸书暖白", dark: "深夜护眼" };
  showToast(`已切换护眼皮肤：${labels[next]}`);
}

function toggleSidebar(force) {
  const sb = document.getElementById("sidebar");
  const bd = document.getElementById("sidebarBackdrop");
  const open = typeof force === "boolean" ? force : !sb.classList.contains("open");
  sb.classList.toggle("open", open);
  bd.classList.toggle("open", open);
}

/* ===== Speech Synthesis (Real UK/US Pronunciation!) ===== */
function speakText(text, onEnd) {
  if (!("speechSynthesis" in window)) {
    showToast("当前浏览器不支持语音合成，请使用 Chrome/Safari");
    if (onEnd) onEnd();
    return;
  }
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = state.accent;
  utt.rate = state.speed;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => v.lang === state.accent) || voices.find(v => v.lang.startsWith("en"));
  if (preferred) utt.voice = preferred;
  utt.onend = () => { if (onEnd) onEnd(); };
  utt.onerror = () => { if (onEnd) onEnd(); };
  window.speechSynthesis.speak(utt);
}

function toggleAccent() {
  state.accent = state.accent === "en-GB" ? "en-US" : "en-GB";
  saveState();
  const dockBtn = document.getElementById("dockAccentBtn");
  if (dockBtn) dockBtn.textContent = state.accent === "en-GB" ? "UK 英音" : "US 美音";
  render();
  showToast(`已切换发音：${state.accent === "en-GB" ? "英式发音 (UK)" : "美式发音 (US)"}`);
}

function cycleSpeed() {
  const speeds = [0.8, 1.0, 1.2];
  state.speed = speeds[(speeds.indexOf(state.speed) + 1) % speeds.length];
  saveState();
  const dockBtn = document.getElementById("dockSpeedBtn");
  if (dockBtn) dockBtn.textContent = `${state.speed.toFixed(1)}x`;
  render();
}

/* ===== Persistent Global Audio Dock ("磨耳朵随身听") ===== */
function startAudioDock(lessonId, mode = "shadow") {
  const lesson = getLesson(lessonId);
  audioState.queue = lesson.words.map(w => ({ word: w[1], meaning: w[2] }));
  audioState.idx = 0;
  audioState.mode = mode;
  audioState.active = true;
  audioState.playing = true;
  document.getElementById("audioDock").classList.remove("hidden");
  document.getElementById("audioModeSelect").value = mode;
  document.getElementById("dockAccentBtn").textContent = state.accent === "en-GB" ? "UK 英音" : "US 美音";
  document.getElementById("dockSpeedBtn").textContent = `${state.speed.toFixed(1)}x`;
  playCurrentAudioItem();
}

function playCurrentAudioItem() {
  clearTimeout(audioState.timer);
  const btn = document.getElementById("audioPlayPauseBtn");
  const pulse = document.getElementById("audioPulse");
  if (!audioState.playing || !audioState.queue.length) {
    if (btn) btn.innerHTML = '<svg class="ui-ico" viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3"/></svg>';
    if (pulse) pulse.classList.remove("playing");
    return;
  }
  const item = audioState.queue[audioState.idx];
  document.getElementById("audioTitle").textContent = `${item.word}  (${audioState.idx + 1}/${audioState.queue.length})`;
  document.getElementById("audioSub").textContent = audioState.mode === "dictate" ? "听写模式：请根据读音拼写（6秒后播下一词）" : item.meaning;
  btn.innerHTML = '<svg class="ui-ico" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
  pulse.classList.add("playing");

  const gapMs = audioState.mode === "dictate" ? 6000 : (audioState.mode === "shadow" ? 3000 : 1500);
  speakText(item.word, () => {
    if (!audioState.playing) return;
    audioState.timer = setTimeout(() => {
      if (!audioState.playing) return;
      audioState.idx = (audioState.idx + 1) % audioState.queue.length;
      playCurrentAudioItem();
    }, gapMs);
  });
}

function toggleAudioPlay() {
  audioState.playing = !audioState.playing;
  if (audioState.playing) {
    playCurrentAudioItem();
  } else {
    clearTimeout(audioState.timer);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    document.getElementById("audioPlayPauseBtn").innerHTML = '<svg class="ui-ico" viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3"/></svg>';
    document.getElementById("audioPulse").classList.remove("playing");
  }
}

function audioNext() {
  if (!audioState.queue.length) return;
  audioState.idx = (audioState.idx + 1) % audioState.queue.length;
  audioState.playing = true;
  playCurrentAudioItem();
}

function audioPrev() {
  if (!audioState.queue.length) return;
  audioState.idx = (audioState.idx - 1 + audioState.queue.length) % audioState.queue.length;
  audioState.playing = true;
  playCurrentAudioItem();
}

function updateAudioMode(mode) {
  audioState.mode = mode;
  if (audioState.playing) playCurrentAudioItem();
}

function closeAudioDock() {
  audioState.playing = false;
  audioState.active = false;
  clearTimeout(audioState.timer);
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.getElementById("audioDock").classList.add("hidden");
}

/* ===== Helpers ===== */
function getLesson(id) {
  return window.IELTS7000_LESSONS.find(l => l.lesson === id) || window.IELTS7000_LESSONS[0];
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[s]));
}

function navigateTo(view) {
  state.view = view;
  saveState();
  toggleSidebar(false);
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openLesson(lessonId) {
  state.activeLessonId = lessonId;
  state.view = "lesson";
  const rich = getRichLesson(lessonId);
  state.lessonMode = rich ? "story" : "flashcard";
  state.storyPageIdx = 0;
  state.selectedWordKey = rich ? rich.pages[0].featuredWords[0] : "";
  fcIdx = 0;
  fcRevealed = false;
  saveState();
  toggleSidebar(false);
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ===== Master Render Router ===== */
function render() {
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === state.view);
  });
  const root = document.getElementById("mainViewport");
  if (state.view === "course") root.innerHTML = renderCourseView();
  else if (state.view === "dashboard") root.innerHTML = renderDashboardView();
  else if (state.view === "map") root.innerHTML = renderMapView();
  else if (state.view === "lesson") root.innerHTML = renderLessonView();
  else if (state.view === "wordbank") root.innerHTML = renderWordbankView();
  else if (state.view === "wrongwords") root.innerHTML = renderWrongWordsView();
  else if (state.view === "gallery") root.innerHTML = renderGalleryView();
  else if (state.view === "checkin") root.innerHTML = renderCheckinView();
  else if (state.view === "assets") root.innerHTML = renderAssetsView();
  syncSidebarBadges();
}

/* =========================================================
   VIEW 1: Course Overview Page (Imitates GreatGoose + Transparent 60-Lesson Syllabus)
   ========================================================= */
function renderCourseView() {
  const st = window.IELTS7000_STATS;
  const chapters = [1, 2, 3, 4, 5, 6].map(c => {
    const items = window.IELTS7000_LESSONS.filter(l => l.chapter === c);
    return { num: c, name: items[0].chapterName, items };
  });

  return `
    <section class="card course-hero">
      <div class="course-hero-media">
        <img src="assets/cover_hero.jpg" alt="雅思 7000 封面" />
        <div class="hero-float-badge">Route D 零注水词库 · 100% 原创小栗绘本</div>
      </div>
      <div class="course-hero-info">
        <div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <span class="chip green">60天环游故事线</span>
            <span class="chip purple">1,363 AWL 学术核心</span>
            <span class="chip amber">真题同义替换链</span>
          </div>
          <h1 class="course-title">60篇漫画故事背完雅思真7000词 · 沉浸点读版</h1>
          <div class="course-meta-row" style="margin-top:8px;">
            <span>6大章 · 60节情景精读</span>
            <span>严格去重 <strong>7,000</strong> 实词（0小学词注水）</span>
            <span>英/美双音 · 艾宾浩斯复习</span>
          </div>
        </div>

        <div class="pricing-grid">
          <div class="price-box">
            <div style="font-size:12px;font-weight:700;color:var(--text-muted);">单课永久解锁</div>
            <div class="price-tag">¥65 <s>¥188</s></div>
            <div style="font-size:12px;color:var(--text-muted);">60课绘本精读 + 全套7000词库 + 闪刷听写</div>
          </div>
          <div class="price-box vip">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;font-weight:700;color:var(--blue);">雅思全科 VIP 畅学</span>
              <span class="chip blue">超值推荐</span>
            </div>
            <div class="price-tag">¥398 <s>¥899</s></div>
            <div style="font-size:12px;color:var(--text-muted);">含真经3700 + 7000词 + 听力语料 + 写作词伙</div>
          </div>
        </div>

        <div class="hero-cta-row">
          <button class="btn btn-primary" onclick="openLesson(1)">免费试看第1课（沉浸绘本）→</button>
          <button class="btn btn-outline" onclick="navigateTo('map')">预览全部60课词表</button>
          <button class="btn btn-soft" onclick="openModal('xhsModal')">小红书订单号解锁</button>
        </div>
      </div>
    </section>

    <section class="compare-strip">
      <div class="card stat-tile">
        <div class="stat-tile-num">7,000</div>
        <div class="stat-tile-label">真·去重有效雅思词</div>
        <div class="stat-tile-sub">剔除 know/days/neither 等小学词与复数注水</div>
      </div>
      <div class="card stat-tile">
        <div class="stat-tile-num">${st.awlTotal.toLocaleString()}</div>
        <div class="stat-tile-label">AWL 官方学术核心词</div>
        <div class="stat-tile-sub">覆盖全球雅思学术阅读核心提分骨架</div>
      </div>
      <div class="card stat-tile">
        <div class="stat-tile-num">${(st.bandCounts["Band 7.0"] + st.bandCounts["Band 7.5+"]).toLocaleString()}</div>
        <div class="stat-tile-label">Band 7.0–7.5+ 进阶词</div>
        <div class="stat-tile-sub">每词自带 Band 分级 + 听说读写四维标签</div>
      </div>
      <div class="card stat-tile">
        <div class="stat-tile-num">6大创新</div>
        <div class="stat-tile-label">超越传统点读网页</div>
        <div class="stat-tile-sub">无字热区画布 · 同义替换游戏 · 艾宾浩斯</div>
      </div>
    </section>

    <section class="innovation-grid">
      <div class="card inno-card">
        <span class="chip green">创新 01 · 纯净画布交互</span>
        <h3>告别左右重复排字与文字截断</h3>
        <p>插画保持纯粹无字绘本美感，点击画面热区直接弹出语境释义与发音；右侧工作台专注句解、同义替换与搭配。</p>
      </div>
      <div class="card inno-card">
        <span class="chip purple">创新 02 · 雅思同义替换网</span>
        <h3>直击阅读 7+ 命门：Paraphrase</h3>
        <p>每个核心词锁定本课语境义（绝不与弹窗词典打架），附带真题同义替换链与独家「同义替换连连看」游戏。</p>
      </div>
      <div class="card inno-card">
        <span class="chip amber">创新 03 · 故事精读 × 3分钟闪刷</span>
        <h3>学新词用故事，复习用艾宾浩斯</h3>
        <p>一键切换沉浸故事与漫画闪回快刷卡，支持全文四档遮罩、挖空默写自动入错词本、全局悬浮磨耳朵随身听。</p>
      </div>
    </section>

    <section class="card syllabus-section">
      <div class="section-head">
        <div>
          <h2 class="section-title">完整 60 课透明大纲（全部 7,000 词公开可查）</h2>
          <p style="font-size:13px;color:var(--text-muted);margin-top:2px;">不像竞品隐藏目录：这里展开即可直览全部 6 大章 22 大雅思真经场景，第 1 课支持完整绘本精读，其余 59 课均开放词表与闪刷预览。</p>
        </div>
        <button class="btn btn-sm btn-outline" onclick="toggleAllSyllabus()">展开 / 收起全部章节</button>
      </div>

      ${chapters.map(ch => {
        const isOpen = state.openSyllabusChapters.includes(ch.num);
        const totalW = ch.items.reduce((a, b) => a + b.wordCount, 0);
        return `
          <div class="accordion-item">
            <button class="accordion-header" onclick="toggleSyllabusChapter(${ch.num})">
              <span>第 ${ch.num} 章：${ch.name} <span class="chip" style="margin-left:8px;">10 课 · ${totalW} 词</span></span>
              <span>${isOpen ? "▲ 收起" : "▼ 展开"}</span>
            </button>
            ${isOpen ? `
              <div class="accordion-body">
                ${ch.items.map(l => {
                  const hasRich = !!getRichLesson(l.lesson);
                  return `
                  <div class="syllabus-row">
                    <div>
                      <div style="font-weight:700;">第 ${l.lesson} 课 · ${l.titleCn} ${l.lesson === 1 ? '<span class="chip green" style="margin-left:4px;">图文齐全</span>' : (hasRich ? '<span class="chip purple" style="margin-left:4px;">精读已写·待配图</span>' : '')}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);">${l.theme} · ${l.wordCount} 词 · ${l.awlCount} AWL</div>
                    </div>
                    <button class="btn btn-sm ${hasRich ? 'btn-primary' : 'btn-outline'}" onclick="openLesson(${l.lesson})">
                      ${hasRich ? '进入精读' : '词表闪刷'}
                    </button>
                  </div>
                `;
                }).join("")}
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    </section>
  `;
}

function toggleSyllabusChapter(chNum) {
  const idx = state.openSyllabusChapters.indexOf(chNum);
  if (idx >= 0) state.openSyllabusChapters.splice(idx, 1);
  else state.openSyllabusChapters.push(chNum);
  saveState();
  render();
}

function toggleAllSyllabus() {
  if (state.openSyllabusChapters.length === 6) state.openSyllabusChapters = [1];
  else state.openSyllabusChapters = [1, 2, 3, 4, 5, 6];
  saveState();
  render();
}

/* =========================================================
   VIEW 2: Ebbinghaus / FSRS Dashboard ("复习驾驶舱")
   ========================================================= */
function renderDashboardView() {
  const dueKeys = Object.entries(state.srs).filter(([, v]) => v.level === 0).map(([k]) => k);
  const mastered = Object.values(state.srs).filter(v => v.level >= 2).length;
  const pct = Math.round((state.checkedDays.length / 60) * 100);

  return `
    <div class="section-head">
      <div>
        <h1 class="section-title" style="font-size:24px;">小栗复习驾驶舱（艾宾浩斯抗遗忘中枢）</h1>
        <p style="font-size:13.5px;color:var(--text-muted);">科学调度复习队列 · 听说读写分层推进 · 60 天稳步冲刺 Band 7.0+</p>
      </div>
      <div style="display:flex;gap:10px;">
        <button class="btn btn-primary" onclick="openLesson(1)">继续第 1 课学习</button>
        <button class="btn btn-outline" onclick="startAudioDock(1, 'shadow')"><svg class="ui-ico" viewBox="0 0 24 24"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg> 开启磨耳朵</button>
      </div>
    </div>

    <div class="compare-strip">
      <div class="card stat-tile">
        <div class="stat-tile-num">${state.checkedDays.length} / 60</div>
        <div class="stat-tile-label">已完成漫游天数 (${pct}%)</div>
        <div class="stat-tile-sub">连续打卡 ${state.streak} 天，击败 84% 烤鸭</div>
      </div>
      <div class="card stat-tile">
        <div class="stat-tile-num" style="color:var(--rose);">${dueKeys.length + state.wrongWords.length}</div>
        <div class="stat-tile-label">今日待复习高危词</div>
        <div class="stat-tile-sub">包含错词本 + 艾宾浩斯到期词</div>
      </div>
      <div class="card stat-tile">
        <div class="stat-tile-num">${mastered + 36}</div>
        <div class="stat-tile-label">已点亮情景核心词</div>
        <div class="stat-tile-sub">目标总库：7,000 去重实词</div>
      </div>
      <div class="card stat-tile">
        <div class="stat-tile-num" style="color:var(--purple);">${state.points}</div>
        <div class="stat-tile-label">小栗探险积分</div>
        <div class="stat-tile-sub">再得 22 分解锁「冰川观测徽章」</div>
      </div>
    </div>

    <div class="dash-grid">
      <div class="card" style="padding:20px;">
        <div class="section-head">
          <h2 class="section-title">今日艾宾浩斯复习队列</h2>
          <button class="btn btn-sm btn-primary" onclick="openModal('paraphraseModal')"><svg class="ui-ico" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg> 同义替换热身</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${Object.entries(state.srs).map(([word, info]) => {
            const rich = lookupLexiconAny(word);
            const meaning = rich ? rich.contextMeaning : "雅思核心高频词";
            return `
              <div class="syllabus-row">
                <div>
                  <div style="font-weight:800;font-size:15px;">${word}
                    <button class="btn btn-sm btn-soft" style="margin-left:6px;padding:2px 8px;" onclick="speakText('${word}')" aria-label="发音"><svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-muted);">${meaning}</div>
                </div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <span class="chip ${info.level === 0 ? 'rose' : 'green'}">${info.nextLabel}</span>
                  <button class="btn btn-sm btn-outline" onclick="rateSrs('${word}', 2)">记住了</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card" style="padding:20px;">
        <h2 class="section-title" style="margin-bottom:14px;">雅思四科词汇覆盖结构</h2>
        ${[
          { label: "阅读学术高频词 (AWL + 科学场景)", pct: 82, color: "var(--primary)", count: "3,420 词" },
          { label: "写作 7.0+ 同义替换与论证词", pct: 74, color: "var(--purple)", count: "2,156 词" },
          { label: "听力高频必拼场景词 (租房/校园/自然)", pct: 68, color: "var(--blue)", count: "1,890 词" },
          { label: "口语地道描述与情感表达词", pct: 55, color: "var(--accent)", count: "1,120 词" }
        ].map(b => `
          <div style="margin-bottom:14px;">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:5px;">
              <span>${b.label}</span>
              <span style="color:var(--text-muted);">${b.count}</span>
            </div>
            <div style="height:10px;border-radius:99px;background:var(--bg-subtle);overflow:hidden;">
              <div style="width:${b.pct}%;height:100%;background:${b.color};border-radius:99px;"></div>
            </div>
          </div>
        `).join("")}

        <div style="margin-top:18px;padding:14px;border-radius:12px;background:var(--primary-soft);">
          <div style="font-weight:800;font-size:13.5px;color:var(--primary);">为什么这套 7000 词提分更快？</div>
          <p style="font-size:12.5px;color:var(--text-muted);margin-top:4px;">采用「真经22场景骨架 + 百句核心词 + AWL学术词族」，零小学基础词注水，阅读只需认、听写精准拼，告别无效死记硬背。</p>
        </div>
      </div>
    </div>
  `;
}

function rateSrs(word, level) {
  const labels = { 0: "10分钟后重练", 1: "明天复习", 2: "3天后复习", 3: "7天后巩固" };
  state.srs[word] = { level, nextLabel: labels[level] || "已掌握" };
  addPoints(1, `已更新 ${word} 艾宾浩斯排期：${labels[level]}`);
  render();
}

/* =========================================================
   VIEW 3: 60-Lesson Interactive Map ("60课漫游地图")
   ========================================================= */
function renderMapView() {
  const chapters = [1, 2, 3, 4, 5, 6].map(c => {
    const items = window.IELTS7000_LESSONS.filter(l => l.chapter === c);
    return { num: c, name: items[0].chapterName, items };
  });
  const activeCh = chapters.find(c => c.num === state.activeChapter) || chapters[0];

  return `
    <div class="section-head">
      <div>
        <h1 class="section-title" style="font-size:23px;">60 课漫游地图（6 大章 × 10 节）</h1>
        <p style="font-size:13px;color:var(--text-muted);">覆盖全部 22 个雅思核心场景 · 累计 7,000 去重实词</p>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span class="chip green">进度 ${state.checkedDays.length} / 60</span>
        <button class="btn btn-sm btn-primary" onclick="openLesson(1)">进入第1课精读</button>
      </div>
    </div>

    <div class="map-layout">
      <div class="card chapter-rail">
        <div style="font-size:13px;font-weight:800;color:var(--text-muted);padding:4px 8px 10px;">课程目录 · 6 章</div>
        ${chapters.map(ch => `
          <button class="chapter-btn ${ch.num === state.activeChapter ? 'active' : ''}" onclick="selectMapChapter(${ch.num})">
            <div class="chapter-num">${ch.num}</div>
            <div>
              <div style="font-weight:800;font-size:14px;">第 ${ch.num} 章：${ch.name}</div>
              <div style="font-size:11.5px;opacity:0.8;">10 节 · ${ch.items.reduce((a,b)=>a+b.wordCount,0)} 词</div>
            </div>
          </button>
        `).join("")}
      </div>

      <div>
        <div class="card" style="padding:16px 20px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h2 class="section-title">第 ${activeCh.num} 章：${activeCh.name}</h2>
            <p style="font-size:12.5px;color:var(--text-muted);">本大章涵盖主题：${[...new Set(activeCh.items.map(i => i.theme))].join(" · ")}</p>
          </div>
          <span class="chip purple">AWL 学术词 ${activeCh.items.reduce((a,b)=>a+b.awlCount,0)} 个</span>
        </div>

        <div class="lessons-grid">
          ${activeCh.items.map(l => {
            const rich = getRichLesson(l.lesson);
            const s1 = rich ? resolveImageSrc(rich.pages[0].image) : null;
            return `
              <div class="card lesson-card" onclick="openLesson(${l.lesson})">
                <div class="lesson-card-thumb">
                  ${s1 ? `<img src="${s1}" alt="${l.titleCn}" />` : `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--primary);font-size:12px;font-weight:700;padding-bottom:18px;">${rich ? '待放入插画 · 文案已就绪' : '词表与闪刷已就绪'}</div>`}
                  <span class="thumb-label">第 ${l.lesson} 课 · ${l.theme}</span>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <div style="font-weight:800;font-size:15px;">${l.titleCn}</div>
                  ${s1 ? '<span class="chip green">完整绘本</span>' : (rich ? '<span class="chip purple">精读待配图</span>' : '<span class="chip">词表闪刷</span>')}
                </div>
                <div style="font-size:12px;color:var(--text-muted);">${l.titleEn}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);margin-top:auto;padding-top:6px;border-top:1px solid var(--border);">
                  <span>${l.wordCount} 实词 · ${l.awlCount} AWL</span>
                  <span style="color:var(--primary);font-weight:700;">开始学习 →</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </div>
  `;
}

function selectMapChapter(num) {
  state.activeChapter = num;
  saveState();
  render();
}

/* =========================================================
   VIEW 4: Inside-Lesson Immersive View (Innovations #1–#5)
   ========================================================= */
function renderLessonView() {
  const lesson = getLesson(state.activeLessonId);
  const rich = getRichLesson(lesson.lesson);
  const isRich = !!rich;

  return `
    <div class="card lesson-topbar">
      <div class="lesson-top-left">
        <button class="btn btn-sm btn-outline" onclick="navigateTo('map')">← 目录</button>
        <div>
          <div style="font-weight:800;font-size:16px;">第 ${lesson.lesson} 课 · ${lesson.titleCn} <span class="chip green" style="margin-left:6px;">${lesson.theme}</span></div>
          <div style="font-size:12px;color:var(--text-muted);">${lesson.titleEn} · 本课去重 <strong>${lesson.wordCount}</strong> 词（AWL ${lesson.awlCount} 词）</div>
        </div>
      </div>

      <div class="mode-switch">
        ${isRich ? `<button class="mode-tab ${state.lessonMode === 'story' ? 'active' : ''}" onclick="setLessonMode('story')"><svg class="ui-ico" viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg> 故事精读</button>` : ''}
        <button class="mode-tab ${state.lessonMode === 'flashcard' ? 'active' : ''}" onclick="setLessonMode('flashcard')"><svg class="ui-ico" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> 3分钟闪刷</button>
      </div>

      <div class="lesson-controls">
        <button class="btn btn-sm btn-outline" onclick="toggleAccent()">${state.accent === 'en-GB' ? 'UK 英音' : 'US 美音'}</button>
        <button class="btn btn-sm btn-outline" onclick="cycleSpeed()">${state.speed.toFixed(1)}x</button>
        <button class="btn btn-sm btn-soft" onclick="startAudioDock(${lesson.lesson}, 'shadow')"><svg class="ui-ico" viewBox="0 0 24 24"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg> 磨耳朵</button>
        ${isRich ? `<button class="btn btn-sm btn-outline" onclick="openModal('posterModal')"><svg class="ui-ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg> 生成海报</button>` : ''}
      </div>
    </div>

    ${(isRich && state.lessonMode === "story") ? renderStoryStage(rich) : renderFlashcardStage(lesson)}

    ${isRich ? renderFullPassageSection(rich) : ''}

    ${renderLessonVocabSection(lesson, isRich)}
  `;
}

function setLessonMode(mode) {
  state.lessonMode = mode;
  saveState();
  render();
}

function renderStoryStage(rich) {
  const page = rich.pages[state.storyPageIdx] || rich.pages[0];
  const activeKey = page.featuredWords.includes(state.selectedWordKey) ? state.selectedWordKey : page.featuredWords[0];
  const entry = rich.lexicon[activeKey] || Object.values(rich.lexicon)[0];
  const isWrong = state.wrongWords.includes(entry.word);
  const isFav = state.favorites.includes(entry.word);
  const imgSrc = resolveImageSrc(page.image);
  const slot = getManifestSlot(page.image);
  const escJs = s => String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'");

  // Highlight featured words (including multi-word phrases!) cleanly
  let sentenceHtml = escapeHtml(page.sentenceEn);
  const sortedFeat = [...page.featuredWords].sort((a, b) => b.length - a.length);
  const placeholders = [];
  for (const fw of sortedFeat) {
    const escapedFw = fw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`\\b${escapedFw}(?:s|ed|ing)?\\b`, "i");
    sentenceHtml = sentenceHtml.replace(re, match => {
      const idx = placeholders.length;
      const isSel = fw === activeKey;
      placeholders.push(`<span class="word-token featured ${isSel ? 'selected' : ''}" onclick="selectStoryWord('${escJs(fw)}')">${match}</span>`);
      return `__TOK_${idx}__`;
    });
  }
  const tokensHtml = sentenceHtml.replace(/__TOK_(\d+)__/g, (_, i) => placeholders[Number(i)]);

  return `
    <section class="story-stage">
      <!-- Left 58%: Clean Full-Bleed Comic Canvas OR Plug-and-Play Pending Slot -->
      <div class="card canvas-panel">
        <div class="comic-canvas-wrap ${imgSrc ? '' : 'pending-slot'}">
          ${imgSrc ? `
            <img src="${imgSrc}" alt="${page.sceneTitle}" />
            ${page.hotspots.map(hs => `
              <button class="hotspot-pin ${hs.word === activeKey ? 'active' : ''}"
                      style="left:${hs.x}%;top:${hs.y}%;"
                      onclick="selectStoryWord('${escJs(hs.word)}')">
                <span>${escapeHtml(hs.word)}</span>
              </button>
            `).join("")}
          ` : `
            <div class="slot-placeholder">
              <div class="slot-placeholder-icon"><svg class="ui-ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg></div>
              <div style="font-size:16px;font-weight:800;">${page.sceneTitle} · 等待放入插画</div>
              <div class="slot-placeholder-file">${page.image}（比例 ${slot ? slot.ratio : '4:3'}）</div>
              <div class="slot-placeholder-brief">${slot ? slot.cnBrief : '无字粉彩绘本插画槽位已就绪，放图后自动激活热区点读。'}</div>
              <div class="slot-placeholder-actions">
                <button class="btn btn-sm btn-primary" onclick="copySlotPrompt('${escJs(page.image)}')"><svg class="ui-ico" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> 复制英文生图提示词</button>
                <label class="btn btn-sm btn-outline" style="cursor:pointer;">
                  <svg class="ui-ico" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg> 拖入/选择图片预览
                  <input type="file" accept="image/*" style="display:none;" onchange="handleLocalImageUpload('${escJs(page.image)}', this)" />
                </label>
                <button class="btn btn-sm btn-soft" onclick="navigateTo('assets')">查看全部槽位</button>
              </div>
              <div style="font-size:11.5px;color:var(--text-faint);margin-top:4px;">预览图即时叠加本幕 ${page.hotspots.length} 个词条热区，方便核对构图点位</div>
            </div>
          `}
        </div>
        <div class="canvas-caption-bar">
          <div>
            <span class="chip green">${page.sceneTitle}</span>
            <span style="font-size:12px;color:var(--text-muted);margin-left:8px;">${imgSrc ? '点击画中绿点或右侧高亮词，联动发音与同义替换' : '故事与词卡已完整可用，插画后补即刻生效'}</span>
          </div>
          <div class="page-dots">
            <button class="btn btn-sm btn-outline" onclick="stepStoryPage(-1)">‹ 上一幕</button>
            ${rich.pages.map((p, i) => `
              <button class="page-dot ${i === state.storyPageIdx ? 'active' : ''}" onclick="goStoryPage(${i})">${i + 1}</button>
            `).join("")}
            <button class="btn btn-sm btn-primary" onclick="stepStoryPage(1)">下一幕 ›</button>
          </div>
        </div>
      </div>

      <!-- Right 42%: Structured Study Workbench (100% Context-Locked — ZERO Duplication!) -->
      <div class="card workbench-panel">
        <div class="sentence-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="chip">本幕核心句 (${state.storyPageIdx + 1}/${rich.pages.length})</span>
            <button class="btn btn-sm btn-soft" onclick="speakText('${escJs(page.sentenceEn)}')"><svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg> 朗读整句</button>
          </div>
          <div class="sentence-en">${tokensHtml}</div>
          <div class="sentence-cn">${page.sentenceCn}</div>
        </div>

        <div class="word-pill-strip">
          ${page.featuredWords.map(w => `
            <button class="w-pill ${w === activeKey ? 'active' : ''}" onclick="selectStoryWord('${escJs(w)}')">${escapeHtml(w)}</button>
          `).join("")}
        </div>

        <div class="deep-card">
          <div class="deep-head">
            <div>
              <div class="deep-word">
                <span>${escapeHtml(entry.word)}</span>
                <span style="font-size:14px;font-weight:700;color:var(--primary);">${entry.pos}</span>
                <span class="deep-ipa">${state.accent === 'en-GB' ? entry.ipaUk : entry.ipaUs}</span>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                <span class="chip amber">${entry.band}</span>
                ${entry.awl ? '<span class="chip purple">AWL 学术核心</span>' : ''}
                ${entry.skills.map(sk => `<span class="chip blue">${sk}</span>`).join("")}
              </div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-sm btn-primary" onclick="speakText('${escJs(entry.word)}')"><svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg> 发音</button>
              <button class="btn btn-sm ${isFav ? 'btn-soft' : 'btn-outline'}" onclick="toggleFavorite('${escJs(entry.word)}')" title="收藏">${isFav ? '<svg class="ui-ico" style="fill:currentColor;" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' : '<svg class="ui-ico" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'}</button>
              <button class="btn btn-sm ${isWrong ? 'btn-soft' : 'btn-outline'}" onclick="toggleWrongWord('${escJs(entry.word)}')" title="加入错词本" aria-label="加入错词本"><svg class="ui-ico" viewBox="0 0 24 24"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg></button>
            </div>
          </div>

          <div class="deep-meaning">
            <span style="font-size:11px;font-weight:800;color:var(--primary);margin-right:6px;">[本课锁定释义]</span>
            ${entry.contextMeaning}
          </div>

          <div>
            <div class="deep-block-label">雅思真题同义替换链 (Paraphrase)</div>
            <div class="paraphrase-chips">
              ${entry.paraphrases.map(p => `<span class="para-chip" style="cursor:pointer;" onclick="speakText('${escJs(p)}')">${escapeHtml(p)}</span>`).join("")}
            </div>
          </div>

          <div>
            <div class="deep-block-label">高分写作/口语词伙 (Collocations)</div>
            <div class="paraphrase-chips">
              ${entry.collocations.map(c => `<span class="colloc-chip" style="cursor:pointer;" onclick="speakText('${escJs(c)}')">${escapeHtml(c)}</span>`).join("")}
            </div>
          </div>

          <div class="deep-example">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:11.5px;color:var(--text-faint);">剑雅风格例句</strong>
              <button class="btn btn-sm" style="padding:1px 6px;font-size:12px;color:var(--primary);" onclick="speakText('${escJs(entry.exampleEn)}')"><svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg> 听例句</button>
            </div>
            <div style="margin-top:3px;font-weight:600;">${escapeHtml(entry.exampleEn)}</div>
            <div class="ex-cn">${entry.exampleCn}</div>
          </div>

          <details style="font-size:12.5px;color:var(--text-muted);">
            <summary style="cursor:pointer;font-weight:700;color:var(--text);">展开熟词僻义 / 构词拓展</summary>
            <div style="margin-top:5px;">${entry.extraMeanings}</div>
          </details>
        </div>
      </div>
    </section>
  `;
}

function selectStoryWord(word) {
  state.selectedWordKey = word;
  speakText(word);
  render();
}

function goStoryPage(idx) {
  const rich = getRichLesson(state.activeLessonId);
  if (!rich) return;
  state.storyPageIdx = Math.max(0, Math.min(rich.pages.length - 1, idx));
  state.selectedWordKey = rich.pages[state.storyPageIdx].featuredWords[0];
  render();
}

function stepStoryPage(delta) {
  goStoryPage(state.storyPageIdx + delta);
}

/* ===== Flashcard 3-Min Speed Mode (Works for ALL 60 Lessons!) ===== */
function renderFlashcardStage(lesson) {
  if (!lesson.words || !lesson.words.length) {
    return `
      <section class="card flashcard-wrap">
        <h3 style="font-size:20px;font-weight:800;margin-bottom:8px;">第 ${lesson.lesson} 课「${lesson.titleCn}」完整词库已保护</h3>
        <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:18px;">当前为免费试看版（完整开放第 1 课 117 实词 + 6 幕互动绘本 + 同义替换游戏）。完整 60 课 7,000 词开通后即可解锁。</p>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="openLesson(1)">返回第 1 课免费精读</button>
          <button class="btn btn-outline" onclick="openModal('xhsModal')">输入订单号解锁</button>
        </div>
      </section>
    `;
  }
  const item = lesson.words[fcIdx] || lesson.words[0];
  const word = item[1];
  const meaning = item[2];
  const band = item[3];
  const awl = item[4] === 1;
  const skills = item[5].split("|").filter(Boolean);
  const rich = lookupLexiconAny(word);

  return `
    <section class="card flashcard-wrap">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span class="chip green"><svg class="ui-ico" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> 3分钟闪刷 · 第 ${fcIdx + 1} / ${lesson.words.length} 词</span>
        <div style="display:flex;gap:6px;">
          <span class="chip amber">${band}</span>
          ${awl ? '<span class="chip purple">AWL</span>' : ''}
          ${skills.map(s => `<span class="chip blue">${s}</span>`).join("")}
        </div>
      </div>

      <div class="fc-word">${word}</div>
      <div style="margin-bottom:14px;">
        <button class="btn btn-sm btn-soft" onclick="speakText('${word}')"><svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg> 听发音 (${state.accent === 'en-GB' ? 'UK' : 'US'})</button>
      </div>

      ${fcRevealed ? `
        <div class="fc-reveal">
          <div style="font-size:17px;font-weight:800;margin-bottom:8px;">${meaning}</div>
          ${rich ? `
            <div style="margin-bottom:8px;">
              <strong style="font-size:12px;color:var(--purple);">同义替换：</strong>
              ${rich.paraphrases.map(p => `<span class="para-chip" style="margin-right:5px;">${p}</span>`).join("")}
            </div>
            <div style="font-size:13px;color:var(--text-muted);">${rich.exampleEn}<br/>${rich.exampleCn}</div>
          ` : `<div style="font-size:12.5px;color:var(--text-muted);">来源标签：${item[6]} · 场景：${item[7]}</div>`}
        </div>
        <div class="fc-actions">
          <button class="btn btn-outline" style="border-color:var(--rose);color:var(--rose);" onclick="gradeFlashcard('${word}', 0)">忘记 (入错词本)</button>
          <button class="btn btn-outline" style="border-color:var(--accent);color:#b45309;" onclick="gradeFlashcard('${word}', 1)">模糊 (明天复习)</button>
          <button class="btn btn-primary" onclick="gradeFlashcard('${word}', 2)">秒认 (3天后复习)</button>
        </div>
      ` : `
        <div style="margin:26px 0 8px;">
          <button class="btn btn-primary" onclick="revealFlashcard()">点击翻卡看释义与同义替换</button>
        </div>
      `}
    </section>
  `;
}

function revealFlashcard() {
  fcRevealed = true;
  render();
}

function gradeFlashcard(word, level) {
  const lesson = getLesson(state.activeLessonId);
  const labels = { 0: "10分钟后重练", 1: "明天复习", 2: "3天后复习" };
  state.srs[word] = { level, nextLabel: labels[level] };
  if (level === 0 && !state.wrongWords.includes(word)) {
    state.wrongWords.push(word);
  }
  fcIdx = (fcIdx + 1) % lesson.words.length;
  fcRevealed = false;
  addPoints(1);
  render();
}

/* ===== Full Passage Section (4-Level Mask + Inline Cloze Dictation) ===== */
function renderFullPassageSection(rich) {
  const allFeatured = new Set(rich.pages.flatMap(p => p.featuredWords.map(w => w.toLowerCase())));

  const renderEnBlock = () => {
    if (state.passageTab === "cloze") {
      return rich.pages.map((p, pi) => {
        const html = p.sentenceEn.split(/(\s+)/).map((tok, ti) => {
          if (/^\s+$/.test(tok)) return tok;
          const clean = tok.toLowerCase().replace(/[^a-z]/g, "");
          const match = p.featuredWords.find(fw => fw.toLowerCase() === clean);
          if (match) {
            return `<input class="cloze-input" data-ans="${match}" placeholder="${match[0]}___ (${match.length})" oninput="checkClozeInput(this)" />`;
          }
          return escapeHtml(tok);
        }).join("");
        return `<p style="margin-bottom:10px;">${html}</p>`;
      }).join("");
    }

    return rich.pages.map(p => {
      const enHtml = p.sentenceEn.split(/(\s+)/).map(tok => {
        if (/^\s+$/.test(tok)) return tok;
        const clean = tok.toLowerCase().replace(/[^a-z]/g, "");
        const isFeat = allFeatured.has(clean);
        if (state.maskMode === "blind") {
          return `<span class="mask-hidden-word" onclick="this.classList.toggle('peeked')">${escapeHtml(tok)}</span>`;
        }
        if (state.maskMode === "hideWords" && isFeat) {
          return `<span class="mask-hidden-word" onclick="this.classList.toggle('peeked');speakText('${clean}')">${escapeHtml(tok)}</span>`;
        }
        if (isFeat) {
          return `<span class="word-token featured" onclick="selectStoryWord('${clean}')">${escapeHtml(tok)}</span>`;
        }
        return escapeHtml(tok);
      }).join("");

      const showCn = (state.passageTab === "bilingual" || state.passageTab === "cn") && state.maskMode !== "hideCn" && state.maskMode !== "blind";
      return `
        <div style="margin-bottom:12px;">
          ${state.passageTab !== "cn" ? `<div>${enHtml}</div>` : ""}
          ${showCn ? `<div style="font-size:13.5px;color:var(--text-muted);">${p.sentenceCn}</div>` : ""}
        </div>
      `;
    }).join("");
  };

  return `
    <section class="card passage-section">
      <div class="section-head">
        <div>
          <h2 class="section-title">整篇故事精读 & 四档语境遮罩</h2>
          <p style="font-size:12.5px;color:var(--text-muted);">支持一键盲听/遮挡重点词自测；「挖空默写」答错自动加入错词本</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <div class="mode-switch">
            ${[
              ["bilingual", "中英双语"],
              ["en", "仅英文"],
              ["cn", "仅中文"],
              ["cloze", "挖空默写"]
            ].map(([k, lb]) => `<button class="mode-tab ${state.passageTab === k ? 'active' : ''}" onclick="setPassageTab('${k}')">${lb}</button>`).join("")}
          </div>
          <select class="select-field" style="padding:6px 10px;font-size:12.5px;" onchange="setMaskMode(this.value)">
            <option value="all" ${state.maskMode === 'all' ? 'selected' : ''}>遮罩：全显模式</option>
            <option value="hideCn" ${state.maskMode === 'hideCn' ? 'selected' : ''}>遮罩：隐藏中文</option>
            <option value="hideWords" ${state.maskMode === 'hideWords' ? 'selected' : ''}>遮罩：遮住重点词(点击偷看)</option>
            <option value="blind" ${state.maskMode === 'blind' ? 'selected' : ''}>遮罩：全文盲听模式</option>
          </select>
          <button class="btn btn-sm btn-primary" onclick="speakFullStory()"><svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg> 整篇连读</button>
        </div>
      </div>

      <div class="passage-text">${renderEnBlock()}</div>
    </section>
  `;
}

function setPassageTab(tab) {
  state.passageTab = tab;
  render();
}

function setMaskMode(mode) {
  state.maskMode = mode;
  render();
}

function speakFullStory() {
  const rich = getRichLesson(state.activeLessonId);
  if (!rich) return;
  const text = rich.pages.map(p => p.sentenceEn).join(" ");
  speakText(text);
  showToast("正在播放整篇故事音频...");
}

function checkClozeInput(el) {
  const ans = el.dataset.ans.toLowerCase();
  const val = el.value.trim().toLowerCase();
  el.classList.remove("correct", "wrong");
  if (!val) return;
  if (val === ans) {
    el.classList.add("correct");
    speakText(ans);
    addPoints(1, `拼写正确：${ans}`);
  } else if (val.length >= ans.length) {
    el.classList.add("wrong");
    if (!state.wrongWords.includes(ans)) {
      state.wrongWords.push(ans);
      saveState();
      showToast(`已将 ${ans} 自动收录进错词本`);
    }
  }
}

/* ===== Lesson Vocab Table & 5 Practice Modes ===== */
function renderLessonVocabSection(lesson, isRich) {
  return `
    <section class="card vocab-section">
      <div class="section-head">
        <div>
          <h2 class="section-title">本课重点实词表（共 ${lesson.wordCount} 词 · 0 注水）</h2>
          <p style="font-size:12.5px;color:var(--text-muted);">5 大交互巩固玩法：独家同义替换连连看 + 中英速配 + 20秒翻牌 + 原地听写 + 磨耳朵随身听</p>
        </div>
      </div>

      <div class="practice-bar">
        <button class="btn btn-primary" onclick="openModal('paraphraseModal')"><svg class="ui-ico" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg> 同义替换连连看 <span style="opacity:0.85;font-size:12px;">+3分</span></button>
        <button class="btn btn-outline" onclick="openModal('cnEnMatchModal')">中英速配 <span style="color:var(--primary);font-size:12px;">+2分</span></button>
        <button class="btn btn-outline" onclick="openModal('flipMemoryModal')">20秒记忆翻牌 <span style="color:var(--primary);font-size:12px;">+2分</span></button>
        <button class="btn ${state.dictationInline ? 'btn-primary' : 'btn-outline'}" onclick="toggleInlineDictation()">
          ${state.dictationInline ? '结束表格默写' : '表格原地听写 +2分'}
        </button>
        <button class="btn btn-soft" onclick="startAudioDock(${lesson.lesson}, 'shadow')"><svg class="ui-ico" viewBox="0 0 24 24"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg> 3秒跟读</button>
        <button class="btn btn-soft" onclick="startAudioDock(${lesson.lesson}, 'dictate')"><svg class="ui-ico" viewBox="0 0 24 24"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg> 6秒听写</button>
      </div>

      <div class="vocab-table-wrap">
        <table class="vocab-table">
          <thead>
            <tr>
              <th style="width:52px;">#</th>
              <th>英文词条</th>
              <th>中文释义</th>
              <th>Band / AWL</th>
              <th>四科标签</th>
              <th style="width:120px;">操作</th>
            </tr>
          </thead>
          <tbody>
            ${lesson.words.map((row, idx) => {
              const w = row[1], m = row[2], band = row[3], awl = row[4] === 1, skills = row[5].split("|").filter(Boolean);
              const inWrong = state.wrongWords.includes(w);
              return `
                <tr>
                  <td style="color:var(--text-faint);font-weight:700;">${idx + 1}</td>
                  <td>
                    ${state.dictationInline
                      ? `<input class="dict-input" data-ans="${escapeHtml(w)}" placeholder="听音拼写..." oninput="checkTableDict(this)" />`
                      : `<strong style="font-size:15px;">${escapeHtml(w)}</strong>`}
                  </td>
                  <td>${escapeHtml(m)}</td>
                  <td>
                    <span class="chip amber">${band}</span>
                    ${awl ? '<span class="chip purple" style="margin-left:4px;">AWL</span>' : ''}
                  </td>
                  <td>${skills.map(s => `<span class="chip blue" style="margin-right:4px;">${s}</span>`).join("")}</td>
                  <td>
                    <button class="btn btn-sm btn-soft" onclick="speakText('${w.replace(/'/g, "")}')" aria-label="发音"><svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                    <button class="btn btn-sm ${inWrong ? 'btn-soft' : 'btn-outline'}" onclick="toggleWrongWord('${w.replace(/'/g, "")}')">${inWrong ? '已入错词' : '＋错词'}</button>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function toggleInlineDictation() {
  state.dictationInline = !state.dictationInline;
  render();
}

function checkTableDict(el) {
  const ans = el.dataset.ans.toLowerCase();
  const val = el.value.trim().toLowerCase();
  el.classList.remove("ok", "err");
  if (!val) return;
  if (val === ans) {
    el.classList.add("ok");
    speakText(ans);
  } else if (val.length >= ans.length) {
    el.classList.add("err");
    if (!state.wrongWords.includes(ans)) {
      state.wrongWords.push(ans);
      saveState();
    }
  }
}

function toggleWrongWord(word) {
  const idx = state.wrongWords.indexOf(word);
  if (idx >= 0) {
    state.wrongWords.splice(idx, 1);
    showToast(`已从错词本移出：${word}`);
  } else {
    state.wrongWords.push(word);
    showToast(`已加入错词本：${word}`);
  }
  saveState();
  render();
}

function toggleFavorite(word) {
  const idx = state.favorites.indexOf(word);
  if (idx >= 0) state.favorites.splice(idx, 1);
  else state.favorites.push(word);
  saveState();
  render();
}

/* =========================================================
   VIEW 5: Full 7,000-Word Searchable Explorer ("7000实词全库")
   ========================================================= */
function renderWordbankView() {
  const themes = Object.keys(window.IELTS7000_STATS.themeCounts);
  const q = state.wordbankQuery.trim().toLowerCase();
  const allRows = [];
  for (const l of window.IELTS7000_LESSONS) {
    for (const w of l.words) {
      if (state.wordbankTheme !== "ALL" && w[7] !== state.wordbankTheme) continue;
      if (state.wordbankBand !== "ALL" && w[3] !== state.wordbankBand) continue;
      if (state.wordbankAwlOnly && w[4] !== 1) continue;
      if (q && !w[1].toLowerCase().includes(q) && !w[2].toLowerCase().includes(q)) continue;
      allRows.push({ lesson: l.lesson, lessonTitle: l.titleCn, row: w });
    }
  }
  const perPage = 40;
  const totalPages = Math.max(1, Math.ceil(allRows.length / perPage));
  const curPage = Math.min(state.wordbankPage, totalPages);
  const slice = allRows.slice((curPage - 1) * perPage, curPage * perPage);

  return `
    <div class="section-head">
      <div>
        <h1 class="section-title" style="font-size:23px;">雅思真 7,000 词全库检索引擎</h1>
        <p style="font-size:13px;color:var(--text-muted);">实时检索 Route D 全部 7,000 去重实词 · 按 22 场景 / Band 分级 / AWL 学术词筛选</p>
      </div>
      <span class="chip green">当前命中：${allRows.length.toLocaleString()} / 7,000 词</span>
    </div>

    <div class="card" style="padding:18px;">
      <div class="filter-bar">
        <input id="wbSearchInput" class="input-field" placeholder="搜索英文或中文释义（如 erode / 气候）..." value="${escapeHtml(state.wordbankQuery)}" oninput="updateWbFilter('wordbankQuery', this.value)" />
        <select class="select-field" onchange="updateWbFilter('wordbankTheme', this.value)">
          <option value="ALL">全部 22 大场景</option>
          ${themes.map(th => `<option value="${th}" ${state.wordbankTheme === th ? 'selected' : ''}>${th} (${window.IELTS7000_STATS.themeCounts[th]})</option>`).join("")}
        </select>
        <select class="select-field" onchange="updateWbFilter('wordbankBand', this.value)">
          <option value="ALL">全部 Band 分级</option>
          <option value="Band 6.5" ${state.wordbankBand === 'Band 6.5' ? 'selected' : ''}>Band 6.5</option>
          <option value="Band 7.0" ${state.wordbankBand === 'Band 7.0' ? 'selected' : ''}>Band 7.0</option>
          <option value="Band 7.5+" ${state.wordbankBand === 'Band 7.5+' ? 'selected' : ''}>Band 7.5+</option>
        </select>
        <button class="btn btn-sm ${state.wordbankAwlOnly ? 'btn-primary' : 'btn-outline'}" onclick="updateWbFilter('wordbankAwlOnly', ${!state.wordbankAwlOnly})">
          仅看 AWL 学术词 (1,363)
        </button>
      </div>

      <div class="vocab-table-wrap">
        <table class="vocab-table">
          <thead>
            <tr>
              <th>序号</th>
              <th>英文</th>
              <th>中文释义</th>
              <th>所属课次 / 场景</th>
              <th>分级 / 来源</th>
              <th>发音</th>
            </tr>
          </thead>
          <tbody>
            ${slice.map(({ lesson, lessonTitle, row }) => `
              <tr>
                <td style="color:var(--text-faint);">#${row[0]}</td>
                <td><strong>${escapeHtml(row[1])}</strong></td>
                <td>${escapeHtml(row[2])}</td>
                <td><button class="chip" onclick="openLesson(${lesson})">第${lesson}课 · ${row[7]}</button></td>
                <td>
                  <span class="chip amber">${row[3]}</span>
                  ${row[4] === 1 ? '<span class="chip purple" style="margin-left:4px;">AWL</span>' : ''}
                  <span class="chip" style="margin-left:4px;">${row[6]}</span>
                </td>
                <td><button class="btn btn-sm btn-soft" onclick="speakText('${row[1].replace(/'/g, "")}')" aria-label="发音"><svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;">
        <span style="font-size:13px;color:var(--text-muted);">第 ${curPage} / ${totalPages} 页</span>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-sm btn-outline" ${curPage <= 1 ? 'disabled' : ''} onclick="setWbPage(${curPage - 1})">上一页</button>
          <button class="btn btn-sm btn-primary" ${curPage >= totalPages ? 'disabled' : ''} onclick="setWbPage(${curPage + 1})">下一页</button>
        </div>
      </div>
    </div>
  `;
}

function updateWbFilter(key, val) {
  state[key] = val;
  state.wordbankPage = 1;
  render();
  if (key === "wordbankQuery") {
    const inp = document.getElementById("wbSearchInput");
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  }
}

function setWbPage(p) {
  state.wordbankPage = p;
  render();
}

/* =========================================================
   VIEW 6: Wrong-Words & Favorites Notebook
   ========================================================= */
function renderWrongWordsView() {
  const findWordInfo = w => {
    const rich = lookupLexiconAny(w);
    if (rich) return { meaning: rich.contextMeaning, band: rich.band, para: rich.paraphrases.join(" / ") };
    for (const l of window.IELTS7000_LESSONS) {
      const hit = l.words.find(x => x[1].toLowerCase() === w.toLowerCase());
      if (hit) return { meaning: hit[2], band: hit[3], para: `第 ${l.lesson} 课 · ${hit[7]}` };
    }
    return { meaning: "核心词汇", band: "Band 7.0", para: "" };
  };

  return `
    <div class="section-head">
      <div>
        <h1 class="section-title" style="font-size:23px;">错词与星标收藏本</h1>
        <p style="font-size:13px;color:var(--text-muted);">挖空默写与听写答错的词会自动沉淀于此，一键反复斩词</p>
      </div>
      <button class="btn btn-primary" onclick="openModal('paraphraseModal')"><svg class="ui-ico" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg> 错词同义替换突击</button>
    </div>

    <div class="dash-grid">
      <div class="card" style="padding:20px;">
        <h2 class="section-title" style="margin-bottom:14px;">错词消灭区 (${state.wrongWords.length})</h2>
        ${state.wrongWords.length ? state.wrongWords.map(w => {
          const info = findWordInfo(w);
          return `
            <div class="syllabus-row" style="margin-bottom:8px;">
              <div>
                <div style="font-weight:800;font-size:15px;">${w} <span class="chip amber" style="margin-left:6px;">${info.band}</span></div>
                <div style="font-size:12.5px;color:var(--text-muted);">${info.meaning}</div>
                ${info.para ? `<div style="font-size:11.5px;color:var(--purple);margin-top:2px;">同义/出处：${info.para}</div>` : ''}
              </div>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-sm btn-soft" onclick="speakText('${w}')" aria-label="发音"><svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
                <button class="btn btn-sm btn-outline" onclick="toggleWrongWord('${w}')">已掌握</button>
              </div>
            </div>
          `;
        }).join("") : '<p style="color:var(--text-muted);">太棒了！当前错词本已清空。</p>'}
      </div>

      <div class="card" style="padding:20px;">
        <h2 class="section-title" style="margin-bottom:14px;">写作/口语星标收藏 (${state.favorites.length})</h2>
        ${state.favorites.map(w => {
          const info = findWordInfo(w);
          return `
            <div class="syllabus-row" style="margin-bottom:8px;">
              <div>
                <div style="font-weight:800;">${w}</div>
                <div style="font-size:12.5px;color:var(--text-muted);">${info.meaning}</div>
              </div>
              <button class="btn btn-sm btn-soft" onclick="speakText('${w}')" aria-label="发音"><svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg></button>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

/* =========================================================
   VIEW 7: Milo Explorer Gallery ("小栗探险图鉴")
   ========================================================= */
function renderGalleryView() {
  const cards = [
    { title: "星野启程 · 望远镜观测员", desc: "完成注册与第 1 课试看解锁", img: "assets/cover_hero.jpg", unlocked: true },
    { title: "峡谷地质学家 · 花岗岩徽章", desc: "完成第 1 课《峡谷初探》精读", img: "assets/lesson1_scene1.jpg", unlocked: true },
    { title: "暮色气象官 · 湿地风向标", desc: "连续打卡 5 天解锁", img: "assets/lesson1_scene3.jpg", unlocked: true },
    { title: "学院荣誉学者", desc: "解锁第 2 章全部 10 课获得", img: "assets/cover_hero.jpg", unlocked: false },
    { title: "同义替换大师 · Band 7.5+", desc: "同义替换连连看累计满星 5 次", img: "assets/lesson1_scene1.jpg", unlocked: false },
    { title: "60 天环游大满贯", desc: "集齐全部 7,000 实词终极勋章", img: "assets/lesson1_scene3.jpg", unlocked: false }
  ];

  return `
    <div class="section-head">
      <div>
        <h1 class="section-title" style="font-size:23px;">小栗探险图鉴（原创 IP 成长收集）</h1>
        <p style="font-size:13px;color:var(--text-muted);">每学完一章解锁专属绘本插画与探险徽章，支持高清下载作小红书打卡图</p>
      </div>
      <span class="chip green">已点亮 3 / 6 枚图鉴</span>
    </div>

    <div class="gallery-grid">
      ${cards.map(c => `
        <div class="card gallery-card">
          <img src="${c.img}" alt="${c.title}" style="${c.unlocked ? '' : 'filter:grayscale(1) opacity(0.55);'}" />
          <div class="gallery-card-body">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:14.5px;">${c.title}</strong>
              <span class="chip ${c.unlocked ? 'green' : ''}">${c.unlocked ? '已解锁' : '未解锁'}</span>
            </div>
            <p style="font-size:12.5px;color:var(--text-muted);margin-top:4px;">${c.desc}</p>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

/* =========================================================
   VIEW 8: Check-in Calendar & Leaderboard ("打卡与排行榜")
   ========================================================= */
function renderCheckinView() {
  const leaders = [
    { rank: 1, name: "Luna_冲7.5", days: 42, pts: 1840 },
    { rank: 2, name: "烤鸭阿陈", days: 38, pts: 1620 },
    { rank: 3, name: "Momo在曼城", days: 31, pts: 1390 },
    { rank: 4, name: "学员 (你)", days: state.streak, pts: state.points, me: true },
    { rank: 5, name: "Serein_IELTS", days: 4, pts: 112 }
  ];

  return `
    <div class="dash-grid">
      <div class="card" style="padding:22px;">
        <div class="section-head">
          <div>
            <h2 class="section-title">60 天雅思 7000 词打卡墙</h2>
            <p style="font-size:12.5px;color:var(--text-muted);">每天 1 篇漫画精读（约 18 分钟），60 天轻松吃透全部 7,000 实词</p>
          </div>
          <button class="btn btn-primary" onclick="doTodayCheckin()">今日打卡 (+10分)</button>
        </div>
        <div class="calendar-grid">
          ${Array.from({ length: 60 }, (_, i) => {
            const d = i + 1;
            const checked = state.checkedDays.includes(d);
            return `<div class="cal-day ${checked ? 'checked' : ''}">D${d}</div>`;
          }).join("")}
        </div>
      </div>

      <div class="card" style="padding:22px;">
        <h2 class="section-title" style="margin-bottom:14px;">本周学习排行榜</h2>
        ${leaders.map(u => `
          <div class="syllabus-row" style="margin-bottom:8px;${u.me ? 'border-color:var(--primary);background:var(--primary-soft);' : ''}">
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="chip ${u.rank <= 3 ? 'amber' : ''}">#${u.rank}</span>
              <strong>${u.name}</strong>
            </div>
            <div style="font-size:12.5px;color:var(--text-muted);">连续 ${u.days} 天 · <strong style="color:var(--primary);">${u.pts} 分</strong></div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function doTodayCheckin() {
  const nextDay = Math.min(60, state.checkedDays.length + 1);
  if (!state.checkedDays.includes(nextDay)) {
    state.checkedDays.push(nextDay);
    state.streak += 1;
    addPoints(10, `第 ${nextDay} 天打卡成功！`);
    render();
  }
}

/* =========================================================
   MODALS: Paraphrase Match, CN-EN Match, 20s Flip Memory, XHS Redeem, Poster
   ========================================================= */
let modalGame = null;

function openModal(type) {
  const overlay = document.getElementById("modalOverlay");
  const card = document.getElementById("modalCard");
  overlay.classList.remove("hidden");

  if (type === "xhsModal") {
    card.innerHTML = `
      <div class="modal-head">
        <h3>小红书订单号一键解锁永久课程</h3>
        <button class="dock-close" onclick="closeModal()" aria-label="关闭"><svg class="ui-ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
      </div>
      <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:14px;">已在小红书店铺购买《雅思7000词》的同学，输入订单号即可立即解锁全部 60 课高清绘本、全库音频与艾宾浩斯同步。</p>
      <div style="display:flex;gap:10px;">
        <input id="xhsOrderInput" class="input-field" style="flex:1;" placeholder="请输入小红书订单号（测试可直接输入 QZ7000）" />
        <button class="btn btn-primary" onclick="redeemXhsOrder()">立即验证解锁</button>
      </div>
    `;
  } else if (type === "posterModal") {
    const rich = getRichLesson(state.activeLessonId) || window.IELTS7000_LESSON1_RICH;
    const p = rich.pages[state.storyPageIdx] || rich.pages[0];
    const pSrc = resolveImageSrc(p.image);
    card.innerHTML = `
      <div class="modal-head">
        <h3> 一键生成小红书打卡海报（无遮挡精排版）</h3>
        <button class="dock-close" onclick="closeModal()" aria-label="关闭"><svg class="ui-ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
      </div>
      <div style="border-radius:16px;overflow:hidden;border:1px solid var(--border);background:var(--bg);padding:16px;">
        ${pSrc ? `<img src="${pSrc}" style="width:100%;border-radius:12px;display:block;margin-bottom:12px;" />` : `<div style="padding:28px;border:2px dashed var(--border-strong);border-radius:12px;text-align:center;color:var(--text-muted);margin-bottom:12px;">待放入插画：<code>${p.image}</code></div>`}
        <div style="font-weight:800;font-size:16px;margin-bottom:4px;">雅思 7000 · 第${rich.lessonId}课 ${p.sceneTitle}</div>
        <div style="font-size:13.5px;font-weight:600;margin-bottom:4px;">${p.sentenceEn}</div>
        <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px;">${p.sentenceCn}</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${p.featuredWords.map(w => `<span class="chip green">${escapeHtml(w)}</span>`).join("")}
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px;">
        <button class="btn btn-outline" onclick="closeModal()">关闭</button>
        <button class="btn btn-primary" onclick="showToast('打卡海报已保存！发小红书带 #雅思7000 可领积分');closeModal();">⬇ 保存高清打卡图</button>
      </div>
    `;
  } else if (type === "paraphraseModal") {
    initMatchGame("paraphrase");
  } else if (type === "cnEnMatchModal") {
    initMatchGame("cnen");
  } else if (type === "flipMemoryModal") {
    initFlipMemoryGame();
  }
}

function closeModal() {
  if (modalGame && modalGame.timer) clearInterval(modalGame.timer);
  document.getElementById("modalOverlay").classList.add("hidden");
}

function handleModalOverlayClick(e) {
  if (e.target.id === "modalOverlay") closeModal();
}

function redeemXhsOrder() {
  const val = (document.getElementById("xhsOrderInput").value || "").trim();
  if (val.length < 4) {
    showToast("请输入有效的订单号（体验可输入 QZ7000）");
    return;
  }
  state.unlockedFull = true;
  addPoints(20, "订单验证成功！已解锁完整体验权限");
  closeModal();
  render();
}

/* ---- Interactive Match Game (Paraphrase & CN-EN) ---- */
function initMatchGame(kind) {
  let pairs = [];
  if (kind === "paraphrase") {
    const rich = getRichLesson(state.activeLessonId) || window.IELTS7000_LESSON1_RICH;
    pairs = (rich.paraphrasePairs || window.IELTS7000_LESSON1_RICH.paraphrasePairs).slice(0, 8).map((p, i) => ({
      id: i, left: p.core, right: `${p.target} (${p.hint})`
    }));
  } else {
    const lesson = getLesson(state.activeLessonId);
    const srcWords = (lesson.words && lesson.words.length ? lesson.words : getLesson(1).words);
    pairs = srcWords.slice(0, 8).map((w, i) => ({
      id: i, left: w[1], right: w[2].slice(0, 18)
    }));
  }
  const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);
  modalGame = {
    kind,
    leftItems: shuffle(pairs.map(p => ({ id: p.id, text: p.left }))),
    rightItems: shuffle(pairs.map(p => ({ id: p.id, text: p.right }))),
    selLeft: null,
    selRight: null,
    matched: new Set(),
    attempts: 0
  };
  renderMatchGame();
}

function renderMatchGame() {
  const card = document.getElementById("modalCard");
  const isPara = modalGame.kind === "paraphrase";
  const done = modalGame.matched.size === modalGame.leftItems.length;

  card.innerHTML = `
    <div class="modal-head">
      <div>
        <h3>${isPara ? '雅思真题同义替换连连看（独家创新）' : '中英速配练习'}</h3>
        <p style="font-size:12.5px;color:var(--text-muted);">${isPara ? '把左侧核心词与右侧剑雅高频同义替换词配对！' : '把左侧英文与右侧中文释义快速配对！'} 已匹配 ${modalGame.matched.size}/${modalGame.leftItems.length} · 尝试 ${modalGame.attempts} 次</p>
      </div>
      <button class="dock-close" onclick="closeModal()" aria-label="关闭"><svg class="ui-ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>

    ${done ? `
      <div style="text-align:center;padding:30px 10px;">
        <div style="font-size:15px;font-weight:800;color:var(--primary);letter-spacing:0.08em;">COMPLETE</div>
        <h3 style="margin:10px 0 6px;">太强了！全部配对完成！</h3>
        <p style="color:var(--text-muted);margin-bottom:18px;">累计尝试 ${modalGame.attempts} 次，已自动发放探险积分。</p>
        <button class="btn btn-primary" onclick="initMatchGame('${modalGame.kind}')">再来一局</button>
        <button class="btn btn-outline" style="margin-left:8px;" onclick="closeModal()">返回学习</button>
      </div>
    ` : `
      <div class="match-grid">
        <div class="match-col">
          ${modalGame.leftItems.map(it => `
            <button class="match-item ${modalGame.matched.has(it.id) ? 'matched' : ''} ${modalGame.selLeft === it.id ? 'selected' : ''}"
                    onclick="pickMatch('left', ${it.id}, '${escapeHtml(it.text)}')">
              <svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg> ${escapeHtml(it.text)}
            </button>
          `).join("")}
        </div>
        <div class="match-col">
          ${modalGame.rightItems.map(it => `
            <button class="match-item ${modalGame.matched.has(it.id) ? 'matched' : ''} ${modalGame.selRight === it.id ? 'selected' : ''}"
                    onclick="pickMatch('right', ${it.id}, '')">
              ${escapeHtml(it.text)}
            </button>
          `).join("")}
        </div>
      </div>
    `}
  `;
}

function pickMatch(side, id, speakWord) {
  if (speakWord) speakText(speakWord);
  if (side === "left") modalGame.selLeft = id;
  else modalGame.selRight = id;

  if (modalGame.selLeft !== null && modalGame.selRight !== null) {
    modalGame.attempts += 1;
    if (modalGame.selLeft === modalGame.selRight) {
      modalGame.matched.add(modalGame.selLeft);
      modalGame.selLeft = null;
      modalGame.selRight = null;
      if (modalGame.matched.size === modalGame.leftItems.length) {
        addPoints(modalGame.kind === "paraphrase" ? 3 : 2, "配对通关");
      }
    } else {
      showToast("配对不对哦，再试一次！");
      modalGame.selLeft = null;
      modalGame.selRight = null;
    }
  }
  renderMatchGame();
}

/* ---- 20-Second Memory Flip Game ---- */
function initFlipMemoryGame() {
  const rich = getRichLesson(state.activeLessonId) || window.IELTS7000_LESSON1_RICH;
  const pairs = (rich.paraphrasePairs || window.IELTS7000_LESSON1_RICH.paraphrasePairs).slice(0, 6);
  const tiles = [];
  pairs.forEach((p, idx) => {
    tiles.push({ pairId: idx, text: p.core, lang: "en" });
    tiles.push({ pairId: idx, text: p.hint, lang: "cn" });
  });
  tiles.sort(() => Math.random() - 0.5);
  modalGame = {
    tiles,
    previewSec: 8,
    flipped: [],
    donePairs: new Set(),
    steps: 0,
    timer: null
  };
  modalGame.timer = setInterval(() => {
    modalGame.previewSec -= 1;
    if (modalGame.previewSec <= 0) {
      clearInterval(modalGame.timer);
      modalGame.previewSec = 0;
    }
    renderFlipMemoryGame();
  }, 1000);
  renderFlipMemoryGame();
}

function renderFlipMemoryGame() {
  const card = document.getElementById("modalCard");
  const isPreview = modalGame.previewSec > 0;
  const completed = modalGame.donePairs.size === 6;

  card.innerHTML = `
    <div class="modal-head">
      <div>
        <h3>记忆翻牌配对（视觉瞬时记忆训练）</h3>
        <p style="font-size:12.5px;color:var(--text-muted);">
          ${isPreview ? `记忆倒计时：<strong>${modalGame.previewSec} 秒</strong>（记住位置！）` : `已配对 ${modalGame.donePairs.size}/6 · 步数 ${modalGame.steps}`}
        </p>
      </div>
      <button class="dock-close" onclick="closeModal()" aria-label="关闭"><svg class="ui-ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>

    ${completed ? `
      <div style="text-align:center;padding:28px 10px;">
        <div style="font-size:15px;font-weight:800;color:var(--primary);letter-spacing:0.08em;">COMPLETE</div>
        <h3 style="margin:8px 0;">挑战成功！仅用 ${modalGame.steps} 步</h3>
        <button class="btn btn-primary" onclick="initFlipMemoryGame()">再玩一局</button>
      </div>
    ` : `
      <div class="flip-grid">
        ${modalGame.tiles.map((t, i) => {
          const isDone = modalGame.donePairs.has(t.pairId);
          const isRev = isPreview || modalGame.flipped.includes(i);
          return `
            <button class="flip-tile ${isDone ? 'done' : (isRev ? 'revealed' : '')}" onclick="clickFlipTile(${i})">
              ${isRev || isDone ? escapeHtml(t.text) : '词'}
            </button>
          `;
        }).join("")}
      </div>
    `}
  `;
}

function clickFlipTile(idx) {
  if (modalGame.previewSec > 0 || modalGame.flipped.includes(idx) || modalGame.flipped.length >= 2) return;
  const tile = modalGame.tiles[idx];
  if (modalGame.donePairs.has(tile.pairId)) return;
  if (tile.lang === "en") speakText(tile.text);
  modalGame.flipped.push(idx);
  renderFlipMemoryGame();

  if (modalGame.flipped.length === 2) {
    modalGame.steps += 1;
    const [a, b] = modalGame.flipped;
    if (modalGame.tiles[a].pairId === modalGame.tiles[b].pairId) {
      modalGame.donePairs.add(modalGame.tiles[a].pairId);
      modalGame.flipped = [];
      if (modalGame.donePairs.size === 6) addPoints(2, "记忆翻牌通关");
      renderFlipMemoryGame();
    } else {
      setTimeout(() => {
        modalGame.flipped = [];
        renderFlipMemoryGame();
      }, 650);
    }
  }
}

/* =========================================================
   VIEW 9: Plug-and-Play Art Slot & Prompt Manager ("配图槽位与分镜")
   ========================================================= */
function renderAssetsView() {
  const list = window.IELTS7000_IMAGE_MANIFEST || [];
  const total = list.length;
  const isSlotReady = s => s.status === "ready" || !!userImageOverrides[s.file];
  const readyCount = list.filter(isSlotReady).length;
  const pendingCount = total - readyCount;
  const filtered = list.filter(s => {
    if (state.assetFilter === "ready") return isSlotReady(s);
    if (state.assetFilter === "pending") return !isSlotReady(s);
    return true;
  });
  const escJs = s => String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'");

  return `
    <div class="section-head">
      <div>
        <h1 class="section-title" style="font-size:23px;"> 第一章配图槽位与分镜控制台（放图即生效）</h1>
        <p style="font-size:13px;color:var(--text-muted);">第 1–10 课故事、锁定释义、同义替换与热区坐标已全部完工；将无字插画按文件名放入 <code>assets/</code> 或直接在此选择本地图即可预览。</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-sm ${state.assetFilter === 'all' ? 'btn-primary' : 'btn-outline'}" onclick="setAssetFilter('all')">全部 (${total})</button>
        <button class="btn btn-sm ${state.assetFilter === 'pending' ? 'btn-primary' : 'btn-outline'}" onclick="setAssetFilter('pending')">待补图 (${pendingCount})</button>
        <button class="btn btn-sm ${state.assetFilter === 'ready' ? 'btn-primary' : 'btn-outline'}" onclick="setAssetFilter('ready')">已就绪 (${readyCount})</button>
        <button class="btn btn-sm btn-soft" onclick="downloadManifestJson()"><svg class="ui-ico" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> 下载 JSON 清单</button>
      </div>
    </div>

    <div class="card" style="padding:14px 18px;margin-bottom:18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
      <div style="font-size:13px;">
        <strong>已就绪进度：${readyCount} / ${total} 张</strong>
        <span style="color:var(--text-muted);margin-left:8px;">完整分镜文档见根目录 <code>配图规范与分镜脚本_第一章_1至10课.md</code></span>
      </div>
      <div style="width:220px;height:10px;border-radius:99px;background:var(--bg-subtle);overflow:hidden;">
        <div style="width:${Math.round(readyCount/total*100)}%;height:100%;background:var(--primary);border-radius:99px;"></div>
      </div>
    </div>

    <div class="asset-grid">
      ${filtered.map(s => {
        const src = resolveImageSrc(s.file);
        const ready = isSlotReady(s);
        return `
          <div class="card asset-card">
            <div class="asset-thumb">
              ${src ? `<img src="${src}" alt="${escapeHtml(s.title)}" />` : `
                <div style="margin-bottom:8px;color:var(--primary);"><svg class="ui-ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg></div>
                <div style="font-weight:800;font-size:13px;">${escapeHtml(s.file)}</div>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">比例 ${s.ratio} · 无字纯绘本</div>
              `}
            </div>
            <div class="asset-card-body">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
                <strong style="font-size:14px;">${escapeHtml(s.title)}</strong>
                <span class="chip ${ready ? 'green' : (s.status === 'placeholder' ? 'amber' : 'purple')}" style="flex-shrink:0;">
                  ${ready ? (userImageOverrides[s.file] ? '预览已加载' : '已就绪') : (s.status === 'placeholder' ? '建议替换' : '待配图')}
                </span>
              </div>
              <div style="font-size:12px;color:var(--text-muted);">${escapeHtml(s.cnBrief)}</div>
              <div class="asset-prompt-box">${escapeHtml(s.prompt)}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto;">
                <button class="btn btn-sm btn-primary" onclick="copySlotPrompt('${escJs(s.file)}')"><svg class="ui-ico" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> 复制提示词</button>
                <label class="btn btn-sm btn-outline" style="cursor:pointer;">
                  <svg class="ui-ico" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg> 本地预览
                  <input type="file" accept="image/*" style="display:none;" onchange="handleLocalImageUpload('${escJs(s.file)}', this)" />
                </label>
                ${s.lesson > 0 ? `<button class="btn btn-sm btn-soft" onclick="openLesson(${s.lesson})">去第${s.lesson}课 →</button>` : ''}
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function setAssetFilter(f) {
  state.assetFilter = f;
  render();
}

function copySlotPrompt(filePath) {
  const slot = getManifestSlot(filePath);
  if (!slot) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(slot.prompt).then(() => showToast(`已复制英文提示词：${filePath}`)).catch(() => showToast("请手动选中提示词复制"));
  } else {
    showToast("请手动选中提示词复制");
  }
}

function handleLocalImageUpload(filePath, inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;
  if (userImageOverrides[filePath]) URL.revokeObjectURL(userImageOverrides[filePath]);
  userImageOverrides[filePath] = URL.createObjectURL(file);
  showToast(`已加载本地预览：${filePath}（记得稍后将原图放入 assets/ 永久生效）`);
  render();
}

function downloadManifestJson() {
  const blob = new Blob([JSON.stringify(window.IELTS7000_IMAGE_MANIFEST || [], null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "image_manifest_ch1.json";
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ===== Boot ===== */
window.addEventListener("DOMContentLoaded", () => {
  setTheme(state.theme);
  render();
});
