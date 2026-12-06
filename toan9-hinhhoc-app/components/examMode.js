// PHÒNG THI THỬ VÀO LỚP 10 (CHUẨN 34 CÂU — 90 PHÚT — THANG ĐIỂM 10)
// Hỗ trợ đủ 3 phần: Phần I (26 Trắc nghiệm A/B/C/D) • Phần II (2 Đúng/Sai) • Phần III (6 Trả lời ngắn)
// 2 chế độ: Thi thật 90 phút (bấm giờ + nộp bài) & Luyện từng câu (xem đáp án/lời giải ngay)

(() => {
  const EXAM_STORAGE_KEY = 'toan9_trambau_exams_v1';

  let examState = loadExamState();
  let timerInterval = null;
  let remainingSec = 90 * 60;
  let currentExamId = null;
  let currentMode = 'practice'; // 'practice' | 'timed'
  let callbacks = {};

  function loadExamState() {
    try {
      const raw = localStorage.getItem(EXAM_STORAGE_KEY);
      return raw ? JSON.parse(raw) : { answers: {}, checked: {}, submitted: {}, bestScores: {} };
    } catch {
      return { answers: {}, checked: {}, submitted: {}, bestScores: {} };
    }
  }

  function saveExamState() {
    try {
      localStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify(examState));
    } catch {}
  }

  function getExamById(id) {
    const list = window.MOCK_EXAMS || [];
    return list.find(e => e.id === id) || list[0];
  }

  function getAnswers(examId) {
    examState.answers[examId] = examState.answers[examId] || {};
    return examState.answers[examId];
  }

  function getChecked(examId) {
    examState.checked[examId] = examState.checked[examId] || {};
    return examState.checked[examId];
  }

  function isSubmitted(examId) {
    return !!(examState.submitted && examState.submitted[examId]);
  }

  function normalizeAns(raw) {
    return String(raw || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/,/g, '.')
      .replace(/pi/g, 'π')
      .replace(/can/g, '√')
      .replace(/−|–/g, '-');
  }

  function isShortCorrect(userRaw, accepts) {
    const u = normalizeAns(userRaw);
    if (!u) return false;
    return (accepts || []).some(acc => {
      const a = normalizeAns(acc);
      if (u === a) return true;
      const parseNum = s => {
        if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
        if (/^-?\d+\/\d+$/.test(s)) {
          const [n, d] = s.split('/').map(Number);
          return d !== 0 ? n / d : NaN;
        }
        return NaN;
      };
      const nu = parseNum(u), na = parseNum(a);
      return !Number.isNaN(nu) && !Number.isNaN(na) && Math.abs(nu - na) < 1e-3;
    });
  }

  function evaluateExam(exam) {
    const ans = getAnswers(exam.id);
    let p1Correct = 0, p1Total = 0;
    let p2Score = 0, p2CorrectItems = 0, p2TotalItems = 0;
    let p3Correct = 0, p3Total = 0;

    exam.questions.forEach(q => {
      const u = ans[q.num];
      if (q.type === 'mcq') {
        p1Total++;
        if (u === q.answer) p1Correct++;
      } else if (q.type === 'tf') {
        let hit = 0;
        q.items.forEach((it, idx) => {
          p2TotalItems++;
          if (u && u[idx] === it.answer) {
            hit++;
            p2CorrectItems++;
          }
        });
        const tfPoints = [0, 0.1, 0.25, 0.5, 1.0];
        p2Score += tfPoints[hit] || 0;
      } else if (q.type === 'short') {
        p3Total++;
        if (isShortCorrect(u, q.accepts)) p3Correct++;
      }
    });

    const p1Score = p1Correct * 0.25;
    const p3Score = p3Correct * 0.25;
    const total = Math.round((p1Score + p2Score + p3Score) * 100) / 100;
    return { total, p1Correct, p1Total, p1Score, p2CorrectItems, p2TotalItems, p2Score, p3Correct, p3Total, p3Score };
  }

  function isQuestionAnswered(examId, q) {
    const ans = getAnswers(examId)[q.num];
    if (q.type === 'mcq') return !!ans;
    if (q.type === 'tf') return ans && Object.keys(ans).length > 0;
    if (q.type === 'short') return !!(ans && String(ans).trim().length > 0);
    return false;
  }

  function getQuestionStatus(examId, q) {
    const showResult = isSubmitted(examId) || !!(getChecked(examId)[q.num]);
    const answered = isQuestionAnswered(examId, q);
    if (!showResult) return answered ? 'answered' : 'unanswered';
    const ans = getAnswers(examId)[q.num];
    if (q.type === 'mcq') return ans === q.answer ? 'correct' : 'wrong';
    if (q.type === 'tf') {
      const allRight = q.items.every((it, idx) => ans && ans[idx] === it.answer);
      const anyRight = q.items.some((it, idx) => ans && ans[idx] === it.answer);
      return allRight ? 'correct' : anyRight ? 'partial' : 'wrong';
    }
    if (q.type === 'short') return isShortCorrect(ans, q.accepts) ? 'correct' : 'wrong';
    return 'unanswered';
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startTimer(exam) {
    stopTimer();
    remainingSec = (exam.durationMin || 90) * 60;
    timerInterval = setInterval(() => {
      remainingSec--;
      const el = document.getElementById('examTimerDisplay');
      if (el) el.textContent = formatTime(Math.max(0, remainingSec));
      if (remainingSec <= 0) {
        stopTimer();
        submitExam(exam);
      }
    }, 1000);
  }

  function submitExam(exam) {
    stopTimer();
    examState.submitted[exam.id] = true;
    const res = evaluateExam(exam);
    const prevBest = examState.bestScores[exam.id];
    if (prevBest === undefined || res.total > prevBest) {
      examState.bestScores[exam.id] = res.total;
    }
    saveExamState();
    if (callbacks.onStateChange) callbacks.onStateChange();
    if (callbacks.onExamSubmitted) callbacks.onExamSubmitted(exam, res);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetExam(exam) {
    stopTimer();
    examState.answers[exam.id] = {};
    examState.checked[exam.id] = {};
    examState.submitted[exam.id] = false;
    remainingSec = (exam.durationMin || 90) * 60;
    saveExamState();
    if (currentMode === 'timed') startTimer(exam);
    if (callbacks.onStateChange) callbacks.onStateChange();
  }

  function renderSidebarNavigator(examId) {
    const exam = getExamById(examId);
    if (!exam) return '';
    const p1 = exam.questions.filter(q => q.type === 'mcq');
    const p2 = exam.questions.filter(q => q.type === 'tf');
    const p3 = exam.questions.filter(q => q.type === 'short');
    const answeredCount = exam.questions.filter(q => isQuestionAnswered(exam.id, q)).length;

    const renderDots = list => list.map(q => {
      const st = getQuestionStatus(exam.id, q);
      return `<button type="button" class="exam-nav-dot ${st}" data-jump-q="${q.num}" title="Câu ${q.num}">${q.num}</button>`;
    }).join('');

    return `
      <div class="exam-sidebar-box">
        <div class="exam-sidebar-title">📋 Phiếu trả lời — ${exam.shortTitle}</div>
        <div class="exam-sidebar-prog">Đã làm: <strong>${answeredCount}/${exam.questions.length}</strong> câu</div>
        <div class="exam-nav-group-label">Phần I: Trắc nghiệm (1–26)</div>
        <div class="exam-nav-grid">${renderDots(p1)}</div>
        <div class="exam-nav-group-label">Phần II: Đúng / Sai (27–28)</div>
        <div class="exam-nav-grid">${renderDots(p2)}</div>
        <div class="exam-nav-group-label">Phần III: Trả lời ngắn (29–34)</div>
        <div class="exam-nav-grid">${renderDots(p3)}</div>
        <div class="exam-nav-legend">
          <span><i class="leg-dot answered"></i> Đã làm</span>
          <span><i class="leg-dot correct"></i> Đúng</span>
          <span><i class="leg-dot wrong"></i> Sai</span>
        </div>
      </div>
    `;
  }

  function render(stageEl, examId, cbs = {}) {
    callbacks = cbs;
    const exam = getExamById(examId);
    if (!exam) return;
    if (currentExamId !== exam.id) {
      stopTimer();
      currentExamId = exam.id;
      remainingSec = (exam.durationMin || 90) * 60;
    }

    const submitted = isSubmitted(exam.id);
    const ans = getAnswers(exam.id);
    const checked = getChecked(exam.id);
    const res = submitted ? evaluateExam(exam) : null;
    const best = examState.bestScores[exam.id];

    let html = `
      <section class="exam-hero-card">
        <div class="exam-hero-top">
          <div>
            <span class="exam-code-pill">📝 ${exam.code} • ${exam.levelTag}</span>
            ${best !== undefined ? `<span class="exam-best-pill">🏆 Điểm cao nhất: ${best.toFixed(2)}/10</span>` : ''}
          </div>
          <div class="exam-mode-switch">
            <button type="button" class="exam-mode-btn ${currentMode === 'practice' ? 'active' : ''}" data-set-mode="practice">📖 Luyện từng câu</button>
            <button type="button" class="exam-mode-btn ${currentMode === 'timed' ? 'active' : ''}" data-set-mode="timed">⏱️ Thi thật 90 phút</button>
          </div>
        </div>
        <h1>${exam.title}</h1>
        <p class="lesson-hero-desc">${exam.desc}</p>

        <div class="exam-toolbar">
          <div class="exam-structure-pills">
            <span>📌 Phần I: 26 câu (6,5đ)</span>
            <span>📌 Phần II: 2 câu Đ/S (2,0đ)</span>
            <span>📌 Phần III: 6 câu ngắn (1,5đ)</span>
          </div>
          <div class="exam-action-group">
            ${currentMode === 'timed' && !submitted ? `
              <div class="exam-timer-pill">⏱️ <span id="examTimerDisplay">${formatTime(remainingSec)}</span></div>
              ${!timerInterval ? `<button type="button" class="btn-secondary" id="examStartTimerBtn">▶ Bắt đầu tính giờ</button>` : ''}
            ` : ''}
            ${!submitted
              ? `<button type="button" class="btn-primary" id="examSubmitBtn">✅ Nộp bài &amp; Chấm điểm</button>`
              : `<button type="button" class="btn-primary" id="examResetBtn">🔄 Làm lại đề này</button>`
            }
          </div>
        </div>
      </section>
    `;

    if (submitted && res) {
      const praise = res.total >= 9
        ? 'Xuất sắc đỉnh cao luôn Trâm Bầu ơi!! Phong độ này thi vào 10 chắc chắn 9–10 điểm ạ! 👑🌸'
        : res.total >= 7.5
          ? 'Giỏi quá Trâm Bầu ơi! Em xem kỹ lại vài câu sai bên dưới là chạm mốc 9+ ngay ạ! ✨'
          : 'Cố lên Trâm Bầu nha! Em đã hoàn thành trọn vẹn 34 câu — đọc lại lời giải chi tiết từng câu sai để rút kinh nghiệm siêu nhanh nhé! 💖';
      html += `
        <section class="exam-result-banner">
          <div class="exam-score-circle">
            <div class="exam-score-num">${res.total.toFixed(2)}</div>
            <div class="exam-score-max">/ 10 điểm</div>
          </div>
          <div class="exam-result-info">
            <h3>🎉 Kết quả bài làm — ${exam.shortTitle}</h3>
            <p class="exam-result-praise">${praise}</p>
            <div class="exam-result-breakdown">
              <span>Phần I (TN): <strong>${res.p1Correct}/${res.p1Total}</strong> (${res.p1Score.toFixed(2)}đ)</span>
              <span>Phần II (Đ/S): <strong>${res.p2CorrectItems}/${res.p2TotalItems} ý</strong> (${res.p2Score.toFixed(2)}đ)</span>
              <span>Phần III (Ngắn): <strong>${res.p3Correct}/${res.p3Total}</strong> (${res.p3Score.toFixed(2)}đ)</span>
            </div>
          </div>
        </section>
      `;
    }

    const p1 = exam.questions.filter(q => q.type === 'mcq');
    const p2 = exam.questions.filter(q => q.type === 'tf');
    const p3 = exam.questions.filter(q => q.type === 'short');
    const letters = ['A', 'B', 'C', 'D'];

    // PHẦN I
    html += `
      <div class="exam-part-header">
        <h2>PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (Câu 1 – Câu 26)</h2>
        <span>Mỗi câu đúng được 0,25 điểm</span>
      </div>
    `;
    p1.forEach(q => {
      const u = ans[q.num];
      const reveal = submitted || !!checked[q.num];
      const isRight = reveal && u === q.answer;
      html += `
        <div class="exam-q-card ${reveal ? (isRight ? 'q-correct' : 'q-wrong') : ''}" id="exam-q-${q.num}">
          <div class="exam-q-head">
            <span class="exam-q-num">Câu ${q.num}</span>
            ${reveal ? `<span class="exam-q-status ${isRight ? 'ok' : 'err'}">${isRight ? '✅ Đúng (+0,25đ)' : `❌ Chưa đúng (Đáp án: ${q.answer.toUpperCase()})`}</span>` : ''}
          </div>
          <div class="ex-prompt">${q.prompt}</div>
          ${q.diagram ? `<div class="ex-diagram">${q.diagram()}</div>` : ''}
          <div class="ex-options-grid">
            ${q.options.map((opt, idx) => {
              let cls = '';
              if (reveal) {
                if (opt.value === q.answer) cls = 'correct';
                else if (u === opt.value && opt.value !== q.answer) cls = 'wrong';
              } else if (u === opt.value) {
                cls = 'selected';
              }
              return `
                <button type="button" class="ex-option-btn ${cls}" data-exam-mcq="${q.num}" data-val="${opt.value}" ${submitted ? 'disabled' : ''}>
                  <span class="opt-letter">${letters[idx]}</span>
                  <span>${opt.label}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${currentMode === 'practice' && !submitted && !checked[q.num] ? `
            <div class="exam-q-actions">
              <button type="button" class="btn-hint" data-check-one="${q.num}">✓ Kiểm tra &amp; xem lời giải câu này</button>
            </div>
          ` : ''}
          ${reveal ? `<div class="exam-explain-box"><strong>📖 Lời giải chi tiết:</strong> ${q.explain}</div>` : ''}
        </div>
      `;
    });

    // PHẦN II
    html += `
      <div class="exam-part-header">
        <h2>PHẦN II. Câu trắc nghiệm Đúng / Sai (Câu 27 – Câu 28)</h2>
        <span>1 ý đúng: 0,1đ • 2 ý: 0,25đ • 3 ý: 0,5đ • 4 ý: 1,0đ</span>
      </div>
    `;
    p2.forEach(q => {
      const u = ans[q.num] || {};
      const reveal = submitted || !!checked[q.num];
      html += `
        <div class="exam-q-card" id="exam-q-${q.num}">
          <div class="exam-q-head">
            <span class="exam-q-num">Câu ${q.num} (Đúng / Sai)</span>
          </div>
          <div class="ex-prompt">${q.prompt}</div>
          ${q.diagram ? `<div class="ex-diagram">${q.diagram()}</div>` : ''}
          <div class="tf-list">
            ${q.items.map((it, idx) => {
              const picked = u[idx];
              const right = reveal && picked === it.answer;
              const wrong = reveal && picked !== it.answer;
              return `
                <div class="tf-row ${reveal ? (right ? 'tf-ok' : 'tf-err') : ''}">
                  <div class="tf-text"><strong>${it.label}</strong> ${it.text}</div>
                  <div class="tf-btns">
                    <button type="button" class="tf-btn ${picked === true ? 'selected' : ''} ${reveal && it.answer === true ? 'ans-true' : ''}" data-tf-q="${q.num}" data-tf-idx="${idx}" data-tf-val="true" ${submitted ? 'disabled' : ''}>Đúng</button>
                    <button type="button" class="tf-btn ${picked === false ? 'selected' : ''} ${reveal && it.answer === false ? 'ans-true' : ''}" data-tf-q="${q.num}" data-tf-idx="${idx}" data-tf-val="false" ${submitted ? 'disabled' : ''}>Sai</button>
                  </div>
                  ${reveal ? `<div class="tf-explain">${right ? '✅' : '❌'} <strong>Đáp án: ${it.answer ? 'ĐÚNG' : 'SAI'}.</strong> ${it.explain}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
          ${currentMode === 'practice' && !submitted && !checked[q.num] ? `
            <div class="exam-q-actions">
              <button type="button" class="btn-hint" data-check-one="${q.num}">✓ Kiểm tra &amp; xem lời giải Câu ${q.num}</button>
            </div>
          ` : ''}
        </div>
      `;
    });

    // PHẦN III
    html += `
      <div class="exam-part-header">
        <h2>PHẦN III. Câu trắc nghiệm Trả lời ngắn (Câu 29 – Câu 34)</h2>
        <span>Mỗi câu đúng được 0,25 điểm (nhập số thập phân hoặc phân số)</span>
      </div>
    `;
    p3.forEach(q => {
      const u = ans[q.num] || '';
      const reveal = submitted || !!checked[q.num];
      const isRight = reveal && isShortCorrect(u, q.accepts);
      html += `
        <div class="exam-q-card ${reveal ? (isRight ? 'q-correct' : 'q-wrong') : ''}" id="exam-q-${q.num}">
          <div class="exam-q-head">
            <span class="exam-q-num">Câu ${q.num} (Trả lời ngắn)</span>
            ${reveal ? `<span class="exam-q-status ${isRight ? 'ok' : 'err'}">${isRight ? '✅ Đúng (+0,25đ)' : `❌ Đáp số đúng: ${q.accepts[0]}${q.unit ? ' ' + q.unit : ''}`}</span>` : ''}
          </div>
          <div class="ex-prompt">${q.prompt}</div>
          ${q.diagram ? `<div class="ex-diagram">${q.diagram()}</div>` : ''}
          <div class="essay-input-row" style="margin-top:10px;">
            <span class="essay-prefix">Đáp số:</span>
            <input type="text" class="essay-input ${reveal ? (isRight ? 'input-ok' : 'input-err') : ''}" data-short-q="${q.num}" value="${String(u).replace(/"/g, '&quot;')}" placeholder="Nhập kết quả..." autocomplete="off" ${submitted ? 'disabled' : ''} />
            ${q.unit ? `<span class="essay-suffix">${q.unit}</span>` : ''}
            ${currentMode === 'practice' && !submitted && !checked[q.num] ? `<button type="button" class="btn-check-line" data-check-one="${q.num}">✓ Kiểm tra</button>` : ''}
          </div>
          ${reveal ? `<div class="exam-explain-box"><strong>📖 Lời giải chi tiết:</strong> ${q.explain}</div>` : ''}
        </div>
      `;
    });

    if (!submitted) {
      html += `
        <div class="exam-bottom-submit">
          <button type="button" class="btn-primary" id="examSubmitBottomBtn" style="padding:14px 28px; font-size:16px;">✅ Nộp bài &amp; Chấm điểm toàn bộ 34 câu</button>
        </div>
      `;
    }

    stageEl.innerHTML = html;
    bindEvents(exam);
  }

  function bindEvents(exam) {
    document.querySelectorAll('[data-set-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.setMode;
        if (nextMode === currentMode) return;
        currentMode = nextMode;
        stopTimer();
        if (currentMode === 'timed' && !isSubmitted(exam.id)) {
          startTimer(exam);
        }
        if (callbacks.onStateChange) callbacks.onStateChange();
      });
    });

    const startBtn = document.getElementById('examStartTimerBtn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        startTimer(exam);
        if (callbacks.onStateChange) callbacks.onStateChange();
      });
    }

    document.querySelectorAll('[data-exam-mcq]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (isSubmitted(exam.id)) return;
        const num = Number(btn.dataset.examMcq);
        getAnswers(exam.id)[num] = btn.dataset.val;
        saveExamState();
        if (callbacks.onStateChange) callbacks.onStateChange();
      });
    });

    document.querySelectorAll('[data-tf-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (isSubmitted(exam.id)) return;
        const num = Number(btn.dataset.tfQ);
        const idx = Number(btn.dataset.tfIdx);
        const val = btn.dataset.tfVal === 'true';
        const ans = getAnswers(exam.id);
        ans[num] = ans[num] || {};
        ans[num][idx] = val;
        saveExamState();
        if (callbacks.onStateChange) callbacks.onStateChange();
      });
    });

    document.querySelectorAll('[data-short-q]').forEach(inp => {
      inp.addEventListener('input', () => {
        const num = Number(inp.dataset.shortQ);
        getAnswers(exam.id)[num] = inp.value;
        saveExamState();
        if (callbacks.onSilentUpdate) callbacks.onSilentUpdate();
      });
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter' && currentMode === 'practice' && !isSubmitted(exam.id)) {
          const num = Number(inp.dataset.shortQ);
          getChecked(exam.id)[num] = true;
          saveExamState();
          if (callbacks.onStateChange) callbacks.onStateChange();
        }
      });
    });

    document.querySelectorAll('[data-check-one]').forEach(btn => {
      btn.addEventListener('click', () => {
        const num = Number(btn.dataset.checkOne);
        getChecked(exam.id)[num] = true;
        saveExamState();
        if (callbacks.onStateChange) callbacks.onStateChange();
      });
    });

    const handleSubmit = () => {
      const answered = exam.questions.filter(q => isQuestionAnswered(exam.id, q)).length;
      if (answered < exam.questions.length) {
        if (!confirm(`Trâm Bầu mới làm ${answered}/${exam.questions.length} câu. Em có chắc muốn nộp bài để chấm điểm ngay không?`)) return;
      }
      submitExam(exam);
    };

    const subTop = document.getElementById('examSubmitBtn');
    const subBot = document.getElementById('examSubmitBottomBtn');
    if (subTop) subTop.addEventListener('click', handleSubmit);
    if (subBot) subBot.addEventListener('click', handleSubmit);

    const resetBtn = document.getElementById('examResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Làm lại đề này từ đầu để phá kỷ lục điểm cao hơn nhé?')) {
          resetExam(exam);
        }
      });
    }
  }

  function getBestScore(examId) {
    return examState.bestScores ? examState.bestScores[examId] : undefined;
  }

  window.ExamMode = {
    render,
    renderSidebarNavigator,
    stopTimer,
    getBestScore
  };
})();
