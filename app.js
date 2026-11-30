// Logic chính của ứng dụng Toán 9 Dễ Hiểu — Trọn bộ Hình học Học kì 1 (Bài 11 → Bài 17)

(() => {
  const STORAGE_KEY = 'toan9_hinhhoc_hk1_state_v2';

  // Gộp trọn bộ 7 bài học Hình học Học kì 1 (Chương IV & Chương V)
  const LESSONS_CATALOG = [
    {
      id: 'bai-11',
      chapter: 'Chương IV',
      chapterCode: 'c4',
      shortName: 'Bài 11',
      fullName: 'Bài 11: Tỉ số lượng giác của góc nhọn',
      items: window.LESSON_DATA || []
    },
    window.LESSON_12,
    window.LESSON_13,
    window.LESSON_14,
    window.LESSON_15,
    window.LESSON_16,
    window.LESSON_17
  ].filter(Boolean);

  // Danh sách phẳng tất cả các mục (Lý thuyết + Dạng bài) để dễ tra cứu & nhảy bài
  const ALL_ITEMS = LESSONS_CATALOG.flatMap(lesson =>
    lesson.items.map(it => ({ ...it, parentLessonId: lesson.id, parentLessonName: lesson.shortName }))
  );

  let state = loadState();
  let currentItemId = state.currentItemId && findItem(state.currentItemId)
    ? state.currentItemId
    : ALL_ITEMS[0].id;
  let currentMotionIdx = 0;
  let autoPlayTimer = null;
  let returnBookmark = null; // { itemId, title }
  let pendingChestExId = null;
  let quickPeekItemId = null;
  let cheatScope = 'lesson'; // 'lesson' | 'all'

  // Lab states
  let labAngle = 37;
  let labScale = 1.0;
  let labFocus = 'B';

  function defaultState() {
    return {
      currentItemId: ALL_ITEMS[0].id,
      visitedItems: { [ALL_ITEMS[0].id]: true },
      solvedExercises: {},
      essayProgress: {},
      claimedChests: {},
      animals: {}
    };
  }

  function getEssaysForItem(itemId) {
    return (window.SCAFFOLD_ESSAYS && window.SCAFFOLD_ESSAYS[itemId]) || [];
  }

  function getItemTaskIds(item) {
    const essays = getEssaysForItem(item.id).map(e => e.id);
    const mcqs = (item.exercises || []).map(e => e.id);
    return [...essays, ...mcqs];
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('toan9_bai11_state_v1');
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        currentItemId: parsed.currentItemId || parsed.currentLessonId || ALL_ITEMS[0].id,
        visitedItems: parsed.visitedItems || parsed.visitedLessons || { [ALL_ITEMS[0].id]: true }
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    state.currentItemId = currentItemId;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function findItem(id) {
    return ALL_ITEMS.find(x => x.id === id);
  }

  function getCurrentItem() {
    return findItem(currentItemId) || ALL_ITEMS[0];
  }
  window.getCurrentLessonContext = getCurrentItem;

  function getCurrentLessonObj() {
    const item = getCurrentItem();
    return LESSONS_CATALOG.find(l => l.id === item.parentLessonId) || LESSONS_CATALOG[0];
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
    const btn = document.getElementById('motionPlayBtn');
    if (btn) btn.textContent = '▶ Phát tự động';
  }

  // ==================== GLOBAL PROGRESS & LESSON BAR ====================
  function updateGlobalProgress() {
    const allIds = ALL_ITEMS.flatMap(it => getItemTaskIds(it));
    const solvedCount = allIds.filter(id => state.solvedExercises[id]).length;
    const totalCount = allIds.length;
    const pct = totalCount ? Math.round((solvedCount / totalCount) * 100) : 0;

    const fill = document.getElementById('globalProgressFill');
    const txt = document.getElementById('globalProgressText');
    if (fill) fill.style.width = `${pct}%`;
    if (txt) txt.textContent = `${solvedCount}/${totalCount} (${pct}%)`;

    const uniqueAnimals = Object.keys(state.animals).length;
    const badge = document.getElementById('zooCountBadge');
    if (badge) badge.textContent = `${uniqueAnimals}/${CUTE_ANIMALS.length}`;

    const curLesson = getCurrentLessonObj();
    const sub = document.getElementById('topbarSubtitle');
    if (sub) sub.textContent = `${curLesson.chapter} • ${curLesson.fullName}`;
  }

  function renderLessonBar() {
    const inner = document.getElementById('lessonBarInner');
    if (!inner) return;
    const curLesson = getCurrentLessonObj();
    let html = '';
    let lastChap = '';

    LESSONS_CATALOG.forEach(lesson => {
      if (lesson.chapter !== lastChap) {
        lastChap = lesson.chapter;
        const label = lesson.chapter === 'Chương IV' ? 'Chương IV: Tam giác vuông' : 'Chương V: Đường tròn';
        html += `<span class="chapter-pill ${lesson.chapterCode}">${label}</span>`;
      }
      const taskIds = lesson.items.flatMap(it => getItemTaskIds(it));
      const solved = taskIds.filter(id => state.solvedExercises[id]).length;
      const done = taskIds.length > 0 && solved === taskIds.length;
      const active = lesson.id === curLesson.id;

      html += `
        <button class="lesson-chip ${active ? 'active' : ''}" data-select-lesson="${lesson.id}" title="${lesson.fullName}">
          <span>${lesson.shortName}</span>
          <span class="lesson-chip-prog ${done ? 'done' : ''}">${done ? '✓' : `${solved}/${taskIds.length}`}</span>
        </button>
      `;
    });

    inner.innerHTML = html;
    inner.querySelectorAll('.lesson-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetLesson = LESSONS_CATALOG.find(l => l.id === btn.dataset.selectLesson);
        if (targetLesson && targetLesson.items.length > 0) {
          SoundFX.click();
          navigateToItem(targetLesson.items[0].id, false);
        }
      });
    });
  }

  // ==================== SIDEBAR (SỔ TAY BÍ KÍP) ====================
  function renderSidebar() {
    const roadmapEl = document.getElementById('sidebarRoadmap');
    const cheatEl = document.getElementById('sidebarCheatsheet');
    const curLesson = getCurrentLessonObj();

    // Tab 1: Roadmap for current lesson
    const groups = [];
    curLesson.items.forEach(item => {
      let g = groups.find(x => x.name === item.group);
      if (!g) {
        g = { name: item.group, items: [] };
        groups.push(g);
      }
      g.items.push(item);
    });

    roadmapEl.innerHTML = groups.map(g => `
      <div class="nav-section-group">
        <div class="nav-section-title">📂 ${g.name}</div>
        ${g.items.map(item => {
          const isActive = item.id === currentItemId;
          const taskIds = getItemTaskIds(item);
          const solved = taskIds.filter(id => state.solvedExercises[id]).length;
          const allDone = taskIds.length > 0 && solved === taskIds.length;
          return `
            <button class="nav-item ${isActive ? 'active' : ''}" data-item-id="${item.id}">
              <span class="nav-item-icon">${item.icon}</span>
              <div class="nav-item-body">
                <div class="nav-item-name">${item.shortTitle}</div>
                <div class="nav-item-meta">
                  <span class="nav-badge-type ${item.kind}">${item.kind === 'theory' ? 'Lý thuyết' : 'Dạng bài tập'}</span>
                  ${taskIds.length > 0
                    ? `<span class="${allDone ? 'nav-badge-done' : ''}">${allDone ? '✅ Đã xong' : `${solved}/${taskIds.length} bài`}</span>`
                    : (state.visitedItems[item.id] ? '<span class="nav-badge-done">✓ Đã xem</span>' : '')
                  }
                </div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `).join('');

    // Tab 2: Quick Cheat Sheet (current lesson OR full HK1)
    const cheatItems = cheatScope === 'lesson'
      ? curLesson.items.map(it => ({ ...it, parentLessonName: curLesson.shortName }))
      : ALL_ITEMS;

    cheatEl.innerHTML = `
      <div class="cheat-scope-bar">
        <button class="cheat-scope-btn ${cheatScope === 'lesson' ? 'active' : ''}" data-scope="lesson">📌 ${curLesson.shortName}</button>
        <button class="cheat-scope-btn ${cheatScope === 'all' ? 'active' : ''}" data-scope="all">📚 Cả Học kì 1 (${ALL_ITEMS.length})</button>
      </div>
      ${cheatItems.map(item => `
        <div class="cheat-card">
          <span class="cheat-card-tag ${item.kind === 'theory' ? 'theory' : 'formula'}">${cheatScope === 'all' ? `${item.parentLessonName} • ` : ''}${item.cheatTag}</span>
          <div class="cheat-card-title">${item.shortTitle}</div>
          <div class="cheat-card-summary">${item.cheatSummary}</div>
          <div class="cheat-card-actions">
            <button class="btn-cheat-peek" data-peek-id="${item.id}">👁 Xem nhanh</button>
            <button class="btn-cheat-go" data-jump-id="${item.id}">📖 Xem bài giảng</button>
          </div>
        </div>
      `).join('')}
    `;

    // Bind events
    roadmapEl.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        navigateToItem(btn.dataset.itemId, false);
        closeMobileSidebar();
      });
    });

    cheatEl.querySelectorAll('.cheat-scope-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        cheatScope = btn.dataset.scope;
        SoundFX.click();
        renderSidebar();
      });
    });

    cheatEl.querySelectorAll('.btn-cheat-peek').forEach(btn => {
      btn.addEventListener('click', () => openQuickPeek(btn.dataset.peekId));
    });

    cheatEl.querySelectorAll('.btn-cheat-go').forEach(btn => {
      btn.addEventListener('click', () => {
        navigateToItem(btn.dataset.jumpId, true);
        closeMobileSidebar();
      });
    });
  }

  function navigateToItem(targetId, saveReturnIfFromExercise = false) {
    if (saveReturnIfFromExercise && currentItemId !== targetId) {
      const cur = getCurrentItem();
      if (cur.kind === 'ex-type') {
        returnBookmark = { itemId: cur.id, title: `${cur.parentLessonName} — ${cur.shortTitle}` };
        updateReturnBanner();
      }
    } else if (!saveReturnIfFromExercise && returnBookmark && targetId === returnBookmark.itemId) {
      returnBookmark = null;
      updateReturnBanner();
    }

    stopAutoPlay();
    currentItemId = targetId;
    currentMotionIdx = 0;
    state.visitedItems[targetId] = true;
    saveState();

    renderLessonBar();
    renderSidebar();
    renderMainStage();
    updateGlobalProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateReturnBanner() {
    const banner = document.getElementById('returnBanner');
    const titleEl = document.getElementById('returnFromTitle');
    if (returnBookmark && returnBookmark.itemId !== currentItemId) {
      titleEl.textContent = returnBookmark.title;
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }

  // ==================== MAIN STAGE RENDERER ====================
  function renderMainStage() {
    const item = getCurrentItem();
    const stage = document.getElementById('mainStage');
    const idx = ALL_ITEMS.findIndex(x => x.id === item.id);
    const prevItem = idx > 0 ? ALL_ITEMS[idx - 1] : null;
    const nextItem = idx < ALL_ITEMS.length - 1 ? ALL_ITEMS[idx + 1] : null;

    let html = `
      <section class="lesson-hero">
        <div class="hero-eyebrow ${item.kind}">
          ${item.parentLessonName} • ${item.kind === 'theory' ? '📘 BÀI GIẢNG LÝ THUYẾT' : '🎯 DẠNG BÀI TẬP & CÔNG THỨC GIẢI CHI TIẾT'}
        </div>
        <h1>${item.title}</h1>
        <p class="lesson-hero-desc">${item.desc}</p>
      </section>
    `;

    const glossaryList = (window.SYMBOL_GLOSSARY && window.SYMBOL_GLOSSARY[item.id]) || [];
    if (glossaryList.length > 0) {
      html += `
        <section class="glossary-card">
          <div class="glossary-header">
            <div class="glossary-title">🔤 Giải mã Ký hiệu trước khi học (Đọc 10 giây là hiểu hết công thức!)</div>
            <span class="glossary-sub">Trâm Bầu xem qua mấy chữ viết tắt này trước khi vào bài nha 🌸</span>
          </div>
          <div class="glossary-grid">
            ${glossaryList.map(g => `
              <div class="glossary-item">
                <div class="glossary-sym">${g.sym}</div>
                <div>
                  <div class="glossary-read">Đọc là: ${g.read}</div>
                  <div class="glossary-mean">${g.mean}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    if (item.analogy) {
      html += `
        <section class="analogy-box">
          <div class="analogy-icon">${item.analogy.icon}</div>
          <div>
            <div class="analogy-title">${item.analogy.title}</div>
            <div class="analogy-text" style="white-space: pre-line;">${item.analogy.text}</div>
          </div>
        </section>
      `;
    }

    if (item.generalFormula) {
      html += `
        <section class="formula-card">
          <div class="formula-card-header">
            <div class="formula-card-title">📌 Công thức chung &amp; Phương pháp giải ${item.shortTitle}</div>
            <span class="formula-saved-badge">✓ Đã lưu vào Sổ Tay Bí Kíp</span>
          </div>
          <div class="formula-steps-list">
            ${item.generalFormula.map((step, i) => `
              <div class="formula-step-item">
                <span class="formula-step-num">${i + 1}</span>
                <span>${step}</span>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    if (item.motionSteps && item.motionSteps.length > 0) {
      html += `
        <section class="motion-player" id="motionPlayer">
          <div class="motion-player-header">
            <div class="motion-player-title">
              <span class="live-dot"></span>
              <span>🎬 Bài giảng Motion Trực Quan Từng Bước</span>
            </div>
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn-ppt-open" id="openPptBtn" title="Phóng to toàn màn hình như xem PowerPoint">🖥️ Phóng to toàn màn hình (PPT)</button>
              <div class="motion-step-counter" id="motionCounter">Bước 1 / ${item.motionSteps.length}</div>
            </div>
          </div>
          <div class="motion-stage" id="motionStageBody"></div>
          <div class="motion-controls">
            <div class="motion-btn-group">
              <button class="btn-ctrl" id="motionPrevBtn">⏮ Bước trước</button>
              <button class="btn-ctrl play-btn" id="motionPlayBtn">▶ Phát tự động</button>
              <button class="btn-ctrl" id="motionNextBtn">Bước tiếp ⏭</button>
            </div>
            <div class="motion-dots" id="motionDots">
              ${item.motionSteps.map((_, i) => `<button class="motion-dot ${i === 0 ? 'active' : ''}" data-step-idx="${i}" title="Bước ${i + 1}"></button>`).join('')}
            </div>
          </div>
        </section>
      `;
    }

    if (item.showSpecialTable) {
      html += `
        <section class="solution-walkthrough">
          <h3>📊 Bảng giá trị lượng giác chuẩn SGK (Trang 69)</h3>
          <div class="trig-table-wrap">
            <table class="trig-table">
              <thead><tr><th>Góc α</th><th>30°</th><th>45°</th><th>60°</th></tr></thead>
              <tbody>
                <tr><th>sin α (tăng ↑)</th><td>${frac('1','2')}</td><td>${frac('√2','2')}</td><td>${frac('√3','2')}</td></tr>
                <tr><th>cos α (giảm ↓)</th><td>${frac('√3','2')}</td><td>${frac('√2','2')}</td><td>${frac('1','2')}</td></tr>
                <tr><th>tan α (tăng ↑)</th><td>${frac('√3','3')}</td><td>1</td><td>√3</td></tr>
                <tr><th>cot α (giảm ↓)</th><td>√3</td><td>1</td><td>${frac('√3','3')}</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      `;
    }

    // Interactive Labs
    if (item.interactiveLab === 'triangle-lab') html += renderTriangleLabShell();
    if (item.interactiveLab === 'casio-lab') html += renderCasioLabShell();
    if (item.interactiveLab === 'sector-lab') html += renderSectorLabShell();
    if (item.interactiveLab === 'line-circle-lab') html += renderLineCircleLabShell();
    if (item.interactiveLab === 'two-circles-lab') html += renderTwoCirclesLabShell();

    // Fun Facts / Math History Stories
    const funFacts = (window.FUN_FACTS && window.FUN_FACTS[item.id]) || [];
    if (funFacts.length > 0) {
      html += `
        <section class="funfacts-section">
          <div class="funfacts-header">
            <div class="funfacts-title">☕ Góc Chuyện Vui Bên Lề (Thư giãn 30 giây cùng Trâm Bầu!)</div>
            <span class="funfacts-sub">✨ Chuyện thật 100% trong lịch sử Toán học</span>
          </div>
          <div class="funfact-list">
            ${funFacts.map(ff => `
              <div class="funfact-card">
                <div class="funfact-emoji">${ff.emoji}</div>
                <div>
                  <span class="funfact-tag">${ff.tag}</span>
                  <div class="funfact-heading">${ff.title}</div>
                  <div class="funfact-story">${ff.story}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    if (item.lineByLine && item.lineByLine.length > 0) {
      html += `
        <section class="solution-walkthrough">
          <h3>✍️ Trình bày bài giải mẫu từng dòng (Kèm giải thích "Tại sao viết vậy?")</h3>
          ${item.lineByLine.map((row, i) => `
            <div class="sol-line-card">
              <div class="sol-line-math">
                <span class="sol-line-num">Dòng ${i + 1}</span>
                ${row.math}
              </div>
              <div class="sol-line-why">
                <strong>💡 Tại sao làm vậy?</strong> ${row.why}
              </div>
            </div>
          `).join('')}
        </section>
      `;
    }

    if ((item.exercises && item.exercises.length > 0) || getEssaysForItem(item.id).length > 0) {
      html += renderPracticeArea(item);
    }

    html += `
      <div class="stage-footer-nav">
        <div>
          ${prevItem ? `<button class="btn-secondary" id="prevItemBtn">← ${prevItem.parentLessonName}: ${prevItem.shortTitle}</button>` : ''}
        </div>
        <div>
          ${nextItem ? `<button class="btn-primary" id="nextItemBtn">Tiếp theo: ${nextItem.parentLessonName} — ${nextItem.shortTitle} →</button>` : '<span class="chest-reward-pill">🏆 Chúc mừng em đã hoàn thành trọn bộ Hình học Học kì 1!</span>'}
        </div>
      </div>
    `;

    stage.innerHTML = html;

    if (item.motionSteps && item.motionSteps.length > 0) {
      renderMotionStep();
      bindMotionPlayerEvents(item);
    }

    if (item.interactiveLab === 'triangle-lab') bindTriangleLab();
    if (item.interactiveLab === 'casio-lab') bindCasioLab();
    if (item.interactiveLab === 'sector-lab') bindSectorLab();
    if (item.interactiveLab === 'line-circle-lab') bindLineCircleLab();
    if (item.interactiveLab === 'two-circles-lab') bindTwoCirclesLab();

    if (getEssaysForItem(item.id).length > 0) bindEssayEvents(item);
    if (item.exercises) bindExerciseEvents(item);

    const prevBtn = document.getElementById('prevItemBtn');
    if (prevBtn && prevItem) prevBtn.addEventListener('click', () => navigateToItem(prevItem.id));
    const nextBtn = document.getElementById('nextItemBtn');
    if (nextBtn && nextItem) nextBtn.addEventListener('click', () => navigateToItem(nextItem.id));
  }

  // ==================== MOTION PLAYER ====================
  function renderMotionStep() {
    const item = getCurrentItem();
    const steps = item.motionSteps;
    const step = steps[currentMotionIdx];
    const body = document.getElementById('motionStageBody');
    if (!body || !step) return;

    document.getElementById('motionCounter').textContent = `Bước ${currentMotionIdx + 1} / ${steps.length}`;
    document.getElementById('motionPrevBtn').disabled = currentMotionIdx === 0;
    document.getElementById('motionNextBtn').disabled = currentMotionIdx === steps.length - 1;

    body.innerHTML = `
      <div class="motion-visual clickable-ppt" id="motionVisualPptTrigger" title="Bấm để phóng to toàn màn hình như PowerPoint">${step.visual()}</div>
      <div class="motion-narration">
        <span class="motion-step-badge">${step.badge}</span>
        <div class="motion-step-heading">${step.heading}</div>
        <div class="motion-step-math">${step.math}</div>
        <div class="motion-step-explain" style="white-space: pre-line;">${step.explain}</div>
        <div class="motion-why-box">
          <strong>🤔 Tại sao lại như vậy?</strong> ${step.why}
        </div>
      </div>
    `;

    const trigger = document.getElementById('motionVisualPptTrigger');
    if (trigger) trigger.addEventListener('click', openPptMode);

    document.querySelectorAll('#motionDots .motion-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentMotionIdx);
    });

    if (isPptOpen()) renderPptSlide();
  }

  function isPptOpen() {
    const m = document.getElementById('pptModal');
    return m && !m.classList.contains('hidden');
  }

  function openPptMode() {
    const item = getCurrentItem();
    if (!item.motionSteps || item.motionSteps.length === 0) return;
    document.getElementById('pptLessonTitle').textContent = `${item.parentLessonName} — ${item.shortTitle}`;
    document.getElementById('pptModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderPptSlide();
    SoundFX.click();
  }

  function closePptMode() {
    const m = document.getElementById('pptModal');
    if (m) m.classList.add('hidden');
    document.body.style.overflow = '';
    SoundFX.click();
  }

  function renderPptSlide() {
    const item = getCurrentItem();
    const steps = item.motionSteps || [];
    const step = steps[currentMotionIdx];
    if (!step) return;

    document.getElementById('pptCounter').textContent = `Slide ${currentMotionIdx + 1} / ${steps.length}`;
    document.getElementById('pptPrevBtn').disabled = currentMotionIdx === 0;
    document.getElementById('pptNextBtn').disabled = currentMotionIdx === steps.length - 1;
    document.getElementById('pptPlayBtn').textContent = autoPlayTimer ? '⏸ Tạm dừng' : '▶ Tự động chiếu';

    document.getElementById('pptCanvas').innerHTML = `
      <div class="ppt-visual-box">${step.visual()}</div>
      <div class="ppt-text-box">
        <span class="ppt-badge">${step.badge}</span>
        <div class="ppt-heading">${step.heading}</div>
        <div class="ppt-math">${step.math}</div>
        <div class="ppt-explain">${step.explain}</div>
        <div class="ppt-why"><strong>🤔 Tại sao lại như vậy?</strong> ${step.why}</div>
      </div>
    `;

    const dotsWrap = document.getElementById('pptDots');
    dotsWrap.innerHTML = steps.map((_, i) => `<button class="motion-dot ${i === currentMotionIdx ? 'active' : ''}" data-ppt-dot="${i}" title="Slide ${i + 1}"></button>`).join('');
    dotsWrap.querySelectorAll('.motion-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        stopAutoPlay();
        currentMotionIdx = Number(dot.dataset.pptDot);
        SoundFX.click();
        renderMotionStep();
      });
    });
  }

  function bindMotionPlayerEvents(item) {
    const steps = item.motionSteps;
    const openPptBtn = document.getElementById('openPptBtn');
    if (openPptBtn) openPptBtn.addEventListener('click', openPptMode);

    document.getElementById('motionPrevBtn').addEventListener('click', () => {
      stopAutoPlay();
      if (currentMotionIdx > 0) { currentMotionIdx--; SoundFX.click(); renderMotionStep(); }
    });
    document.getElementById('motionNextBtn').addEventListener('click', () => {
      stopAutoPlay();
      if (currentMotionIdx < steps.length - 1) { currentMotionIdx++; SoundFX.click(); renderMotionStep(); }
    });
    document.getElementById('motionPlayBtn').addEventListener('click', toggleAutoPlay);
    document.querySelectorAll('#motionDots .motion-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        stopAutoPlay();
        currentMotionIdx = Number(dot.dataset.stepIdx);
        SoundFX.click();
        renderMotionStep();
      });
    });
  }

  function toggleAutoPlay() {
    const item = getCurrentItem();
    const steps = item.motionSteps || [];
    if (autoPlayTimer) {
      stopAutoPlay();
      if (isPptOpen()) renderPptSlide();
      return;
    }
    if (currentMotionIdx >= steps.length - 1) {
      currentMotionIdx = 0;
      renderMotionStep();
    }
    const playBtn = document.getElementById('motionPlayBtn');
    if (playBtn) playBtn.textContent = '⏸ Tạm dừng';
    const pptPlayBtn = document.getElementById('pptPlayBtn');
    if (pptPlayBtn) pptPlayBtn.textContent = '⏸ Tạm dừng';

    autoPlayTimer = setInterval(() => {
      if (currentMotionIdx < steps.length - 1) {
        currentMotionIdx++;
        renderMotionStep();
      } else {
        stopAutoPlay();
        if (isPptOpen()) renderPptSlide();
      }
    }, 4500);
  }

  // ==================== INTERACTIVE LABS (5 LABS FOR HK1) ====================
  function renderTriangleLabShell() {
    return `
      <section class="lab-card">
        <div class="lab-header">
          <span style="font-size:24px">🔬</span>
          <div>
            <h3>Phòng thí nghiệm tương tác: Tự tay kéo góc &amp; phóng to tam giác!</h3>
            <p style="font-size:13.5px; color:#475569; font-weight:600;">Đổi góc B ↔ C xem cạnh ĐỐI – KỀ đổi chỗ thế nào, và phóng to tam giác xem tỉ số có đổi không nhé!</p>
          </div>
        </div>
        <div class="lab-grid">
          <div class="motion-visual" id="labTriangleSvgWrap"></div>
          <div class="lab-controls">
            <div>
              <div style="font-weight:800; font-size:13.5px; margin-bottom:6px;">1. Em muốn đứng ở góc nào?</div>
              <div class="angle-toggle-group">
                <button class="btn-angle-toggle active" data-focus="B">Đứng ở góc B</button>
                <button class="btn-angle-toggle" data-focus="C">Đứng ở góc C</button>
              </div>
            </div>
            <div class="slider-group">
              <label><span>2. Độ lớn góc B:</span><span id="labAngleVal" style="color:var(--primary)">37°</span></label>
              <input type="range" id="labAngleSlider" min="20" max="70" value="${labAngle}" />
            </div>
            <div class="slider-group">
              <label><span>3. Phóng to / Thu nhỏ tam giác:</span><span id="labScaleVal" style="color:var(--mint)">1.0×</span></label>
              <input type="range" id="labScaleSlider" min="6" max="14" value="10" />
            </div>
            <div class="lab-readout-grid" id="labReadout"></div>
          </div>
        </div>
      </section>
    `;
  }

  function bindTriangleLab() {
    const angleSlider = document.getElementById('labAngleSlider');
    const scaleSlider = document.getElementById('labScaleSlider');
    const toggleBtns = document.querySelectorAll('.btn-angle-toggle');
    function draw() {
      const rad = (labAngle * Math.PI) / 180;
      const hypLen = 10 * labScale;
      const acLen = hypLen * Math.sin(rad);
      const abLen = hypLen * Math.cos(rad);
      const maxBase = 175 * (labScale / 1.2);
      const bx = 55, by = 205;
      const ax = bx + Math.max(60, Math.min(220, maxBase * Math.cos(rad) * 1.45));
      const ay = by, cx = ax;
      const cy = ay - Math.max(45, Math.min(160, maxBase * Math.sin(rad) * 1.45));
      const isB = labFocus === 'B';
      const acColor = isB ? '#E11D48' : '#0284C7';
      const abColor = isB ? '#0284C7' : '#E11D48';

      document.getElementById('labTriangleSvgWrap').innerHTML = `
        <svg viewBox="0 0 340 240">
          <polygon points="${bx},${by} ${ax},${ay} ${cx},${cy}" fill="#F8FAFC"/>
          <rect x="${ax-14}" y="${ay-14}" width="14" height="14" fill="none" stroke="#0F172A" stroke-width="2"/>
          <line x1="${ax}" y1="${ay}" x2="${cx}" y2="${cy}" stroke="${acColor}" stroke-width="5" stroke-linecap="round"/>
          <line x1="${bx}" y1="${by}" x2="${ax}" y2="${ay}" stroke="${abColor}" stroke-width="5" stroke-linecap="round"/>
          <line x1="${bx}" y1="${by}" x2="${cx}" y2="${cy}" stroke="#7C3AED" stroke-width="4" stroke-linecap="round"/>
          <text x="${bx-16}" y="${by+6}" font-size="16" font-weight="900" fill="${isB ? '#D97706' : '#0F172A'}">B (${labAngle}°)</text>
          <text x="${ax+8}" y="${ay+8}" font-size="16" font-weight="900">A</text>
          <text x="${cx+6}" y="${cy-6}" font-size="16" font-weight="900" fill="${!isB ? '#D97706' : '#0F172A'}">C (${90-labAngle}°)</text>
          <text x="${ax+8}" y="${(ay+cy)/2}" font-size="12.5" font-weight="900" fill="${acColor}">${isB ? 'ĐỐI' : 'KỀ'} = ${acLen.toFixed(1)}</text>
          <text x="${(bx+ax)/2}" y="${by+20}" text-anchor="middle" font-size="12.5" font-weight="900" fill="${abColor}">${isB ? 'KỀ' : 'ĐỐI'} = ${abLen.toFixed(1)}</text>
          <text x="${(bx+cx)/2-12}" y="${(by+cy)/2-8}" text-anchor="end" font-size="12.5" font-weight="900" fill="#7C3AED">HUYỀN = ${hypLen.toFixed(1)}</text>
        </svg>
      `;
      const activeDeg = isB ? labAngle : (90 - labAngle);
      const r = (activeDeg * Math.PI) / 180;
      document.getElementById('labAngleVal').textContent = `${labAngle}°`;
      document.getElementById('labScaleVal').textContent = `${labScale.toFixed(1)}×`;
      document.getElementById('labReadout').innerHTML = `
        <div class="lab-readout-item" style="color:#E11D48">sin ${labFocus} (${activeDeg}°) = ${Math.sin(r).toFixed(3)}</div>
        <div class="lab-readout-item" style="color:#0284C7">cos ${labFocus} (${activeDeg}°) = ${Math.cos(r).toFixed(3)}</div>
        <div class="lab-readout-item" style="color:#7C3AED">tan ${labFocus} (${activeDeg}°) = ${Math.tan(r).toFixed(3)}</div>
        <div class="lab-readout-item" style="color:#059669">cot ${labFocus} (${activeDeg}°) = ${(1/Math.tan(r)).toFixed(3)}</div>
      `;
    }
    angleSlider.addEventListener('input', e => { labAngle = Number(e.target.value); draw(); });
    scaleSlider.addEventListener('input', e => { labScale = Number(e.target.value) / 10; draw(); });
    toggleBtns.forEach(btn => btn.addEventListener('click', () => {
      labFocus = btn.dataset.focus;
      toggleBtns.forEach(b => b.classList.toggle('active', b === btn));
      SoundFX.click(); draw();
    }));
    draw();
  }

  function renderCasioLabShell() {
    return `
      <section class="lab-card">
        <div class="lab-header"><span style="font-size:24px">🧮</span><div><h3>Máy tính Casio ảo — Thử bấm ngay trên màn hình!</h3><p style="font-size:13.5px; color:#475569; font-weight:600;">Dùng để tập bấm cả chiều xuôi và chiều ngược (SHIFT) ngay tại đây!</p></div></div>
        <div class="lab-grid">
          <div style="background:#f8fafc; padding:16px; border-radius:14px; border:1px solid var(--border);">
            <div style="font-weight:900; color:var(--primary-dark); margin-bottom:10px;">▶ Chiều xuôi: Nhập góc → Tính tỉ số</div>
            <div style="display:flex; gap:8px; align-items:center; margin-bottom:10px;">
              <input type="number" id="casioDeg" value="40" min="0" max="89" style="width:74px; padding:7px; border-radius:8px; border:1.5px solid #cbd5e1; font-weight:800;" /> <strong>°</strong>
              <input type="number" id="casioMin" value="12" min="0" max="59" style="width:74px; padding:7px; border-radius:8px; border:1.5px solid #cbd5e1; font-weight:800;" /> <strong>'</strong>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="btn-ctrl" data-cf="sin">sin</button><button class="btn-ctrl" data-cf="cos">cos</button><button class="btn-ctrl" data-cf="tan">tan</button><button class="btn-ctrl" data-cf="cot">cot (1/tan)</button>
            </div>
            <div id="casioFwdOut" style="margin-top:10px; font-weight:900; color:#065f46; font-size:15px;"></div>
          </div>
          <div style="background:#f8fafc; padding:16px; border-radius:14px; border:1px solid var(--border);">
            <div style="font-weight:900; color:#b45309; margin-bottom:10px;">◀ Chiều ngược (SHIFT): Nhập số → Tìm góc</div>
            <div style="display:flex; gap:8px; align-items:center; margin-bottom:10px;">
              <input type="number" id="casioVal" value="0.2368" step="0.0001" style="width:140px; padding:7px; border-radius:8px; border:1.5px solid #cbd5e1; font-weight:800;" />
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="btn-ctrl" data-ci="asin">SHIFT sin</button><button class="btn-ctrl" data-ci="acos">SHIFT cos</button><button class="btn-ctrl" data-ci="atan">SHIFT tan</button><button class="btn-ctrl" data-ci="acot">SHIFT cot</button>
            </div>
            <div id="casioInvOut" style="margin-top:10px; font-weight:900; color:#9a3412; font-size:15px;"></div>
          </div>
        </div>
      </section>
    `;
  }

  function toDMS(degDecimal) {
    const d = Math.floor(degDecimal);
    const mFloat = (degDecimal - d) * 60;
    const m = Math.floor(mFloat);
    const s = (mFloat - m) * 60;
    const roundedMin = s >= 30 ? m + 1 : m;
    return { raw: `${d}°${m}'${s.toFixed(1)}"`, rounded: `${roundedMin === 60 ? d + 1 : d}°${roundedMin === 60 ? 0 : roundedMin}'` };
  }

  function bindCasioLab() {
    document.querySelectorAll('[data-cf]').forEach(btn => btn.addEventListener('click', () => {
      const d = Number(document.getElementById('casioDeg').value) || 0;
      const m = Number(document.getElementById('casioMin').value) || 0;
      const rad = ((d + m / 60) * Math.PI) / 180;
      const fn = btn.dataset.cf;
      const val = fn === 'sin' ? Math.sin(rad) : fn === 'cos' ? Math.cos(rad) : fn === 'tan' ? Math.tan(rad) : 1 / Math.tan(rad);
      SoundFX.click();
      document.getElementById('casioFwdOut').textContent = `${fn}(${d}°${m}') = ${val.toFixed(6)} ≈ ${val.toFixed(3)}`;
    }));
    document.querySelectorAll('[data-ci]').forEach(btn => btn.addEventListener('click', () => {
      const v = Number(document.getElementById('casioVal').value);
      const fn = btn.dataset.ci;
      const out = document.getElementById('casioInvOut');
      if ((fn === 'asin' || fn === 'acos') && (v <= 0 || v >= 1)) { out.textContent = '⚠️ Sin/Cos góc nhọn phải nằm giữa 0 và 1!'; return; }
      const deg = (fn === 'asin' ? Math.asin(v) : fn === 'acos' ? Math.acos(v) : fn === 'atan' ? Math.atan(v) : Math.atan(1 / v)) * 180 / Math.PI;
      const dms = toDMS(deg);
      SoundFX.click();
      out.textContent = `Góc = ${deg.toFixed(4)}° = ${dms.raw} ⇒ Làm tròn: ${dms.rounded}`;
    }));
  }

  // Lab 3 (Bài 15): Interactive Pizza Sector Lab
  function renderSectorLabShell() {
    return `
      <section class="lab-card">
        <div class="lab-header"><span style="font-size:24px">🍕</span><div><h3>Phòng thí nghiệm Hình quạt tròn (Cắt bánh Pizza!)</h3><p style="font-size:13.5px; color:#475569; font-weight:600;">Kéo góc n° và bán kính R xem độ dài cung l và diện tích miếng quạt thay đổi ngay lập tức!</p></div></div>
        <div class="lab-grid">
          <div class="motion-visual" id="sectorLabSvg"></div>
          <div class="lab-controls">
            <div class="slider-group"><label><span>Góc ở tâm n°:</span><span id="secDegVal" style="color:var(--primary)">90°</span></label><input type="range" id="secDegSlider" min="30" max="300" step="15" value="90" /></div>
            <div class="slider-group"><label><span>Bán kính R:</span><span id="secRVal" style="color:var(--mint)">6 cm</span></label><input type="range" id="secRSlider" min="2" max="12" value="6" /></div>
            <div class="lab-readout-grid" id="secReadout"></div>
          </div>
        </div>
      </section>
    `;
  }

  function bindSectorLab() {
    const degS = document.getElementById('secDegSlider');
    const rS = document.getElementById('secRSlider');
    function draw() {
      const n = Number(degS.value), R = Number(rS.value);
      document.getElementById('secDegVal').textContent = `${n}°`;
      document.getElementById('secRVal').textContent = `${R} cm`;
      document.getElementById('sectorLabSvg').innerHTML = MotionSVG.sectorAndRing('sector', { deg: n, R: `${R} cm` });
      const lPi = (n * R) / 180;
      const sPi = (n * R * R) / 360;
      document.getElementById('secReadout').innerHTML = `
        <div class="lab-readout-item" style="color:#E11D48">Độ dài cung l = ${lPi.toFixed(2)}π ≈ ${(lPi*3.14).toFixed(2)} cm</div>
        <div class="lab-readout-item" style="color:#D97706">Diện tích quạt S = ${sPi.toFixed(2)}π ≈ ${(sPi*3.14).toFixed(2)} cm²</div>
      `;
    }
    degS.addEventListener('input', draw);
    rS.addEventListener('input', draw);
    draw();
  }

  // Lab 4 (Bài 16): Drag line closer/farther from circle
  function renderLineCircleLabShell() {
    return `
      <section class="lab-card">
        <div class="lab-header"><span style="font-size:24px">🌅</span><div><h3>Phòng thí nghiệm: Kéo đường thẳng lại gần đường tròn (R = 5 cm)!</h3><p style="font-size:13.5px; color:#475569; font-weight:600;">Kéo khoảng cách d để thấy đúng khoảnh khắc d = 5 cm đường thẳng trở thành TIẾP TUYẾN!</p></div></div>
        <div class="lab-grid">
          <div class="motion-visual" id="lcLabSvg"></div>
          <div class="lab-controls">
            <div class="slider-group"><label><span>Khoảng cách d từ tâm O đến đường thẳng:</span><span id="lcDVal" style="color:var(--primary)">5 cm</span></label><input type="range" id="lcDSlider" min="1" max="9" value="5" /></div>
            <div id="lcStatus" class="lab-readout-item" style="font-size:15px;"></div>
          </div>
        </div>
      </section>
    `;
  }

  function bindLineCircleLab() {
    const s = document.getElementById('lcDSlider');
    function draw() {
      const d = Number(s.value), R = 5;
      document.getElementById('lcDVal').textContent = `${d} cm (R = 5 cm)`;
      const mode = d < R ? 'cut' : d === R ? 'tangent' : 'outside';
      document.getElementById('lcLabSvg').innerHTML = MotionSVG.lineCirclePos(mode);
      const st = document.getElementById('lcStatus');
      if (mode === 'cut') { st.style.color = '#4F46E5'; st.textContent = `d = ${d} < 5 (R) ⇒ CẮT NHAU tại 2 điểm chung!`; }
      else if (mode === 'tangent') { st.style.color = '#059669'; st.textContent = `d = 5 = R ⇒ TIẾP XÚC (1 điểm chung) — Đường thẳng là TIẾP TUYẾN!`; }
      else { st.style.color = '#E11D48'; st.textContent = `d = ${d} > 5 (R) ⇒ KHÔNG GIAO NHAU (0 điểm chung)!`; }
    }
    s.addEventListener('input', draw);
    draw();
  }

  // Lab 5 (Bài 17): Drag 2 circles across all 5 relative positions
  function renderTwoCirclesLabShell() {
    return `
      <section class="lab-card">
        <div class="lab-header"><span style="font-size:24px">🫧</span><div><h3>Phòng thí nghiệm: Kéo 2 đường tròn (R = 6 cm, r = 4 cm) lại gần nhau!</h3><p style="font-size:13.5px; color:#475569; font-weight:600;">Mốc Hiệu R − r = 2 cm, mốc Tổng R + r = 10 cm. Kéo OO' từ 0 đến 13 cm để xem đủ 5 vị trí!</p></div></div>
        <div class="lab-grid">
          <div class="motion-visual" id="tcLabSvg"></div>
          <div class="lab-controls">
            <div class="slider-group"><label><span>Khoảng cách 2 tâm OO':</span><span id="tcDVal" style="color:var(--primary)">7 cm</span></label><input type="range" id="tcDSlider" min="0" max="13" value="7" /></div>
            <div id="tcStatus" class="lab-readout-item" style="font-size:14.5px;"></div>
          </div>
        </div>
      </section>
    `;
  }

  function bindTwoCirclesLab() {
    const s = document.getElementById('tcDSlider');
    function draw() {
      const d = Number(s.value), R = 6, r = 4;
      document.getElementById('tcDVal').textContent = `${d} cm (Hiệu = 2, Tổng = 10)`;
      let mode = 'intersect', msg = `2 < ${d} < 10 ⇒ CẮT NHAU tại 2 điểm!`, col = '#4F46E5';
      if (d > R + r) { mode = 'outside'; msg = `${d} > 10 (R+r) ⇒ NGOÀI NHAU (0 điểm chung)!`; col = '#0284C7'; }
      else if (d === R + r) { mode = 'tangent-out'; msg = `${d} = 10 (R+r) ⇒ TIẾP XÚC NGOÀI (1 điểm chung)!`; col = '#059669'; }
      else if (d === R - r) { mode = 'tangent-in'; msg = `${d} = 2 (R−r) ⇒ TIẾP XÚC TRONG (1 điểm chung)!`; col = '#D97706'; }
      else if (d < R - r) { mode = 'inside'; msg = `${d} < 2 (R−r) ⇒ ĐỰNG NHAU${d === 0 ? ' (ĐỒNG TÂM!)' : ''}!`; col = '#E11D48'; }
      document.getElementById('tcLabSvg').innerHTML = MotionSVG.twoCircles(mode);
      const st = document.getElementById('tcStatus');
      st.style.color = col;
      st.textContent = msg;
    }
    s.addEventListener('input', draw);
    draw();
  }

  // ==================== SEQUENTIAL LINE-BY-LINE SCAFFOLDED ESSAYS ====================
  function normalizeMathAnswer(raw) {
    return String(raw || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/,/g, '.')
      .replace(/pi/g, 'π')
      .replace(/can/g, '√')
      .replace(/sqrt\(?(\d+)\)?/g, '√$1')
      .replace(/\*/g, '')
      .replace(/′|’|`/g, "'");
  }

  function isLineAnswerCorrect(userRaw, accepts) {
    const u = normalizeMathAnswer(userRaw);
    if (!u) return false;
    return accepts.some(acc => {
      const a = normalizeMathAnswer(acc);
      if (u === a) return true;
      // Also accept numeric equivalence (e.g. 0.5 == 1/2)
      const parseNum = s => {
        if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
        if (/^-?\d+\/\d+$/.test(s)) {
          const [n, d] = s.split('/').map(Number);
          return d !== 0 ? n / d : NaN;
        }
        return NaN;
      };
      const nu = parseNum(u), na = parseNum(a);
      return !Number.isNaN(nu) && !Number.isNaN(na) && Math.abs(nu - na) < 1e-4;
    });
  }

  function renderCasioKeycaps(casioObj, autoOpen = false, keyId = '') {
    if (!casioObj) return '';
    const renderKey = k => {
      let cls = '';
      if (k === 'SHIFT') cls = 'shift';
      else if (['sin', 'cos', 'tan', '√', 'x²', 'a/b', "° ' \"", 'S⇔D', '×10ˣ'].includes(k)) cls = 'func';
      else if (k === '=') cls = 'eq';
      return `<kbd class="ckey ${cls}">${k}</kbd>`;
    };
    const boxHtml = `
      <div class="casio-guide-box ${autoOpen ? '' : 'hidden'}" id="casio-${keyId}">
        <div class="casio-guide-title">🧮 Hướng dẫn bấm máy tính Casio fx-580VN X / 570VN PLUS chi tiết:</div>
        <div class="casio-key-seq">${casioObj.keys.map(renderKey).join('<span style="color:#64748b">→</span>')}</div>
        <div class="casio-note">📌 ${casioObj.note}</div>
      </div>
    `;
    if (autoOpen) return boxHtml;
    return `
      <div style="margin-top:8px;">
        <button type="button" class="btn-toggle-casio" data-toggle-casio="casio-${keyId}">🧮 Xem hướng dẫn bấm máy tính Casio</button>
        ${boxHtml}
      </div>
    `;
  }

  function renderPracticeArea(item) {
    const essays = getEssaysForItem(item.id);
    const mcqs = item.exercises || [];
    const allEssaysDone = essays.length === 0 || essays.every(e => !!state.solvedExercises[e.id]);

    let html = `
      <section class="practice-section">
        <div class="practice-section-header">
          <h2 class="practice-section-title">✍️ Phần 1: Bài tập Tự luận từng dòng (Giảm dần gợi ý — Không nhảy cóc!)</h2>
          <span class="chest-reward-pill">🎁 Xong mỗi bài = Mở 1 Rương Thú Cưng</span>
        </div>

        <div class="scaffold-banner">
          <div class="scaffold-banner-title">🪜 Lộ trình luyện tập từng bước (Phải làm đúng từng dòng mới mở khóa dòng tiếp theo):</div>
          <div class="scaffold-levels-legend">
            <span class="level-pill lv1">🟢 Mức 1: Hỗ trợ nhiều + Bấm Casio chi tiết</span>
            <span class="level-pill lv2">🟡 Mức 2: Hỗ trợ ít (tự nhớ công thức)</span>
            <span class="level-pill lv3">🔴 Mức 3: Tự lực hoàn toàn (không gợi ý)</span>
            <span class="level-pill mcq">⚡ Cuối cùng: Trắc nghiệm tốc độ</span>
          </div>
        </div>
    `;

    essays.forEach((essay, idx) => {
      const prevUnlocked = idx === 0 || !!state.solvedExercises[essays[idx - 1].id];
      html += renderEssayCard(essay, idx, prevUnlocked, item.id);
    });

    // Final MCQ section — strictly gated at the very end!
    if (mcqs.length > 0) {
      html += `<div class="mcq-final-section">`;
      html += `
        <div class="practice-section-header">
          <h2 class="practice-section-title">⚡ Phần cuối: Luyện tập Trắc nghiệm nhanh</h2>
          <span class="level-pill mcq">${allEssaysDone ? '🔓 Đã mở khóa!' : '🔒 Khóa — Hoàn thành Tự luận ở trên trước'}</span>
        </div>
      `;
      if (allEssaysDone) {
        html += mcqs.map((ex, i) => renderExerciseCard(ex, i, item.id)).join('');
      } else {
        const doneEssayCount = essays.filter(e => state.solvedExercises[e.id]).length;
        html += `
          <div class="mcq-locked-box">
            🔒 <strong>Phần Trắc nghiệm nằm ở cuối cùng!</strong><br/>
            Em đã hoàn thành <strong>${doneEssayCount}/${essays.length}</strong> bài Tự luận từng dòng ở trên.<br/>
            Hãy làm đúng từng dòng từ Mức 1 → Mức 2 → Mức 3 để chắc kiến thức rồi mở khóa Trắc nghiệm nhé!
          </div>
        `;
      }
      html += `</div>`;
    }

    html += `</section>`;
    return html;
  }

  function renderEssayCard(essay, idx, unlocked, itemId) {
    const isSolved = !!state.solvedExercises[essay.id];
    const prog = (state.essayProgress && state.essayProgress[essay.id]) || { doneLines: 0, answers: {} };
    const doneLines = isSolved ? essay.steps.length : (prog.doneLines || 0);
    const claimedAnimalId = state.claimedChests[essay.id];
    const claimedAnimal = claimedAnimalId ? CUTE_ANIMALS.find(a => a.id === claimedAnimalId) : null;
    const lvClass = essay.level === 1 ? 'lv1' : essay.level === 2 ? 'lv2' : 'lv3';
    const lvText = essay.level === 1 ? '🟢 Mức 1: Hỗ trợ nhiều' : essay.level === 2 ? '🟡 Mức 2: Hỗ trợ ít' : '🔴 Mức 3: Tự lực hoàn toàn';

    if (!unlocked) {
      return `
        <div class="essay-card locked-card" id="essay-${essay.id}">
          <div class="ex-top-bar">
            <span class="level-pill ${lvClass}">${lvText}</span>
            <span class="ex-badge">🔒 Đang khóa</span>
          </div>
          <div class="ex-prompt">${essay.title}</div>
          <div class="locked-card-msg">
            🔒 Hãy làm đúng từng dòng của <strong>Bài Tự luận Mức ${essay.level - 1}</strong> ở trên để mở khóa bài này (không nhảy cóc được nha!).
          </div>
        </div>
      `;
    }

    return `
      <div class="essay-card ${isSolved ? 'solved' : ''}" id="essay-${essay.id}">
        <div class="ex-top-bar">
          <span class="level-pill ${lvClass}">${lvText}</span>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span class="ex-badge ${isSolved ? 'solved' : ''}">
              ${isSolved ? `✅ Hoàn thành ${claimedAnimal ? `• Đã mở: ${claimedAnimal.name}` : ''}` : `Tiến độ: ${doneLines}/${essay.steps.length} dòng`}
            </span>
            <button class="ex-help-btn" data-peek-item="${itemId}">📖 Quên công thức? Xem Sổ Tay</button>
          </div>
        </div>

        <div class="ex-prompt">${essay.prompt}</div>

        <div class="essay-steps-list">
          ${essay.steps.map((st, sIdx) => {
            const lineDone = sIdx < doneLines;
            const lineActive = sIdx === doneLines && !isSolved;
            const lineLocked = sIdx > doneLines;
            const keyId = `${essay.id}-${sIdx}`;
            const savedAns = (prog.answers && prog.answers[sIdx]) || st.accepts[0];

            if (lineDone) {
              return `
                <div class="essay-line done-line">
                  <div class="essay-line-head">
                    <span class="essay-line-tag">✅ ${st.label}</span>
                  </div>
                  <div class="essay-input-row">
                    <span class="essay-prefix">${st.prefix}</span>
                    <input type="text" class="essay-input input-ok" value="${savedAns}" disabled />
                    <span class="essay-suffix">${st.suffix}</span>
                  </div>
                </div>
              `;
            }

            if (lineLocked) {
              return `
                <div class="essay-line locked-line">
                  <div class="essay-line-head">
                    <span class="essay-line-tag">🔒 ${st.label}</span>
                  </div>
                  <div style="font-size:13.5px; color:#64748b; font-weight:700;">
                    🔒 Làm đúng <strong>Dòng ${sIdx}</strong> ở trên để mở khóa dòng này — không thể nhảy cóc!
                  </div>
                </div>
              `;
            }

            // Active line
            return `
              <div class="essay-line active-line" id="line-${keyId}">
                <div class="essay-line-head">
                  <span class="essay-line-tag">👉 Đang làm: ${st.label}</span>
                </div>
                ${st.scaffold ? `<div class="essay-line-scaffold">${st.scaffold}</div>` : ''}
                <div class="essay-input-row">
                  <span class="essay-prefix">${st.prefix}</span>
                  <input type="text" class="essay-input" id="inp-${keyId}" placeholder="Nhập kết quả..." autocomplete="off" />
                  <span class="essay-suffix">${st.suffix}</span>
                  <button type="button" class="btn-check-line" data-check-essay="${essay.id}" data-step-idx="${sIdx}">✓ Kiểm tra dòng này</button>
                  <button type="button" class="btn-hint" data-line-hint="${keyId}">💡 Gợi ý</button>
                </div>
                <div class="math-sym-bar">
                  <span class="math-sym-label">Ký hiệu nhanh:</span>
                  ${['√', '°', "'", 'π', '/', '<', '>', '='].map(sym => `<button type="button" class="btn-sym" data-sym="${sym}" data-target="inp-${keyId}">${sym}</button>`).join('')}
                </div>
                ${st.casio ? renderCasioKeycaps(st.casio, essay.level === 1, keyId) : ''}
                <div class="line-feedback hidden" id="lfb-${keyId}"></div>
              </div>
            `;
          }).join('')}
        </div>

        ${isSolved && !claimedAnimalId ? `<div style="margin-top:12px;"><button class="btn-open-chest-inline" data-open-chest="${essay.id}">🎁 Mở Rương Thú Cưng cho bài này!</button></div>` : ''}
      </div>
    `;
  }

  function bindEssayEvents(item) {
    const essays = getEssaysForItem(item.id);

    // Quick math symbol insertion
    document.querySelectorAll('.btn-sym').forEach(btn => {
      btn.addEventListener('click', () => {
        const inp = document.getElementById(btn.dataset.target);
        if (!inp) return;
        const sym = btn.dataset.sym;
        const start = inp.selectionStart ?? inp.value.length;
        const end = inp.selectionEnd ?? inp.value.length;
        inp.value = inp.value.slice(0, start) + sym + inp.value.slice(end);
        inp.focus();
        inp.setSelectionRange(start + sym.length, start + sym.length);
      });
    });

    // Toggle Casio guide on Level 2 & 3
    document.querySelectorAll('[data-toggle-casio]').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = document.getElementById(btn.dataset.toggleCasio);
        if (box) box.classList.toggle('hidden');
        SoundFX.click();
      });
    });

    // Line hint button
    document.querySelectorAll('[data-line-hint]').forEach(btn => {
      btn.addEventListener('click', () => {
        const keyId = btn.dataset.lineHint;
        const parts = keyId.split('-');
        const sIdx = Number(parts.pop());
        const essayId = parts.join('-');
        const essay = essays.find(e => e.id === essayId);
        const st = essay && essay.steps[sIdx];
        const fb = document.getElementById(`lfb-${keyId}`);
        if (st && fb) {
          fb.className = 'line-feedback ok';
          fb.style.background = '#fffbeb';
          fb.style.color = '#92400e';
          fb.innerHTML = `💡 <strong>Gợi ý dòng này:</strong> ${st.hint}`;
          SoundFX.click();
        }
      });
    });

    // Check line function
    function handleCheck(essayId, sIdx) {
      const essay = essays.find(e => e.id === essayId);
      if (!essay) return;
      const st = essay.steps[sIdx];
      const keyId = `${essayId}-${sIdx}`;
      const inp = document.getElementById(`inp-${keyId}`);
      const fb = document.getElementById(`lfb-${keyId}`);
      if (!inp || !fb) return;

      if (isLineAnswerCorrect(inp.value, st.accepts)) {
        SoundFX.correct();
        if (!state.essayProgress) state.essayProgress = {};
        if (!state.essayProgress[essayId]) state.essayProgress[essayId] = { doneLines: 0, answers: {} };
        state.essayProgress[essayId].answers[sIdx] = inp.value.trim();
        state.essayProgress[essayId].doneLines = sIdx + 1;

        const finishedEssay = sIdx + 1 >= essay.steps.length;
        if (finishedEssay) {
          state.solvedExercises[essayId] = true;
        }
        saveState();

        renderLessonBar();
        renderSidebar();
        renderMainStage();
        updateGlobalProgress();

        if (finishedEssay) {
          const tier = essay.level === 1 ? 'easy' : essay.level === 2 ? 'medium' : 'hard';
          showPraiseToast(getPraiseForTramBau(tier, true), tier);
          if (!state.claimedChests[essayId]) {
            setTimeout(() => openChestModal(essayId, tier), 450);
          }
        } else {
          showPraiseToast(getPraiseForTramBau('easy', false), 'easy');
          // Focus next line's input automatically!
          const nextInp = document.getElementById(`inp-${essayId}-${sIdx + 1}`);
          if (nextInp) nextInp.focus();
        }
      } else {
        SoundFX.wrong();
        inp.classList.add('input-err');
        fb.className = 'line-feedback err';
        fb.style.background = '';
        fb.style.color = '';
        fb.innerHTML = getGentleGuidanceForTramBau(st.hint, true);
        // Auto-reveal Casio guide if available so Trâm Bầu sees exact buttons
        const casioBox = document.getElementById(`casio-${keyId}`);
        if (casioBox) casioBox.classList.remove('hidden');
      }
    }

    document.querySelectorAll('[data-check-essay]').forEach(btn => {
      const essayId = btn.dataset.checkEssay;
      const sIdx = Number(btn.dataset.stepIdx);
      btn.addEventListener('click', () => handleCheck(essayId, sIdx));
      const inp = document.getElementById(`inp-${essayId}-${sIdx}`);
      if (inp) {
        inp.addEventListener('keydown', e => {
          if (e.key === 'Enter') handleCheck(essayId, sIdx);
        });
      }
    });
  }

  // ==================== EXERCISES RENDER & CHECK (TRẮC NGHIỆM CUỐI CÙNG) ====================
  function renderExerciseCard(ex, idx, itemId) {
    const isSolved = !!state.solvedExercises[ex.id];
    const claimedAnimalId = state.claimedChests[ex.id];
    const claimedAnimal = claimedAnimalId ? CUTE_ANIMALS.find(a => a.id === claimedAnimalId) : null;
    const letters = ['A', 'B', 'C', 'D'];

    return `
      <div class="exercise-card ${isSolved ? 'solved' : ''}" id="card-${ex.id}">
        <div class="ex-top-bar">
          <span class="ex-badge ${isSolved ? 'solved' : ''}">
            ${isSolved ? `✅ Đã giải đúng ${claimedAnimal ? `• Đã mở: ${claimedAnimal.name}` : ''}` : `📝 Bài tập ${idx + 1}`}
          </span>
          <button class="ex-help-btn" data-peek-item="${itemId}">📖 Quên cách làm? Xem công thức</button>
        </div>
        <div class="ex-prompt">${ex.prompt}</div>
        ${ex.diagram ? `<div class="ex-diagram">${ex.diagram()}</div>` : ''}
        <div class="ex-options-grid">
          ${ex.options.map((opt, i) => `
            <button class="ex-option-btn ${isSolved && opt.value === ex.answer ? 'correct' : ''}"
                    data-ex-id="${ex.id}" data-val="${opt.value}" ${isSolved ? 'disabled' : ''}>
              <span class="opt-letter">${letters[i]}</span>
              <span>${opt.label}</span>
            </button>
          `).join('')}
        </div>
        <div class="ex-actions-row">
          <button class="btn-hint" data-hint-ex="${ex.id}">💡 Xem gợi ý từng bước</button>
          ${isSolved && !claimedAnimalId ? `<button class="btn-open-chest-inline" data-open-chest="${ex.id}">🎁 Mở Rương Thú Cưng!</button>` : ''}
        </div>
        <div class="ex-feedback ${isSolved ? 'correct' : 'hidden'}" id="fb-${ex.id}">
          ${isSolved ? `🎉 <strong>Chính xác!</strong> ${ex.explain}` : ''}
        </div>
      </div>
    `;
  }

  function bindExerciseEvents(item) {
    document.querySelectorAll('.ex-help-btn').forEach(btn =>
      btn.addEventListener('click', () => openQuickPeek(btn.dataset.peekItem))
    );
    document.querySelectorAll('[data-hint-ex]').forEach(btn =>
      btn.addEventListener('click', () => {
        const ex = item.exercises.find(e => e.id === btn.dataset.hintEx);
        const fb = document.getElementById(`fb-${ex.id}`);
        fb.className = 'ex-feedback hint';
        fb.innerHTML = `💡 <strong>Gợi ý nhẹ:</strong> ${ex.hint}`;
        SoundFX.click();
      })
    );
    document.querySelectorAll('[data-open-chest]').forEach(btn =>
      btn.addEventListener('click', () => openChestModal(btn.dataset.openChest))
    );
    document.querySelectorAll('.ex-option-btn').forEach(btn =>
      btn.addEventListener('click', () => {
        const exId = btn.dataset.exId;
        const val = btn.dataset.val;
        const ex = item.exercises.find(e => e.id === exId);
        const card = document.getElementById(`card-${exId}`);
        const fb = document.getElementById(`fb-${exId}`);
        if (state.solvedExercises[exId]) return;

        if (val === ex.answer) {
          SoundFX.correct();
          state.solvedExercises[exId] = true;
          saveState();

          btn.classList.add('correct');
          card.classList.add('solved');
          card.querySelectorAll('.ex-option-btn').forEach(b => (b.disabled = true));
          fb.className = 'ex-feedback correct';
          fb.innerHTML = `
            ${getPraiseForTramBau('medium', true)}<br/>📖 ${ex.explain}
            <div><button class="btn-open-chest-inline" id="inlineChest-${exId}">🎁 Mời Trâm Bầu mở Rương Thú Cưng ạ!</button></div>
          `;
          document.getElementById(`inlineChest-${exId}`).addEventListener('click', () => openChestModal(exId, 'medium'));
          renderLessonBar();
          renderSidebar();
          updateGlobalProgress();

          setTimeout(() => { if (!state.claimedChests[exId]) openChestModal(exId, 'medium'); }, 550);
        } else {
          SoundFX.wrong();
          btn.classList.add('wrong');
          fb.className = 'ex-feedback wrong';
          fb.innerHTML = getGentleGuidanceForTramBau(ex.hint, false);
        }
      })
    );
  }

  // ==================== QUICK PEEK DRAWER ====================
  function openQuickPeek(itemId) {
    const item = findItem(itemId) || getCurrentItem();
    quickPeekItemId = item.id;
    document.getElementById('quickPeekTitle').textContent = `${item.parentLessonName} — ${item.shortTitle}`;

    let bodyHtml = `
      <div class="formula-card" style="margin-bottom:16px;">
        <div class="formula-card-title" style="margin-bottom:8px;">⚡ Tóm tắt bí kíp nhanh</div>
        <div style="font-size:14.5px; font-weight:700; line-height:1.7;">${item.cheatSummary}</div>
      </div>
    `;
    if (item.generalFormula) {
      bodyHtml += `
        <div style="font-weight:900; margin-bottom:8px; color:var(--primary-dark);">📌 Các bước làm bài:</div>
        <div class="formula-steps-list" style="margin-bottom:16px;">
          ${item.generalFormula.map((s, i) => `<div class="formula-step-item" style="border:1px solid var(--border);"><span class="formula-step-num">${i+1}</span><span>${s}</span></div>`).join('')}
        </div>
      `;
    }
    if (item.lineByLine) {
      bodyHtml += `
        <div style="font-weight:900; margin-bottom:8px; color:var(--mint);">✍️ Bài mẫu từng dòng:</div>
        ${item.lineByLine.map((r, i) => `
          <div style="background:#f8fafc; border:1px solid var(--border); border-radius:10px; padding:10px; margin-bottom:8px;">
            <div style="font-weight:800; font-size:14px; margin-bottom:4px;">Dòng ${i+1}: ${r.math}</div>
            <div style="font-size:13px; color:#065f46; font-weight:700;">💡 ${r.why}</div>
          </div>
        `).join('')}
      `;
    }

    document.getElementById('quickPeekBody').innerHTML = bodyHtml;
    document.getElementById('quickPeekBackdrop').classList.remove('hidden');
    document.getElementById('quickPeekDrawer').classList.remove('hidden');
    SoundFX.click();
  }

  function closeQuickPeek() {
    document.getElementById('quickPeekBackdrop').classList.add('hidden');
    document.getElementById('quickPeekDrawer').classList.add('hidden');
  }

  // ==================== TRÂM BẦU ROYAL WELCOME, TIERED PRAISE & GENTLE GUIDANCE ====================
  function getPraiseForTramBau(tier = 'easy', isWholeExercise = false) {
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    if (tier === 'hard') {
      return pick([
        '👑 XUẤT SẮC TUYỆT ĐỈNH LUÔN TRÂM BẦU ƠI!! Không cần một chữ gợi ý nào mà Trâm Bầu tự giải đúng trọn vẹn từng dòng từ đầu đến cuối! Quá đỉnh, xứng đáng 100 điểm và 1 Rương Thú Cưng siêu xịn ạ!! 🎉🏆💖',
        '🌟 TRỜI ƠI GIỎI HẾT NƯỚC CHẤM LUÔN TRÂM BẦU ƠI!! Bài Mức 3 tự lực khó nhất mà Trâm Bầu làm ngon ơ không sai một li! Em xin cúi đầu bái phục Trâm Bầu ạ!! 👑💐✨'
      ]);
    }
    if (tier === 'medium') {
      return pick([
        '🌟 Giỏi quá Trâm Bầu ơi!! Ít gợi ý mà Trâm Bầu vẫn giải chuẩn không cần chỉnh luôn ạ! 💐✨',
        '🎉 Đỉnh quá ạ Trâm Bầu! Nhớ công thức chắc nịch luôn, mời Trâm Bầu nhận Rương quà nha! 💖'
      ]);
    }
    if (isWholeExercise) {
      return pick([
        '✨ Chuẩn rồi ạ Trâm Bầu ơi! Xong nhẹ nhàng bài Mức 1 luôn nha 🌸',
        '👍 Đúng hết rồi đó Trâm Bầu! Mình nhận rương rồi lên Mức 2 nha ạ!'
      ]);
    }
    return pick([
      '✨ Chuẩn rồi ạ Trâm Bầu ơi! Qua dòng tiếp theo nha 🌸',
      '👍 Đúng nhẹ nhàng luôn ạ! Mời Trâm Bầu làm dòng tiếp theo nhé!',
      '💚 Chính xác rồi ạ Trâm Bầu!'
    ]);
  }

  function getGentleGuidanceForTramBau(hint, isLine = true) {
    const openings = [
      'Dạ không sao hết ạ Trâm Bầu ơi, chỗ này hơi lắt léo xíu thôi ạ 🥺 Để em chỉ nhỏ nhẹ lại cho Trâm Bầu nha:',
      'Hì hì, nhầm một tẹo xíu xiu thôi ạ Trâm Bầu! Đừng lo nha, Trâm Bầu xem gợi ý siêu dễ bên dưới rồi thử lại nha ạ 🌸:',
      'Dạ suýt đúng rồi Trâm Bầu ơi! Không vội đâu ạ, để em nhắc nhẹ từng chút một cho Trâm Bầu nhé 💖:'
    ];
    const open = openings[Math.floor(Math.random() * openings.length)];
    const extra = isLine ? ' (Mình làm đúng dòng này xong rồi mới sang dòng tiếp theo cho thật chắc nha Trâm Bầu!)' : '';
    return `🌸 <strong>${open}</strong>${extra}<br/>💡 ${hint}`;
  }

  let praiseToastTimer = null;
  function showPraiseToast(msg, tier = 'easy') {
    let el = document.getElementById('praiseToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'praiseToast';
      document.body.appendChild(el);
    }
    el.className = `praise-toast ${tier}`;
    el.textContent = msg;
    el.classList.remove('hidden');
    if (praiseToastTimer) clearTimeout(praiseToastTimer);
    praiseToastTimer = setTimeout(() => el.classList.add('hidden'), tier === 'hard' ? 5500 : 3200);
  }

  function showWelcomeForTramBau() {
    const modal = document.getElementById('welcomeModal');
    if (!modal) return;
    const hr = new Date().getHours();
    let greet = '🌸 Xin chào Trâm Bầu!';
    if (hr < 11) greet = '🌅 Chào buổi sáng Trâm Bầu xinh đẹp!';
    else if (hr < 14) greet = '☀️ Chào buổi trưa Trâm Bầu chăm chỉ!';
    else if (hr < 18) greet = '🌤️ Chào buổi chiều Trâm Bầu dễ thương!';
    else greet = '🌙 Chào buổi tối Trâm Bầu siêu cưng!';

    const allIds = ALL_ITEMS.flatMap(it => getItemTaskIds(it));
    const solvedCount = allIds.filter(id => state.solvedExercises[id]).length;
    const petCount = Object.keys(state.animals).length;

    document.getElementById('welcomeTimeGreeting').textContent = greet;
    document.getElementById('welcomeStats').innerHTML = `
      <span class="welcome-stat-chip">📚 Đã hoàn thành: ${solvedCount}/${allIds.length} bài</span>
      <span class="welcome-stat-chip">🐾 Thú cưng của Trâm Bầu: ${petCount}/${CUTE_ANIMALS.length}</span>
    `;
    modal.classList.remove('hidden');
  }

  // ==================== TREASURE CHEST & PET ZOO ====================
  function openChestModal(exId, tier = 'easy') {
    if (state.claimedChests[exId]) return;
    pendingChestExId = exId;
    document.getElementById('chestHeading').textContent =
      tier === 'hard'
        ? '👑 TRÂM BẦU QUÁ XUẤT SẮC! Rương VIP cho bài khó ạ!'
        : tier === 'medium'
          ? '🌟 Giỏi quá Trâm Bầu ơi! Mời Trâm Bầu mở Rương ạ!'
          : '🎁 Chuẩn rồi Trâm Bầu ơi! Rương Thú Cưng của Trâm Bầu đây ạ!';
    document.getElementById('chestSub').textContent =
      'Mời Trâm Bầu bấm vào chiếc rương bên dưới để rước bạn thú cưng dễ thương về vườn nha! 💖';
    document.getElementById('chestStage').classList.remove('hidden');
    document.getElementById('animalReveal').classList.add('hidden');
    document.getElementById('chestSvgWrap').classList.remove('shaking');
    document.getElementById('confettiContainer').innerHTML = '';
    document.getElementById('chestModal').classList.remove('hidden');
  }

  function pickCuteAnimal() {
    const unowned = CUTE_ANIMALS.filter(a => !state.animals[a.id]);
    const pool = unowned.length > 0 ? unowned : CUTE_ANIMALS;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function triggerChestOpen() {
    if (!pendingChestExId) return;
    const wrap = document.getElementById('chestSvgWrap');
    if (wrap.classList.contains('shaking')) return;
    wrap.classList.add('shaking');
    SoundFX.chestShake();

    setTimeout(() => {
      const animal = pickCuteAnimal();
      const isNew = !state.animals[animal.id];
      state.claimedChests[pendingChestExId] = animal.id;
      state.animals[animal.id] = (state.animals[animal.id] || 0) + 1;
      saveState();

      SoundFX.chestOpen();
      launchConfetti();

      document.getElementById('chestStage').classList.add('hidden');
      document.getElementById('animalReveal').classList.remove('hidden');
      const rarEl = document.getElementById('revealRarity');
      rarEl.className = `rarity-pill rarity-${animal.rarity}`;
      rarEl.textContent = animal.rarityLabel;
      document.getElementById('revealAvatar').innerHTML = animal.svg;
      document.getElementById('revealName').textContent = animal.name;
      document.getElementById('revealNewTag').classList.toggle('hidden', !isNew);
      document.getElementById('revealPraise').textContent = animal.praise.replace(/\bEm\b/g, 'Trâm Bầu').replace(/\bem\b/g, 'Trâm Bầu');
      document.getElementById('revealFact').textContent = `🐾 ${animal.fact.replace(/\bem\b/g, 'Trâm Bầu')}`;

      pendingChestExId = null;
      updateGlobalProgress();
      renderMainStage();
    }, 580);
  }

  function launchConfetti() {
    const container = document.getElementById('confettiContainer');
    container.innerHTML = '';
    const colors = ['#f59e0b', '#10b981', '#4f46e5', '#ec4899', '#06b6d4', '#facc15'];
    for (let i = 0; i < 42; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = `${Math.random() * 0.6}s`;
      p.style.animationDuration = `${1.8 + Math.random() * 1.2}s`;
      container.appendChild(p);
    }
  }

  function closeChestModal() { document.getElementById('chestModal').classList.add('hidden'); }

  function openZooModal() {
    const unlockedCount = Object.keys(state.animals).length;
    document.getElementById('zooSubtitle').textContent =
      `Trâm Bầu đã sưu tập được ${unlockedCount}/${CUTE_ANIMALS.length} bạn thú cưng dễ thương của Học kì 1 rồi ạ! 💖`;
    document.getElementById('zooGrid').innerHTML = CUTE_ANIMALS.map(a => {
      const count = state.animals[a.id] || 0;
      const unlocked = count > 0;
      return `
        <div class="zoo-item ${unlocked ? 'unlocked' : 'locked'}">
          <div class="zoo-item-svg">${unlocked ? a.svg : '<div style="font-size:44px; filter:grayscale(1); opacity:0.45;">🎁</div>'}</div>
          <div class="zoo-item-name">${unlocked ? a.name : '??? (Chưa mở)'}</div>
          <div class="zoo-item-count">${unlocked ? `Đang có: ×${count}` : a.rarityLabel}</div>
        </div>
      `;
    }).join('');
    document.getElementById('zooModal').classList.remove('hidden');
    SoundFX.click();
  }

  function closeZooModal() { document.getElementById('zooModal').classList.add('hidden'); }
  function closeMobileSidebar() { document.getElementById('sidebar').classList.remove('open'); }

  // ==================== INIT ====================
  function init() {
    document.querySelectorAll('.sidebar-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.sidebar-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const mode = tab.dataset.tab;
        document.getElementById('sidebarRoadmap').classList.toggle('hidden', mode !== 'roadmap');
        document.getElementById('sidebarCheatsheet').classList.toggle('hidden', mode !== 'cheatsheet');
        SoundFX.click();
      });
    });

    document.getElementById('toggleSidebarBtn').addEventListener('click', () =>
      document.getElementById('sidebar').classList.toggle('open')
    );
    document.getElementById('toggleSoundBtn').addEventListener('click', e => {
      e.target.textContent = SoundFX.toggle() ? '🔊' : '🔇';
    });
    document.getElementById('returnToExerciseBtn').addEventListener('click', () => {
      if (returnBookmark) {
        const target = returnBookmark.itemId;
        returnBookmark = null;
        updateReturnBanner();
        navigateToItem(target, false);
      }
    });

    document.getElementById('closeQuickPeekBtn').addEventListener('click', closeQuickPeek);
    document.getElementById('quickPeekBackdrop').addEventListener('click', closeQuickPeek);
    document.getElementById('quickPeekDoneBtn').addEventListener('click', closeQuickPeek);
    document.getElementById('quickPeekGoFullBtn').addEventListener('click', () => {
      const target = quickPeekItemId;
      closeQuickPeek();
      if (target) navigateToItem(target, true);
    });

    document.getElementById('chestBoxBtn').addEventListener('click', triggerChestOpen);
    document.getElementById('chestContinueBtn').addEventListener('click', closeChestModal);
    document.getElementById('chestOpenZooBtn').addEventListener('click', () => { closeChestModal(); openZooModal(); });
    document.getElementById('openZooBtn').addEventListener('click', openZooModal);
    document.getElementById('closeZooBtn').addEventListener('click', closeZooModal);

    document.getElementById('resetProgressBtn').addEventListener('click', () => {
      if (confirm('Em có chắc muốn xóa tiến độ và vườn thú để học lại từ đầu không?')) {
        state = defaultState();
        returnBookmark = null;
        saveState();
        updateReturnBanner();
        navigateToItem(ALL_ITEMS[0].id, false);
      }
    });

    document.getElementById('welcomeStartBtn').addEventListener('click', () => {
      document.getElementById('welcomeModal').classList.add('hidden');
      SoundFX.click();
    });

    // Fullscreen PPT Presentation controls & keyboard shortcuts
    document.getElementById('pptExitBtn').addEventListener('click', closePptMode);
    document.getElementById('pptPrevBtn').addEventListener('click', () => {
      stopAutoPlay();
      if (currentMotionIdx > 0) { currentMotionIdx--; SoundFX.click(); renderMotionStep(); }
    });
    document.getElementById('pptNextBtn').addEventListener('click', () => {
      const steps = getCurrentItem().motionSteps || [];
      stopAutoPlay();
      if (currentMotionIdx < steps.length - 1) { currentMotionIdx++; SoundFX.click(); renderMotionStep(); }
    });
    document.getElementById('pptPlayBtn').addEventListener('click', toggleAutoPlay);

    document.addEventListener('keydown', e => {
      if (!isPptOpen()) return;
      const steps = getCurrentItem().motionSteps || [];
      if (e.key === 'Escape') {
        closePptMode();
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        stopAutoPlay();
        if (currentMotionIdx < steps.length - 1) { currentMotionIdx++; SoundFX.click(); renderMotionStep(); }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stopAutoPlay();
        if (currentMotionIdx > 0) { currentMotionIdx--; SoundFX.click(); renderMotionStep(); }
      }
    });

    renderLessonBar();
    renderSidebar();
    renderMainStage();
    updateGlobalProgress();
    showWelcomeForTramBau();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
