/* =========================================================
   雅思 7000 · 极简清晰双层架构（目录页 → 单课三板块）
   Zero Emojis · Zero Clutter · Pure Focus
   ========================================================= */

const STORAGE_KEY = "ielts7000_clean_v2";

const ICO = {
  back: '<svg class="ui-ico" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>',
  vol: '<svg class="ui-ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  play: '<svg class="ui-ico" viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
  pause: '<svg class="ui-ico" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  lock: '<svg class="ui-ico" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  search: '<svg class="ui-ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  mark: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  close: '<svg class="ui-ico" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  img: '<svg class="ui-ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>',
  head: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>',
  link: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  up: '<svg class="ui-ico" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>'
};

const DEFAULT_STATE = {
  theme: "mint",
  view: "directory", // 'directory' | 'lesson'
  activeChapter: 1,
  activeLessonId: 1,
  pageIdx: 0,
  selectedWord: "altitude",
  passageTab: "en", // 'en' | 'cn' | 'cloze'
  dictationInline: false,
  accent: "en-GB",
  speed: 1.0,
  completedLessons: [1],
  wrongWords: ["aggravate", "jeopardise", "deteriorate", "debris"]
};

let state = loadState();
const localImgOverrides = {};
let modalGame = null;

const audioState = {
  playing: false,
  mode: "shadow",
  queue: [],
  idx: 0,
  timer: null
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) } : structuredClone(DEFAULT_STATE);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
}

function escJs(s) {
  return String(s ?? "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

function showToast(msg) {
  const box = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function setTheme(t) {
  state.theme = t;
  document.documentElement.setAttribute("data-theme", t);
  saveState();
  render();
}

/* ===== Speech ===== */
function speakText(text, onEnd) {
  if (!("speechSynthesis" in window)) {
    if (onEnd) onEnd();
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = state.accent;
  u.rate = state.speed;
  const voices = window.speechSynthesis.getVoices();
  const pref = voices.find(v => v.lang === state.accent) || voices.find(v => v.lang.startsWith("en"));
  if (pref) u.voice = pref;
  u.onend = () => { if (onEnd) onEnd(); };
  u.onerror = () => { if (onEnd) onEnd(); };
  window.speechSynthesis.speak(u);
}

function toggleAccent() {
  state.accent = state.accent === "en-GB" ? "en-US" : "en-GB";
  saveState();
  render();
  showToast(state.accent === "en-GB" ? "已切换：英式发音 (UK)" : "已切换：美式发音 (US)");
}

function cycleSpeed() {
  const arr = [0.8, 1.0, 1.2];
  state.speed = arr[(arr.indexOf(state.speed) + 1) % arr.length];
  saveState();
  render();
}

/* ===== Audio Dock ===== */
function startAudioDock(lessonId, mode = "shadow") {
  const lesson = getLesson(lessonId);
  const words = lesson.words && lesson.words.length ? lesson.words : getLesson(1).words;
  audioState.queue = words.map(w => ({ word: w[1], meaning: w[2] }));
  audioState.idx = 0;
  audioState.mode = mode;
  audioState.playing = true;
  document.getElementById("audioDock").classList.remove("hidden");
  document.getElementById("audioModeSelect").value = mode;
  playAudioStep();
}

function playAudioStep() {
  clearTimeout(audioState.timer);
  const btn = document.getElementById("audioPlayPauseBtn");
  if (!audioState.playing || !audioState.queue.length) {
    if (btn) btn.innerHTML = ICO.play;
    return;
  }
  const it = audioState.queue[audioState.idx];
  document.getElementById("audioTitle").textContent = `${it.word} (${audioState.idx + 1}/${audioState.queue.length})`;
  document.getElementById("audioSub").textContent = audioState.mode === "dictate" ? "听写模式：6 秒后播下一词" : it.meaning;
  btn.innerHTML = ICO.pause;
  const gap = audioState.mode === "dictate" ? 6000 : audioState.mode === "shadow" ? 3000 : 1500;
  speakText(it.word, () => {
    if (!audioState.playing) return;
    audioState.timer = setTimeout(() => {
      if (!audioState.playing) return;
      audioState.idx = (audioState.idx + 1) % audioState.queue.length;
      playAudioStep();
    }, gap);
  });
}

function toggleAudioPlay() {
  audioState.playing = !audioState.playing;
  if (audioState.playing) playAudioStep();
  else {
    clearTimeout(audioState.timer);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    document.getElementById("audioPlayPauseBtn").innerHTML = ICO.play;
  }
}

function audioNext() {
  if (!audioState.queue.length) return;
  audioState.idx = (audioState.idx + 1) % audioState.queue.length;
  audioState.playing = true;
  playAudioStep();
}

function audioPrev() {
  if (!audioState.queue.length) return;
  audioState.idx = (audioState.idx - 1 + audioState.queue.length) % audioState.queue.length;
  audioState.playing = true;
  playAudioStep();
}

function updateAudioMode(m) {
  audioState.mode = m;
  if (audioState.playing) playAudioStep();
}

function closeAudioDock() {
  audioState.playing = false;
  clearTimeout(audioState.timer);
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.getElementById("audioDock").classList.add("hidden");
}

/* ===== Data Helpers ===== */
function getLesson(id) {
  return window.IELTS7000_LESSONS.find(l => l.lesson === id) || window.IELTS7000_LESSONS[0];
}

function getRichLesson(id) {
  if (id === 1 && window.IELTS7000_LESSON1_RICH) return window.IELTS7000_LESSON1_RICH;
  return null;
}

function resolveImg(path) {
  if (localImgOverrides[path]) return localImgOverrides[path];
  if (path === "assets/lesson1_scene1.jpg" || path === "assets/lesson1_scene2.jpg" || path === "assets/lesson1_scene3.jpg" || path === "assets/cover_hero.jpg") {
    return path;
  }
  return null;
}

function isLessonUnlocked(lesson) {
  return lesson.lesson === 1 || (lesson.words && lesson.words.length > 0);
}

function openDirectory() {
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
  state.activeLessonId = id;
  state.view = "lesson";
  state.pageIdx = 0;
  state.dictationInline = false;
  const rich = getRichLesson(id);
  state.selectedWord = rich ? rich.pages[0].featuredWords[0] : (lesson.words[0]?.[1] || "");
  hidePopover();
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ===== Render Router ===== */
function render() {
  const root = document.getElementById("appRoot");
  if (state.view === "lesson") root.innerHTML = renderLessonView();
  else root.innerHTML = renderDirectoryView();
}

/* =========================================================
   VIEW 1: Clean 2-Column Directory Page (Exact GreatGoose Clarity)
   ========================================================= */
function renderDirectoryView() {
  const chapters = [1, 2, 3, 4, 5, 6].map(n => {
    const items = window.IELTS7000_LESSONS.filter(l => l.chapter === n);
    return { num: n, name: items[0].chapterName, items };
  });
  const active = chapters.find(c => c.num === state.activeChapter) || chapters[0];
  const doneCnt = state.completedLessons.length;
  const pct = Math.round((doneCnt / 60) * 100);
  const backUrl = location.pathname.includes("/words/ielts-7000") ? "/words/study/learn/" : "#";

  return `
    <header class="topbar">
      <div class="topbar-left">
        ${backUrl !== "#" ? `<a class="back-link" href="${backUrl}">${ICO.back} 返回</a>` : ""}
        <div class="topbar-title">雅思 7000<span class="topbar-sub">60篇短文情景点读</span></div>
      </div>
      <div class="topbar-right">
        <button class="btn btn-sm btn-outline" onclick="openModal('searchModal')">${ICO.search} 查词</button>
        <button class="btn btn-sm btn-outline" onclick="openModal('wrongModal')">${ICO.mark} 错词本 (${state.wrongWords.length})</button>
        <div class="progress-pill">
          <span>${doneCnt}/60</span>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span>${pct}%</span>
        </div>
        <div class="theme-dots">
          <button class="theme-dot ${state.theme === 'mint' ? 'active' : ''}" data-t="mint" title="清雅薄荷" onclick="setTheme('mint')"></button>
          <button class="theme-dot ${state.theme === 'parchment' ? 'active' : ''}" data-t="parchment" title="纸书暖白" onclick="setTheme('parchment')"></button>
          <button class="theme-dot ${state.theme === 'dark' ? 'active' : ''}" data-t="dark" title="深夜护眼" onclick="setTheme('dark')"></button>
        </div>
      </div>
    </header>

    <main class="dir-wrap">
      <aside class="chapter-rail">
        <div class="rail-head">
          <span>课程目录</span>
          <span class="chip green">6 章</span>
        </div>
        ${chapters.map(ch => {
          const chDone = ch.items.filter(l => state.completedLessons.includes(l.lesson)).length;
          return `
            <button class="chapter-item ${ch.num === state.activeChapter ? 'active' : ''}" onclick="selectChapter(${ch.num})">
              <div class="chapter-num">${ch.num}</div>
              <div>
                <div class="chapter-title">第${['','一','二','三','四','五','六'][ch.num]}章：${ch.name}</div>
                <div class="chapter-sub">${chDone}/10 小节</div>
              </div>
            </button>
          `;
        }).join("")}
      </aside>

      <section>
        <div class="dir-main-head">
          <div class="dir-ch-badge">
            <div class="dir-ch-num">${active.num}</div>
            <div>
              <h1 class="dir-ch-name">第${['','一','二','三','四','五','六'][active.num]}章：${active.name}</h1>
              <div class="dir-ch-meta">10 个小节 · 涵盖 ${[...new Set(active.items.map(i => i.theme))].join(" / ")}</div>
            </div>
          </div>
          <span class="chip">${active.items.reduce((s, l) => s + l.wordCount, 0)} 实词</span>
        </div>

        <div class="lesson-grid">
          ${active.items.map(l => {
            const unlocked = isLessonUnlocked(l);
            const cover = l.lesson === 1 ? "assets/lesson1_scene1.jpg" : null;
            return `
              <button class="lesson-tile" onclick="openLesson(${l.lesson})">
                <div class="tile-cover ${unlocked ? '' : 'locked'}">
                  ${cover ? `<img src="${cover}" alt="${esc(l.titleCn)}" />` : `
                    <div class="tile-index">${String(l.lesson).padStart(2, "0")}</div>
                    <span class="tile-theme-tag">${esc(l.theme)}</span>
                  `}
                  ${l.lesson === 1
                    ? '<span class="tile-corner free">试看</span>'
                    : (unlocked ? '<span class="tile-corner free">可学</span>' : `<span class="tile-corner lock" aria-label="未解锁">${ICO.lock}</span>`)}
                </div>
                <div class="tile-body">
                  <div class="tile-title">${l.lesson}. ${esc(l.titleCn)}</div>
                  <div class="tile-meta">${esc(l.theme)} · ${l.wordCount} 词</div>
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
   VIEW 2: Focused Single-Lesson Page (3 Clean Sections)
   ========================================================= */
function renderLessonView() {
  const lesson = getLesson(state.activeLessonId);
  const rich = getRichLesson(lesson.lesson);

  return `
    <header class="topbar">
      <div class="topbar-left">
        <button class="back-link" onclick="openDirectory()">${ICO.back} 返回目录</button>
        <div class="topbar-title">第 ${lesson.lesson} 课 · ${esc(lesson.titleCn)}<span class="topbar-sub">${esc(lesson.titleEn)}</span></div>
      </div>
      <div class="topbar-right">
        <button class="btn btn-sm btn-outline" onclick="toggleAccent()">${state.accent === 'en-GB' ? 'UK 英音' : 'US 美音'}</button>
        <button class="btn btn-sm btn-outline" onclick="cycleSpeed()">${state.speed.toFixed(1)}x</button>
        ${rich ? `<button class="btn btn-sm btn-primary" onclick="speakFullStory()">${ICO.vol} 整段连读</button>` : `<button class="btn btn-sm btn-primary" onclick="startAudioDock(${lesson.lesson}, 'shadow')">${ICO.head} 朗读全部</button>`}
      </div>
    </header>

    <main class="lesson-wrap">
      ${rich ? renderReaderSection(rich) : renderSimpleLessonBanner(lesson)}
      ${rich ? renderPassageSection(rich) : ""}
      ${renderVocabSection(lesson, Boolean(rich))}
    </main>
  `;
}

function renderSimpleLessonBanner(lesson) {
  return `
    <section class="panel" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
      <div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
          <span class="chip green">${esc(lesson.theme)}</span>
          <span class="chip">${lesson.wordCount} 实词 · AWL ${lesson.awlCount} 词</span>
        </div>
        <div class="panel-title">第 ${lesson.lesson} 课 · ${esc(lesson.titleCn)}（图文绘本待配图，核心词表与练习已可用）</div>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-sm btn-primary" onclick="openModal('cnEnModal')">中英匹配</button>
        <button class="btn btn-sm btn-soft" onclick="startAudioDock(${lesson.lesson}, 'shadow')">${ICO.head} 跟读磨耳朵</button>
      </div>
    </section>
  `;
}

function renderReaderSection(rich) {
  const page = rich.pages[state.pageIdx] || rich.pages[0];
  const activeKey = page.featuredWords.includes(state.selectedWord) ? state.selectedWord : page.featuredWords[0];
  const imgSrc = resolveImg(page.image);

  let enHtml = esc(page.sentenceEn);
  const sorted = [...page.featuredWords].sort((a, b) => b.length - a.length);
  const hold = [];
  for (const fw of sorted) {
    const re = new RegExp(`\\b${fw.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&")}(?:s|ed|ing)?\\b`, "i");
    enHtml = enHtml.replace(re, m => {
      const idx = hold.length;
      hold.push(`<span class="w-tok key ${fw === activeKey ? 'active' : ''}" onclick="selectWord('${escJs(fw)}')">${m}</span>`);
      return `__T${idx}__`;
    });
  }
  enHtml = enHtml.replace(/__T(\d+)__/g, (_, i) => hold[Number(i)]);

  return `
    <section class="panel">
      <div class="reader-split">
        <!-- Left: Sentence + Clean 2x2 Key Word Cards -->
        <div>
          <div class="sentence-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="chip green">第 ${state.pageIdx + 1} / ${rich.pages.length} 页 · ${esc(page.sceneTitle)}</span>
              <button class="btn btn-sm btn-soft" onclick="speakText('${escJs(page.sentenceEn)}')">${ICO.vol} 播放整句</button>
            </div>
            <div class="sentence-en">${enHtml}</div>
            <div class="sentence-cn">${esc(page.sentenceCn)}</div>
          </div>

          <div class="kw-grid">
            ${page.featuredWords.map(fw => {
              const e = rich.lexicon[fw];
              if (!e) return "";
              const ipa = state.accent === "en-GB" ? e.ipaUk : e.ipaUs;
              return `
                <div class="kw-card ${fw === activeKey ? 'active' : ''}" onclick="selectWord('${escJs(fw)}')">
                  <div class="kw-top">
                    <span class="kw-word">${esc(e.word)}</span>
                    <span style="color:var(--primary);display:inline-flex;align-items:center;gap:4px;">
                      <span style="font-size:11px;font-weight:700;">${e.pos}</span>${ICO.vol}
                    </span>
                  </div>
                  <div class="kw-ipa">${ipa}</div>
                  <div class="kw-meaning">${esc(e.contextMeaning.replace(/（本课语境：.*?）/, ""))}</div>
                  ${e.paraphrases?.length ? `<div class="kw-para">同义：${esc(e.paraphrases.slice(0, 2).join(" / "))}</div>` : ""}
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- Right: Clean 4:3 Image Canvas + Subtle Hotspots -->
        <div>
          <div class="art-stage">
            ${imgSrc ? `
              <img src="${imgSrc}" alt="${esc(page.sceneTitle)}" />
              ${page.hotspots.map(hs => `
                <button class="hotspot ${hs.word === activeKey ? 'active' : ''}"
                        style="left:${hs.x}%;top:${hs.y}%;"
                        onclick="selectWord('${escJs(hs.word)}')">
                  ${esc(hs.word)}
                </button>
              `).join("")}
            ` : `
              <div class="art-empty">
                ${ICO.img}
                <div style="font-weight:700;color:var(--text);">待放入本幕无字插画（4:3）</div>
                <div style="font-size:12px;">${esc(page.image)}</div>
                <label class="btn btn-sm btn-primary" style="cursor:pointer;">
                  ${ICO.up} 选择本地图预览
                  <input type="file" accept="image/*" style="display:none;" onchange="uploadPreview('${escJs(page.image)}', this)" />
                </label>
              </div>
            `}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:12px;color:var(--text-muted);">
            <span>点击画面绿点或左侧单词卡片，即时发音并同步定位</span>
            <label style="cursor:pointer;color:var(--primary);font-weight:700;">
              替换本地预览图
              <input type="file" accept="image/*" style="display:none;" onchange="uploadPreview('${escJs(page.image)}', this)" />
            </label>
          </div>
        </div>
      </div>

      <div class="pager-bar">
        <button class="btn btn-sm btn-outline" ${state.pageIdx <= 0 ? 'disabled' : ''} onclick="stepPage(-1)">上一页</button>
        <div class="pager-dots">
          ${rich.pages.map((_, i) => `<button class="p-dot ${i === state.pageIdx ? 'active' : ''}" onclick="goPage(${i})">${i + 1}</button>`).join("")}
        </div>
        <button class="btn btn-sm btn-primary" ${state.pageIdx >= rich.pages.length - 1 ? 'disabled' : ''} onclick="stepPage(1)">下一页</button>
      </div>
    </section>
  `;
}

function selectWord(w) {
  state.selectedWord = w;
  speakText(w);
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

function uploadPreview(path, input) {
  const f = input.files && input.files[0];
  if (!f) return;
  if (localImgOverrides[path]) URL.revokeObjectURL(localImgOverrides[path]);
  localImgOverrides[path] = URL.createObjectURL(f);
  showToast("已加载本地预览图");
  render();
}

/* Section 2: Full Passage */
function renderPassageSection(rich) {
  let body = "";
  if (state.passageTab === "cn") {
    body = rich.pages.map(p => `<p style="margin-bottom:10px;">${esc(p.sentenceCn)}</p>`).join("");
  } else if (state.passageTab === "cloze") {
    body = rich.pages.map(p => {
      const h = p.sentenceEn.split(/(\s+)/).map(tok => {
        if (/^\s+$/.test(tok)) return tok;
        const clean = tok.toLowerCase().replace(/[^a-z]/g, "");
        const hit = p.featuredWords.find(fw => fw.toLowerCase() === clean);
        if (hit) return `<input class="cloze-input" data-ans="${esc(hit)}" placeholder="${hit[0]}___" oninput="checkCloze(this)" />`;
        return esc(tok);
      }).join("");
      return `<p style="margin-bottom:10px;">${h}</p>`;
    }).join("");
  } else {
    body = rich.pages.map(p => {
      const h = p.sentenceEn.split(/(\s+)/).map(tok => {
        if (/^\s+$/.test(tok)) return tok;
        const clean = tok.toLowerCase().replace(/[^a-z]/g, "");
        const hit = p.featuredWords.find(fw => fw.toLowerCase() === clean);
        if (hit) return `<span class="w-tok key" onclick="showWordPopover('${escJs(hit)}')">${esc(tok)}</span>`;
        return `<span class="w-tok" onclick="speakText('${escJs(clean)}')">${esc(tok)}</span>`;
      }).join("");
      return `<p style="margin-bottom:10px;">${h}</p>`;
    }).join("");
  }

  return `
    <section class="panel">
      <div class="panel-head">
        <div class="panel-title">整篇短文</div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <div class="seg-tabs">
            <button class="seg-tab ${state.passageTab === 'en' ? 'active' : ''}" onclick="setPassageTab('en')">英文原文</button>
            <button class="seg-tab ${state.passageTab === 'cn' ? 'active' : ''}" onclick="setPassageTab('cn')">中文原文</button>
            <button class="seg-tab ${state.passageTab === 'cloze' ? 'active' : ''}" onclick="setPassageTab('cloze')">挖空默写</button>
          </div>
          <button class="btn btn-sm btn-soft" onclick="speakFullStory()">${ICO.vol} 原文播放</button>
        </div>
      </div>
      <div class="passage-body">${body}</div>
    </section>
  `;
}

function setPassageTab(t) { state.passageTab = t; render(); }

function speakFullStory() {
  const rich = getRichLesson(state.activeLessonId);
  if (!rich) return;
  speakText(rich.pages.map(p => p.sentenceEn).join(" "));
  showToast("正在播放全文音频");
}

function checkCloze(el) {
  const ans = el.dataset.ans.toLowerCase();
  const v = el.value.trim().toLowerCase();
  el.classList.remove("ok", "err");
  if (!v) return;
  if (v === ans) {
    el.classList.add("ok");
    speakText(ans);
  } else if (v.length >= ans.length) {
    el.classList.add("err");
    if (!state.wrongWords.includes(ans)) {
      state.wrongWords.push(ans);
      saveState();
      showToast(`已将 ${ans} 加入错词本`);
    }
  }
}

/* Section 3: Vocab Table & Practice Modes */
function renderVocabSection(lesson, hasRich) {
  const words = lesson.words || [];
  return `
    <section class="panel">
      <div class="panel-head">
        <div class="panel-title">重点单词（${words.length} 词）</div>
        <div class="practice-row" style="margin-bottom:0;">
          <button class="btn btn-sm btn-primary" onclick="openModal('cnEnModal')">中英匹配</button>
          ${hasRich ? `<button class="btn btn-sm btn-outline" onclick="openModal('paraModal')">${ICO.link} 同义替换</button>` : ""}
          <button class="btn btn-sm btn-outline" onclick="openModal('flipModal')">记忆翻牌</button>
          <button class="btn btn-sm ${state.dictationInline ? 'btn-primary' : 'btn-outline'}" onclick="toggleDictation()">${state.dictationInline ? '结束默写' : '默写练习'}</button>
          <button class="btn btn-sm btn-soft" onclick="startAudioDock(${lesson.lesson}, 'shadow')">${ICO.head} 朗读全部</button>
        </div>
      </div>

      <div class="table-scroll">
        <table class="v-table">
          <thead>
            <tr>
              <th style="width:48px;">#</th>
              <th>单词</th>
              <th>中文释义</th>
              <th style="width:120px;">分级</th>
              <th style="width:120px;">操作</th>
            </tr>
          </thead>
          <tbody>
            ${words.map((r, i) => {
              const w = r[1], m = r[2], b = r[3], awl = r[4] === 1;
              const inW = state.wrongWords.includes(w);
              return `
                <tr>
                  <td style="color:var(--text-faint);font-weight:700;">${i + 1}</td>
                  <td>
                    ${state.dictationInline
                      ? `<input class="dict-input" data-ans="${esc(w)}" placeholder="输入英文..." oninput="checkTableDict(this)" />`
                      : `<strong>${esc(w)}</strong>`}
                  </td>
                  <td>${esc(m)}</td>
                  <td><span class="chip amber">${b}</span>${awl ? '<span class="chip purple" style="margin-left:4px;">AWL</span>' : ''}</td>
                  <td>
                    <button class="btn btn-sm btn-soft" onclick="speakText('${escJs(w)}')" aria-label="发音">${ICO.vol}</button>
                    <button class="btn btn-sm ${inW ? 'btn-soft' : 'btn-outline'}" onclick="toggleWrong('${escJs(w)}')">${inW ? '已加错词' : '错词'}</button>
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

function toggleDictation() { state.dictationInline = !state.dictationInline; render(); }

function checkTableDict(el) {
  const ans = el.dataset.ans.toLowerCase();
  const v = el.value.trim().toLowerCase();
  el.classList.remove("ok", "err");
  if (!v) return;
  if (v === ans) { el.classList.add("ok"); speakText(ans); }
  else if (v.length >= ans.length) {
    el.classList.add("err");
    if (!state.wrongWords.includes(ans)) { state.wrongWords.push(ans); saveState(); }
  }
}

function toggleWrong(w) {
  const i = state.wrongWords.indexOf(w);
  if (i >= 0) state.wrongWords.splice(i, 1);
  else state.wrongWords.push(w);
  saveState();
  render();
}

/* ===== Word Popover ===== */
function showWordPopover(w) {
  speakText(w);
  const rich = getRichLesson(state.activeLessonId);
  const e = rich?.lexicon?.[w];
  if (!e) return;
  const pop = document.getElementById("wordPopover");
  pop.classList.remove("hidden");
  pop.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <div><strong style="font-size:18px;">${esc(e.word)}</strong> <span style="font-size:12px;color:var(--primary);font-weight:700;">${e.pos}</span> <span style="font-size:12px;color:var(--text-faint);">${state.accent === 'en-GB' ? e.ipaUk : e.ipaUs}</span></div>
      <button class="dock-close" onclick="hidePopover()">${ICO.close}</button>
    </div>
    <div style="font-size:13.5px;font-weight:700;margin-bottom:6px;">${esc(e.contextMeaning)}</div>
    ${e.paraphrases?.length ? `<div style="font-size:12px;color:var(--purple);margin-bottom:6px;">同义替换：${esc(e.paraphrases.join(" / "))}</div>` : ""}
    <div style="font-size:12.5px;color:var(--text-muted);background:var(--bg);padding:8px 10px;border-radius:9px;">${esc(e.exampleEn)}<br/>${esc(e.exampleCn)}</div>
  `;
}

function hidePopover() {
  const pop = document.getElementById("wordPopover");
  if (pop) pop.classList.add("hidden");
}

/* ===== Modals (Search, Wrong Words, Unlock, Games) ===== */
function openModal(type, payload) {
  const ov = document.getElementById("modalOverlay");
  const card = document.getElementById("modalCard");
  ov.classList.remove("hidden");

  if (type === "unlockModal") {
    const l = payload;
    const buyHref = location.pathname.includes("/words/ielts-7000") ? "/words/ielts-7000/#activate" : "#";
    card.innerHTML = `
      <div class="modal-head">
        <h3>解锁完整课程</h3>
        <button class="dock-close" onclick="closeModal()">${ICO.close}</button>
      </div>
      <p style="font-size:14px;color:var(--text-muted);margin-bottom:16px;">第 ${l.lesson} 课「${esc(l.titleCn)}」属于完整 60 课授权内容。免费试看已开放第 1 课完整图文与交互练习。</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="closeModal();openLesson(1)">免费试看第 1 课</button>
        ${buyHref !== "#" ? `<a class="btn btn-outline" href="${buyHref}">前往开通 / 激活码兑换</a>` : `<button class="btn btn-outline" onclick="closeModal()">知道了</button>`}
      </div>
    `;
  } else if (type === "wrongModal") {
    card.innerHTML = `
      <div class="modal-head">
        <h3>错词本（${state.wrongWords.length}）</h3>
        <button class="dock-close" onclick="closeModal()">${ICO.close}</button>
      </div>
      ${state.wrongWords.length ? state.wrongWords.map(w => `
        <div class="list-row">
          <strong>${esc(w)}</strong>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm btn-soft" onclick="speakText('${escJs(w)}')">${ICO.vol} 发音</button>
            <button class="btn btn-sm btn-outline" onclick="toggleWrong('${escJs(w)}');openModal('wrongModal')">已掌握</button>
          </div>
        </div>
      `).join("") : '<p style="color:var(--text-muted);font-size:13.5px;">暂无错词，继续保持。</p>'}
    `;
  } else if (type === "searchModal") {
    card.innerHTML = `
      <div class="modal-head">
        <h3>全库查词</h3>
        <button class="dock-close" onclick="closeModal()">${ICO.close}</button>
      </div>
      <input id="quickSearchInp" class="input-field" placeholder="输入英文或中文释义..." oninput="renderQuickSearch(this.value)" />
      <div id="quickSearchResults" style="margin-top:12px;"></div>
    `;
    renderQuickSearch("");
    setTimeout(() => document.getElementById("quickSearchInp")?.focus(), 40);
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
      <div style="display:flex;align-items:center;gap:6px;">
        <span class="chip">第${h.lesson}课</span>
        <button class="btn btn-sm btn-soft" onclick="speakText('${escJs(h.w[1])}')">${ICO.vol}</button>
      </div>
    </div>
  `).join("") : '<p style="color:var(--text-muted);font-size:13px;">未找到匹配词条</p>';
}

function closeModal() {
  if (modalGame?.timer) clearInterval(modalGame.timer);
  document.getElementById("modalOverlay").classList.add("hidden");
}

function handleModalOverlayClick(e) {
  if (e.target.id === "modalOverlay") closeModal();
}

/* Match Game */
function initMatch(kind) {
  const rich = getRichLesson(state.activeLessonId);
  const lesson = getLesson(state.activeLessonId);
  let pairs = [];
  if (kind === "para" && rich?.paraphrasePairs) {
    pairs = rich.paraphrasePairs.slice(0, 8).map((p, i) => ({ id: i, left: p.core, right: `${p.target}（${p.hint}）` }));
  } else {
    const src = lesson.words?.length ? lesson.words : getLesson(1).words;
    pairs = src.slice(0, 8).map((w, i) => ({ id: i, left: w[1], right: w[2].slice(0, 18) }));
  }
  const sh = a => [...a].sort(() => Math.random() - 0.5);
  modalGame = { kind, L: sh(pairs.map(p => ({ id: p.id, t: p.left }))), R: sh(pairs.map(p => ({ id: p.id, t: p.right }))), sL: null, sR: null, done: new Set(), tries: 0 };
  drawMatch();
}

function drawMatch() {
  const card = document.getElementById("modalCard");
  const finished = modalGame.done.size === modalGame.L.length;
  card.innerHTML = `
    <div class="modal-head">
      <div>
        <h3>${modalGame.kind === 'para' ? '雅思同义替换匹配' : '中英词义匹配'}</h3>
        <div style="font-size:12.5px;color:var(--text-muted);">已匹配 ${modalGame.done.size}/${modalGame.L.length} · 尝试 ${modalGame.tries} 次</div>
      </div>
      <button class="dock-close" onclick="closeModal()">${ICO.close}</button>
    </div>
    ${finished ? `
      <div style="text-align:center;padding:26px 0;">
        <h3 style="margin-bottom:10px;">全部匹配完成</h3>
        <button class="btn btn-primary" onclick="initMatch('${modalGame.kind}')">再来一局</button>
      </div>
    ` : `
      <div class="match-grid">
        <div class="match-col">
          ${modalGame.L.map(it => `<button class="match-item ${modalGame.done.has(it.id) ? 'matched' : ''} ${modalGame.sL === it.id ? 'selected' : ''}" onclick="pickM('L',${it.id},'${escJs(it.t)}')">${ICO.vol} ${esc(it.t)}</button>`).join("")}
        </div>
        <div class="match-col">
          ${modalGame.R.map(it => `<button class="match-item ${modalGame.done.has(it.id) ? 'matched' : ''} ${modalGame.sR === it.id ? 'selected' : ''}" onclick="pickM('R',${it.id},'')">${esc(it.t)}</button>`).join("")}
        </div>
      </div>
    `}
  `;
}

function pickM(side, id, speakW) {
  if (speakW) speakText(speakW);
  if (side === "L") modalGame.sL = id; else modalGame.sR = id;
  if (modalGame.sL !== null && modalGame.sR !== null) {
    modalGame.tries++;
    if (modalGame.sL === modalGame.sR) modalGame.done.add(modalGame.sL);
    else showToast("配对不对，再试一次");
    modalGame.sL = null; modalGame.sR = null;
  }
  drawMatch();
}

/* Flip Memory Game */
function initFlip() {
  const lesson = getLesson(state.activeLessonId);
  const src = (lesson.words?.length ? lesson.words : getLesson(1).words).slice(0, 6);
  const tiles = [];
  src.forEach((w, i) => {
    tiles.push({ pid: i, t: w[1], en: true });
    tiles.push({ pid: i, t: w[2].slice(0, 12), en: false });
  });
  tiles.sort(() => Math.random() - 0.5);
  modalGame = { tiles, sec: 6, open: [], done: new Set(), steps: 0, timer: null };
  modalGame.timer = setInterval(() => {
    modalGame.sec = Math.max(0, modalGame.sec - 1);
    if (modalGame.sec === 0) clearInterval(modalGame.timer);
    drawFlip();
  }, 1000);
  drawFlip();
}

function drawFlip() {
  const card = document.getElementById("modalCard");
  const fin = modalGame.done.size === 6;
  card.innerHTML = `
    <div class="modal-head">
      <div>
        <h3>记忆翻牌配对</h3>
        <div style="font-size:12.5px;color:var(--text-muted);">${modalGame.sec > 0 ? `记忆倒计时：${modalGame.sec} 秒` : `已配对 ${modalGame.done.size}/6 · ${modalGame.steps} 步`}</div>
      </div>
      <button class="dock-close" onclick="closeModal()">${ICO.close}</button>
    </div>
    ${fin ? `
      <div style="text-align:center;padding:24px 0;">
        <h3 style="margin-bottom:10px;">配对完成（共 ${modalGame.steps} 步）</h3>
        <button class="btn btn-primary" onclick="initFlip()">再玩一局</button>
      </div>
    ` : `
      <div class="flip-grid">
        ${modalGame.tiles.map((t, i) => {
          const isD = modalGame.done.has(t.pid);
          const isR = modalGame.sec > 0 || modalGame.open.includes(i);
          return `<button class="flip-tile ${isD ? 'done' : (isR ? 'revealed' : '')}" onclick="tapFlip(${i})">${isR || isD ? esc(t.t) : '词'}</button>`;
        }).join("")}
      </div>
    `}
  `;
}

function tapFlip(i) {
  if (modalGame.sec > 0 || modalGame.open.includes(i) || modalGame.open.length >= 2) return;
  const tile = modalGame.tiles[i];
  if (modalGame.done.has(tile.pid)) return;
  if (tile.en) speakText(tile.t);
  modalGame.open.push(i);
  drawFlip();
  if (modalGame.open.length === 2) {
    modalGame.steps++;
    const [a, b] = modalGame.open;
    if (modalGame.tiles[a].pid === modalGame.tiles[b].pid) {
      modalGame.done.add(modalGame.tiles[a].pid);
      modalGame.open = [];
      drawFlip();
    } else {
      setTimeout(() => { modalGame.open = []; drawFlip(); }, 650);
    }
  }
}

/* ===== Boot ===== */
window.addEventListener("DOMContentLoaded", () => {
  document.documentElement.setAttribute("data-theme", state.theme);
  render();
});
