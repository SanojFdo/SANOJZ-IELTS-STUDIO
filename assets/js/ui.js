/**
 * SANOJZ IELTS STUDIO — Shared UI, Navigation, Video Theater, PDF Export, Audio & Progress
 */
(function () {
  const cfg = window.IELTS_CONFIG || {};

  // ---- Theme, Beginner Mode & Presentation Mode ----
  function applyInitialModes() {
    const theme = localStorage.getItem(cfg.THEME_STORAGE_KEY) || "light";
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");

    if (localStorage.getItem(cfg.PRESENTATION_MODE_KEY) === "true") {
      document.documentElement.classList.add("presentation-mode");
    }
  }
  applyInitialModes();

  function isBeginnerMode() {
    return localStorage.getItem(cfg.BEGINNER_MODE_KEY) === "true";
  }

  function toggleBeginnerMode() {
    const next = !isBeginnerMode();
    localStorage.setItem(cfg.BEGINNER_MODE_KEY, String(next));
    window.dispatchEvent(new CustomEvent("ielts:beginner-mode-changed", { detail: next }));
    renderNavbar(window.__ACTIVE_PAGE__ || "index");
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem(cfg.THEME_STORAGE_KEY, isDark ? "dark" : "light");
    renderNavbar(window.__ACTIVE_PAGE__ || "index");
  }

  function togglePresentationMode() {
    const isPres = document.documentElement.classList.toggle("presentation-mode");
    localStorage.setItem(cfg.PRESENTATION_MODE_KEY, String(isPres));
    renderNavbar(window.__ACTIVE_PAGE__ || "index");
  }

  // ---- Progress & Custom Instructor Resources ----
  function getProgress() {
    try {
      return (
        JSON.parse(localStorage.getItem(cfg.PROGRESS_STORAGE_KEY)) || {
          masteredTypes: [],
          quizHistory: [],
          streak: 0,
          lastQuizDate: null
        }
      );
    } catch (_) {
      return { masteredTypes: [], quizHistory: [], streak: 0, lastQuizDate: null };
    }
  }

  function saveProgress(data) {
    localStorage.setItem(cfg.PROGRESS_STORAGE_KEY, JSON.stringify(data));
  }

  function toggleMastered(typeId) {
    const prog = getProgress();
    const idx = prog.masteredTypes.indexOf(typeId);
    if (idx === -1) prog.masteredTypes.push(typeId);
    else prog.masteredTypes.splice(idx, 1);
    saveProgress(prog);
    return idx === -1;
  }

  function isMastered(typeId) {
    return getProgress().masteredTypes.includes(typeId);
  }

  function getCustomResources() {
    try {
      return (
        JSON.parse(localStorage.getItem(cfg.CUSTOM_RESOURCES_KEY)) || {
          videoOverrides: {},
          customItems: []
        }
      );
    } catch (_) {
      return { videoOverrides: {}, customItems: [] };
    }
  }

  function saveCustomResources(data) {
    localStorage.setItem(cfg.CUSTOM_RESOURCES_KEY, JSON.stringify(data));
  }

  function extractYouTubeId(input) {
    if (!input) return "";
    const trimmed = input.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const match = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : "";
  }

  function setCustomVideoForTopic(topicId, youtubeUrlOrId) {
    const id = extractYouTubeId(youtubeUrlOrId);
    if (!id) return false;
    const data = getCustomResources();
    data.videoOverrides[topicId] = id;
    saveCustomResources(data);
    return id;
  }

  function getVideoIdForTopic(topicId, fallbackId) {
    const data = getCustomResources();
    return data.videoOverrides[topicId] || fallbackId || "";
  }

  // ---- Navbar & Footer ----
  function renderNavbar(activePage) {
    window.__ACTIVE_PAGE__ = activePage;
    const host = document.getElementById("app-navbar");
    if (!host) return;

    const beginner = isBeginnerMode();
    const isDark = document.documentElement.classList.contains("dark");
    const isPres = document.documentElement.classList.contains("presentation-mode");

    const navItems = [
      { id: "index", label: "Dashboard", href: "index.html" },
      { id: "reading", label: "Reading", href: "reading.html" },
      { id: "writing", label: "Writing", href: "writing.html" },
      { id: "listening", label: "Listening", href: "listening.html" },
      { id: "speaking", label: "Speaking", href: "speaking.html" },
      { id: "daily-quiz", label: "Daily Quiz", href: "daily-quiz.html" },
      { id: "resources", label: "Resources", href: "resources.html" }
    ];

    const linksHtml = navItems
      .map((item) => {
        const active = item.id === activePage;
        const cls = active
          ? "bg-indigo-600 text-white shadow-sm"
          : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white";
        return `<a href="${item.href}" class="px-3 py-1.5 rounded-lg text-sm font-medium transition ${cls}">${item.label}</a>`;
      })
      .join("");

    host.innerHTML = `
      <header class="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md no-print">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-16 gap-3">
            <a href="index.html" class="flex items-center gap-2.5 shrink-0">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-display font-bold shadow-md shadow-indigo-500/20">
                S
              </div>
              <div class="leading-tight">
                <div class="font-display font-bold text-slate-900 dark:text-white text-sm sm:text-base tracking-tight">Sanojz IELTS Studio</div>
                <div class="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span> Private Key Verified
                </div>
              </div>
            </a>

            <nav class="hidden lg:flex items-center gap-1">${linksHtml}</nav>

            <div class="flex items-center gap-1.5 sm:gap-2">
              <button onclick="IELTSUI.toggleBeginnerMode()" title="Highlight Beginner-Friendly guides and starter drills"
                class="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  beginner
                    ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-700 dark:text-emerald-300"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }">
                <span>🌱</span><span>${beginner ? "Beginner ON" : "Beginner"}</span>
              </button>

              <button onclick="IELTSUI.togglePresentationMode()" title="Classroom Presentation Mode (Larger fonts for teaching)"
                class="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  isPres
                    ? "bg-indigo-50 dark:bg-indigo-950/60 border-indigo-400 text-indigo-700 dark:text-indigo-300"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }">
                <span>🖥️</span><span>${isPres ? "Class Mode ON" : "Class"}</span>
              </button>

              <button onclick="IELTSUI.toggleTheme()" title="Toggle Light / Dark theme"
                class="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm">
                ${isDark ? "☀️" : "🌙"}
              </button>

              <button onclick="IELTSAuth.lockStudio()" title="Lock Studio (Sign out)"
                class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-slate-700 text-white hover:bg-slate-800 dark:hover:bg-slate-600 transition">
                <span>🔒</span><span class="hidden sm:inline">Lock</span>
              </button>

              <button onclick="IELTSUI.toggleMobileNav()" class="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200" aria-label="Menu">
                ☰
              </button>
            </div>
          </div>

          <div id="mobile-nav-drawer" class="hidden lg:hidden pb-4 pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">${linksHtml}</div>
            <div class="flex gap-2 pt-2">
              <button onclick="IELTSUI.toggleBeginnerMode()" class="flex-1 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                🌱 Beginner Mode: ${beginner ? "ON" : "OFF"}
              </button>
              <button onclick="IELTSUI.togglePresentationMode()" class="flex-1 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                🖥️ Class Mode: ${isPres ? "ON" : "OFF"}
              </button>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  function toggleMobileNav() {
    const el = document.getElementById("mobile-nav-drawer");
    if (el) el.classList.toggle("hidden");
  }

  function renderFooter() {
    const host = document.getElementById("app-footer");
    if (!host) return;
    host.innerHTML = `
      <footer class="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mt-16 no-print">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
          <div>
            <strong class="text-slate-800 dark:text-slate-200">Sanojz IELTS Studio</strong> — Private Instructor & Beginner Mastery Portal (Static HTML/CSS/Tailwind/JS).
          </div>
          <div class="flex flex-wrap items-center gap-4">
            <a href="reading.html" class="hover:text-indigo-600">Reading</a>
            <a href="writing.html" class="hover:text-indigo-600">Writing</a>
            <a href="listening.html" class="hover:text-indigo-600">Listening</a>
            <a href="speaking.html" class="hover:text-indigo-600">Speaking</a>
            <a href="daily-quiz.html" class="hover:text-indigo-600">Daily Quiz</a>
            <a href="resources.html" class="hover:text-indigo-600">Resources</a>
          </div>
        </div>
      </footer>
    `;
  }

  // ---- Audio Speech Synthesis Engine ----
  const audioState = { playingId: null, rate: 1.0 };

  function stopAudio() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    audioState.playingId = null;
    document.querySelectorAll("[data-audio-wave]").forEach((el) => el.classList.add("wave-paused"));
    document.querySelectorAll("[data-audio-btn]").forEach((btn) => {
      btn.textContent = "▶ Play Audio";
    });
  }

  function playAudioScript(id, text, btnEl, waveEl) {
    if (!("speechSynthesis" in window)) {
      alert("Your browser does not support Web Speech audio playback. You can still read the script or upload an MP3 file.");
      return;
    }
    if (audioState.playingId === id) {
      stopAudio();
      return;
    }
    stopAudio();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-GB";
    utter.rate = audioState.rate;
    const voices = window.speechSynthesis.getVoices();
    const enVoice = voices.find((v) => /en-GB|en-AU|en-US/i.test(v.lang));
    if (enVoice) utter.voice = enVoice;

    audioState.playingId = id;
    if (btnEl) btnEl.textContent = "⏹ Stop Audio";
    if (waveEl) waveEl.classList.remove("wave-paused");

    utter.onend = () => stopAudio();
    utter.onerror = () => stopAudio();
    window.speechSynthesis.speak(utter);
  }

  function setAudioRate(rate) {
    audioState.rate = parseFloat(rate) || 1.0;
  }

  // ---- Smart Video Lesson Theater Modal ----
  function ensureModalRoot() {
    let root = document.getElementById("ielts-modal-root");
    if (!root) {
      root = document.createElement("div");
      root.id = "ielts-modal-root";
      document.body.appendChild(root);
    }
    return root;
  }

  function closeModal() {
    stopAudio();
    const root = document.getElementById("ielts-modal-root");
    if (root) root.innerHTML = "";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function openVideoModal(topicId, videoObj, stepsArray, audioSummary) {
    const root = ensureModalRoot();
    const activeYtId = getVideoIdForTopic(topicId, videoObj && videoObj.youtubeId);
    const title = (videoObj && videoObj.title) || "Full Video Explanation";
    const summary = (videoObj && videoObj.lessonSummary) || "";
    const duration = (videoObj && videoObj.duration) || "Lesson";

    const slidesHtml = (stepsArray || ["Step 1: Analyze the question.", "Step 2: Locate keywords & synonyms.", "Step 3: Verify grammar & word limits."])
      .map(
        (s, idx) => `
        <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 flex items-start gap-3">
          <span class="w-7 h-7 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0">${idx + 1}</span>
          <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(s)}</p>
        </div>`
      )
      .join("");

    root.innerHTML = `
      <div class="modal-backdrop fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden animate-fade-up my-auto">
          <div class="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
            <div>
              <span class="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">🎬 Video Explanation • ${escapeHtml(duration)}</span>
              <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white">${escapeHtml(title)}</h3>
            </div>
            <button onclick="IELTSUI.closeModal()" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold">✕ Close</button>
          </div>

          <div class="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
            ${
              activeYtId
                ? `<div class="aspect-video w-full rounded-xl overflow-hidden bg-black">
                     <iframe class="w-full h-full" src="https://www.youtube.com/embed/${escapeHtml(activeYtId)}?rel=0" title="${escapeHtml(title)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                   </div>`
                : `<div class="rounded-xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-5 border border-indigo-500/30 space-y-4">
                     <div class="flex flex-wrap items-center justify-between gap-3">
                       <div>
                         <div class="text-xs font-semibold text-indigo-300 uppercase tracking-wider">Built-In Interactive Video Walkthrough</div>
                         <p class="text-sm text-slate-300 mt-0.5">${escapeHtml(summary)}</p>
                       </div>
                       ${
                         audioSummary
                           ? `<button data-audio-btn="modal-vid" onclick="IELTSUI.playAudioScript('modal-vid', this.dataset.script, this)" data-script="${escapeHtml(audioSummary)}"
                                class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-500/30 transition">
                                ▶ Play Narrated Walkthrough
                              </button>`
                           : ""
                       }
                     </div>
                     <div class="grid gap-2.5">${slidesHtml}</div>
                   </div>`
            }

            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div class="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">🎓 Instructor Control: Attach Your Own YouTube / Unlisted Class Video URL</div>
              <div class="flex flex-col sm:flex-row gap-2">
                <input id="custom-yt-input" type="text" placeholder="Paste YouTube URL or 11-char video ID (e.g. https://youtu.be/...)"
                  class="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                <button onclick="IELTSUI.attachCustomVideo('${escapeHtml(topicId)}')" class="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold">
                  Save Video Link
                </button>
              </div>
              <p id="custom-yt-msg" class="text-xs text-slate-500 dark:text-slate-400 mt-1.5">Saved locally in your browser so your class students see your video directly here.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachCustomVideo(topicId) {
    const inp = document.getElementById("custom-yt-input");
    const msg = document.getElementById("custom-yt-msg");
    if (!inp) return;
    const savedId = setCustomVideoForTopic(topicId, inp.value);
    if (!savedId) {
      if (msg) {
        msg.textContent = "Invalid YouTube URL or ID. Please paste a valid youtube.com or youtu.be link.";
        msg.className = "text-xs text-rose-500 mt-1.5 font-medium";
      }
      return;
    }
    if (msg) {
      msg.textContent = "Saved! Re-opening with your YouTube video...";
      msg.className = "text-xs text-emerald-600 mt-1.5 font-medium";
    }
    const iframeHolder = document.querySelector("#ielts-modal-root .p-5");
    if (iframeHolder) {
      const existing = iframeHolder.querySelector(".aspect-video");
      const embedHtml = `<div class="aspect-video w-full rounded-xl overflow-hidden bg-black"><iframe class="w-full h-full" src="https://www.youtube.com/embed/${savedId}?rel=0" frameborder="0" allowfullscreen></iframe></div>`;
      if (existing) existing.outerHTML = embedHtml;
      else iframeHolder.insertAdjacentHTML("afterbegin", embedHtml);
    }
  }

  // ---- Printable / Downloadable PDF Study Sheet Modal ----
  function openPdfSheet(title, subtitle, sectionsOrBullets) {
    const root = ensureModalRoot();
    const sections = Array.isArray(sectionsOrBullets) && sectionsOrBullets.length && typeof sectionsOrBullets[0] === "string"
      ? [{ heading: "Key Study Checklist & Rules", points: sectionsOrBullets }]
      : sectionsOrBullets || [];

    const bodyHtml = sections
      .map(
        (sec) => `
        <div class="mb-5">
          <h4 class="font-display font-bold text-base text-indigo-700 border-b border-slate-200 pb-1 mb-2">${escapeHtml(sec.heading)}</h4>
          <ul class="space-y-1.5 list-disc pl-5 text-sm text-slate-800">
            ${(sec.points || []).map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
          </ul>
        </div>`
      )
      .join("");

    const plainText = [
      `SANOJZ IELTS STUDIO — STUDY SHEET`,
      title,
      subtitle || "",
      "-----------------------------------------",
      ...sections.flatMap((s) => ["\n" + s.heading.toUpperCase(), ...(s.points || []).map((p) => "- " + p)])
    ].join("\n");

    root.innerHTML = `
      <div class="modal-backdrop fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden animate-fade-up my-auto text-slate-900">
          <div class="px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 no-print">
            <span class="text-xs font-bold uppercase tracking-wider text-indigo-600">📄 Study Sheet Preview</span>
            <div class="flex items-center gap-2">
              <button onclick="window.print()" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold">🖨️ Save as PDF / Print</button>
              <button id="dl-txt-btn" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold">⬇ Download Notes (.txt)</button>
              <button onclick="IELTSUI.closeModal()" class="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold">✕ Close</button>
            </div>
          </div>
          <div class="p-8 bg-white max-h-[78vh] overflow-y-auto">
            <div class="flex items-center justify-between border-b-2 border-indigo-600 pb-3 mb-5">
              <div>
                <div class="text-xs font-bold uppercase tracking-widest text-indigo-600">Sanojz IELTS Studio</div>
                <h2 class="font-display font-extrabold text-2xl text-slate-900">${escapeHtml(title)}</h2>
                ${subtitle ? `<p class="text-sm text-slate-600 mt-0.5">${escapeHtml(subtitle)}</p>` : ""}
              </div>
              <div class="text-right text-xs text-slate-500">Private Study Sheet</div>
            </div>
            ${bodyHtml}
          </div>
        </div>
      </div>
    `;

    const dlBtn = document.getElementById("dl-txt-btn");
    if (dlBtn) {
      dlBtn.onclick = () => {
        const blob = new Blob([plainText], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = (title || "ielts-study-sheet").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".txt";
        a.click();
        URL.revokeObjectURL(url);
      };
    }
  }

  window.IELTSUI = {
    renderNavbar,
    renderFooter,
    isBeginnerMode,
    toggleBeginnerMode,
    toggleTheme,
    togglePresentationMode,
    getProgress,
    saveProgress,
    toggleMastered,
    isMastered,
    getCustomResources,
    saveCustomResources,
    setCustomVideoForTopic,
    getVideoIdForTopic,
    extractYouTubeId,
    playAudioScript,
    stopAudio,
    setAudioRate,
    openVideoModal,
    attachCustomVideo,
    openPdfSheet,
    closeModal,
    toggleMobileNav,
    escapeHtml
  };
})();
