/**
 * SANOJZ IELTS STUDIO — Unified Interactive Skill Page Renderer
 * Powers reading.html, writing.html, listening.html, speaking.html
 */
(function () {
  const esc = (s) => window.IELTSUI.escapeHtml(s);

  const ACCENT_MAP = {
    emerald: {
      badge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
      activeBtn: "bg-emerald-600 text-white shadow-md shadow-emerald-500/20",
      border: "border-emerald-500",
      hero: "from-emerald-600 to-teal-700"
    },
    amber: {
      badge: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
      activeBtn: "bg-amber-600 text-white shadow-md shadow-amber-500/20",
      border: "border-amber-500",
      hero: "from-amber-600 to-orange-700"
    },
    sky: {
      badge: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
      activeBtn: "bg-sky-600 text-white shadow-md shadow-sky-500/20",
      border: "border-sky-500",
      hero: "from-sky-600 to-blue-700"
    },
    rose: {
      badge: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
      activeBtn: "bg-rose-600 text-white shadow-md shadow-rose-500/20",
      border: "border-rose-500",
      hero: "from-rose-600 to-pink-700"
    }
  };

  function initSkillPage(skillData) {
    if (!skillData) return;
    const theme = ACCENT_MAP[skillData.accent] || ACCENT_MAP.emerald;
    const state = {
      selectedId: (skillData.questionTypes[0] && skillData.questionTypes[0].id) || "",
      search: "",
      onlyBeginner: window.IELTSUI.isBeginnerMode(),
      exampleRevealed: false
    };

    // Allow deep linking via URL hash (#matching-headings)
    const hashId = (window.location.hash || "").replace("#", "");
    if (hashId && skillData.questionTypes.some((q) => q.id === hashId)) {
      state.selectedId = hashId;
    }

    const root = document.getElementById("skill-app");
    if (!root) return;

    function getFilteredTypes() {
      return skillData.questionTypes.filter((qt) => {
        if (state.onlyBeginner && !qt.beginnerFriendly) return false;
        if (state.search.trim()) {
          const hay = (qt.name + " " + qt.whatItTests + " " + qt.badge).toLowerCase();
          if (!hay.includes(state.search.trim().toLowerCase())) return false;
        }
        return true;
      });
    }

    function render() {
      const filtered = getFilteredTypes();
      if (!filtered.some((q) => q.id === state.selectedId) && filtered.length > 0) {
        state.selectedId = filtered[0].id;
      }
      const current = skillData.questionTypes.find((q) => q.id === state.selectedId) || filtered[0] || skillData.questionTypes[0];
      const masteredCount = skillData.questionTypes.filter((q) => window.IELTSUI.isMastered(q.id)).length;

      root.innerHTML = `
        <!-- Hero & Skill Overview -->
        <section class="rounded-3xl bg-gradient-to-br ${theme.hero} text-white p-6 sm:p-8 shadow-xl mb-8">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="max-w-3xl">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-wider mb-3">
                <span>${skillData.questionTypes.length} Question Types Covered</span>
                <span>•</span>
                <span>${masteredCount}/${skillData.questionTypes.length} Mastered</span>
              </div>
              <h1 class="font-display font-extrabold text-2xl sm:text-4xl tracking-tight">${esc(skillData.title)}</h1>
              <p class="text-white/90 text-sm sm:text-base mt-2">${esc(skillData.subtitle)}</p>
            </div>
            <div class="flex flex-wrap gap-2.5 shrink-0">
              <button onclick="document.getElementById('approach-drawer').classList.toggle('hidden')"
                class="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-semibold text-sm shadow hover:bg-slate-100 transition">
                🧭 How to Approach & Time Plan
              </button>
              <a href="daily-quiz.html" class="px-4 py-2.5 rounded-xl bg-slate-950/30 hover:bg-slate-950/45 border border-white/25 text-white font-semibold text-sm transition">
                ⚡ Take Daily Quiz
              </a>
            </div>
          </div>

          <!-- Time Plan Pills -->
          <div class="grid sm:grid-cols-3 gap-3 mt-6">
            ${skillData.overview.timePlan
              .map(
                (tp) => `
              <div class="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-3.5">
                <div class="text-xs font-bold uppercase tracking-wider text-white/80">${esc(tp.label)}</div>
                <div class="font-display font-bold text-lg mt-0.5">${esc(tp.time)}</div>
                <p class="text-xs text-white/85 mt-1">${esc(tp.note)}</p>
              </div>`
              )
              .join("")}
          </div>
        </section>

        <!-- How to Approach Skill Guide -->
        <section id="approach-drawer" class="mb-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <div class="grid lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2">
              <h2 class="font-display font-bold text-lg text-slate-900 dark:text-white mb-3">🧭 How to Approach ${esc(skillData.title)}</h2>
              <p class="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">${esc(skillData.overview.duration)} • ${esc(skillData.overview.questions)}</p>
              <ul class="space-y-2">
                ${skillData.overview.howToApproach
                  .map(
                    (step) => `
                  <li class="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <span class="text-indigo-500 font-bold mt-0.5">✓</span>
                    <span>${esc(step)}</span>
                  </li>`
                  )
                  .join("")}
              </ul>
            </div>
            <div class="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 p-4 flex flex-col justify-between">
              <div>
                <div class="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1.5">🌱 Beginner-Friendly Guide</div>
                <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${esc(skillData.overview.beginnerGuide)}</p>
              </div>
              <button id="toggle-beginner-filter-btn"
                class="mt-4 w-full px-3 py-2 rounded-xl text-xs font-bold transition ${
                  state.onlyBeginner
                    ? "bg-emerald-600 text-white"
                    : "bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300"
                }">
                ${state.onlyBeginner ? "Showing Beginner-Friendly Types Only (Show All)" : "Filter: Show Beginner-Friendly First"}
              </button>
            </div>
          </div>
        </section>

        <!-- Main Workspace: Question-Type Sidebar + Rich Content Canvas -->
        <div class="grid lg:grid-cols-12 gap-6 items-start">
          <!-- Sidebar -->
          <aside class="lg:col-span-4 xl:col-span-3 space-y-3 lg:sticky lg:top-20">
            <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Question Types (${filtered.length})</label>
              <input id="qt-search" type="search" value="${esc(state.search)}" placeholder="Search question type..."
                class="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <div class="space-y-1.5 max-h-[55vh] overflow-y-auto pr-1">
                ${
                  filtered.length
                    ? filtered
                        .map((qt) => {
                          const active = qt.id === current.id;
                          const done = window.IELTSUI.isMastered(qt.id);
                          return `
                          <button data-select-qt="${esc(qt.id)}"
                            class="w-full text-left px-3 py-2.5 rounded-xl text-sm transition flex items-start justify-between gap-2 ${
                              active
                                ? theme.activeBtn
                                : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                            }">
                            <div>
                              <div class="font-semibold leading-snug">${esc(qt.name)}</div>
                              <div class="text-[11px] mt-0.5 ${active ? "text-white/80" : "text-slate-500 dark:text-slate-400"}">
                                ${qt.beginnerFriendly ? "🌱 Beginner OK • " : ""}${esc(qt.badge)}
                              </div>
                            </div>
                            ${done ? `<span title="Mastered" class="text-xs shrink-0">${active ? "★" : "✅"}</span>` : ""}
                          </button>`;
                        })
                        .join("")
                    : `<p class="text-xs text-slate-500 py-4 text-center">No matching question types.</p>`
                }
              </div>
            </div>

            ${renderSkillSidebarTool(skillData.skill)}
          </aside>

          <!-- Question Type Detail View -->
          <main class="lg:col-span-8 xl:col-span-9 space-y-6">
            ${current ? renderQuestionTypeDetail(current, skillData, theme, state) : ""}
          </main>
        </div>
      `;

      wireEvents(skillData, state, render, current);
    }

    render();

    window.addEventListener("ielts:beginner-mode-changed", (e) => {
      state.onlyBeginner = Boolean(e.detail);
      render();
    });
  }

  function renderSkillSidebarTool(skill) {
    if (skill === "writing") {
      return `
        <div class="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-4">
          <div class="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-2">⏱ Essay Timer</div>
          <div id="writing-timer-display" class="font-mono text-2xl font-bold text-slate-900 dark:text-white mb-3">40:00</div>
          <div class="flex gap-1.5">
            <button onclick="IELTSSkillTools.startWritingTimer(20)" class="flex-1 px-2 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-700 text-xs font-semibold">20m (T1)</button>
            <button onclick="IELTSSkillTools.startWritingTimer(40)" class="flex-1 px-2 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-semibold">40m (T2)</button>
            <button onclick="IELTSSkillTools.stopWritingTimer()" class="px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-xs font-semibold">⏹</button>
          </div>
        </div>
      `;
    }
    if (skill === "speaking") {
      return `
        <div class="rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-4">
          <div class="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-2">⏱ Part 2 Cue Card Timer</div>
          <div id="speaking-timer-display" class="font-mono text-2xl font-bold text-slate-900 dark:text-white mb-3">01:00</div>
          <div class="flex gap-1.5">
            <button onclick="IELTSSkillTools.startSpeakingTimer(60, 'Prep (1m)')" class="flex-1 px-2 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-rose-300 dark:border-rose-700 text-xs font-semibold">1m Prep</button>
            <button onclick="IELTSSkillTools.startSpeakingTimer(120, 'Speak (2m)')" class="flex-1 px-2 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold">2m Speak</button>
            <button onclick="IELTSSkillTools.stopSpeakingTimer()" class="px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-xs font-semibold">⏹</button>
          </div>
          <div id="speaking-timer-label" class="text-[11px] text-rose-700 dark:text-rose-300 mt-1.5 font-medium">Ready</div>
        </div>
      `;
    }
    return "";
  }

  function renderQuestionTypeDetail(qt, skillData, theme, state) {
    const mastered = window.IELTSUI.isMastered(qt.id);
    const hasAudioTrack = Boolean(qt.audioTrack && qt.audioTrack.script);

    return `
      <!-- Header Card -->
      <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${theme.badge}">${esc(qt.badge)}</span>
              ${qt.beginnerFriendly ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">🌱 Beginner Friendly</span>` : ""}
              <span class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">⏱ ${esc(qt.timePerQuestion)}</span>
            </div>
            <h2 class="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">${esc(qt.name)}</h2>
            <p class="text-sm text-slate-600 dark:text-slate-300 mt-1.5"><strong>What it tests:</strong> ${esc(qt.whatItTests)}</p>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1"><strong>Order / Structure Rule:</strong> ${esc(qt.orderRule)}</p>
          </div>

          <button id="mastered-btn" class="px-4 py-2 rounded-xl text-xs font-bold border transition shrink-0 ${
            mastered
              ? "bg-emerald-600 border-emerald-600 text-white"
              : "border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          }">
            ${mastered ? "✅ Mastered" : "☐ Mark as Mastered"}
          </button>
        </div>

        <!-- Action Toolbar: Video / PDF / Audio -->
        <div class="flex flex-wrap items-center gap-2.5 mt-5 pt-5 border-t border-slate-100 dark:border-slate-800">
          <button id="open-video-btn" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold shadow-sm transition">
            🎬 Full Video Explanation
          </button>
          <button id="open-pdf-btn" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs sm:text-sm font-semibold transition">
            📄 Printable PDF Cheat Sheet
          </button>
          <button id="play-summary-audio-btn" data-audio-btn="summary-${esc(qt.id)}"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition">
            ▶ Play Audio Summary
          </button>
        </div>
      </div>

      <!-- Answers Ganna Widiha (Step-by-Step) + Tips & Strategies -->
      <div class="grid md:grid-cols-2 gap-6">
        <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <h3 class="font-display font-bold text-base text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <span>🎯</span> How to Find Answers (Step-by-Step)
          </h3>
          <ol class="space-y-2.5">
            ${qt.howToGetAnswers
              .map(
                (step, i) => `
              <li class="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                <span class="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${i + 1}</span>
                <span>${esc(step)}</span>
              </li>`
              )
              .join("")}
          </ol>
        </div>

        <div class="space-y-6">
          <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
            <h3 class="font-display font-bold text-base text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <span>💡</span> Tips, Tricks & Traps to Avoid
            </h3>
            <ul class="space-y-2">
              ${qt.tipsAndTricks
                .map(
                  (tip) => `
                <li class="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span class="text-amber-500 font-bold">•</span>
                  <span>${esc(tip)}</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>

          <div class="rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/60 p-5">
            <h3 class="font-display font-bold text-sm uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-2">🧠 Pro Strategy</h3>
            <ul class="space-y-1.5">
              ${qt.strategies.map((st) => `<li class="text-sm text-slate-700 dark:text-slate-200">→ ${esc(st)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>

      <!-- Playable Audio Track Studio (Listening & Speaking + Custom Upload) -->
      ${
        hasAudioTrack
          ? `
        <div class="rounded-2xl bg-slate-900 text-white p-5 border border-slate-700 shadow-lg">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-sky-400">🎧 Interactive Audio Studio</span>
              <h3 class="font-display font-bold text-base">${esc(qt.audioTrack.title)}</h3>
            </div>
            <div class="flex items-center gap-2">
              <select onchange="IELTSUI.setAudioRate(this.value)" class="px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold">
                <option value="0.85">0.85x (Beginner)</option>
                <option value="1" selected>1.0x (Exam Speed)</option>
                <option value="1.15">1.15x (Challenge)</option>
              </select>
              <button id="track-play-btn" data-audio-btn="track-${esc(qt.id)}"
                class="px-4 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs transition">
                ▶ Play Audio
              </button>
            </div>
          </div>

          <div class="flex items-center gap-3 mb-3">
            <div id="track-wave" data-audio-wave class="wave-paused flex items-end gap-1 h-7">
              ${Array.from({ length: 18 })
                .map((_, idx) => `<span class="wave-bar w-1 bg-sky-400 rounded-full" style="height:${12 + ((idx * 7) % 16)}px;animation-delay:${(idx * 0.06).toFixed(2)}s"></span>`)
                .join("")}
            </div>
            <span class="text-xs text-slate-400">Or load your own MP3/WAV class file:</span>
            <input type="file" accept="audio/*" onchange="IELTSSkillTools.loadLocalAudio(this)" class="text-xs text-slate-300 max-w-[200px]" />
          </div>
          <audio id="local-audio-player" controls class="hidden w-full mt-2"></audio>

          <details class="mt-2">
            <summary class="cursor-pointer text-xs font-semibold text-sky-300 hover:text-sky-200">Show / Hide Audio Transcript</summary>
            <p class="mt-2 text-sm text-slate-200 leading-relaxed bg-slate-800/80 p-3 rounded-xl">${esc(qt.audioTrack.script)}</p>
          </details>
        </div>`
          : ""
      }

      <!-- Worked Example with Reveal Toggle -->
      <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">📝 Worked Example</span>
            <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white">${esc(qt.example.passageTitle)}</h3>
          </div>
          <button id="reveal-example-btn" class="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 transition">
            ${state.exampleRevealed ? "🙈 Hide Answer & Evidence" : "👁 Reveal Answer & Explanation"}
          </button>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
          <div class="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5">${esc(qt.example.paragraphLabel)}</div>
          <div>${qt.example.paragraphText}</div>
          ${
            qt.example.headingsList && qt.example.headingsList.length
              ? `<div class="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 space-y-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                   ${qt.example.headingsList.map((h) => `<div>${esc(h)}</div>`).join("")}
                 </div>`
              : ""
          }
        </div>

        <div class="${state.exampleRevealed ? "" : "hidden"} mt-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-sm">
          <div class="font-bold text-emerald-800 dark:text-emerald-300">✅ ${esc(qt.example.correctAnswer)}</div>
          <p class="text-slate-700 dark:text-slate-300 mt-1">${esc(qt.example.explanation)}</p>
        </div>
      </div>

      <!-- Interactive Exercises -->
      <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">✍️ Interactive Practice Exercise</span>
          <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white">Test Yourself Right Now</h3>
        </div>

        ${qt.exercises
          .map(
            (ex, idx) => `
          <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3" data-ex-box="${esc(ex.id)}">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-slate-500 dark:text-slate-400">Exercise ${idx + 1}</span>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${
                ex.level === "Beginner"
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                  : "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
              }">${esc(ex.level)}</span>
            </div>
            <p class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">${esc(ex.prompt)}</p>
            <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed">${esc(ex.passage)}</div>
            <div class="font-semibold text-sm text-slate-900 dark:text-white">${esc(ex.question)}</div>

            ${
              ex.type === "text"
                ? `<div class="flex flex-col sm:flex-row gap-2">
                     <input type="text" id="input-${esc(ex.id)}" placeholder="Type exact answer..."
                       class="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                     <button data-check-text="${esc(ex.id)}" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold">Check Answer</button>
                   </div>`
                : `<div class="space-y-2">
                     ${ex.options
                       .map(
                         (opt, oIdx) => `
                       <button data-check-mcq="${esc(ex.id)}" data-opt-idx="${oIdx}"
                         class="w-full text-left px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-400 text-sm text-slate-800 dark:text-slate-200 transition">
                         ${esc(opt)}
                       </button>`
                       )
                       .join("")}
                   </div>`
            }
            <div id="feedback-${esc(ex.id)}" class="hidden p-3 rounded-xl text-sm"></div>
          </div>`
          )
          .join("")}
      </div>

      ${skillData.skill === "writing" ? renderWritingPad() : ""}
      ${skillData.skill === "speaking" ? renderSpeakingRecorder() : ""}
    `;
  }

  function renderWritingPad() {
    return `
      <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-amber-600">✍️ Practice Pad</span>
            <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white">Timed Writing Practice & Word Counter</h3>
          </div>
          <div id="writing-word-count" class="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200">
            0 words (Target: 150+ T1 / 250+ T2)
          </div>
        </div>
        <textarea id="writing-pad-area" rows="8" placeholder="Draft your Introduction, Overview / Thesis, and Body Paragraphs here..."
          class="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"></textarea>
        <div class="flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-400">
          <label class="flex items-center gap-1.5"><input type="checkbox" class="rounded" /> Clear Overview / Thesis?</label>
          <label class="flex items-center gap-1.5"><input type="checkbox" class="rounded" /> All prompt parts answered?</label>
          <label class="flex items-center gap-1.5"><input type="checkbox" class="rounded" /> 4 logical paragraphs?</label>
          <label class="flex items-center gap-1.5"><input type="checkbox" class="rounded" /> Checked spelling & verb tenses?</label>
        </div>
      </div>
    `;
  }

  function renderSpeakingRecorder() {
    return `
      <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-rose-600">🎙️ Self-Review Studio</span>
            <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white">Record & Listen Back to Your Speaking Answer</h3>
          </div>
          <div class="flex items-center gap-2">
            <button id="rec-start-btn" onclick="IELTSSkillTools.toggleRecording()"
              class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition">
              ● Start Recording
            </button>
          </div>
        </div>
        <p id="rec-status" class="text-xs text-slate-500 dark:text-slate-400">Use your microphone to record a Part 1, Part 2 (2-minute), or Part 3 response and hear your pronunciation & pacing immediately.</p>
        <audio id="rec-playback" controls class="hidden w-full"></audio>
      </div>
    `;
  }

  function wireEvents(skillData, state, rerender, currentQt) {
    const searchInput = document.getElementById("qt-search");
    if (searchInput) {
      searchInput.oninput = (e) => {
        state.search = e.target.value;
        rerender();
        const fresh = document.getElementById("qt-search");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(fresh.value.length, fresh.value.length);
        }
      };
    }

    const begBtn = document.getElementById("toggle-beginner-filter-btn");
    if (begBtn) {
      begBtn.onclick = () => {
        state.onlyBeginner = !state.onlyBeginner;
        rerender();
      };
    }

    document.querySelectorAll("[data-select-qt]").forEach((btn) => {
      btn.onclick = () => {
        window.IELTSUI.stopAudio();
        state.selectedId = btn.dataset.selectQt;
        state.exampleRevealed = false;
        window.location.hash = state.selectedId;
        rerender();
      };
    });

    const masterBtn = document.getElementById("mastered-btn");
    if (masterBtn && currentQt) {
      masterBtn.onclick = () => {
        window.IELTSUI.toggleMastered(currentQt.id);
        rerender();
      };
    }

    const revBtn = document.getElementById("reveal-example-btn");
    if (revBtn) {
      revBtn.onclick = () => {
        state.exampleRevealed = !state.exampleRevealed;
        rerender();
      };
    }

    const vidBtn = document.getElementById("open-video-btn");
    if (vidBtn && currentQt) {
      vidBtn.onclick = () => {
        window.IELTSUI.openVideoModal(
          currentQt.id,
          currentQt.video,
          currentQt.howToGetAnswers,
          currentQt.resources && currentQt.resources.audioScript
        );
      };
    }

    const pdfBtn = document.getElementById("open-pdf-btn");
    if (pdfBtn && currentQt) {
      pdfBtn.onclick = () => {
        window.IELTSUI.openPdfSheet(
          (currentQt.resources && currentQt.resources.pdfTitle) || currentQt.name,
          `${skillData.title} • ${currentQt.name}`,
          (currentQt.resources && currentQt.resources.pdfChecklist) || currentQt.howToGetAnswers
        );
      };
    }

    const sumAudioBtn = document.getElementById("play-summary-audio-btn");
    if (sumAudioBtn && currentQt && currentQt.resources) {
      sumAudioBtn.onclick = () => {
        window.IELTSUI.playAudioScript("summary-" + currentQt.id, currentQt.resources.audioScript, sumAudioBtn);
      };
    }

    const trackBtn = document.getElementById("track-play-btn");
    if (trackBtn && currentQt && currentQt.audioTrack) {
      trackBtn.onclick = () => {
        const waveEl = document.getElementById("track-wave");
        window.IELTSUI.playAudioScript("track-" + currentQt.id, currentQt.audioTrack.script, trackBtn, waveEl);
      };
    }

    // MCQ Exercises
    document.querySelectorAll("[data-check-mcq]").forEach((btn) => {
      btn.onclick = () => {
        const exId = btn.dataset.checkMcq;
        const chosen = parseInt(btn.dataset.optIdx, 10);
        const ex = currentQt.exercises.find((e) => e.id === exId);
        const fb = document.getElementById("feedback-" + exId);
        if (!ex || !fb) return;

        const isRight = chosen === ex.answerIndex;
        fb.className = `p-3 rounded-xl text-sm ${
          isRight
            ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700"
            : "bg-rose-100 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 border border-rose-300 dark:border-rose-700"
        }`;
        fb.innerHTML = `<strong>${isRight ? "✅ Correct!" : "❌ Not quite."}</strong> ${esc(ex.explanation)}`;
        fb.classList.remove("hidden");
      };
    });

    // Text Completion Exercises
    document.querySelectorAll("[data-check-text]").forEach((btn) => {
      btn.onclick = () => {
        const exId = btn.dataset.checkText;
        const ex = currentQt.exercises.find((e) => e.id === exId);
        const inp = document.getElementById("input-" + exId);
        const fb = document.getElementById("feedback-" + exId);
        if (!ex || !inp || !fb) return;

        const val = inp.value.trim().toLowerCase();
        const isRight = (ex.acceptedAnswers || []).some((a) => a.toLowerCase() === val);
        fb.className = `p-3 rounded-xl text-sm ${
          isRight
            ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700"
            : "bg-rose-100 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 border border-rose-300 dark:border-rose-700"
        }`;
        fb.innerHTML = `<strong>${isRight ? "✅ Spot on!" : `❌ Answer: "${esc(ex.displayAnswer)}".`}</strong> ${esc(ex.explanation)}`;
        fb.classList.remove("hidden");
      };
    });

    // Writing word counter
    const pad = document.getElementById("writing-pad-area");
    const wc = document.getElementById("writing-word-count");
    if (pad && wc) {
      pad.oninput = () => {
        const words = pad.value.trim() ? pad.value.trim().split(/\s+/).length : 0;
        wc.textContent = `${words} words (Target: 150+ T1 / 250+ T2)`;
      };
    }
  }

  // ---- Skill Utility Tools (Timers, Voice Recorder, Local Audio Loader) ----
  let wInterval = null;
  let sInterval = null;
  let mediaRecorder = null;
  let recordedChunks = [];

  window.IELTSSkillTools = {
    startWritingTimer(mins) {
      clearInterval(wInterval);
      let secs = mins * 60;
      const disp = document.getElementById("writing-timer-display");
      wInterval = setInterval(() => {
        secs--;
        if (secs <= 0) {
          clearInterval(wInterval);
          if (disp) disp.textContent = "00:00";
          return;
        }
        const m = String(Math.floor(secs / 60)).padStart(2, "0");
        const s = String(secs % 60).padStart(2, "0");
        if (disp) disp.textContent = `${m}:${s}`;
      }, 1000);
    },
    stopWritingTimer() {
      clearInterval(wInterval);
    },
    startSpeakingTimer(secs, label) {
      clearInterval(sInterval);
      const disp = document.getElementById("speaking-timer-display");
      const lbl = document.getElementById("speaking-timer-label");
      if (lbl) lbl.textContent = label + " running...";
      sInterval = setInterval(() => {
        secs--;
        if (secs <= 0) {
          clearInterval(sInterval);
          if (disp) disp.textContent = "00:00";
          if (lbl) lbl.textContent = label + " finished!";
          return;
        }
        const m = String(Math.floor(secs / 60)).padStart(2, "0");
        const s = String(secs % 60).padStart(2, "0");
        if (disp) disp.textContent = `${m}:${s}`;
      }, 1000);
    },
    stopSpeakingTimer() {
      clearInterval(sInterval);
      const lbl = document.getElementById("speaking-timer-label");
      if (lbl) lbl.textContent = "Paused";
    },
    loadLocalAudio(input) {
      const file = input.files && input.files[0];
      const player = document.getElementById("local-audio-player");
      if (!file || !player) return;
      player.src = URL.createObjectURL(file);
      player.classList.remove("hidden");
      player.play();
    },
    async toggleRecording() {
      const btn = document.getElementById("rec-start-btn");
      const status = document.getElementById("rec-status");
      const playback = document.getElementById("rec-playback");

      if (mediaRecorder && mediaRecorder.state === "recording") {
        mediaRecorder.stop();
        if (btn) btn.textContent = "● Start Recording";
        if (status) status.textContent = "Recording saved below. Play it back to review fluency & pronunciation.";
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recordedChunks = [];
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) recordedChunks.push(e.data);
        };
        mediaRecorder.onstop = () => {
          const blob = new Blob(recordedChunks, { type: "audio/webm" });
          if (playback) {
            playback.src = URL.createObjectURL(blob);
            playback.classList.remove("hidden");
          }
          stream.getTracks().forEach((t) => t.stop());
        };
        mediaRecorder.start();
        if (btn) btn.textContent = "⏹ Stop Recording";
        if (status) status.textContent = "Recording in progress... Speak clearly into your microphone.";
      } catch (err) {
        if (status) status.textContent = "Microphone access denied or unavailable in this browser context.";
      }
    }
  };

  window.IELTSSkillRenderer = { initSkillPage };
})();
