// CHATBOT GIA SƯ TOÁN 9 DÀNH RIÊNG CHO TRÂM BẦU (Offline thông minh + Tùy chọn kết nối Gemini AI)

(() => {
  const API_KEY_STORAGE = 'toan9_trambau_gemini_key';

  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
  }

  function buildOfflineAnswer(rawText) {
    const q = rawText.toLowerCase().trim();
    const ctx = window.getCurrentLessonContext ? window.getCurrentLessonContext() : null;

    // 1. Chào hỏi / cảm ơn
    if (/^(chào|hello|hi|ê|alo|cảm ơn|cam on|thank)/.test(q)) {
      return 'Dạ em chào Trâm Bầu xinh đẹp ạ 🌸! Em là Gia Sư Toán 9 của Trâm Bầu đây. Trâm Bầu đang bí công thức nào, quên ký hiệu gì hay muốn hỏi cách bấm máy tính Casio cứ nhắn em chỉ nhỏ nhẹ từng bước nhé ạ! 💖';
    }

    // 2. Hỏi giải thích lại bài đang học
    if (q.includes('bài này') || q.includes('bài đang học') || q.includes('giải thích lại') || q.includes('tóm tắt')) {
      if (ctx) {
        const sum = stripHtml(ctx.cheatSummary || ctx.desc);
        return `Dạ Trâm Bầu đang học mục "${ctx.shortTitle}" (${ctx.parentLessonName}) ạ!\n\n📌 Tóm tắt siêu dễ hiểu cho Trâm Bầu:\n${sum}\n\n💡 Nếu Trâm Bầu vẫn thấy cấn chỗ nào trong bài này, Trâm Bầu cứ gõ rõ chữ/công thức đó để em giải thích chậm từng dòng nha ạ! 🌸`;
      }
    }

    // 3. Giải thích ký hiệu C, d, R, r, pi (chữ n), l, S
    if (q.includes('pi') || q.includes('π') || q.includes('chữ n') || q.includes('ký hiệu') || q.includes('ki hieu') || /\bc là gì|\bd là gì|\br là gì|\bl là gì/.test(q)) {
      return `Dạ để em giải mã mấy ký hiệu viết tắt siêu dễ nhớ cho Trâm Bầu nha 🌸:\n• C = Chu vi đường tròn (độ dài vòng viền quanh hình tròn): C = 2πR = πd.\n• R = Bán kính (từ tâm O ra viền); r = bán kính lỗ nhỏ bên trong.\n• d = Đường kính (gấp đôi bán kính: d = 2R). Riêng Bài 16 chữ d là Khoảng cách từ tâm đến đường thẳng nha Trâm Bầu!\n• π (đọc là "pi", trông giống chữ n có mái ngang): là hằng số cố định của hình tròn, luôn xấp xỉ 3,14 (π ≈ 3,14).\n• n° = Số đo góc ở tâm; l = Độ dài cung tròn; S = Diện tích!`;
    }

    // 4. Hỏi bấm máy tính Casio
    if (q.includes('máy tính') || q.includes('casio') || q.includes('bấm') || q.includes('shift') || q.includes('làm tròn')) {
      return `Dạ cách bấm máy tính Casio siêu dễ cho Trâm Bầu nè 🧮:\n1️⃣ Nhớ nhìn mép trên màn hình phải có chữ D (Độ).\n2️⃣ Tính sin, cos, tan: bấm [sin]/[cos]/[tan] → nhập độ [° ' "] phút [° ' "] → [=].\n3️⃣ Tính cot (vì không có nút cot): bấm [1] [÷] [tan] (góc) [=].\n4️⃣ Tìm GÓC ngược lại: bấm [SHIFT] trước rồi mới bấm [sin]/[cos]/[tan] → nhập số → [=] → bấm [° ' "] để đổi sang độ-phút!\n5️⃣ Bấm chữ π: [SHIFT] + [×10ˣ]. Đổi phân số sang thập phân: bấm [S⇔D].\n6️⃣ Làm tròn phút: phần giây ≥ 30" thì cộng thêm 1 phút nha Trâm Bầu! ✨`;
    }

    // 5. Tính nhanh Pythagore nếu Trâm Bầu nhập 2 số (vd: "pytago 6 và 8")
    if (q.includes('pytago') || q.includes('pythagore') || q.includes('cạnh huyền')) {
      const nums = q.match(/\d+(\.\d+)?/g);
      if (nums && nums.length >= 2) {
        const a = Number(nums[0]), b = Number(nums[1]);
        const hyp = Math.sqrt(a * a + b * b);
        const hypStr = Number.isInteger(hyp) ? hyp : hyp.toFixed(2);
        return `Dạ em tính giúp Trâm Bầu từng dòng nhé ạ 🌸:\n• Công thức chữ: Huyền² = Vuông₁² + Vuông₂²\n• Do đề cho 2 cạnh góc vuông là ${a} và ${b}, thay vào ta có:\n  Huyền² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${a*a + b*b}\n• Suy ra Cạnh huyền = √${a*a + b*b} ≈ ${hypStr}\n🧮 Bấm Casio: [√] [${a}] [x²] [+] [${b}] [x²] [=] là ra ngay ạ!`;
      }
      return `Dạ định lý Pythagore siêu dễ nhớ cho Trâm Bầu nha 💡:\n• Trong tam giác vuông, ta luôn có: Cạnh huyền² = Cạnh vuông₁² + Cạnh vuông₂².\n• Muốn tìm CẠNH HUYỀN (cạnh dài nhất) → dùng phép CỘNG (+): √(a² + b²).\n• Muốn tìm CẠNH GÓC VUÔNG (khi đã biết cạnh huyền) → dùng phép TRỪ (−): √(Huyền² − Vuông²).\nTrâm Bầu có thể gõ thử "pytago 6 và 8" để em tính mẫu từng dòng luôn ạ!`;
    }

    // 6. Sin, Cos, Tan, Cot & Đối/Kề/Huyền
    if (q.includes('sin') || q.includes('cos') || q.includes('tan') || q.includes('cot') || q.includes('đối') || q.includes('kề')) {
      return `Dạ thần chú 4 tỉ số lượng giác cho Trâm Bầu đây ạ 🌸:\n• Sin đi học = Đối / Huyền\n• Cos không hư = Kề / Huyền\n• Tan đoàn kết = Đối / Kề\n• Cot kết đoàn = Kề / Đối (= 1 / tan)\n\n👀 Cách nhận diện cạnh không bao giờ nhầm:\n- Đứng ở góc vuông nhìn thẳng sang → Cạnh HUYỀN (dài nhất).\n- Đứng ở góc đang hỏi nhìn thẳng sang → Cạnh ĐỐI.\n- Cạnh nằm sát ngay bên góc đang hỏi → Cạnh KỀ!`;
    }

    // 7. Góc đặc biệt 30, 45, 60
    if (q.includes('30') || q.includes('45') || q.includes('60') || q.includes('đặc biệt') || q.includes('bảng')) {
      return `Dạ mẹo nhớ bảng 30° – 45° – 60° trong 10 giây cho Trâm Bầu nè 🖐️:\n• Hàng SIN (đếm 1-2-3 dưới căn chia 2):\n  sin 30° = 1/2  |  sin 45° = √2/2  |  sin 60° = √3/2\n• Hàng COS (viết ngược lại):\n  cos 30° = √3/2  |  cos 45° = √2/2  |  cos 60° = 1/2\n• Hàng TAN:\n  tan 30° = √3/3  |  tan 45° = 1  |  tan 60° = √3\n• Hàng COT (viết ngược lại của TAN): √3, 1, √3/3!`;
    }

    // 8. Hai góc phụ nhau
    if (q.includes('phụ nhau') || q.includes('phụ chéo') || q.includes('89°60') || q.includes('90')) {
      return `Dạ quy tắc "PHỤ CHÉO" cực gọn cho Trâm Bầu ạ 🔄:\n• Khi hai góc cộng lại bằng 90° (α + β = 90°):\n  sin α = cos β  |  cos α = sin β\n  tan α = cot β  |  cot α = tan β\n• Mẹo trừ góc có phút: Tách 90° = 89°60' rồi lấy độ trừ độ, phút trừ phút nha Trâm Bầu!`;
    }

    // 9. Hình quạt / Vành khuyên / Độ dài cung
    if (q.includes('quạt') || q.includes('vành khuyên') || q.includes('cung') || q.includes('chu vi') || q.includes('diện tích')) {
      return `Dạ 4 công thức vàng Bài 15 cho Trâm Bầu đây ạ 🍕:\n1. Chu vi đường tròn: C = 2πR = πd\n2. Độ dài cung n°: l = (n / 180) · πR\n3. Diện tích hình quạt n°: S_q = (n / 360) · πR² = (l · R) / 2\n4. Diện tích hình vành khuyên: S_v = π(R² − r²) (nhớ tính R² và r² riêng rồi mới trừ nha Trâm Bầu!)`;
    }

    // 10. Tiếp tuyến & 2 đường tròn
    if (q.includes('tiếp tuyến') || q.includes('tiếp xúc') || q.includes('vị trí') || q.includes('đường tròn') || q.includes('dây')) {
      return `Dạ tóm tắt siêu gọn Chương Đường tròn cho Trâm Bầu ạ ⭕:\n• Dây cung AB & OH ⊥ AB ⇒ H là trung điểm AB (HA = AB/2), dùng Pythagore: R² = OH² + HA².\n• Đường thẳng & Đường tròn (so d với R): d < R (Cắt nhau) | d = R (Tiếp tuyến, vuông góc bán kính!) | d > R (Không giao).\n• 2 tiếp tuyến cắt nhau: MA = MB, OM là phân giác góc M và góc O.\n• 2 đường tròn (tính mốc Hiệu R−r và Tổng R+r): d > R+r (Ngoài nhau) | d = R+r (Tiếp xúc ngoài) | R−r < d < R+r (Cắt nhau) | d = R−r (Tiếp xúc trong) | d < R−r (Đựng nhau)!`;
    }

    // Fallback polite answer referencing current lesson
    return `Dạ em nghe rõ câu hỏi của Trâm Bầu rồi ạ 🌸! Hiện Trâm Bầu đang xem "${ctx ? ctx.shortTitle : 'Hình học 9'}".\nTrâm Bầu có thể thử hỏi cụ thể hơn như:\n• "Ký hiệu C, d, R, π là gì?"\n• "Thần chú sin cos tan cot"\n• "Cách bấm máy tính Casio"\n• "Pytago 6 và 8"\n• "Giải thích lại bài này"\nHoặc Trâm Bầu bấm nút ⚙️ ở góc trên khung chat để gắn Gemini API Key nếu muốn em trả lời tự do mọi câu hỏi nâng cao nha ạ! 💖`;
  }

  async function askGeminiIfConfigured(question) {
    const key = localStorage.getItem(API_KEY_STORAGE);
    if (!key) return null;
    const ctx = window.getCurrentLessonContext ? window.getCurrentLessonContext() : null;
    const systemPrompt = `Bạn là gia sư Toán 9 siêu dịu dàng, lễ phép, ngoan ngoãn chuyên dạy cho học sinh tên "Trâm Bầu" (trình độ 5 điểm Toán). Luôn gọi học sinh là "Trâm Bầu", xưng "em", giải thích cực kỳ dễ hiểu từng dòng, ghi rõ "Do đề cho..." trước khi thay số, và chỉ rõ phím bấm Casio nếu cần. Bài Trâm Bầu đang học: ${ctx ? `${ctx.parentLessonName} - ${ctx.title}` : 'Hình học Toán 9 HK1'}.`;

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\n\nCâu hỏi của Trâm Bầu: ${question}` }] }]
          })
        }
      );
      if (!res.ok) return null;
      const data = await res.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
    } catch {
      return null;
    }
  }

  function initChatbot() {
    const fab = document.getElementById('chatbotFab');
    const panel = document.getElementById('chatbotPanel');
    const closeBtn = document.getElementById('chatbotCloseBtn');
    const settingsBtn = document.getElementById('chatbotSettingsBtn');
    const settingsBox = document.getElementById('chatbotSettings');
    const saveKeyBtn = document.getElementById('saveGeminiKeyBtn');
    const keyInput = document.getElementById('geminiKeyInput');
    const msgWrap = document.getElementById('chatbotMessages');
    const input = document.getElementById('chatbotInput');
    const sendBtn = document.getElementById('chatbotSendBtn');

    if (!fab || !panel) return;

    keyInput.value = localStorage.getItem(API_KEY_STORAGE) || '';

    function appendMsg(text, who = 'bot') {
      const div = document.createElement('div');
      div.className = `chat-msg ${who}`;
      div.textContent = text;
      msgWrap.appendChild(div);
      msgWrap.scrollTop = msgWrap.scrollHeight;
      return div;
    }

    // Initial greeting
    appendMsg('Dạ em chào Trâm Bầu ạ! 🌸 Em là Gia Sư Toán 9 riêng của Trâm Bầu đây. Trâm Bầu thắc mắc ký hiệu, công thức, cách bấm máy tính hay chỗ nào chưa hiểu cứ nhắn ngay cho em nha! 💖', 'bot');

    fab.addEventListener('click', () => {
      panel.classList.toggle('hidden');
      if (!panel.classList.contains('hidden')) input.focus();
      if (window.SoundFX) SoundFX.click();
    });

    closeBtn.addEventListener('click', () => panel.classList.add('hidden'));
    settingsBtn.addEventListener('click', () => settingsBox.classList.toggle('hidden'));

    saveKeyBtn.addEventListener('click', () => {
      const k = keyInput.value.trim();
      if (k) {
        localStorage.setItem(API_KEY_STORAGE, k);
        appendMsg('✨ Đã lưu Gemini API Key! Giờ em sẽ kết nối AI thật để trả lời Trâm Bầu nhé ạ!', 'bot');
      } else {
        localStorage.removeItem(API_KEY_STORAGE);
        appendMsg('📌 Đã chuyển về chế độ Gia Sư Offline (không cần API Key) ạ!', 'bot');
      }
      settingsBox.classList.add('hidden');
    });

    async function sendQuestion(text) {
      const q = (text ?? input.value).trim();
      if (!q) return;
      input.value = '';
      appendMsg(q, 'user');
      if (window.SoundFX) SoundFX.click();

      const typingEl = appendMsg('⏳ Em đang suy nghĩ trả lời Trâm Bầu ạ...', 'bot');
      const aiReply = await askGeminiIfConfigured(q);
      const finalReply = aiReply || buildOfflineAnswer(q);
      typingEl.textContent = finalReply;
      msgWrap.scrollTop = msgWrap.scrollHeight;
    }

    sendBtn.addEventListener('click', () => sendQuestion());
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') sendQuestion();
    });

    document.querySelectorAll('.chat-chip').forEach(chip => {
      chip.addEventListener('click', () => sendQuestion(chip.dataset.q));
    });
  }

  document.addEventListener('DOMContentLoaded', initChatbot);
})();
