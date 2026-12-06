// CHƯƠNG III (ĐẠI SỐ 9 — KNTT): CĂN BẬC HAI VÀ CĂN BẬC BA (BÀI 7, 8, 9, 10)
// Tham khảo trực tiếp từ tài liệu Hệ thống bài tập Chương III & Vở ghi của Trâm Bầu (Câu 15, 16)

(() => {
  window.SYMBOL_GLOSSARY = window.SYMBOL_GLOSSARY || {};
  window.SCAFFOLD_ESSAYS = window.SCAFFOLD_ESSAYS || {};

  const cGuide = (keys, note) => ({ keys, note });
  const box = (title, lines, accent = '#047857', foot = '') => () =>
    MotionSVG.algebraBox({ title, lines, accent, badge: 'CHƯƠNG III', foot });
  const mkS = (label, prefix, suffix, accepts, hint, scaffold = '', casio = null) =>
    ({ label, prefix, suffix, accepts, hint, scaffold, casio });
  const mkE = (id, level, title, prompt, steps) => ({ id, level, title, prompt, steps });
  const mkQ = (id, prompt, a, b, c, d, answer, hint, explain) => ({
    id, prompt,
    options: [{ value: 'a', label: a }, { value: 'b', label: b }, { value: 'c', label: c }, { value: 'd', label: d }],
    answer, hint, explain
  });

  // ==================== QUY ƯỚC KÝ HIỆU (SLIDE 1 LÝ THUYẾT) ====================
  Object.assign(window.SYMBOL_GLOSSARY, {
    'b7-theory': [
      { sym: '√a', read: 'căn bậc hai số học của a', mean: 'Với a ≥ 0, √a là số KHÔNG ÂM duy nhất sao cho (√a)² = a. Chú ý: số âm KHÔNG có căn bậc hai!' },
      { sym: '±√a', read: 'hai căn bậc hai của a (a > 0)', mean: 'Phân biệt kỹ: "căn bậc hai của 9" có 2 số là 3 và −3; còn "căn bậc hai SỐ HỌC của 9" (√9) chỉ là 3!' },
      { sym: '√A', read: 'căn thức bậc hai', mean: 'Biểu thức lấy căn A phải thỏa mãn ĐKXĐ: A ≥ 0 (nếu √A nằm ở mẫu thì A > 0).' },
      { sym: '|A|', read: 'giá trị tuyệt đối của A', mean: 'Hằng đẳng thức vàng: √(A²) = |A| = A (nếu A ≥ 0) và = −A (nếu A < 0)!' }
    ],
    'b8-theory': [
      { sym: '√(A·B)', read: 'căn của một tích', mean: 'Với A ≥ 0, B ≥ 0: √(A·B) = √A · √B (tách tích thành tích các căn, hoặc gộp lại!).' },
      { sym: '√(A/B)', read: 'căn của một thương', mean: 'Với A ≥ 0, B > 0: √(A/B) = √A / √B (tách phân số thành tử căn chia mẫu căn).' },
      { sym: 'A ≥ 0, B ≥ 0', read: 'điều kiện không âm', mean: 'Chỉ được tách √(A·B) = √A·√B khi cả A và B đều không âm; ví dụ √((−4)·(−9)) = √36 = 6, KHÔNG viết √(−4)·√(−9)!' }
    ],
    'b9-theory': [
      { sym: 'A√B', read: 'đưa thừa số ra ngoài dấu căn', mean: '√(A²·B) = |A|√B (với B ≥ 0). Ví dụ √72 = √(36·2) = 6√2.' },
      { sym: 'Liên hợp', read: 'biểu thức liên hợp', mean: 'Liên hợp của (√A + √B) là (√A − √B) và ngược lại; nhân lại dùng hằng đẳng thức mất ngay dấu căn: (√A + √B)(√A − √B) = A − B!' },
      { sym: 'Trục căn mẫu', read: 'làm mất căn ở mẫu số', mean: 'Nhân cả tử và mẫu với √B (hoặc biểu thức liên hợp) để mẫu không còn dấu căn.' }
    ],
    'b10-theory': [
      { sym: '∛a', read: 'căn bậc ba của a', mean: 'Số thực x duy nhất sao cho x³ = a. MỌI số thực (kể cả số ÂM!) đều có đúng 1 căn bậc ba!' },
      { sym: '∛(−a) = −∛a', read: 'đưa dấu trừ ra ngoài căn bậc ba', mean: 'Ví dụ: ∛(−8) = −2, ∛(−27) = −3 (khác hẳn căn bậc hai không có căn số âm!).' },
      { sym: '∛(A³) = A', read: 'khai căn bậc ba (không cần | |)', mean: 'Không cần dấu giá trị tuyệt đối và KHÔNG cần điều kiện A ≥ 0!' }
    ]
  });

  // =========================================================================
  // BÀI 7: CĂN BẬC HAI VÀ CĂN THỨC BẬC HAI
  // =========================================================================
  window.LESSON_7 = {
    id: 'bai-7',
    subject: 'algebra',
    chapter: 'Chương III',
    chapterCode: 'c3',
    shortName: 'Bài 7',
    fullName: 'Bài 7: Căn bậc hai và căn thức bậc hai',
    items: [
      {
        id: 'b7-theory',
        group: 'Bài 7 (SGK Tập 1): Căn bậc hai & Căn thức bậc hai',
        kind: 'theory',
        icon: '📘',
        title: 'Lý thuyết Bài 7: Căn bậc hai, ĐKXĐ của √A & Hằng đẳng thức √(A²) = |A|',
        shortTitle: 'Lý thuyết: Căn bậc hai & √(A²)',
        desc: 'Phân biệt căn bậc hai vs căn bậc hai số học, tìm ĐKXĐ cho biểu thức chứa căn và phá trị tuyệt đối √(A²) = |A| không bao giờ sai dấu!',
        cheatTag: 'Lý thuyết Bài 7',
        cheatSummary: `
          • Số dương a có <b>2 căn bậc hai</b> là <code>√a</code> và <code>−√a</code>; số 0 có 1 căn là 0; số âm không có.<br/>
          • <b>ĐKXĐ:</b> <code>√A</code> xác định ⇔ <code>A ≥ 0</code> ; <code>1/√A</code> xác định ⇔ <code>A > 0</code>.<br/>
          • <b>Hằng đẳng thức vàng:</b> <code>√(A²) = |A| = A</code> (nếu A ≥ 0) và <code>= −A</code> (nếu A < 0).
        `,
        motionSteps: [
          {
            badge: 'Bước 1 / 3 • Phân biệt "Căn bậc hai" và "Căn bậc hai số học"',
            heading: 'Căn bậc hai của 9 là ±3 (2 số)  |  √9 = 3 (chỉ lấy số DƯƠNG!)',
            math: 'x² = 9 ⇒ x = 3 hoặc x = −3   |   nhưng √9 = 3 (KHÔNG viết √9 = ±3!)',
            explain: 'Đây là bẫy trắc nghiệm số 1 của Chương III! Khi đề hỏi bằng chữ "Tìm căn bậc hai của 121" → phải trả lời 11 và −11. Khi đề viết ký hiệu √121 → chỉ bằng 11!',
            why: 'Học sinh mất điểm cực nhiều vì viết nhầm √9 = ±3 — nhớ kỹ ký hiệu √ luôn ≥ 0!',
            visual: box('Phân biệt Căn bậc hai', ['Căn bậc hai của 121:  11 và −11', 'Căn bậc hai số học √121 = 11 (≥ 0)', 'Số âm (−4): KHÔNG có căn bậc hai!'], '#047857')
          },
          {
            badge: 'Bước 2 / 3 • Điều kiện xác định (ĐKXĐ) của √A',
            heading: 'Trên tử: A ≥ 0  |  Dưới mẫu (1/√A): A > 0 (bỏ dấu "=" vì mẫu ≠ 0!)',
            math: '√(5 − 2x) xác định ⇔ 5 − 2x ≥ 0 ⇔ x ≤ 5/2   |   1/√(x − 1) xác định ⇔ x − 1 > 0 ⇔ x > 1',
            explain: '• Biểu thức dưới dấu căn phải ≥ 0.\n• Nếu căn đứng một mình ở mẫu (như 1/√(x−1)) thì vừa phải ≥ 0 vừa phải ≠ 0 ⇒ gộp thành > 0!',
            why: 'Trích trực tiếp từ Dạng 2 tài liệu Hệ thống bài tập Chương III!',
            visual: box('ĐKXĐ biểu thức chứa căn', ['√A có nghĩa ⇔ A ≥ 0', '1 / √A có nghĩa ⇔ A > 0', 'VD: √(5 − 2x) ⇒ 5 − 2x ≥ 0 ⇔ x ≤ 5/2'], '#2563EB')
          },
          {
            badge: 'Bước 3 / 3 • Hằng đẳng thức vàng √(A²) = |A|',
            heading: 'LUÔN viết bước trung gian |A| rồi mới xét dấu để phá trị tuyệt đối!',
            math: '√((1 − √2)²) = |1 − √2| = √2 − 1   (vì 1 < √2 nên 1 − √2 < 0!)',
            explain: 'TUYỆT ĐỐI không bỏ ngay căn với bình phương! Luôn viết √(A²) = |A| trước:\n• Nếu A ≥ 0 → giữ nguyên bằng A.\n• Nếu A < 0 → đổi dấu thành −A (đảo vị trí hiệu: |1 − √2| = √2 − 1)!',
            why: 'Gặp √(1 − 2x + x²) với x > 2: viết = √((x − 1)²) = |x − 1| = x − 1 (vì x > 2 ⇒ x − 1 > 0)!',
            visual: box('Hằng đẳng thức √(A²) = |A|', ['√(A²) = |A|', 'Nếu A ≥ 0  ⇒  |A| = A', 'Nếu A < 0  ⇒  |A| = −A (đảo dấu!)'], '#BE185D', 'VD: √((2 − √5)²) = |2 − √5| = √5 − 2')
          }
        ]
      },
      {
        id: 'b7-type-1',
        group: 'Bài 7 (SGK Tập 1): Căn bậc hai & Căn thức bậc hai',
        kind: 'ex-type',
        icon: '🔍',
        title: 'Dạng 7.1: Tính căn bậc hai, So sánh & Tìm ĐKXĐ của căn thức',
        shortTitle: 'Dạng 7.1: ĐKXĐ & So sánh căn',
        desc: 'Tính căn bậc hai, so sánh số nguyên với căn (đưa vào trong căn) và tìm điều kiện xác định của các biểu thức chứa căn.',
        cheatTag: 'Công thức Dạng 7.1',
        cheatSummary: '• Với A, B ≥ 0: <code>A < B ⇔ √A < √B</code>.<br/>• <code>√A</code> có nghĩa ⇔ <code>A ≥ 0</code> ; <code>1/√A</code> có nghĩa ⇔ <code>A > 0</code>.',
        generalFormula: [
          'Bước 1: Đưa số bên ngoài vào trong căn bằng cách bình phương (vd 3 = √9) để so sánh.',
          'Bước 2: Để tìm ĐKXĐ của √A, giải BPT A ≥ 0 (nhớ đổi chiều nếu chia cho số âm!).',
          'Bước 3: Nếu căn ở mẫu, giải A > 0.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Tài liệu Chương III Bài 2a',
            heading: 'Tìm ĐKXĐ của √(5 − 2x) và 1/√(x − 1)',
            math: '5 − 2x ≥ 0 ⇔ −2x ≥ −5 ⇔ x ≤ 5/2   |   x − 1 > 0 ⇔ x > 1',
            explain: 'Khi giải 5 − 2x ≥ 0, chuyển 5 sang phải được −2x ≥ −5, chia cả 2 vế cho −2 (< 0) phải ĐỔI CHIỀU thành x ≤ 5/2!',
            why: 'Kết hợp kiến thức BPT Chương II + Căn thức Chương III!',
            visual: box('Tìm ĐKXĐ căn thức', ['√(5 − 2x): 5 − 2x ≥ 0 ⇔ x ≤ 5/2', '1/√(x − 1): x − 1 > 0 ⇔ x > 1', 'So sánh: 3 = √9 < √10 ⇒ 3 < √10'], '#047857')
          }
        ],
        lineByLine: [
          { math: 'Biểu thức √(5 − 2x) xác định ⇔ 5 − 2x ≥ 0.', why: 'Biểu thức dưới dấu căn bậc hai phải không âm.' },
          { math: '⇔ −2x ≥ −5 ⇔ x ≤ 5/2.', why: 'Chia cả 2 vế cho −2 (< 0) phải đổi chiều ≥ thành ≤.' },
          { math: 'Vậy với x ≤ 5/2 thì căn thức √(5 − 2x) có nghĩa.', why: 'Kết luận ngắn gọn rõ ràng.' }
        ],
        exercises: [
          mkQ('q-7-1', 'Căn bậc hai của 16 là:', '4', '−4', '4 và −4', '256', 'c', 'Số dương 16 có HAI căn bậc hai đối nhau!', 'Vì 4² = 16 và (−4)² = 16 nên căn bậc hai của 16 là 4 và −4!'),
          mkQ('q-7-2', 'Giá trị của √(0,25) là:', '0,5', '±0,5', '0,05', '0,125', 'a', 'Ký hiệu √ là căn bậc hai SỐ HỌC (luôn ≥ 0)!', '√(0,25) = 0,5 (chỉ lấy số dương).'),
          mkQ('q-7-3', '(Tài liệu Bài 2a) Điều kiện xác định của căn thức √(5 − 2x) là:', 'x ≥ 5/2', 'x ≤ 5/2', 'x < 5/2', 'x > 5/2', 'b', '5 − 2x ≥ 0 ⇔ −2x ≥ −5.', 'Chia cho −2 đổi chiều: x ≤ 5/2!'),
          mkQ('q-7-4', '(Tài liệu Bài 2b) Điều kiện xác định của biểu thức 1 / √(x − 1) là:', 'x ≥ 1', 'x > 1', 'x ≠ 1', 'x < 1', 'b', 'Vừa dưới căn (≥ 0) vừa dưới mẫu (≠ 0) ⇒ > 0!', 'x − 1 > 0 ⇔ x > 1!'),
          mkQ('q-7-5', 'So sánh 5 và √26, khẳng định đúng là:', '5 > √26', '5 < √26', '5 = √26', 'Không so sánh được', 'b', 'Đưa 5 vào căn: 5 = √25.', 'Vì 25 < 26 nên √25 < √26 ⇒ 5 < √26!')
        ]
      },
      {
        id: 'b7-type-2',
        group: 'Bài 7 (SGK Tập 1): Căn bậc hai & Căn thức bậc hai',
        kind: 'ex-type',
        icon: '🛡️',
        title: 'Dạng 7.2: Rút gọn √(A²) = |A| & Giải phương trình chứa căn đơn giản',
        shortTitle: 'Dạng 7.2: Hằng đẳng thức √(A²)',
        desc: 'Rút gọn biểu thức chứa bình phương trong căn, tách hằng đẳng thức √(a ± 2√b) và giải PT √A = m.',
        cheatTag: 'Công thức Dạng 7.2',
        cheatSummary: '• <code>√(A²) = |A|</code>.<br/>• <code>√A = m</code> (với m ≥ 0) ⇔ <code>A = m²</code>.<br/>• <code>√(x² − 2x + 1) = √((x − 1)²) = |x − 1|</code>.',
        generalFormula: [
          'Bước 1: Đưa biểu thức trong căn về dạng bình phương A² (nhận diện hằng đẳng thức a² ± 2ab + b²).',
          'Bước 2: Áp dụng √(A²) = |A|.',
          'Bước 3: Dựa vào điều kiện của x (hoặc so sánh 2 số) để xác định dấu của A rồi bỏ dấu trị tuyệt đối.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Tài liệu Ví dụ 4b',
            heading: 'Rút gọn √(1 − 2x + x²) với x > 2',
            math: '√(1 − 2x + x²) = √((x − 1)²) = |x − 1| = x − 1   (vì x > 2 ⇒ x − 1 > 1 > 0)',
            explain: 'Nhận ra 1 − 2x + x² = (x − 1)². Khai căn ra |x − 1|. Vì đề cho x > 2 nên x − 1 > 0 ⇒ bỏ trị tuyệt đối giữ nguyên x − 1!',
            why: 'Nếu đề cho x < 1 thì x − 1 < 0 ⇒ |x − 1| = 1 − x! Luôn nhìn kỹ điều kiện x đề bài cho!',
            visual: box('Rút gọn √(1 − 2x + x²)', ['1 − 2x + x² = (x − 1)²', '√((x − 1)²) = |x − 1|', 'Vì x > 2 ⇒ x − 1 > 0 ⇒ KQ: x − 1'], '#047857')
          }
        ],
        lineByLine: [
          { math: 'Ta có 1 − 2x + x² = (x − 1)².', why: 'Nhận diện hằng đẳng thức (A − B)².' },
          { math: '⇒ √(1 − 2x + x²) = √((x − 1)²) = |x − 1|.', why: 'Áp dụng √(A²) = |A|.' },
          { math: 'Vì x > 2 nên x − 1 > 0 ⇒ |x − 1| = x − 1.', why: 'Biểu thức bên trong dương nên bỏ trị tuyệt đối giữ nguyên.' }
        ],
        exercises: [
          mkQ('q-7-6', 'Giá trị của biểu thức √((3 − √10)²) bằng:', '3 − √10', '√10 − 3', '3 + √10', '1', 'b', '3 = √9 < √10 nên 3 − √10 < 0 ⇒ phải đảo dấu!', '|3 − √10| = √10 − 3!'),
          mkQ('q-7-7', 'Rút gọn biểu thức √(x² − 6x + 9) với x < 3 ta được:', 'x − 3', '3 − x', 'x + 3', '−x − 3', 'b', '√((x − 3)²) = |x − 3|; vì x < 3 nên x − 3 < 0!', '|x − 3| = −(x − 3) = 3 − x!'),
          mkQ('q-7-8', 'Nghiệm của phương trình √(2x − 1) = 3 là:', 'x = 2', 'x = 4', 'x = 5', 'x = 10', 'c', 'Bình phương 2 vế: 2x − 1 = 3² = 9.', '2x = 10 ⇒ x = 5 (thỏa mãn ĐKXĐ)!'),
          mkQ('q-7-9', 'Biểu thức √(4 + 2√3) rút gọn bằng:', '1 + √3', '√3 − 1', '2 + √3', '2 − √3', 'a', '4 + 2√3 = 3 + 2√3 + 1 = (√3 + 1)²!', '√((√3 + 1)²) = |√3 + 1| = 1 + √3!'),
          mkQ('q-7-10', 'Phương trình √(x²) = 5 có các nghiệm là:', 'x = 5', 'x = −5', 'x = 5 hoặc x = −5', 'x = 25', 'c', '√(x²) = |x| = 5!', '|x| = 5 ⇔ x = 5 hoặc x = −5!')
        ]
      }
    ]
  };

  window.SCAFFOLD_ESSAYS['b7-type-1'] = [
    mkE('es-7-1-1', 1, 'Bài Tự luận 1 (Mức 1): Tính √49 + √81 − √16', 'Tính giá trị biểu thức A = √49 + √81 − √16:', [
      mkS('Dòng 1: Tính từng căn: √49 = 7, √81 = 9, √16 = 4 ⇒ A = 7 + 9 − 4 =', 'A =', '', ['12'], '7 + 9 − 4 = 12.', '💡 7²=49, 9²=81, 4²=16.')
    ]),
    mkE('es-7-1-2', 1, 'Bài Tự luận 2 (Mức 1): Tìm ĐKXĐ của √(3x − 6)', 'Tìm điều kiện của x để √(3x − 6) xác định:', [
      mkS('Dòng 1: Giải 3x − 6 ≥ 0 ⇒ x ≥ ?', 'x ≥', '', ['2'], '3x ≥ 6 ⇒ x ≥ 2.')
    ]),
    mkE('es-7-1-3', 2, 'Bài Tự luận 3 (Mức 2 • Tài liệu Bài 2a): Tìm ĐKXĐ của √(5 − 2x)', 'Tìm điều kiện xác định của √(5 − 2x):', [
      mkS('Dòng 1: Giải 5 − 2x ≥ 0 ⇔ −2x ≥ −5 ⇒ x ≤ ? (phân số hoặc thập phân)', 'x ≤', '', ['5/2', '2.5', '2,5'], 'Chia cho −2 đổi chiều: x ≤ 5/2 (= 2,5)!')
    ]),
    mkE('es-7-1-4', 2, 'Bài Tự luận 4 (Mức 2 • Tài liệu Bài 2g): Tìm ĐKXĐ của √(4 / (2x + 3))', 'Vì tử số 4 > 0 nên 4/(2x + 3) ≥ 0 ⇔ mẫu 2x + 3 > 0. Tìm điều kiện của x:', [
      mkS('Dòng 1: Giải 2x + 3 > 0 ⇒ x > ?', 'x >', '', ['-3/2', '-1.5', '-1,5'], '2x > −3 ⇒ x > −3/2 (= −1,5)!')
    ]),
    mkE('es-7-1-5', 3, 'Bài Tự luận 5 (Mức 3 • Tài liệu Bài 2h): Tìm ĐKXĐ của √(−2 / (x + 1))', 'Vì tử số −2 < 0 nên để phân thức −2/(x + 1) ≥ 0 thì mẫu x + 1 phải ÂM (< 0). Tìm điều kiện của x:', [
      mkS('Dòng 1: Giải x + 1 < 0 ⇒ x < ?', 'x <', '', ['-1'], 'Tử âm nên mẫu phải âm: x + 1 < 0 ⇔ x < −1!')
    ])
  ];

  window.SCAFFOLD_ESSAYS['b7-type-2'] = [
    mkE('es-7-2-1', 1, 'Bài Tự luận 6 (Mức 1): Tính √((−5)²) + √(3²)', 'Áp dụng √(A²) = |A| tính giá trị biểu thức √((−5)²) + √(3²):', [
      mkS('Dòng 1: |−5| + |3| = 5 + 3 =', '', '', ['8'], '5 + 3 = 8.', '💡 |−5| = 5 (không phải −5!).')
    ]),
    mkE('es-7-2-2', 2, 'Bài Tự luận 7 (Mức 2): Rút gọn √((√5 − 2)²) − √((1 − √5)²)', 'Phá trị tuyệt đối cẩn thận để tính M = |√5 − 2| − |1 − √5|:', [
      mkS('Dòng 1: Vì √5 > 2 > 1 nên |√5 − 2| = √5 − 2 và |1 − √5| = √5 − 1. Tính M = (√5 − 2) − (√5 − 1)', 'M =', '', ['-1'], '√5 − 2 − √5 + 1 = −1!')
    ]),
    mkE('es-7-2-3', 2, 'Bài Tự luận 8 (Mức 2): Giải phương trình √(3x + 1) = 4', 'Giải phương trình √(3x + 1) = 4:', [
      mkS('Dòng 1: Bình phương 2 vế: 3x + 1 = 16 ⇒ Tìm x', 'x =', '', ['5'], '3x = 15 ⇒ x = 5 (thỏa mãn!).')
    ]),
    mkE('es-7-2-4', 3, 'Bài Tự luận 9 (Mức 3 • Tách căn đôi): Rút gọn √(7 + 4√3) − √3', 'Viết 7 + 4√3 = (2 + √3)² rồi rút gọn biểu thức P = √(7 + 4√3) − √3:', [
      mkS('Dòng 1: √((2 + √3)²) − √3 = (2 + √3) − √3 =', 'P =', '', ['2'], '2 + √3 − √3 = 2!')
    ]),
    mkE('es-7-2-5', 3, 'Bài Tự luận 10 (Mức 3 • PT trị tuyệt đối): Giải √(x² − 4x + 4) = 3', 'Đưa về |x − 2| = 3 rồi tìm hai nghiệm x₁ < x₂:', [
      mkS('Dòng 1: Từ x − 2 = −3 ⇒ nghiệm nhỏ x₁ =', 'x₁ =', '', ['-1'], 'x = 2 − 3 = −1.'),
      mkS('Dòng 2: Từ x − 2 = 3 ⇒ nghiệm lớn x₂ =', 'x₂ =', '', ['5'], 'x = 2 + 3 = 5.')
    ])
  ];

  // =========================================================================
  // BÀI 8: KHAI CĂN BẬC HAI VỚI PHÉP NHÂN VÀ PHÉP CHIA
  // =========================================================================
  window.LESSON_8 = {
    id: 'bai-8',
    subject: 'algebra',
    chapter: 'Chương III',
    chapterCode: 'c3',
    shortName: 'Bài 8',
    fullName: 'Bài 8: Khai căn bậc hai với phép nhân và phép chia',
    items: [
      {
        id: 'b8-theory',
        group: 'Bài 8 (SGK Tập 1): Khai căn bậc hai với phép nhân & chia',
        kind: 'theory',
        icon: '📘',
        title: 'Lý thuyết Bài 8: Khai căn một tích, Khai căn một thương & Rút gọn',
        shortTitle: 'Lý thuyết: Nhân & Chia căn bậc hai',
        desc: 'Hai quy tắc tách/gộp tích và thương dưới dấu căn, kèm ứng dụng rút gọn biểu thức chứa chữ (Câu 15 trong vở Trâm Bầu).',
        cheatTag: 'Lý thuyết Bài 8',
        cheatSummary: `
          • <b>Khai căn tích (A ≥ 0, B ≥ 0):</b> <code>√(A·B) = √A · √B</code>.<br/>
          • <b>Khai căn thương (A ≥ 0, B > 0):</b> <code>√(A/B) = √A / √B</code>.<br/>
          • <b>Chú ý:</b> KHÔNG có chuyện <code>√(A + B) = √A + √B</code> nhé (chỉ đúng cho NHÂN và CHIA!).
        `,
        motionSteps: [
          {
            badge: 'Bước 1 / 3 • Quy tắc Nhân & Tách tích dưới dấu căn',
            heading: 'Tách ra để khai căn gọn — Hoặc Gộp lại khi mỗi số lẻ nhưng tích là số chính phương!',
            math: 'Tách: √(9 · 25) = √9 · √25 = 3 · 5 = 15   |   Gộp: √2 · √18 = √(2 · 18) = √36 = 6',
            explain: '• Chiều xuôi (Tách): Dùng khi gặp tích các số chính phương (4, 9, 16, 25, 36, 49, 64, 81, 100...).\n• Chiều ngược (Gộp): Gặp √2 · √18 hay √3 · √27 → gộp chung 1 dấu căn thành √36 = 6, √81 = 9 siêu đẹp!',
            why: 'Biết dùng linh hoạt cả 2 chiều Tách và Gộp giúp nhẩm nhanh không cần máy tính!',
            visual: box('Khai căn phép Nhân (A, B ≥ 0)', ['√(A · B) = √A · √B', 'Tách: √(16 · 49) = 4 · 7 = 28', 'Gộp: √5 · √20 = √100 = 10'], '#047857')
          },
          {
            badge: 'Bước 2 / 3 • Quy tắc Chia & Tách thương dưới dấu căn',
            heading: 'Tách tử riêng, mẫu riêng — Hoặc Gộp 2 căn chia nhau thành 1 phân số rồi rút gọn!',
            math: 'Tách: √(25/49) = 5/7   |   Gộp: √50 / √2 = √(50/2) = √25 = 5',
            explain: 'Khi thấy tử và mẫu đều không khai căn đẹp (như √75 / √3), hãy GỘP chung thành √(75/3) = √25 = 5 ngay lập tức!',
            why: 'Gộp thương rút gọn phân số bên trong trước luôn nhanh và gọn nhất!',
            visual: box('Khai căn phép Chia (A ≥ 0, B > 0)', ['√(A / B) = √A / √B', 'Tách: √(9 / 16) = 3 / 4', 'Gộp: √72 / √2 = √36 = 6'], '#2563EB')
          },
          {
            badge: 'Bước 3 / 3 • Rút gọn biểu thức chứa chữ (Vở ghi Câu 15)',
            heading: 'Kết hợp √(A·B), √(A/B) và √(A²) = |A| — Chú ý điều kiện x > y hay x < y!',
            math: 'P = [2/(x² − y²)] · √[3(x + y)² / 4] = [2/((x−y)(x+y))] · [√3·|x + y| / 2]',
            explain: 'Đây là Câu 15 trong vở Trâm Bầu! Sau khi tách √[3(x+y)²/4] = √3·|x+y|/2, ta rút gọn số 2 và (x+y) đi. Nếu x + y > 0 ⇒ P = √3 / (x − y)!',
            why: 'Bài rút gọn biểu thức chứa chữ có mặt ở MỌI đề kiểm tra học kỳ 1 Toán 9!',
            visual: box('Câu 15 trong vở Trâm Bầu', ['P = [2/(x² − y²)] · √[3(x + y)² / 4]', '= [2/((x−y)(x+y))] · [√3(x+y) / 2]', '= √3 / (x − y)  (với x > y > 0)'], '#BE185D')
          }
        ]
      },
      {
        id: 'b8-type-1',
        group: 'Bài 8 (SGK Tập 1): Khai căn bậc hai với phép nhân & chia',
        kind: 'ex-type',
        icon: '⚡',
        title: 'Dạng 8.1: Tính giá trị biểu thức số bằng quy tắc nhân & chia căn',
        shortTitle: 'Dạng 8.1: Tính biểu thức số',
        desc: 'Vận dụng linh hoạt tách tích, gộp tích, tách thương, gộp thương và hằng đẳng thức hiệu hai bình phương trong căn.',
        cheatTag: 'Công thức Dạng 8.1',
        cheatSummary: '• <code>√(a² − b²) = √((a − b)(a + b))</code>.<br/>• <code>√A · √B = √(AB)</code> ; <code>√A / √B = √(A/B)</code>.',
        generalFormula: [
          'Bước 1: Quan sát các số trong căn xem nên TÁCH (số chính phương) hay GỘP (nhân/chia nhau ra số chính phương).',
          'Bước 2: Nếu gặp dạng √(a² − b²) (vd √(13² − 12²)), dùng hằng đẳng thức (a − b)(a + b) tính nhẩm cực nhanh!',
          'Bước 3: Khai căn từng thừa số và rút gọn kết quả cuối.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Khai căn bằng hằng đẳng thức',
            heading: 'Tính nhanh √(52² − 48²) không cần bấm bình phương lớn!',
            math: '√(52² − 48²) = √((52 − 48)(52 + 48)) = √(4 · 100) = 2 · 10 = 20',
            explain: 'Dùng a² − b² = (a − b)(a + b) tách thành 4 × 100, rồi khai căn từng thừa số: √4 · √100 = 2 × 10 = 20!',
            why: 'Tính nhẩm 2 giây ra ngay 20 mà không cần tính 52² = 2704!',
            visual: box('Tính nhanh √(a² − b²)', ['√(52² − 48²) = √((52−48)(52+48))', '= √(4 · 100) = √4 · √100', '= 2 · 10 = 20'], '#047857')
          }
        ],
        lineByLine: [
          { math: '√(52² − 48²) = √((52 − 48)(52 + 48)) = √(4 · 100).', why: 'Áp dụng hằng đẳng thức a² − b² = (a − b)(a + b).' },
          { math: '= √4 · √100 = 2 · 10 = 20.', why: 'Khai căn tích hai số dương 4 và 100.' }
        ],
        exercises: [
          mkQ('q-8-1', 'Giá trị của biểu thức √3 · √27 bằng:', '3', '9', '81', '3√3', 'b', 'Gộp vào chung 1 căn: √(3 · 27) = √81.', '√81 = 9!'),
          mkQ('q-8-2', 'Giá trị của biểu thức √98 / √2 bằng:', '7', '14', '49', '7√2', 'a', 'Gộp thương: √(98 / 2) = √49.', '√49 = 7!'),
          mkQ('q-8-3', 'Giá trị của √(0,16 · 25) là:', '2', '4', '20', '0,2', 'a', 'Tách thành √(0,16) · √25 = 0,4 · 5.', '0,4 × 5 = 2!'),
          mkQ('q-8-4', 'Giá trị của biểu thức √(13² − 12²) là:', '1', '5', '25', '12', 'b', '√((13 − 12)(13 + 12)) = √(1 · 25).', '√25 = 5!'),
          mkQ('q-8-5', 'Tính √(1,8) · √(0,2) ta được:', '0,6', '0,36', '6', '1,8', 'a', '√(1,8 · 0,2) = √(0,36).', '√(0,36) = 0,6!')
        ]
      },
      {
        id: 'b8-type-2',
        group: 'Bài 8 (SGK Tập 1): Khai căn bậc hai với phép nhân & chia',
        kind: 'ex-type',
        icon: '🧬',
        title: 'Dạng 8.2: Rút gọn biểu thức chứa chữ (Kèm điều kiện biến)',
        shortTitle: 'Dạng 8.2: Rút gọn biểu thức chữ',
        desc: 'Khai căn biểu thức chứa x, y, a, b kết hợp phân tích đa thức thành nhân tử và xét dấu trị tuyệt đối.',
        cheatTag: 'Công thức Dạng 8.2',
        cheatSummary: '• <code>√(a²·b) = |a|√b</code> (b ≥ 0).<br/>• <code>√(x⁴) = x²</code> (vì x² ≥ 0 với mọi x!).<br/>• Đọc kỹ điều kiện x > 0 hay x < 0 để phá |x|!',
        generalFormula: [
          'Bước 1: Gộp hoặc tách tích/thương các căn thức chứa biến.',
          'Bước 2: Đưa bình phương ra ngoài dấu căn thành |A|.',
          'Bước 3: Dựa vào điều kiện của biến (vd a < 0, x > y) để phá dấu |A| và rút gọn.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Rút gọn với biến âm',
            heading: 'Rút gọn √(9a²) + 5a với a < 0',
            math: '√(9a²) + 5a = 3|a| + 5a = 3(−a) + 5a = 2a   (vì a < 0 nên |a| = −a!)',
            explain: 'Tách √(9a²) = √9 · √(a²) = 3|a|. Vì đề cho a < 0 nên |a| = −a ⇒ 3(−a) + 5a = −3a + 5a = 2a!',
            why: 'Nếu quên điều kiện a < 0 mà viết 3a + 5a = 8a là sai hoàn toàn!',
            visual: box('Rút gọn với a < 0', ['√(9a²) + 5a = 3|a| + 5a', 'Vì a < 0 ⇒ |a| = −a', '= −3a + 5a = 2a'], '#BE185D')
          }
        ],
        lineByLine: [
          { math: '√(9a²) + 5a = √9 · √(a²) + 5a = 3|a| + 5a.', why: 'Khai căn tích 9 và a².' },
          { math: 'Vì a < 0 nên |a| = −a ⇒ 3(−a) + 5a = −3a + 5a = 2a.', why: 'Thay |a| = −a theo đúng điều kiện đề bài.' }
        ],
        exercises: [
          mkQ('q-8-6', 'Rút gọn biểu thức √(16a²) với a < 0 ta được:', '4a', '−4a', '16a', '−16a', 'b', '√(16a²) = 4|a|; vì a < 0 nên |a| = −a.', '4|a| = −4a!'),
          mkQ('q-8-7', 'Rút gọn biểu thức √(27a) / √(3a) với a > 0 ta được:', '3', '9', '3a', '3√a', 'a', 'Gộp thương: √(27a / 3a) = √9.', '√9 = 3!'),
          mkQ('q-8-8', 'Với a > 0, rút gọn biểu thức √(2a) · √(8a) ta được:', '4a', '−4a', '16a', '4a²', 'a', 'Gộp tích: √(16a²) = 4|a| = 4a (vì a > 0).', 'Kết quả là 4a!'),
          mkQ('q-8-9', 'Rút gọn biểu thức √(25x⁴) với mọi x ∈ ℝ ta được:', '5x²', '−5x²', '25x²', '5x', 'a', 'x⁴ = (x²)² mà x² ≥ 0 với mọi x nên |x²| = x²!', '√(25x⁴) = 5x²!'),
          mkQ('q-8-10', '(Vở ghi Câu 15) Với x > y > 0, rút gọn P = [2/(x² − y²)] · √[3(x + y)² / 4] ta được:', '√3 / (x − y)', '√3 / (y − x)', '2√3 / (x − y)', '√3 / (x + y)', 'a', '√[3(x+y)²/4] = √3(x+y)/2; rút gọn 2 và (x+y)!', 'P = [2/((x−y)(x+y))] · [√3(x+y)/2] = √3 / (x − y)!')
        ]
      }
    ]
  };

  window.SCAFFOLD_ESSAYS['b8-type-1'] = [
    mkE('es-8-1-1', 1, 'Bài Tự luận 1 (Mức 1): Tính √(4 · 36 · 25)', 'Áp dụng quy tắc khai căn một tích tính √(4 · 36 · 25):', [
      mkS('Dòng 1: Tách thành √4 · √36 · √25 = 2 · 6 · 5 =', '', '', ['60'], '2 × 6 × 5 = 60.', '💡 Khai căn từng số rồi nhân lại.')
    ]),
    mkE('es-8-1-2', 1, 'Bài Tự luận 2 (Mức 1): Tính √5 · √45', 'Gộp vào chung 1 dấu căn rồi tính √5 · √45:', [
      mkS('Dòng 1: √(5 · 45) = √225 =', '', '', ['15'], '5 × 45 = 225, √225 = 15.')
    ]),
    mkE('es-8-1-3', 2, 'Bài Tự luận 3 (Mức 2): Tính √75 / √3 + √32 / √2', 'Gộp từng thương rồi cộng kết quả:', [
      mkS('Dòng 1: √(75/3) = √25 = 5 và √(32/2) = √16 = 4 ⇒ Tổng =', '', '', ['9'], '5 + 4 = 9.')
    ]),
    mkE('es-8-1-4', 2, 'Bài Tự luận 4 (Mức 2): Tính nhanh √(25² − 24²)', 'Dùng hằng đẳng thức a² − b² = (a − b)(a + b) tính √(25² − 24²):', [
      mkS('Dòng 1: √((25 − 24)(25 + 24)) = √(1 · 49) =', '', '', ['7'], '√49 = 7.')
    ]),
    mkE('es-8-1-5', 3, 'Bài Tự luận 5 (Mức 3): Tính √(2,5) · √(14,4)', 'Đưa về phân số hoặc nhân trực tiếp trong căn: √(2,5 · 14,4):', [
      mkS('Dòng 1: 2,5 × 14,4 = 36 ⇒ √36 =', '', '', ['6'], '√36 = 6!', '', cGuide(['√', '2.5', '×', '14.4', '='], 'Ra ngay 6!'))
    ])
  ];

  window.SCAFFOLD_ESSAYS['b8-type-2'] = [
    mkE('es-8-2-1', 1, 'Bài Tự luận 6 (Mức 1): Rút gọn √(3a) · √(12a) với a ≥ 0', 'Gộp tích rồi khai căn √(3a) · √(12a) (với a ≥ 0):', [
      mkS('Dòng 1: √(36a²) = 6|a| = ? (vì a ≥ 0)', '', '', ['6a'], 'Vì a ≥ 0 nên 6|a| = 6a.')
    ]),
    mkE('es-8-2-2', 2, 'Bài Tự luận 7 (Mức 2): Rút gọn √(25a²) + 3a với a < 0', 'Khai căn và phá trị tuyệt đối với điều kiện a < 0:', [
      mkS('Dòng 1: 5|a| + 3a = −5a + 3a =', '', '', ['-2a'], 'Vì a < 0 nên |a| = −a ⇒ −5a + 3a = −2a!')
    ]),
    mkE('es-8-2-3', 2, 'Bài Tự luận 8 (Mức 2): Rút gọn (1 / a) · √(4a⁴) với a < 0', 'Biết √(4a⁴) = 2a² (luôn dương). Rút gọn (1/a) · 2a²:', [
      mkS('Dòng 1: (1/a) · 2a² =', '', '', ['2a'], '2a² / a = 2a!')
    ]),
    mkE('es-8-2-4', 3, 'Bài Tự luận 9 (Mức 3): Rút gọn √(48x³) / √(3x) với x > 0', 'Gộp thương rồi khai căn √(48x³ / 3x) với x > 0:', [
      mkS('Dòng 1: √(16x²) = 4|x| = ? (vì x > 0)', '', '', ['4x'], '48x³ / 3x = 16x² ⇒ √(16x²) = 4x!')
    ]),
    mkE('es-8-2-5', 3, 'Bài Tự luận 10 (Mức 3 • Vở ghi Câu 15): Tính giá trị P = √3 / (x − y) tại x = 5, y = 2', 'Sau khi rút gọn Câu 15 (với x > y > 0) được P = √3 / (x − y). Tính P khi x = 5, y = 2 (dạng phân số có căn):', [
      mkS('Dòng 1: Thay x = 5, y = 2 vào P = √3 / (x − y) =', 'P =', '', ['√3/3', 'can3/3'], '5 − 2 = 3 ⇒ P = √3 / 3!')
    ])
  ];

  // =========================================================================
  // BÀI 9: BIẾN ĐỔI ĐƠN GIẢN VÀ RÚT GỌN BIỂU THỨC CHỨA CĂN THỨC BẬC HAI
  // =========================================================================
  window.LESSON_9 = {
    id: 'bai-9',
    subject: 'algebra',
    chapter: 'Chương III',
    chapterCode: 'c3',
    shortName: 'Bài 9',
    fullName: 'Bài 9: Biến đổi đơn giản & Rút gọn biểu thức chứa căn',
    items: [
      {
        id: 'b9-theory',
        group: 'Bài 9 (SGK Tập 1): Biến đổi & Rút gọn biểu thức chứa căn',
        kind: 'theory',
        icon: '📘',
        title: 'Lý thuyết Bài 9: Đưa thừa số ra/vào căn, Trục căn thức ở mẫu & Rút gọn tổng hợp',
        shortTitle: 'Lý thuyết: Trục căn & Rút gọn',
        desc: 'Bộ công cụ biến đổi căn bậc hai cốt lõi để ăn trọn điểm bài Rút gọn trong mọi đề thi Học kỳ 1 và thi vào lớp 10!',
        cheatTag: 'Lý thuyết Bài 9',
        cheatSummary: `
          • <b>Đưa ra ngoài căn:</b> <code>√(A²B) = |A|√B</code> (B ≥ 0).<br/>
          • <b>Trục căn mẫu đơn:</b> <code>A/√B = (A√B)/B</code> (B > 0).<br/>
          • <b>Trục căn bằng liên hợp:</b> <code>1/(√A ± √B) = (√A ∓ √B) / (A − B)</code>.
        `,
        motionSteps: [
          {
            badge: 'Bước 1 / 3 • Đưa thừa số ra ngoài dấu căn để cộng trừ căn đồng dạng',
            heading: 'Tách số trong căn thành (Số chính phương) × (Số nhỏ) rồi gom lại!',
            math: '√18 + √32 − √50 = 3√2 + 4√2 − 5√2 = (3 + 4 − 5)√2 = 2√2',
            explain: 'Nhớ các bộ tách quen thuộc:\n• √8 = 2√2, √18 = 3√2, √32 = 4√2, √50 = 5√2, √72 = 6√2.\n• √12 = 2√3, √27 = 3√3, √48 = 4√3, √75 = 5√3.\n• √20 = 2√5, √45 = 3√5, √80 = 4√5.',
            why: 'Thuộc 3 dãy tách √2, √3, √5 này giúp làm bài cộng trừ căn nhanh gấp 5 lần!',
            visual: box('Đưa thừa số ra ngoài căn', ['√18 = √(9·2) = 3√2', '√32 = √(16·2) = 4√2', '3√2 + 4√2 − 5√2 = 2√2'], '#047857')
          },
          {
            badge: 'Bước 2 / 3 • Trục căn thức ở mẫu (Dùng biểu thức Liên hợp)',
            heading: 'Mẫu có (√A + √B) → Nhân tử & mẫu với (√A − √B) để mẫu thành (A − B)!',
            math: '1 / (√3 − √2) = (√3 + √2) / (3 − 2) = √3 + √2',
            explain: '• Dạng 1 (Mẫu đơn √B): 6/√3 = (6√3)/3 = 2√3.\n• Dạng 2 (Mẫu có tổng/hiệu căn): Nhân cả tử và mẫu với biểu thức liên hợp (đổi "+" thành "−", hoặc "−" thành "+")!',
            why: 'Đây chính là bí kíp giải siêu đẹp Câu 16 trong vở Trâm Bầu (tổng 99 phân số triệt tiêu liên tiếp)!',
            visual: box('Trục căn thức bằng Liên hợp', ['A / (√B − √C) = A(√B + √C) / (B − C)', 'VD: 2 / (√5 − √3) = 2(√5 + √3) / 2', '= √5 + √3 (mất sạch mẫu!)'], '#2563EB')
          },
          {
            badge: 'Bước 3 / 3 • Mẹo giải bài tổng triệt tiêu (Vở ghi Câu 16)',
            heading: '1 / ((k+1)√k + k√(k+1)) = 1/√k − 1/√(k+1) ⇒ Cộng dồn triệt tiêu sạch ở giữa!',
            math: '(1 − 1/√2) + (1/√2 − 1/√3) + ... + (1/√99 − 1/√100) = 1 − 1/10 = 9/10',
            explain: 'Đặt √(k(k+1)) làm nhân tử chung ở mẫu rồi trục căn thức sẽ tách mỗi số hạng thành hiệu hai phân số liên tiếp. Khi cộng lại, tất cả số hạng ở giữa tự triệt tiêu nhau, chỉ còn số đầu trừ số cuối!',
            why: 'Câu lấy điểm 10 kinh điển trong đề luyện tập của Trâm Bầu!',
            visual: box('Câu 16 vở ghi (Tổng triệt tiêu)', ['1/(2√1 + 1√2) = 1/√1 − 1/√2', '1/(3√2 + 2√3) = 1/√2 − 1/√3', 'Tổng = 1 − 1/√100 = 1 − 1/10 = 9/10'], '#BE185D')
          }
        ]
      },
      {
        id: 'b9-type-1',
        group: 'Bài 9 (SGK Tập 1): Biến đổi & Rút gọn biểu thức chứa căn',
        kind: 'ex-type',
        icon: '✂️',
        title: 'Dạng 9.1: Rút gọn tổng hiệu căn & Trục căn thức ở mẫu',
        shortTitle: 'Dạng 9.1: Đưa ra căn & Trục căn',
        desc: 'Đưa thừa số ra ngoài dấu căn, trục căn thức ở mẫu bằng liên hợp và tính giá trị biểu thức.',
        cheatTag: 'Công thức Dạng 9.1',
        cheatSummary: '• Rút gọn từng căn về cùng gốc (√2, √3, √5) rồi cộng hệ số.<br/>• Trục căn: nhân tử & mẫu với biểu thức liên hợp.',
        generalFormula: [
          'Bước 1: Đưa thừa số chính phương ra ngoài dấu căn ở mỗi hạng tử.',
          'Bước 2: Trục căn thức ở mẫu đối với các phân thức có căn ở mẫu.',
          'Bước 3: Thu gọn các căn thức đồng dạng (giữ nguyên phần căn, cộng/trừ hệ số).'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Trục căn + Thu gọn',
            heading: 'Rút gọn A = 2/(√3 − 1) − √12',
            math: 'A = 2(√3 + 1)/(3 − 1) − 2√3 = (√3 + 1) − 2√3 = 1 − √3',
            explain: 'Trục căn 2/(√3 − 1) bằng cách nhân liên hợp (√3 + 1), mẫu thành 3 − 1 = 2 rút gọn với số 2 trên tử còn √3 + 1. Tách √12 = 2√3 ⇒ (√3 + 1) − 2√3 = 1 − √3!',
            why: 'Nhìn kỹ mẫu (3 − 1 = 2) sẽ rút gọn luôn với tử số 2!',
            visual: box('Trục căn & Thu gọn', ['2/(√3 − 1) = 2(√3 + 1)/2 = √3 + 1', '√12 = 2√3', 'A = (√3 + 1) − 2√3 = 1 − √3'], '#047857')
          }
        ],
        lineByLine: [
          { math: 'Trục căn thức: 2/(√3 − 1) = 2(√3 + 1) / ((√3)² − 1²) = 2(√3 + 1) / 2 = √3 + 1.', why: 'Nhân cả tử và mẫu với lượng liên hợp (√3 + 1).' },
          { math: 'Đưa thừa số ra ngoài căn: √12 = √(4·3) = 2√3.', why: 'Tách 12 = 4 × 3 để đưa 2 ra ngoài.' },
          { math: 'Vậy A = (√3 + 1) − 2√3 = 1 − √3.', why: 'Thu gọn √3 − 2√3 = −√3.' }
        ],
        exercises: [
          mkQ('q-9-1', 'Rút gọn biểu thức √12 + √27 − √48 ta được:', '√3', '2√3', '3√3', '9√3', 'a', '2√3 + 3√3 − 4√3.', '(2 + 3 − 4)√3 = √3!'),
          mkQ('q-9-2', 'Trục căn thức ở mẫu của phân thức 6 / √3 ta được:', '2√3', '3√3', '6√3', '2', 'a', '6√3 / 3 = 2√3.', '6 / √3 = 2√3!'),
          mkQ('q-9-3', 'Trục căn thức ở mẫu của biểu thức 4 / (√5 − 1) ta được:', '√5 + 1', '√5 − 1', '4(√5 + 1)', '2(√5 + 1)', 'a', 'Nhân liên hợp (√5 + 1), mẫu là 5 − 1 = 4 rút gọn với tử 4!', '4(√5 + 1) / 4 = √5 + 1!'),
          mkQ('q-9-4', 'Đưa thừa số 3 vào trong dấu căn của biểu thức 3√2 ta được:', '√6', '√12', '√18', '√36', 'c', '3√2 = √(3² · 2) = √(9 · 2).', '3√2 = √18!'),
          mkQ('q-9-5', '(Vở ghi Câu 16) Giá trị của tổng P = 1/(2√1 + 1√2) + 1/(3√2 + 2√3) + ... + 1/(100√99 + 99√100) bằng:', '9/10', '99/100', '1/10', '10/9', 'a', 'Tách thành (1 − 1/√2) + (1/√2 − 1/√3) + ... + (1/√99 − 1/10).', 'Triệt tiêu sạch ở giữa còn 1 − 1/10 = 9/10!')
        ]
      },
      {
        id: 'b9-type-2',
        group: 'Bài 9 (SGK Tập 1): Biến đổi & Rút gọn biểu thức chứa căn',
        kind: 'ex-type',
        icon: '🧪',
        title: 'Dạng 9.2: Rút gọn biểu thức tổng hợp chứa √x (Chuẩn đề thi vào 10)',
        shortTitle: 'Dạng 9.2: Rút gọn chứa √x',
        desc: 'Phân tích x − a = (√x − √a)(√x + √a), quy đồng, rút gọn P(x) và tính giá trị P khi cho x.',
        cheatTag: 'Công thức Dạng 9.2',
        cheatSummary: '• <code>x − 1 = (√x − 1)(√x + 1)</code>.<br/>• <code>x − 4 = (√x − 2)(√x + 2)</code>.<br/>• <code>x − 2√x + 1 = (√x − 1)²</code>.',
        generalFormula: [
          'Bước 1: Ghi ĐKXĐ (x ≥ 0 và mọi mẫu ≠ 0).',
          'Bước 2: Phân tích mẫu thành nhân tử dạng (√x − a)(√x + a) để tìm MTC.',
          'Bước 3: Quy đồng, thu gọn tử số rồi rút gọn nhân tử chung với mẫu.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Bài rút gọn chuẩn thi vào 10',
            heading: 'Rút gọn P = (x − 1)/(√x − 1) − √x  (với x ≥ 0, x ≠ 1)',
            math: 'P = [(√x − 1)(√x + 1)] / (√x − 1) − √x = (√x + 1) − √x = 1',
            explain: 'Nhận diện x − 1 = (√x − 1)(√x + 1). Rút gọn ngay (√x − 1) trên tử và dưới mẫu còn (√x + 1). Trừ tiếp √x ra đẹp tròn số 1!',
            why: 'Mọi bài rút gọn thi vào 10 đều xoay quanh việc coi x = (√x)² để dùng hằng đẳng thức!',
            visual: box('Rút gọn biểu thức chứa √x', ['x − 1 = (√x − 1)(√x + 1)', '(x − 1)/(√x − 1) = √x + 1', 'P = (√x + 1) − √x = 1'], '#2563EB')
          }
        ],
        lineByLine: [
          { math: 'Với x ≥ 0, x ≠ 1, ta phân tích tử thức: x − 1 = (√x − 1)(√x + 1).', why: 'Coi x = (√x)² để dùng hằng đẳng thức a² − b².' },
          { math: 'Rút gọn phân thức: (x − 1)/(√x − 1) = √x + 1.', why: 'Chia cả tử và mẫu cho (√x − 1) ≠ 0.' },
          { math: '⇒ P = (√x + 1) − √x = 1.', why: 'Kết quả rút gọn siêu đẹp không còn phụ thuộc x!' }
        ],
        exercises: [
          mkQ('q-9-6', 'Với x ≥ 0 và x ≠ 4, phân thức (x − 4) / (√x + 2) rút gọn bằng:', '√x − 2', '√x + 2', 'x − 2', '2 − √x', 'a', 'x − 4 = (√x − 2)(√x + 2).', 'Rút gọn (√x + 2) còn √x − 2!'),
          mkQ('q-9-7', 'Với x > 0, phân thức (x + 2√x) / √x rút gọn bằng:', '√x + 2', 'x + 2', '2√x', '√x − 2', 'a', 'Đặt √x làm nhân tử chung: √x(√x + 2) / √x.', 'Rút gọn √x còn √x + 2!'),
          mkQ('q-9-8', 'Cho P = (√x + 3) / (√x − 1). Giá trị của P tại x = 9 là:', '2', '3', '4', '6', 'b', 'Thay x = 9 ⇒ √x = 3.', 'P = (3 + 3)/(3 − 1) = 6/2 = 3!'),
          mkQ('q-9-9', 'Với x ≥ 0, x ≠ 1, biểu thức A = 1/(√x − 1) − 1/(√x + 1) rút gọn bằng:', '2 / (x − 1)', '2√x / (x − 1)', '−2 / (x − 1)', '1 / (x − 1)', 'a', 'Quy đồng: [(√x + 1) − (√x − 1)] / (x − 1).', 'Tử số = 2, mẫu số = x − 1 ⇒ A = 2 / (x − 1)!'),
          mkQ('q-9-10', 'Cho P = 4 / (√x + 1) (x ≥ 0). Giá trị LỚN NHẤT của P bằng:', '1', '2', '4', 'Không có', 'c', 'Vì √x ≥ 0 nên mẫu √x + 1 ≥ 1 ⇒ phân số 4/(√x + 1) ≤ 4/1 = 4!', 'GTLN của P là 4 (đạt được khi x = 0)!')
        ]
      }
    ]
  };

  window.SCAFFOLD_ESSAYS['b9-type-1'] = [
    mkE('es-9-1-1', 1, 'Bài Tự luận 1 (Mức 1): Rút gọn A = √8 + √18 − √32', 'Đưa thừa số ra ngoài dấu căn rồi thu gọn A = √8 + √18 − √32:', [
      mkS('Dòng 1: √8 = 2√2, √18 = 3√2, √32 = 4√2 ⇒ A = (2 + 3 − 4)√2 =', 'A =', '', ['√2', '1√2', 'can2'], '2 + 3 − 4 = 1 ⇒ A = √2!', '💡 Nhớ √8=2√2, √18=3√2, √32=4√2.')
    ]),
    mkE('es-9-1-2', 1, 'Bài Tự luận 2 (Mức 1): Trục căn và tính B = 10/√5 − √20', 'Tính B = 10/√5 − √20:', [
      mkS('Dòng 1: 10/√5 = 2√5 và √20 = 2√5 ⇒ B = 2√5 − 2√5 =', 'B =', '', ['0'], '2√5 − 2√5 = 0!')
    ]),
    mkE('es-9-1-3', 2, 'Bài Tự luận 3 (Mức 2): Trục căn tính C = 1/(√3 − √2) − 1/(√3 + √2)', 'Nhân liên hợp cả hai phân thức rồi thu gọn C:', [
      mkS('Dòng 1: C = (√3 + √2) − (√3 − √2) =', 'C =', '', ['2√2', '2can2'], '√3 + √2 − √3 + √2 = 2√2!')
    ]),
    mkE('es-9-1-4', 3, 'Bài Tự luận 4 (Mức 3): Tính D = 6/(√7 − 2) − √28', 'Trục căn thức mẫu (7 − 4 = 3) và tách √28 = 2√7 để tính D:', [
      mkS('Dòng 1: 6(√7 + 2)/3 − 2√7 = 2(√7 + 2) − 2√7 =', 'D =', '', ['4'], '2√7 + 4 − 2√7 = 4!')
    ]),
    mkE('es-9-1-5', 3, 'Bài Tự luận 5 (Mức 3 • Vở ghi Câu 16 rút gọn): Tính 1/(2√1 + 1√2) + 1/(3√2 + 2√3) + 1/(4√3 + 3√4)', 'Tách thành (1 − 1/√2) + (1/√2 − 1/√3) + (1/√3 − 1/√4) rồi tính tổng:', [
      mkS('Dòng 1: Tổng = 1 − 1/√4 = 1 − 1/2 =', '', '', ['1/2', '0.5', '0,5'], '1 − 1/2 = 1/2 (= 0,5)!')
    ])
  ];

  window.SCAFFOLD_ESSAYS['b9-type-2'] = [
    mkE('es-9-2-1', 1, 'Bài Tự luận 6 (Mức 1): Tính giá trị A = (√x + 2)/(√x − 1) tại x = 16', 'Thay x = 16 vào biểu thức A = (√x + 2)/(√x − 1):', [
      mkS('Dòng 1: Với x = 16 ⇒ √x = 4 ⇒ A = (4 + 2)/(4 − 1) =', 'A =', '', ['2'], '6 / 3 = 2!')
    ]),
    mkE('es-9-2-2', 2, 'Bài Tự luận 7 (Mức 2): Giải phương trình (√x + 1)/(√x − 2) = 2 (x ≥ 0, x ≠ 4)', 'Quy đồng khử mẫu để tìm x:', [
      mkS('Dòng 1: √x + 1 = 2(√x − 2) ⇔ √x + 1 = 2√x − 4 ⇒ √x =', '√x =', '', ['5'], '√x = 5.'),
      mkS('Dòng 2: Bình phương 2 vế ⇒ x =', 'x =', '', ['25'], 'x = 5² = 25 (thỏa mãn ĐKXĐ!).')
    ]),
    mkE('es-9-2-3', 2, 'Bài Tự luận 8 (Mức 2): Tìm x nguyên để P = 6 / (√x + 1) đạt giá trị lớn nhất', 'Với x ≥ 0, tìm giá trị lớn nhất của P = 6 / (√x + 1) và giá trị x tương ứng:', [
      mkS('Dòng 1: Vì √x + 1 ≥ 1 nên P ≤ 6 / 1 = ?', 'GTLN =', '', ['6'], 'GTLN của P là 6.'),
      mkS('Dòng 2: Dấu "=" xảy ra khi √x = 0 ⇒ x =', 'x =', '', ['0'], 'x = 0.')
    ]),
    mkE('es-9-2-4', 3, 'Bài Tự luận 9 (Mức 3): Rút gọn P = (x − 9)/(√x + 3) + 3 rồi tìm x để P = 7', 'Rút gọn P (với x ≥ 0) rồi giải P = 7:', [
      mkS('Dòng 1: (x − 9)/(√x + 3) = √x − 3 ⇒ P = (√x − 3) + 3 = √x. Để P = 7 thì x =', 'x =', '', ['49'], '√x = 7 ⇒ x = 49!')
    ]),
    mkE('es-9-2-5', 3, 'Bài Tự luận 10 (Mức 3 • Đề thi vào 10): Tìm số giá trị nguyên của x (x ≥ 0) để B = 5 / (√x + 2) nguyên', 'Để B = 5/(√x + 2) là số nguyên thì √x + 2 ∈ Ư(5) và √x + 2 ≥ 2. Tìm giá trị x duy nhất thỏa mãn:', [
      mkS('Dòng 1: Vì √x + 2 ≥ 2 nên √x + 2 chỉ có thể bằng 5 ⇒ √x = 3 ⇒ x =', 'x =', '', ['9'], '√x = 3 ⇒ x = 9 (khi đó B = 5/5 = 1 nguyên!).')
    ])
  ];

  // =========================================================================
  // BÀI 10: CĂN BẬC BA VÀ CĂN THỨC BẬC BA
  // =========================================================================
  window.LESSON_10 = {
    id: 'bai-10',
    subject: 'algebra',
    chapter: 'Chương III',
    chapterCode: 'c3',
    shortName: 'Bài 10',
    fullName: 'Bài 10: Căn bậc ba và căn thức bậc ba',
    items: [
      {
        id: 'b10-theory',
        group: 'Bài 10 (SGK Tập 1): Căn bậc ba & Căn thức bậc ba',
        kind: 'theory',
        icon: '📘',
        title: 'Lý thuyết Bài 10: Căn bậc ba ∛a — Không cần ĐK không âm, không cần |A|!',
        shortTitle: 'Lý thuyết: Căn bậc ba',
        desc: 'Toàn bộ tính chất siêu dễ chịu của căn bậc ba: số âm vẫn có căn bậc ba, ∛(A³) = A trực tiếp, so sánh và giải phương trình căn bậc ba.',
        cheatTag: 'Lý thuyết Bài 10',
        cheatSummary: `
          • <b>Định nghĩa:</b> <code>x = ∛a ⇔ x³ = a</code> (mọi số thực a đều có ĐÚNG 1 căn bậc ba!).<br/>
          • <b>Tính chất:</b> <code>∛(−a) = −∛a</code> ; <code>∛(A³) = A</code> ; <code>(∛A)³ = A</code>.<br/>
          • <b>Nhân/Chia/So sánh:</b> <code>∛(ab) = ∛a·∛b</code> ; <code>a < b ⇔ ∛a < ∛b</code> (đúng với MỌI a, b!).
        `,
        motionSteps: [
          {
            badge: 'Bước 1 / 3 • Khái niệm Căn bậc ba ∛a',
            heading: 'MỌI số thực (dương, 0, hay ÂM) đều có ĐÚNG 1 căn bậc ba!',
            math: '∛8 = 2  |  ∛27 = 3  |  ∛64 = 4  |  ∛125 = 5  |  ∛(−8) = −2  |  ∛(−27) = −3',
            explain: 'Khác hẳn căn bậc hai (số âm không có căn bậc hai), với căn bậc ba thì số âm khai căn bình thường vì (−2)³ = −8, (−3)³ = −27! Do đó căn thức ∛A xác định với MỌI giá trị làm A xác định (không cần A ≥ 0)!',
            why: 'Học thuộc 5 số lập phương quen thuộc: 1³=1, 2³=8, 3³=27, 4³=64, 5³=125 là tính nhẩm vèo vèo!',
            visual: box('Bảng lập phương & Căn bậc ba', ['2³ = 8 ⇒ ∛8 = 2   |   ∛(−8) = −2', '3³ = 27 ⇒ ∛27 = 3  |  ∛(−27) = −3', '4³ = 64 ⇒ ∛64 = 4  |  5³ = 125 ⇒ ∛125 = 5'], '#047857')
          },
          {
            badge: 'Bước 2 / 3 • ∛(A³) = A & Các phép tính Nhân / Chia / So sánh',
            heading: 'Không cần giá trị tuyệt đối | | — Đưa thẳng A ra ngoài!',
            math: '∛(A³) = A   |   ∛(A·B) = ∛A · ∛B   |   A < B ⇔ ∛A < ∛B',
            explain: '• Ví dụ: ∛((x − 2)³) = x − 2 (đúng với mọi x, không cần xét x ≥ 2 hay x < 2!).\n• Muốn so sánh 3 và ∛26: đưa 3 vào căn bậc ba bằng cách lập phương: 3 = ∛(3³) = ∛27 > ∛26 ⇒ 3 > ∛26!',
            why: 'Nhờ không bị ràng buộc dấu, bài tập căn bậc ba rất dễ lấy điểm trọn vẹn!',
            visual: box('Tính chất Căn bậc ba', ['∛(A³) = A  (KHÔNG cần |A|!)', 'So sánh: 3 = ∛27 > ∛26 ⇒ 3 > ∛26', '∛(−27x³) = −3x  (mọi x ∈ ℝ)'], '#2563EB')
          },
          {
            badge: 'Bước 3 / 3 • Giải phương trình chứa căn bậc ba & Bấm Casio',
            heading: 'Lập phương 2 vế trực tiếp: ∛A = m ⇔ A = m³ (không cần ĐK m ≥ 0!)',
            math: '∛(2x + 1) = −3  ⇔  2x + 1 = (−3)³ = −27  ⇔  2x = −28  ⇔  x = −14',
            explain: 'Trên máy tính Casio fx-580VN X / 570VN: bấm phím SHIFT + √ (biểu tượng ∛■ màu vàng ngay trên phím căn bậc hai)!',
            why: 'Cẩn thận khi lập phương số âm: (−3)³ = −27 (vẫn giữ dấu âm!).',
            visual: box('Giải PT Căn bậc ba', ['∛(2x + 1) = −3', 'Lập phương 2 vế: 2x + 1 = (−3)³ = −27', '⇒ 2x = −28 ⇒ x = −14'], '#7C3AED', 'Casio: bấm SHIFT → √ để ra ∛')
          }
        ]
      },
      {
        id: 'b10-type-1',
        group: 'Bài 10 (SGK Tập 1): Căn bậc ba & Căn thức bậc ba',
        kind: 'ex-type',
        icon: '🧊',
        title: 'Dạng 10.1: Tính giá trị, So sánh & Rút gọn biểu thức chứa căn bậc ba',
        shortTitle: 'Dạng 10.1: Tính & So sánh ∛',
        desc: 'Tính nhanh căn bậc ba số âm/dương, so sánh số với căn bậc ba và rút gọn biểu thức chứa ∛.',
        cheatTag: 'Công thức Dạng 10.1',
        cheatSummary: '• <code>a = ∛(a³)</code>.<br/>• <code>∛(a³·b) = a∛b</code>.<br/>• <code>(A ± B)³ = A³ ± 3A²B + 3AB² ± B³</code>.',
        generalFormula: [
          'Bước 1: Đưa dấu trừ ra ngoài nếu số trong căn bậc ba âm: ∛(−a) = −∛a.',
          'Bước 2: Tách số lập phương (8, 27, 64, 125) ra ngoài căn bậc ba rồi thu gọn các căn đồng dạng.',
          'Bước 3: So sánh bằng cách lập phương đưa vào chung dấu ∛.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Rút gọn căn bậc ba',
            heading: 'Tính M = ∛27 − ∛(−64) + 2∛(−8)',
            math: 'M = 3 − (−4) + 2·(−2) = 3 + 4 − 4 = 3',
            explain: 'Tính từng căn bậc ba: ∛27 = 3; ∛(−64) = −4; ∛(−8) = −2. Cẩn thận dấu trừ trước ∛(−64): trừ (−4) thành +4!',
            why: 'Viết ngoặc rõ ràng cho kết quả âm để không bao giờ nhầm dấu "− (−)"!',
            visual: box('Tính biểu thức Căn bậc ba', ['∛27 = 3  |  ∛(−64) = −4  |  ∛(−8) = −2', 'M = 3 − (−4) + 2·(−2)', '= 3 + 4 − 4 = 3'], '#047857')
          }
        ],
        lineByLine: [
          { math: 'Ta có ∛27 = 3; ∛(−64) = −4; ∛(−8) = −2.', why: 'Vì 3³ = 27, (−4)³ = −64, (−2)³ = −8.' },
          { math: 'Thay vào: M = 3 − (−4) + 2·(−2) = 3 + 4 − 4 = 3.', why: 'Trừ một số âm là cộng số đối.' }
        ],
        exercises: [
          mkQ('q-10-1', 'Giá trị của ∛(−125) là:', '5', '−5', '−25', 'Không tồn tại', 'b', '(−5)³ = −125.', '∛(−125) = −5!'),
          mkQ('q-10-2', 'Điều kiện xác định của căn thức bậc ba ∛(2x − 6) là:', 'x ≥ 3', 'x > 3', 'Mọi x ∈ ℝ', 'x ≠ 3', 'c', 'Căn bậc ba của đa thức luôn xác định với mọi số thực x!', 'Mọi số thực đều có căn bậc ba ⇒ xác định với mọi x ∈ ℝ!'),
          mkQ('q-10-3', 'So sánh 2∛3 và ∛23, khẳng định đúng là:', '2∛3 > ∛23', '2∛3 < ∛23', '2∛3 = ∛23', 'Không so sánh được', 'a', 'Đưa 2 vào căn bậc ba: 2∛3 = ∛(2³ · 3) = ∛24!', 'Vì 24 > 23 nên ∛24 > ∛23 ⇒ 2∛3 > ∛23!'),
          mkQ('q-10-4', 'Rút gọn biểu thức ∛(−8a³) + 5a với mọi a ∈ ℝ ta được:', '3a', '7a', '−3a', '5a − 2|a|', 'a', '∛(−8a³) = −2a (không cần trị tuyệt đối!).', '−2a + 5a = 3a!'),
          mkQ('q-10-5', 'Giá trị của biểu thức ∛(0,008) + ∛(0,027) bằng:', '0,5', '0,05', '5', '0,35', 'a', '0,2³ = 0,008 và 0,3³ = 0,027.', '0,2 + 0,3 = 0,5!')
        ]
      },
      {
        id: 'b10-type-2',
        group: 'Bài 10 (SGK Tập 1): Căn bậc ba & Căn thức bậc ba',
        kind: 'ex-type',
        icon: '🎯',
        title: 'Dạng 10.2: Giải phương trình & Bài toán thực tế chứa căn bậc ba',
        shortTitle: 'Dạng 10.2: PT & Thực tế ∛',
        desc: 'Giải phương trình ∛A = m bằng cách lập phương hai vế và bài toán thể tích hình lập phương V = a³.',
        cheatTag: 'Công thức Dạng 10.2',
        cheatSummary: '• <code>∛A = m ⇔ A = m³</code>.<br/>• Thể tích hình lập phương cạnh a: <code>V = a³ ⇒ a = ∛V</code>.',
        generalFormula: [
          'Bước 1: Cô lập căn bậc ba về một vế: ∛A = m.',
          'Bước 2: Lập phương cả hai vế: A = m³ (không cần điều kiện của m).',
          'Bước 3: Giải phương trình bậc nhất tìm x.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Thể tích hình lập phương',
            heading: 'Một bể nước hình lập phương chứa được 216 lít (= 216 dm³). Tính cạnh bể và diện tích xung quanh',
            math: 'a = ∛216 = 6 (dm)   ⇒   S_xq = 4 · a² = 4 · 36 = 144 (dm²)',
            explain: 'Thể tích hình lập phương V = a³ = 216 ⇒ cạnh a = ∛216 = 6 dm (vì 6³ = 216). Diện tích xung quanh gồm 4 mặt vuông nên S_xq = 4 · 6² = 144 dm²!',
            why: 'Bài toán thể tích hình lập phương là ứng dụng thực tế hay gặp nhất của Bài 10!',
            visual: box('Bài toán Hình lập phương', ['V = a³ = 216 dm³', '⇒ Cạnh a = ∛216 = 6 dm', '⇒ S_xq = 4·a² = 144 dm²'], '#047857')
          }
        ],
        lineByLine: [
          { math: 'Gọi cạnh của bể nước hình lập phương là a (dm, a > 0). Ta có a³ = 216.', why: 'Công thức thể tích hình lập phương V = a³.' },
          { math: '⇒ a = ∛216 = 6 (dm).', why: 'Vì 6³ = 216.' },
          { math: 'Diện tích xung quanh bể: S_xq = 4a² = 4 · 6² = 144 (dm²).', why: 'Hình lập phương có 4 mặt bên bằng nhau.' }
        ],
        exercises: [
          mkQ('q-10-6', 'Nghiệm của phương trình ∛(x − 2) = 3 là:', 'x = 5', 'x = 11', 'x = 29', 'x = 25', 'c', 'Lập phương 2 vế: x − 2 = 3³ = 27.', 'x = 27 + 2 = 29!'),
          mkQ('q-10-7', 'Nghiệm của phương trình ∛(3x + 1) = −2 là:', 'x = −3', 'x = 3', 'x = −7/3', 'x = −5/3', 'a', '3x + 1 = (−2)³ = −8.', '3x = −9 ⇒ x = −3!'),
          mkQ('q-10-8', 'Một khối gỗ hình lập phương có thể tích 343 cm³. Độ dài cạnh của khối gỗ là:', '6 cm', '7 cm', '8 cm', '9 cm', 'b', 'a = ∛343.', '7³ = 343 ⇒ a = 7 cm!'),
          mkQ('q-10-9', 'Nghiệm của phương trình 2∛x + 6 = 0 là:', 'x = −3', 'x = −27', 'x = 27', 'Vô nghiệm', 'b', '∛x = −3 ⇒ x = (−3)³.', 'x = −27!'),
          mkQ('q-10-10', 'Giá trị của biểu thức ∛(2 + √5) · ∛(2 − √5) bằng:', '1', '−1', '3', '−3', 'b', 'Gộp chung 1 căn bậc ba: ∛((2 + √5)(2 − √5)) = ∛(4 − 5)!', '∛(−1) = −1!')
        ]
      }
    ]
  };

  window.SCAFFOLD_ESSAYS['b10-type-1'] = [
    mkE('es-10-1-1', 1, 'Bài Tự luận 1 (Mức 1): Tính A = ∛64 + ∛(−27)', 'Tính giá trị biểu thức A = ∛64 + ∛(−27):', [
      mkS('Dòng 1: ∛64 = 4, ∛(−27) = −3 ⇒ A = 4 + (−3) =', 'A =', '', ['1'], '4 − 3 = 1.', '💡 4³ = 64 và (−3)³ = −27.')
    ]),
    mkE('es-10-1-2', 1, 'Bài Tự luận 2 (Mức 1): Tính B = ∛(125) − ∛(−8) − ∛1', 'Tính giá trị B = ∛125 − ∛(−8) − ∛1:', [
      mkS('Dòng 1: B = 5 − (−2) − 1 =', 'B =', '', ['6'], '5 + 2 − 1 = 6!')
    ]),
    mkE('es-10-1-3', 2, 'Bài Tự luận 3 (Mức 2): Tính C = ∛16 / ∛2 + ∛2 · ∛4', 'Gộp thương và gộp tích rồi tính C:', [
      mkS('Dòng 1: ∛(16/2) + ∛(2·4) = ∛8 + ∛8 = 2 + 2 =', 'C =', '', ['4'], '2 + 2 = 4!')
    ]),
    mkE('es-10-1-4', 2, 'Bài Tự luận 4 (Mức 2): Rút gọn D = ∛(27x³) − ∛(−8x³) − 2x', 'Khai căn trực tiếp (không cần trị tuyệt đối) để rút gọn D:', [
      mkS('Dòng 1: 3x − (−2x) − 2x = 3x + 2x − 2x =', 'D =', '', ['3x'], '3x + 2x − 2x = 3x!')
    ]),
    mkE('es-10-1-5', 3, 'Bài Tự luận 5 (Mức 3 • Liên hợp bậc 3): Tính E = ∛(√10 + 3) · ∛(√10 − 3)', 'Gộp vào chung 1 dấu ∛ và dùng (a + b)(a − b) = a² − b²:', [
      mkS('Dòng 1: E = ∛(10 − 9) = ∛1 =', 'E =', '', ['1'], '10 − 9 = 1 ⇒ ∛1 = 1!')
    ])
  ];

  window.SCAFFOLD_ESSAYS['b10-type-2'] = [
    mkE('es-10-2-1', 1, 'Bài Tự luận 6 (Mức 1): Giải phương trình ∛(x + 5) = 2', 'Lập phương hai vế để giải ∛(x + 5) = 2:', [
      mkS('Dòng 1: x + 5 = 2³ = 8 ⇒ Tìm x', 'x =', '', ['3'], 'x = 8 − 5 = 3.')
    ]),
    mkE('es-10-2-2', 2, 'Bài Tự luận 7 (Mức 2): Giải phương trình ∛(2x − 1) = −3', 'Lập phương hai vế (chú ý dấu âm!) để giải ∛(2x − 1) = −3:', [
      mkS('Dòng 1: 2x − 1 = (−3)³ = −27 ⇒ 2x = −26 ⇒ Tìm x', 'x =', '', ['-13'], '−26 / 2 = −13!')
    ]),
    mkE('es-10-2-3', 2, 'Bài Tự luận 8 (Mức 2 • Thực tế): Hình lập phương thể tích 512 cm³', 'Một hộp quà hình lập phương có thể tích V = 512 cm³. Tính độ dài cạnh a và diện tích toàn phần S_tp = 6a²:', [
      mkS('Dòng 1: Tính cạnh a = ∛512', 'a =', 'cm', ['8'], '8³ = 512 ⇒ a = 8 cm.', '', cGuide(['SHIFT', '√', '512', '='], 'Ra ngay 8!')),
      mkS('Dòng 2: Tính diện tích toàn phần S_tp = 6 · 8²', 'S_tp =', 'cm²', ['384'], '6 × 64 = 384 cm²!')
    ]),
    mkE('es-10-2-4', 3, 'Bài Tự luận 9 (Mức 3): Giải phương trình ∛(x³ − 3x² + 3x − 1) = 4', 'Nhận diện hằng đẳng thức (x − 1)³ = x³ − 3x² + 3x − 1 rồi giải tìm x:', [
      mkS('Dòng 1: ∛((x − 1)³) = 4 ⇔ x − 1 = 4 ⇒ Tìm x', 'x =', '', ['5'], 'x = 4 + 1 = 5!')
    ]),
    mkE('es-10-2-5', 3, 'Bài Tự luận 10 (Mức 3 • Tự lực): Giải phương trình ∛(5x + 2) + 4 = 1', 'Chuyển 4 sang phải rồi lập phương hai vế tìm x:', [
      mkS('Dòng 1: ∛(5x + 2) = −3 ⇔ 5x + 2 = −27 ⇔ 5x = −29 ⇒ x = (phân số hoặc thập phân)', 'x =', '', ['-29/5', '-5.8', '-5,8'], 'x = −29/5 (= −5,8)!')
    ])
  ];
})();
