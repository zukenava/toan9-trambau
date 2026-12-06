// CHƯƠNG II (ĐẠI SỐ 9 — KNTT): PHƯƠNG TRÌNH VÀ BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN (BÀI 4, 5, 6)
// Tham khảo trực tiếp từ tài liệu Hệ thống bài tập Chương II & Vở ghi của Trâm Bầu

(() => {
  window.SYMBOL_GLOSSARY = window.SYMBOL_GLOSSARY || {};
  window.SCAFFOLD_ESSAYS = window.SCAFFOLD_ESSAYS || {};

  const box = (title, lines, accent = '#BE185D', foot = '') => () =>
    MotionSVG.algebraBox({ title, lines, accent, badge: 'CHƯƠNG II', foot });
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
    'b4-theory': [
      { sym: 'A(x)·B(x) = 0', read: 'phương trình tích', mean: 'Tích hai biểu thức bằng 0 khi và chỉ khi ít nhất một thừa số bằng 0: A(x) = 0 hoặc B(x) = 0.' },
      { sym: 'ĐKXĐ', read: 'điều kiện xác định', mean: 'Điều kiện để TẤT CẢ các mẫu thức trong phương trình đều khác 0 (luôn tìm ĐKXĐ đầu tiên!).' },
      { sym: 'MTC', read: 'mẫu thức chung', mean: 'Biểu thức chia hết cho mọi mẫu trong phương trình, dùng để quy đồng và khử mẫu.' },
      { sym: '⇒ (suy ra)', read: 'dấu suy ra (khi khử mẫu)', mean: 'Khi khử mẫu phải dùng dấu "⇒" (không dùng "⇔") và BẮT BUỘC đối chiếu ĐKXĐ ở cuối để loại nghiệm ngoại lai!' }
    ],
    'b5-theory': [
      { sym: 'a < b ; a > b', read: 'nhỏ hơn ; lớn hơn', mean: 'Hệ thức so sánh giá trị giữa hai số thực hoặc hai biểu thức (bất đẳng thức nghiêm ngặt).' },
      { sym: 'a ≤ b ; a ≥ b', read: 'nhỏ hơn hoặc bằng ; lớn hơn hoặc bằng', mean: 'a ≤ b nghĩa là "a không lớn hơn b" (tối đa là b); a ≥ b nghĩa là "a không nhỏ hơn b" (ít nhất là b).' },
      { sym: 'c > 0', read: 'nhân số DƯƠNG', mean: 'Nhân (hoặc chia) 2 vế bất đẳng thức với số DƯƠNG → GIỮ NGUYÊN CHIỀU.' },
      { sym: 'c < 0', read: 'nhân số ÂM', mean: 'Nhân (hoặc chia) 2 vế bất đẳng thức với số ÂM → PHẢI ĐỔI CHIỀU NGAY LẬP TỨC!' }
    ],
    'b6-theory': [
      { sym: 'ax + b > 0', read: 'bất phương trình bậc nhất một ẩn', mean: 'Dạng ax + b > 0 (hoặc <, ≤, ≥) với điều kiện bắt buộc a ≠ 0.' },
      { sym: 'Đổi chiều', read: 'quy tắc chia số âm', mean: 'Ví dụ −2x > 6 ⇒ chia cả 2 vế cho −2 (< 0) phải đổi ">" thành "<": x < −3!' },
      { sym: 'Ít nhất / Tối thiểu', read: 'dấu ≥', mean: 'Trong toán thực tế: "ít nhất 6500" viết là ≥ 6500 (Câu 17 trong vở Trâm Bầu: 4000 + x ≥ 6500).' },
      { sym: 'Không quá / Tối đa', read: 'dấu ≤', mean: 'Trong toán thực tế: "không quá 500 nghìn" viết là ≤ 500.' }
    ]
  });

  // =========================================================================
  // BÀI 4: PHƯƠNG TRÌNH QUY VỀ PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN
  // =========================================================================
  window.LESSON_4 = {
    id: 'bai-4',
    subject: 'algebra',
    chapter: 'Chương II',
    chapterCode: 'c2',
    shortName: 'Bài 4',
    fullName: 'Bài 4: Phương trình tích & Phương trình chứa ẩn ở mẫu',
    items: [
      {
        id: 'b4-theory',
        group: 'Bài 4 (SGK Tập 1): PT tích & PT chứa ẩn ở mẫu',
        kind: 'theory',
        icon: '📘',
        title: 'Lý thuyết Bài 4: Phương trình tích & 4 bước giải Phương trình chứa ẩn ở mẫu',
        shortTitle: 'Lý thuyết: PT tích & Ẩn ở mẫu',
        desc: 'Quy tắc vàng tách nhân tử đưa về A(x)·B(x) = 0 và quy trình 4 bước giải phương trình chứa ẩn ở mẫu không bao giờ quên loại nghiệm ngoại lai.',
        cheatTag: 'Lý thuyết Bài 4',
        cheatSummary: `
          • <b>PT tích:</b> <code>A(x)·B(x) = 0 ⇔ A(x) = 0 hoặc B(x) = 0</code>.<br/>
          • <b>PT chứa ẩn ở mẫu (4 bước):</b> (1) Tìm ĐKXĐ (mẫu ≠ 0) → (2) Quy đồng & Khử mẫu (dùng dấu ⇒) → (3) Giải PT tìm x → (4) <b>Đối chiếu ĐKXĐ</b> & Kết luận!
        `,
        motionSteps: [
          {
            badge: 'Bước 1 / 3 • Phương trình tích A(x)·B(x) = 0',
            heading: 'Chuyển hết sang vế trái → Phân tích nhân tử → Cho từng thừa số = 0!',
            math: '(2x + 1)(x − 3) = x² − 9  ⇔  (2x + 1)(x − 3) − (x − 3)(x + 3) = 0  ⇔  (x − 3)(x − 2) = 0',
            explain: 'TUYỆT ĐỐI không tự ý chia 2 vế cho (x − 3) vì sẽ làm MẤT nghiệm x = 3! Luôn chuyển hết sang vế trái, dùng hằng đẳng thức a² − b² = (a − b)(a + b) rồi đặt nhân tử chung (x − 3).',
            why: 'Ví dụ này trích trực tiếp từ tài liệu Hệ thống bài tập Chương II trong thư mục Toán!',
            visual: box('Phương trình tích', ['(2x + 1)(x − 3) = x² − 9', '⇔ (x − 3)[(2x + 1) − (x + 3)] = 0', '⇔ (x − 3)(x − 2) = 0 ⇒ x = 3 hoặc x = 2'], '#BE185D')
          },
          {
            badge: 'Bước 2 / 3 • 4 Bước giải Phương trình chứa ẩn ở mẫu',
            heading: 'QUÊN ĐKXĐ hoặc QUÊN ĐỐI CHIẾU = MẤT ĐIỂM OAN NGAY!',
            math: 'B1: Tìm ĐKXĐ  →  B2: Quy đồng & Khử mẫu (⇒)  →  B3: Giải PT  →  B4: Đối chiếu ĐKXĐ!',
            explain: 'Ví dụ: (x + 2027)/x = 0 (Câu 6 vở ghi). Bước 1: ĐKXĐ x ≠ 0. Bước 2: Khử mẫu ⇒ x + 2027 = 0 ⇒ x = −2027 (thỏa mãn x ≠ 0 ⇒ nhận!). Nếu giải ra x = 0 thì PHẢI LOẠI ngay!',
            why: 'Đề kiểm tra rất thích gài 1 nghiệm trùng đúng với giá trị làm mẫu = 0 để xem học sinh có loại không!',
            visual: box('4 Bước PT chứa ẩn ở mẫu', ['B1: Cho tất cả mẫu ≠ 0 (ĐKXĐ)', 'B2: Quy đồng MTC → Khử mẫu (dùng ⇒)', 'B3: Giải PT vừa nhận được', 'B4: So với ĐKXĐ (Nhận / Loại!)'], '#2563EB')
          },
          {
            badge: 'Bước 3 / 3 • Mẹo đổi dấu mẫu thức (x − 2) và (2 − x)',
            heading: 'Gặp mẫu ngược dấu (2 − x): đổi thành −(x − 2) rồi đổi dấu phân thức!',
            math: '1/(x − 2) + 3/(2 − x) = 1/(x − 2) − 3/(x − 2) = −2/(x − 2)',
            explain: 'Nhớ mẹo: A − B = −(B − A). Đổi dấu ở mẫu thì đồng thời đổi dấu "+" thành "−" (hoặc "−" thành "+") trước phân thức đó. Mẫu chung gọn đi một nửa!',
            why: 'Gặp mẫu ngược dấu mà không đổi dấu sẽ quy đồng ra biểu thức bậc 3 cực rối!',
            visual: box('Mẹo đổi dấu mẫu ngược', ['2 − x = −(x − 2)', '+ 3/(2 − x)  =  − 3/(x − 2)', '⇒ Chung mẫu (x − 2) siêu gọn!'], '#059669')
          }
        ]
      },
      {
        id: 'b4-type-1',
        group: 'Bài 4 (SGK Tập 1): PT tích & PT chứa ẩn ở mẫu',
        kind: 'ex-type',
        icon: '✖️',
        title: 'Dạng 4.1: Giải phương trình tích (Nhân tử chung & Hằng đẳng thức)',
        shortTitle: 'Dạng 4.1: Phương trình tích',
        desc: 'Rèn kỹ năng chuyển vế, nhóm hạng tử, đặt nhân tử chung và dùng hằng đẳng thức đưa về A(x)·B(x) = 0.',
        cheatTag: 'Công thức Dạng 4.1',
        cheatSummary: '• <code>a² − b² = (a − b)(a + b)</code>.<br/>• Không bao giờ chia 2 vế cho biểu thức chứa x (sẽ mất nghiệm!).',
        generalFormula: [
          'Bước 1: Chuyển toàn bộ hạng tử sang vế trái để vế phải bằng 0.',
          'Bước 2: Nhóm hạng tử / dùng hằng đẳng thức để đặt nhân tử chung ra dạng A(x)·B(x) = 0.',
          'Bước 3: Giải A(x) = 0 hoặc B(x) = 0 và kết luận đầy đủ các nghiệm.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Tài liệu Chương II Câu 2a',
            heading: 'Giải phương trình: 2x(x − 7) + 5x − 35 = 0',
            math: '2x(x − 7) + 5(x − 7) = 0  ⇔  (x − 7)(2x + 5) = 0  ⇔  x = 7 hoặc x = −5/2',
            explain: 'Nhóm 2 hạng tử cuối: 5x − 35 = 5(x − 7) ⇒ xuất hiện nhân tử chung (x − 7)! Đặt (x − 7) ra ngoài còn (2x + 5).',
            why: 'Đừng vội nhân tung 2x(x − 7) ra thành 2x² − 14x nhé, giữ nguyên (x − 7) sẽ thấy ngay nhân tử chung!',
            visual: box('Giải PT tích bằng nhóm', ['2x(x − 7) + 5x − 35 = 0', '⇔ 2x(x − 7) + 5(x − 7) = 0', '⇔ (x − 7)(2x + 5) = 0 ⇒ x ∈ {7; −5/2}'], '#BE185D')
          }
        ],
        lineByLine: [
          { math: '2x(x − 7) + 5x − 35 = 0 ⇔ 2x(x − 7) + 5(x − 7) = 0.', why: 'Đặt 5 làm nhân tử chung cho (5x − 35) để lộ ra (x − 7).' },
          { math: '⇔ (x − 7)(2x + 5) = 0.', why: 'Đặt nhân tử chung (x − 7) ra ngoài.' },
          { math: '⇔ x − 7 = 0 hoặc 2x + 5 = 0 ⇔ x = 7 hoặc x = −5/2.', why: 'Giải từng phương trình bậc nhất đơn giản.' }
        ],
        exercises: [
          mkQ('q-4-1', 'Tập nghiệm của phương trình (x + 5)(2x − 3) = 0 là:', '{−5; 3/2}', '{5; 3/2}', '{−5; −3/2}', '{5; −3/2}', 'a', 'Cho x + 5 = 0 hoặc 2x − 3 = 0.', 'x = −5 hoặc x = 3/2.'),
          mkQ('q-4-2', 'Tổng các nghiệm của phương trình (x − 1)(3 − x) = 0 bằng:', '2', '3', '4', '−2', 'c', 'Tìm hai nghiệm rồi cộng lại: x = 1 và x = 3.', '1 + 3 = 4!'),
          mkQ('q-4-3', 'Phương trình x² − 9 = 0 có các nghiệm là:', 'x = 3', 'x = 9 hoặc x = −9', 'x = 3 hoặc x = −3', 'Vô nghiệm', 'c', 'x² − 9 = (x − 3)(x + 3) = 0.', 'x = 3 hoặc x = −3.'),
          mkQ('q-4-4', 'Phương trình x(x − 3) − 7x + 21 = 0 có nghiệm lớn nhất bằng:', '3', '7', '10', '21', 'b', 'x(x − 3) − 7(x − 3) = 0 ⇔ (x − 3)(x − 7) = 0.', 'Hai nghiệm là x = 3 và x = 7 ⇒ nghiệm lớn nhất là 7!'),
          mkQ('q-4-5', 'Số nghiệm của phương trình (x² + 4)(2x − 6) = 0 là:', '1 nghiệm', '2 nghiệm', '3 nghiệm', 'Vô nghiệm', 'a', 'Vì x² ≥ 0 nên x² + 4 ≥ 4 > 0 (vô nghiệm)!', 'Chỉ có 2x − 6 = 0 ⇒ x = 3 (đúng 1 nghiệm duy nhất!).')
        ]
      },
      {
        id: 'b4-type-2',
        group: 'Bài 4 (SGK Tập 1): PT tích & PT chứa ẩn ở mẫu',
        kind: 'ex-type',
        icon: '➗',
        title: 'Dạng 4.2: Phương trình chứa ẩn ở mẫu (ĐKXĐ, Quy đồng & Loại nghiệm)',
        shortTitle: 'Dạng 4.2: PT chứa ẩn ở mẫu',
        desc: 'Tìm ĐKXĐ, quy đồng mẫu thức chung, khử mẫu và loại nghiệm ngoại lai.',
        cheatTag: 'Công thức Dạng 4.2',
        cheatSummary: '• ĐKXĐ: Mọi mẫu ≠ 0.<br/>• Quy đồng 2 vế cùng MTC → Khử mẫu (⇒) → Giải → Kiểm tra ĐKXĐ!',
        generalFormula: [
          'Bước 1: Phân tích mẫu thành nhân tử nếu cần (vd x² − 4 = (x−2)(x+2)) rồi tìm ĐKXĐ.',
          'Bước 2: Quy đồng hai vế cùng MTC và khử mẫu (ghi dấu ⇒).',
          'Bước 3: Giải phương trình nhận được, đối chiếu ĐKXĐ để kết luận nghiệm.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Bẫy nghiệm ngoại lai',
            heading: 'Giải phương trình: x/(x − 2) = 2/(x − 2) + 1',
            math: 'ĐKXĐ: x ≠ 2  ⇒  x = 2 + (x − 2)  ⇒  x = x (Vô số?)  |  Thử x/(x−2) = 2/(x−2) ⇒ x = 2 (LOẠI!)',
            explain: 'Xét (x + 1)/(x − 1) = 2/(x − 1) (ĐKXĐ: x ≠ 1). Khử mẫu ⇒ x + 1 = 2 ⇒ x = 1. Đối chiếu ĐKXĐ (x ≠ 1) thấy vi phạm ⇒ LOẠI x = 1 ⇒ Phương trình VÔ NGHIỆM!',
            why: 'Đây chính là lý do bước 4 (Đối chiếu ĐKXĐ) quyết định sống còn!',
            visual: box('Bẫy nghiệm ngoại lai!', ['(x + 1)/(x − 1) = 2/(x − 1)  (ĐKXĐ: x ≠ 1)', 'Khử mẫu ⇒ x + 1 = 2 ⇒ x = 1', 'So ĐKXĐ x ≠ 1 ⇒ LOẠI ⇒ Vô nghiệm!'], '#E11D48')
          }
        ],
        lineByLine: [
          { math: 'ĐKXĐ: x − 4 ≠ 0 ⇔ x ≠ 4 (với PT (3x − 1)/(x − 4) = 2).', why: 'Mẫu số phải khác 0 để phân thức có nghĩa.' },
          { math: 'Quy đồng & khử mẫu ⇒ 3x − 1 = 2(x − 4) ⇔ 3x − 1 = 2x − 8.', why: 'Nhân phân phối 2 vào cả x và −4.' },
          { math: '⇔ x = −7 (thỏa mãn ĐKXĐ x ≠ 4). Vậy phương trình có nghiệm duy nhất x = −7.', why: 'Luôn ghi rõ "thỏa mãn ĐKXĐ" trước khi kết luận!' }
        ],
        exercises: [
          mkQ('q-4-6', '(Tài liệu Chương II Câu 3a) Điều kiện xác định của phương trình (3x − 1)/(x − 4) = 2 là:', 'x ≠ 4', 'x ≠ −4', 'x ≠ 1/3', 'x ≠ 0', 'a', 'Cho mẫu thức x − 4 ≠ 0.', 'x − 4 ≠ 0 ⇔ x ≠ 4.'),
          mkQ('q-4-7', 'Điều kiện xác định của phương trình 1/(x − 2) + 3/(x + 2) = 5/(x² − 4) là:', 'x ≠ 2', 'x ≠ −2', 'x ≠ 2 và x ≠ −2', 'x ≠ 4', 'c', 'x² − 4 = (x − 2)(x + 2) ≠ 0.', 'Cả x − 2 ≠ 0 và x + 2 ≠ 0 ⇒ x ≠ ±2!'),
          mkQ('q-4-8', '(Vở ghi Câu 6) Phương trình (x + 2027)/x = 0 có nghiệm là:', 'x = 0', 'x = −2027', 'x = 2027', 'Vô nghiệm', 'b', 'ĐKXĐ: x ≠ 0; cho tử thức bằng 0.', 'x + 2027 = 0 ⇒ x = −2027 (thỏa mãn x ≠ 0).'),
          mkQ('q-4-9', 'Phương trình (x − 3)/(x − 3) = 2 có tập nghiệm là:', 'x = 3', 'Vô số nghiệm', 'Vô nghiệm', 'x = 0', 'c', 'Với x ≠ 3 thì (x − 3)/(x − 3) = 1 ≠ 2!', '1 = 2 là vô lí ⇒ Phương trình VÔ NGHIỆM!'),
          mkQ('q-4-10', 'Nghiệm của phương trình 2/(x − 1) = 1/(x + 2) là:', 'x = −5', 'x = 5', 'x = 3', 'x = −3', 'a', 'ĐKXĐ: x ≠ 1, x ≠ −2. Nhân chéo: 2(x + 2) = x − 1.', '2x + 4 = x − 1 ⇒ x = −5 (thỏa mãn ĐKXĐ)!')
        ]
      }
    ]
  };

  window.SCAFFOLD_ESSAYS['b4-type-1'] = [
    mkE('es-4-1-1', 1, 'Bài Tự luận 1 (Mức 1): Giải phương trình (x − 4)(2x + 6) = 0', 'Tìm hai nghiệm của phương trình tích (x − 4)(2x + 6) = 0:', [
      mkS('Dòng 1: Giải x − 4 = 0 ⇒ x₁ =', 'x₁ =', '', ['4'], 'x = 4.', '💡 Chuyển −4 sang phải thành 4.'),
      mkS('Dòng 2: Giải 2x + 6 = 0 ⇒ x₂ =', 'x₂ =', '', ['-3'], '2x = −6 ⇒ x = −3.')
    ]),
    mkE('es-4-1-2', 2, 'Bài Tự luận 2 (Mức 2 • Tài liệu Câu 2b): Giải x(x − 3) − 7x + 21 = 0', 'Đưa x(x − 3) − 7x + 21 = 0 về phương trình tích rồi tìm nghiệm lớn hơn:', [
      mkS('Dòng 1: Viết thành x(x − 3) − 7(x − 3) = 0 ⇔ (x − 3)(x − 7) = 0. Nghiệm nhỏ hơn là:', 'x₁ =', '', ['3'], 'x − 3 = 0 ⇒ x = 3.'),
      mkS('Dòng 2: Nghiệm lớn hơn là:', 'x₂ =', '', ['7'], 'x − 7 = 0 ⇒ x = 7.')
    ]),
    mkE('es-4-1-3', 2, 'Bài Tự luận 3 (Mức 2 • Tài liệu Câu 2c): Giải 2(x + 3) − x² − 3x = 0', 'Nhóm −x² − 3x = −x(x + 3) rồi giải phương trình 2(x + 3) − x² − 3x = 0:', [
      mkS('Dòng 1: Đặt (x + 3) chung: (x + 3)(2 − x) = 0. Nghiệm âm là:', 'x₁ =', '', ['-3'], 'x + 3 = 0 ⇒ x = −3.'),
      mkS('Dòng 2: Nghiệm dương là:', 'x₂ =', '', ['2'], '2 − x = 0 ⇒ x = 2.')
    ]),
    mkE('es-4-1-4', 3, 'Bài Tự luận 4 (Mức 3 • Tài liệu Ví dụ 1): Giải (2x + 1)(x − 3) = x² − 9', 'Chuyển vế phân tích thành nhân tử để giải (2x + 1)(x − 3) = x² − 9:', [
      mkS('Dòng 1: (2x + 1)(x − 3) − (x − 3)(x + 3) = 0 ⇔ (x − 3)(x − 2) = 0. Nghiệm nhỏ là:', 'x₁ =', '', ['2'], '(2x + 1) − (x + 3) = x − 2 = 0 ⇒ x = 2.'),
      mkS('Dòng 2: Nghiệm lớn là:', 'x₂ =', '', ['3'], 'x − 3 = 0 ⇒ x = 3.')
    ]),
    mkE('es-4-1-5', 3, 'Bài Tự luận 5 (Mức 3 • Hằng đẳng thức): Giải (3x − 1)² = (x + 5)²', 'Dùng A² − B² = (A − B)(A + B) giải phương trình (3x − 1)² − (x + 5)² = 0:', [
      mkS('Dòng 1: Giải A − B = 0 ⇔ (3x − 1) − (x + 5) = 0 ⇔ 2x − 6 = 0 ⇒ x₁ =', 'x₁ =', '', ['3'], '2x = 6 ⇒ x = 3.'),
      mkS('Dòng 2: Giải A + B = 0 ⇔ (3x − 1) + (x + 5) = 0 ⇔ 4x + 4 = 0 ⇒ x₂ =', 'x₂ =', '', ['-1'], '4x = −4 ⇒ x = −1.')
    ])
  ];

  window.SCAFFOLD_ESSAYS['b4-type-2'] = [
    mkE('es-4-2-1', 1, 'Bài Tự luận 6 (Mức 1 • Tài liệu Câu 3a): Giải (3x − 1)/(x − 4) = 2', 'Giải phương trình chứa ẩn ở mẫu (3x − 1)/(x − 4) = 2:', [
      mkS('Dòng 1: Tìm ĐKXĐ: x − 4 ≠ 0 ⇔ x ≠ ?', 'x ≠', '', ['4'], 'Mẫu x − 4 ≠ 0 ⇒ x ≠ 4.', '💡 Cho mẫu số khác 0.'),
      mkS('Dòng 2: Khử mẫu ⇒ 3x − 1 = 2(x − 4) ⇔ 3x − 1 = 2x − 8 ⇒ Tìm x', 'x =', '', ['-7'], '3x − 2x = −8 + 1 ⇒ x = −7 (nhận!).')
    ]),
    mkE('es-4-2-2', 2, 'Bài Tự luận 7 (Mức 2 • Tài liệu Câu 3b): Giải (3x − 1)/(2x + 1) = 1', 'Giải phương trình (3x − 1)/(2x + 1) = 1:', [
      mkS('Dòng 1: ĐKXĐ: 2x + 1 ≠ 0 ⇔ x ≠ ?', 'x ≠', '', ['-1/2', '-0.5', '-0,5'], '2x ≠ −1 ⇒ x ≠ −1/2.'),
      mkS('Dòng 2: Khử mẫu ⇒ 3x − 1 = 2x + 1 ⇒ Tìm x', 'x =', '', ['2'], '3x − 2x = 1 + 1 ⇒ x = 2 (nhận!).')
    ]),
    mkE('es-4-2-3', 2, 'Bài Tự luận 8 (Mức 2): Giải 2/(x − 1) + 3/(x + 1) = 5/(x² − 1)', 'Giải phương trình 2/(x − 1) + 3/(x + 1) = 5/(x² − 1) (ĐKXĐ: x ≠ ±1):', [
      mkS('Dòng 1: Quy đồng MTC = (x − 1)(x + 1) và khử mẫu ⇒ 2(x + 1) + 3(x − 1) = 5 ⇔ 5x − 1 = 5 ⇒ Tìm x (phân số tối giản hoặc thập phân)', 'x =', '', ['6/5', '1.2', '1,2'], '5x = 6 ⇒ x = 6/5 = 1,2 (thỏa mãn ĐKXĐ!).')
    ]),
    mkE('es-4-2-4', 3, 'Bài Tự luận 9 (Mức 3 • Mẫu ngược dấu): Giải (x + 2)/(x − 2) − 1/x = 2/(x(x − 2))', 'Giải phương trình (x + 2)/(x − 2) − 1/x = 2/(x(x − 2)) (ĐKXĐ: x ≠ 0, x ≠ 2):', [
      mkS('Dòng 1: Khử mẫu với MTC = x(x − 2) ⇒ x(x + 2) − (x − 2) = 2 ⇔ x² + x + 2 = 2 ⇔ x² + x = 0. Giải ra x = 0 (LOẠI) hoặc x = ?', 'x =', '', ['-1'], 'x(x + 1) = 0 ⇒ x = 0 (loại vì ĐKXĐ x ≠ 0) hoặc x = −1 (nhận!).')
    ]),
    mkE('es-4-2-5', 3, 'Bài Tự luận 10 (Mức 3 • Tự lực): Giải (x + 3)/(x − 3) − 3/(x² − 3x) = 1/x', 'Giải phương trình (x + 3)/(x − 3) − 3/(x(x − 3)) = 1/x (ĐKXĐ: x ≠ 0, x ≠ 3):', [
      mkS('Dòng 1: Khử mẫu MTC = x(x − 3) ⇒ x(x + 3) − 3 = x − 3 ⇔ x² + 2x = 0. Loại x = 0, nghiệm duy nhất nhận được là:', 'x =', '', ['-2'], 'x(x + 2) = 0 ⇒ x = 0 (loại) hoặc x = −2 (nhận!).')
    ])
  ];

  // =========================================================================
  // BÀI 5: BẤT ĐẲNG THỨC VÀ TÍNH CHẤT
  // =========================================================================
  window.LESSON_5 = {
    id: 'bai-5',
    subject: 'algebra',
    chapter: 'Chương II',
    chapterCode: 'c2',
    shortName: 'Bài 5',
    fullName: 'Bài 5: Bất đẳng thức và tính chất',
    items: [
      {
        id: 'b5-theory',
        group: 'Bài 5 (SGK Tập 1): Bất đẳng thức & Tính chất',
        kind: 'theory',
        icon: '📘',
        title: 'Lý thuyết Bài 5: Tính chất Cộng, Nhân số dương & Nhân số âm ĐỔI CHIỀU',
        shortTitle: 'Lý thuyết: Bất đẳng thức',
        desc: 'Nắm vững 3 quy tắc vàng của bất đẳng thức để so sánh biểu thức và chứng minh bất đẳng thức không bao giờ sai dấu!',
        cheatTag: 'Lý thuyết Bài 5',
        cheatSummary: `
          • <b>Cộng cùng 1 số c:</b> <code>a < b ⇒ a + c < b + c</code> (luôn giữ chiều).<br/>
          • <b>Nhân số DƯƠNG (c > 0):</b> <code>a < b ⇒ ac < bc</code> (giữ chiều).<br/>
          • <b>Nhân số ÂM (c < 0):</b> <code>a < b ⇒ ac > bc</code> (<b>ĐỔI CHIỀU!</b>).<br/>
          • <b>Bắc cầu:</b> <code>a < b</code> và <code>b < c ⇒ a < c</code>.
        `,
        motionSteps: [
          {
            badge: 'Bước 1 / 3 • Liên hệ thứ tự và phép Cộng',
            heading: 'Cộng (hoặc trừ) cùng một số vào cả 2 vế ⇒ GIỮ NGUYÊN CHIỀU!',
            math: 'a < b  ⇒  a + c < b + c   (đúng với mọi số thực c, dù c âm hay dương!)',
            explain: 'Hãy tưởng tượng hai bạn đang đứng trên thang: bạn A thấp hơn bạn B. Cả hai cùng bước lên 5 bậc (+5) hay bước xuống 3 bậc (−3) thì bạn A vẫn thấp hơn bạn B!',
            why: 'Phép cộng/trừ KHÔNG BAO GIỜ làm đổi chiều bất đẳng thức!',
            visual: box('Tính chất Phép Cộng', ['a < b  ⇒  a + c < b + c', 'Ví dụ: 3 < 5 ⇒ 3 + 10 < 5 + 10', 'Ví dụ: 3 < 5 ⇒ 3 − 7 < 5 − 7'], '#059669', 'Cộng / Trừ luôn GIỮ CHIỀU!')
          },
          {
            badge: 'Bước 2 / 3 • Liên hệ thứ tự và phép Nhân (CỰC QUAN TRỌNG!)',
            heading: 'Nhân số DƯƠNG → Giữ chiều  |  Nhân số ÂM → ĐỔI CHIỀU NGAY!',
            math: 'Nếu a < b:  c > 0 ⇒ ac < bc   |   c < 0 ⇒ ac > bc (ĐỔI CHIỀU!)',
            explain: 'Kiểm chứng ngay: Ta có 2 < 5.\n• Nhân 2 vế với (+3): 6 < 15 (giữ chiều).\n• Nhân 2 vế với (−3): −6 > −15 (ĐỔI CHIỀU vì −6 lớn hơn −15!).',
            why: 'Đây là quy tắc quan trọng số 1 của cả Chương II — quên đổi chiều khi nhân/chia số âm là sai toàn bộ bài!',
            visual: box('Tính chất Phép Nhân', ['2 < 5', '× (+3) > 0  ⇒  6 < 15  (Giữ chiều)', '× (−3) < 0  ⇒  −6 > −15  (ĐỔI CHIỀU!)'], '#E11D48', 'Nhân / Chia số ÂM = ĐỔI CHIỀU!')
          },
          {
            badge: 'Bước 3 / 3 • Xét hiệu để chứng minh A ≥ B',
            heading: 'Muốn chứng minh A ≥ B → Xét hiệu A − B rồi đưa về bình phương ≥ 0!',
            math: 'A ≥ B ⇔ A − B ≥ 0   (Mẹo vàng: X² ≥ 0 với mọi X; vd a² + b² ≥ 2ab)',
            explain: 'Ví dụ chứng minh a² + b² ≥ 2ab: xét hiệu a² + b² − 2ab = (a − b)² ≥ 0 (luôn đúng với mọi a, b) ⇒ đpcm!',
            why: 'Mọi bài chứng minh bất đẳng thức cơ bản lớp 9 đều quy về hằng đẳng thức bình phương không âm!',
            visual: box('Chứng minh BĐT bằng xét hiệu', ['Chứng minh: a² + b² ≥ 2ab', 'Xét hiệu: a² + b² − 2ab = (a − b)² ≥ 0', '⇒ a² + b² ≥ 2ab (đpcm!)'], '#2563EB')
          }
        ]
      },
      {
        id: 'b5-type-1',
        group: 'Bài 5 (SGK Tập 1): Bất đẳng thức & Tính chất',
        kind: 'ex-type',
        icon: '⚖️',
        title: 'Dạng 5.1: So sánh hai biểu thức dựa vào tính chất BĐT',
        shortTitle: 'Dạng 5.1: So sánh biểu thức',
        desc: 'Từ a < b hoặc a > b, nhân rồi cộng để so sánh 2a + 3 với 2b + 3, hoặc −3a + 5 với −3b + 1.',
        cheatTag: 'Công thức Dạng 5.1',
        cheatSummary: '• Luôn thực hiện <b>NHÂN trước, CỘNG sau</b>!<br/>• Thấy dấu trừ trước a (như −2a, −5a) ⇒ lập tức nhớ ĐỔI CHIỀU!',
        generalFormula: [
          'Bước 1: Nhân cả 2 vế bất đẳng thức gốc với hệ số của a (nhớ đổi chiều nếu hệ số âm!).',
          'Bước 2: Cộng (hoặc trừ) cùng một hằng số vào hai vế.',
          'Bước 3: Nếu hai vế cộng 2 số khác nhau (vd −3a + 5 và −3b + 2), dùng tính chất bắc cầu để nối!'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Có cả nhân âm và bắc cầu',
            heading: 'Cho a < b. So sánh −3a + 5 và −3b + 2',
            math: 'a < b  ⇒  −3a > −3b  ⇒  −3a + 5 > −3b + 5 > −3b + 2',
            explain: 'Bước 1: Nhân 2 vế với −3 (< 0) phải ĐỔI CHIỀU thành −3a > −3b.\nBước 2: Cộng 5 vào 2 vế: −3a + 5 > −3b + 5.\nBước 3: Mà 5 > 2 nên −3b + 5 > −3b + 2 ⇒ Bắc cầu: −3a + 5 > −3b + 2!',
            why: 'Kết hợp nhân âm + bắc cầu là dạng bài ưa thích nhất của thầy cô trong đề kiểm tra Chương II!',
            visual: box('So sánh −3a + 5 và −3b + 2', ['a < b  (× −3, đổi chiều) ⇒ −3a > −3b', 'Cộng 5 ⇒ −3a + 5 > −3b + 5', 'Mà 5 > 2 ⇒ −3a + 5 > −3b + 2'], '#BE185D')
          }
        ],
        lineByLine: [
          { math: 'Vì a < b và −3 < 0 nên nhân hai vế với −3 ta được −3a > −3b.', why: 'Nhân với số âm −3 phải đổi chiều dấu "<" thành ">".' },
          { math: 'Cộng 5 vào hai vế: −3a + 5 > −3b + 5.', why: 'Cộng cùng số 5 giữ nguyên chiều.' },
          { math: 'Vì 5 > 2 nên −3b + 5 > −3b + 2. Theo tính chất bắc cầu: −3a + 5 > −3b + 2.', why: 'Dùng bắc cầu nối hai bất đẳng thức cùng chiều.' }
        ],
        exercises: [
          mkQ('q-5-1', 'Cho a < b. Khẳng định nào sau đây ĐÚNG?', 'a + 5 > b + 5', '−2a < −2b', '3a − 1 < 3b − 1', '−a < −b', 'c', 'Nhân với 3 (> 0) giữ chiều, trừ 1 giữ chiều!', '3a < 3b ⇒ 3a − 1 < 3b − 1 (Đúng!).'),
          mkQ('q-5-2', 'Cho a > b. So sánh −4a + 7 và −4b + 7:', '−4a + 7 > −4b + 7', '−4a + 7 < −4b + 7', '−4a + 7 = −4b + 7', 'Không so sánh được', 'b', 'Nhân cả 2 vế với −4 (< 0) phải ĐỔI CHIỀU!', 'a > b ⇒ −4a < −4b ⇒ −4a + 7 < −4b + 7.'),
          mkQ('q-5-3', 'Nếu −5x ≥ −5y thì mối quan hệ giữa x và y là:', 'x ≥ y', 'x ≤ y', 'x > y', 'x < y', 'b', 'Chia cả 2 vế cho −5 (< 0) phải ĐỔI CHIỀU!', '−5x ≥ −5y ⇔ x ≤ y!'),
          mkQ('q-5-4', 'Cho a < b. So sánh 2a + 1 và 2b + 5:', '2a + 1 < 2b + 5', '2a + 1 > 2b + 5', '2a + 1 = 2b + 5', '2a + 1 ≥ 2b + 5', 'a', '2a + 1 < 2b + 1 mà 2b + 1 < 2b + 5!', 'Theo tính chất bắc cầu: 2a + 1 < 2b + 1 < 2b + 5 ⇒ 2a + 1 < 2b + 5.'),
          mkQ('q-5-5', 'Biết 2a − 3 > 2b − 3. Khi đó:', 'a < b', 'a > b', 'a = b', 'a ≤ b', 'b', 'Cộng 3 rồi chia 2 (> 0) cả 2 vế.', '2a > 2b ⇒ a > b.')
        ]
      },
      {
        id: 'b5-type-2',
        group: 'Bài 5 (SGK Tập 1): Bất đẳng thức & Tính chất',
        kind: 'ex-type',
        icon: '🏆',
        title: 'Dạng 5.2: Chứng minh bất đẳng thức & Tìm GTNN / GTLN cơ bản',
        shortTitle: 'Dạng 5.2: Chứng minh BĐT',
        desc: 'Xét hiệu A − B, tách hằng đẳng thức (a ± b)² ≥ 0 và bất đẳng thức Cauchy a + b ≥ 2√(ab).',
        cheatTag: 'Công thức Dạng 5.2',
        cheatSummary: '• <code>x² ≥ 0</code> với mọi x; dấu "=" khi x = 0.<br/>• <code>a² + b² ≥ 2ab</code>.<br/>• <code>(a + b)² ≥ 4ab</code>.',
        generalFormula: [
          'Bước 1: Xét hiệu A − B (hoặc tách biểu thức thành bình phương cộng hằng số).',
          'Bước 2: Đưa về dạng (X)² + k ≥ k (hoặc −(X)² + k ≤ k).',
          'Bước 3: Chỉ ra dấu "=" xảy ra khi X = 0 để kết luận GTNN/GTLN.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Tìm GTNN bằng hằng đẳng thức',
            heading: 'Tìm giá trị nhỏ nhất (GTNN) của P = x² − 6x + 14',
            math: 'P = (x² − 6x + 9) + 5 = (x − 3)² + 5 ≥ 5  ⇒  GTNN của P là 5 khi x = 3',
            explain: 'Tách 14 = 9 + 5 để gom x² − 6x + 9 = (x − 3)². Vì (x − 3)² ≥ 0 với mọi x nên P ≥ 5. Dấu "=" xảy ra khi x − 3 = 0 ⇔ x = 3!',
            why: 'Kỹ thuật thêm bớt tạo hằng đẳng thức (x ± k)² là chìa khóa cho mọi bài tìm GTNN/GTLN!',
            visual: box('Tìm GTNN bằng (x − k)²', ['P = x² − 6x + 14', '= (x − 3)² + 5 ≥ 5', 'GTNN = 5  ⇔  x = 3'], '#059669')
          }
        ],
        lineByLine: [
          { math: 'P = x² − 6x + 14 = (x² − 6x + 9) + 5 = (x − 3)² + 5.', why: 'Chia đôi hệ số −6 được −3, bình phương lên là 9 nên tách 14 = 9 + 5.' },
          { math: 'Vì (x − 3)² ≥ 0 với mọi x ∈ ℝ nên (x − 3)² + 5 ≥ 5.', why: 'Bình phương mọi số thực luôn không âm.' },
          { math: 'Dấu "=" xảy ra khi x − 3 = 0 ⇔ x = 3. Vậy GTNN của P là 5 tại x = 3.', why: 'Phải chỉ rõ giá trị x để đạt dấu "=".' }
        ],
        exercises: [
          mkQ('q-5-6', 'Giá trị nhỏ nhất của biểu thức A = (x − 2)² + 7 là:', '2', '7', '−2', '9', 'b', '(x − 2)² ≥ 0 ⇒ A ≥ 7.', 'GTNN của A là 7 (đạt được khi x = 2).'),
          mkQ('q-5-7', 'Giá trị lớn nhất của biểu thức B = 10 − (x + 1)² là:', '10', '9', '−1', '11', 'a', 'Vì −(x + 1)² ≤ 0 nên B ≤ 10.', 'GTLN của B là 10 (đạt được khi x = −1).'),
          mkQ('q-5-8', 'Với mọi số thực x, biểu thức M = x² − 4x + 5 luôn thỏa mãn:', 'M ≥ 1', 'M ≥ 5', 'M ≤ 1', 'M > 5', 'a', 'M = (x − 2)² + 1.', 'Vì (x − 2)² ≥ 0 nên M = (x − 2)² + 1 ≥ 1!'),
          mkQ('q-5-9', 'Với hai số dương x, y có tích x·y = 9. Theo BĐT (x − y)² ≥ 0 (hay x + y ≥ 2√(xy)), giá trị nhỏ nhất của x + y là:', '3', '6', '9', '18', 'b', 'x + y ≥ 2√(xy) = 2√9.', '2√9 = 2 × 3 = 6 (đạt khi x = y = 3)!'),
          mkQ('q-5-10', 'Khẳng định nào sau đây LUÔN ĐÚNG với mọi số thực a, b?', 'a² + b² ≥ 2ab', 'a² + b² > 2ab', 'a² + b² ≤ 2ab', 'a + b ≥ 2ab', 'a', 'a² + b² − 2ab = (a − b)² ≥ 0 (có dấu "=" khi a = b).', 'a² + b² ≥ 2ab luôn đúng với mọi a, b ∈ ℝ!')
        ]
      }
    ]
  };

  window.SCAFFOLD_ESSAYS['b5-type-1'] = [
    mkE('es-5-1-1', 1, 'Bài Tự luận 1 (Mức 1): Cho a < b, điền dấu (< hoặc >) vào 3a + 2 ... 3b + 2', 'Cho a < b. Hãy so sánh 3a + 2 và 3b + 2:', [
      mkS('Dòng 1: Nhân 2 vế với 3 (> 0) ta được 3a ... 3b (điền < hoặc >)', '3a', '3b', ['<'], 'Nhân số dương 3 giữ nguyên chiều <.', '💡 3 > 0 nên giữ chiều.'),
      mkS('Dòng 2: Cộng 2 vào 2 vế ta được 3a + 2 ... 3b + 2', '3a + 2', '3b + 2', ['<'], 'Cộng 2 giữ nguyên chiều <.')
    ]),
    mkE('es-5-1-2', 1, 'Bài Tự luận 2 (Mức 1): Cho a < b, so sánh −2a + 5 và −2b + 5', 'Cho a < b. So sánh −2a + 5 và −2b + 5:', [
      mkS('Dòng 1: Nhân 2 vế với −2 (< 0) phải ĐỔI CHIỀU: −2a ... −2b', '−2a', '−2b', ['>'], 'Nhân số âm −2 đổi "<" thành ">".', '💡 Chú ý nhân số âm!'),
      mkS('Dòng 2: Cộng 5 vào 2 vế: −2a + 5 ... −2b + 5', '−2a + 5', '−2b + 5', ['>'], 'Cộng 5 giữ nguyên chiều ">".')
    ]),
    mkE('es-5-1-3', 2, 'Bài Tự luận 3 (Mức 2): Cho a > b, so sánh −5a + 1 và −5b + 4', 'Cho a > b. Dùng tính chất nhân âm và bắc cầu so sánh −5a + 1 và −5b + 4:', [
      mkS('Dòng 1: Nhân −5 vào a > b ta được −5a ... −5b', '−5a', '−5b', ['<'], 'Nhân −5 (< 0) đổi ">" thành "<".'),
      mkS('Dòng 2: Cộng 1 vào 2 vế: −5a + 1 < −5b + 1. Mà 1 < 4 nên −5a + 1 ... −5b + 4', '−5a + 1', '−5b + 4', ['<'], 'Theo tính chất bắc cầu: −5a + 1 < −5b + 1 < −5b + 4.')
    ]),
    mkE('es-5-1-4', 2, 'Bài Tự luận 4 (Mức 2): Biết −3a − 4 ≥ −3b − 4, so sánh a và b', 'Từ −3a − 4 ≥ −3b − 4, hãy rút ra dấu (≤ hoặc ≥) giữa a và b:', [
      mkS('Dòng 1: Cộng 4 vào 2 vế được −3a ≥ −3b. Chia cả 2 vế cho −3 (< 0) được a ... b', 'a', 'b', ['≤', '<='], 'Chia cho −3 (< 0) đổi "≥" thành "≤"!')
    ]),
    mkE('es-5-1-5', 3, 'Bài Tự luận 5 (Mức 3): Cho −2a + 7 < −2b + 7, so sánh 4a − 1 và 4b − 5', 'Từ −2a + 7 < −2b + 7, hãy so sánh 4a − 1 và 4b − 5:', [
      mkS('Dòng 1: Trừ 7 rồi chia −2 (< 0) từ −2a + 7 < −2b + 7 ⇒ a ... b', 'a', 'b', ['>'], '−2a < −2b ⇒ a > b.'),
      mkS('Dòng 2: Nhân 4 rồi trừ 1: 4a − 1 > 4b − 1 > 4b − 5 ⇒ 4a − 1 ... 4b − 5', '4a − 1', '4b − 5', ['>'], '4a − 1 > 4b − 5!')
    ])
  ];

  window.SCAFFOLD_ESSAYS['b5-type-2'] = [
    mkE('es-5-2-1', 2, 'Bài Tự luận 6 (Mức 2): Tìm GTNN của A = x² − 4x + 11', 'Tách A = (x − 2)² + k để tìm giá trị nhỏ nhất của A và giá trị x tương ứng:', [
      mkS('Dòng 1: Tách 11 = 4 + k ⇒ A = (x − 2)² + k. Vậy GTNN của A là:', 'GTNN =', '', ['7'], '11 − 4 = 7 ⇒ A = (x − 2)² + 7 ≥ 7.'),
      mkS('Dòng 2: Dấu "=" xảy ra khi x =', 'x =', '', ['2'], 'x − 2 = 0 ⇒ x = 2.')
    ]),
    mkE('es-5-2-2', 2, 'Bài Tự luận 7 (Mức 2): Tìm GTLN của B = −x² + 6x − 5', 'Viết B = −(x − 3)² + k để tìm giá trị lớn nhất của B:', [
      mkS('Dòng 1: −(x² − 6x + 9) + 9 − 5 = −(x − 3)² + 4. Vậy GTLN của B là:', 'GTLN =', '', ['4'], '9 − 5 = 4 ⇒ B ≤ 4.'),
      mkS('Dòng 2: Dấu "=" xảy ra khi x =', 'x =', '', ['3'], 'x − 3 = 0 ⇒ x = 3.')
    ]),
    mkE('es-5-2-3', 3, 'Bài Tự luận 8 (Mức 3): Tìm GTNN của C = x² + 8x + 20', 'Tìm GTNN của C = x² + 8x + 20 và giá trị x đạt được:', [
      mkS('Dòng 1: C = (x + 4)² + ? ⇒ GTNN của C bằng:', 'GTNN =', '', ['4'], '20 − 16 = 4 ⇒ C = (x + 4)² + 4 ≥ 4.'),
      mkS('Dòng 2: Dấu "=" xảy ra khi x =', 'x =', '', ['-4'], 'x + 4 = 0 ⇒ x = −4.')
    ]),
    mkE('es-5-2-4', 3, 'Bài Tự luận 9 (Mức 3 • BĐT Cauchy): Tìm GTNN của P = x + 16/x với x > 0', 'Với x > 0, áp dụng BĐT Cauchy x + 16/x ≥ 2√(x · 16/x) để tìm GTNN của P và x:', [
      mkS('Dòng 1: Tính 2√(16) = GTNN của P', 'GTNN =', '', ['8'], '2 × 4 = 8.'),
      mkS('Dòng 2: Dấu "=" xảy ra khi x = 16/x ⇔ x² = 16 (x > 0) ⇒ x =', 'x =', '', ['4'], 'x = 4.')
    ]),
    mkE('es-5-2-5', 3, 'Bài Tự luận 10 (Mức 3 • Tự lực): Tìm GTNN của Q = 2x² − 8x + 15', 'Đặt 2 ra ngoài: Q = 2(x² − 4x + 4) + k = 2(x − 2)² + k. Tìm GTNN của Q:', [
      mkS('Dòng 1: Vì 2·4 = 8 nên tách 15 = 8 + 7 ⇒ GTNN của Q là:', 'GTNN =', '', ['7'], 'Q = 2(x − 2)² + 7 ≥ 7 (đạt tại x = 2)!')
    ])
  ];

  // =========================================================================
  // BÀI 6: BẤT PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN
  // =========================================================================
  window.LESSON_6 = {
    id: 'bai-6',
    subject: 'algebra',
    chapter: 'Chương II',
    chapterCode: 'c2',
    shortName: 'Bài 6',
    fullName: 'Bài 6: Bất phương trình bậc nhất một ẩn',
    items: [
      {
        id: 'b6-theory',
        group: 'Bài 6 (SGK Tập 1): Bất phương trình bậc nhất một ẩn',
        kind: 'theory',
        icon: '📘',
        title: 'Lý thuyết Bài 6: Giải BPT bậc nhất 1 ẩn & Bài toán thực tế',
        shortTitle: 'Lý thuyết: BPT bậc nhất 1 ẩn',
        desc: 'Cách giải ax + b > 0, lưu ý sống còn khi chia cho số âm và cách lập BPT cho bài toán thực tế (tiết kiệm, điểm thi, chi phí).',
        cheatTag: 'Lý thuyết Bài 6',
        cheatSummary: `
          • <b>Dạng chuẩn:</b> <code>ax + b > 0</code> (hoặc &lt;, ≤, ≥) với <code>a ≠ 0</code>.<br/>
          • <b>Giải:</b> Chuyển vế đổi dấu → Chia 2 vế cho a (<b>a < 0 nhớ ĐỔI CHIỀU!</b>).<br/>
          • <b>Thực tế (Câu 17 vở):</b> "Ít nhất" → <code>≥</code> ; "Không quá / Tối đa" → <code>≤</code>.
        `,
        motionSteps: [
          {
            badge: 'Bước 1 / 3 • Hai quy tắc biến đổi BPT',
            heading: 'Chuyển vế ĐỔI DẤU (giữ chiều)  |  Chia số ÂM thì ĐỔI CHIỀU!',
            math: '−3x + 6 ≥ 0  ⇔  −3x ≥ −6  ⇔  x ≤ 2   (chia cho −3 < 0 nên đổi ≥ thành ≤!)',
            explain: 'Giải BPT giống hệt giải phương trình bậc nhất, CHỈ KHÁC ĐÚNG 1 CHỖ: ở bước cuối chia cả hai vế cho hệ số a, nếu a < 0 thì PHẢI ĐỔI CHIỀU bất phương trình!',
            why: '95% lỗi sai khi giải BPT nằm ở dòng cuối cùng quên đổi chiều khi chia số âm!',
            visual: () => MotionSVG.numberLine({ val: '2', dir: 'left', inclusive: true, label: 'x ≤ 2' })
          },
          {
            badge: 'Bước 2 / 3 • Biểu diễn nghiệm trên trục số',
            heading: 'Ngoặc tròn ( ) cho < , >  |  Ngoặc vuông [ ] cho ≤ , ≥',
            math: 'x > 3: ngoặc ( hướng sang phải  |  x ≤ 2: ngoặc ] hướng sang trái',
            explain: '• Lớn hơn (>) hoặc ≥: lấy phần bên PHẢI.\n• Nhỏ hơn (<) hoặc ≤: lấy phần bên TRÁI.\n• Có dấu "=" thì dùng ngoặc VUÔNG [ hoặc ]; không có dấu "=" dùng ngoặc TRÒN ( hoặc ).',
            why: 'Biểu diễn trục số giúp tìm ngay nghiệm nguyên lớn nhất / nhỏ nhất không bao giờ nhầm!',
            visual: () => MotionSVG.numberLine({ val: '3', dir: 'right', inclusive: false, label: 'x > 3' })
          },
          {
            badge: 'Bước 3 / 3 • Toán thực tế lập Bất phương trình (Vở ghi Câu 17)',
            heading: 'Dịch từ khóa tiếng Việt sang dấu BPT chuẩn xác 100%',
            math: 'Câu 17 vở ghi: Có sẵn 4000, cần thêm x để đạt ít nhất 6500 ⇒ 4000 + x ≥ 6500 ⇒ x ≥ 2500',
            explain: '• "Ít nhất / tối thiểu / không ít hơn" → dấu ≥\n• "Nhiều nhất / tối đa / không quá / không vượt quá" → dấu ≤\n• "Lớn hơn / vượt qua" → dấu > ; "Ít hơn / dưới" → dấu <.',
            why: 'Dạng bài toán tiết kiệm, điểm trung bình, cước taxi/điện thoại cực hay ra trong đề thi 9 lên 10!',
            visual: box('Toán thực tế BPT (Câu 17)', ['Có sẵn 4000 + tiết kiệm x ≥ 6500', '⇔ x ≥ 6500 − 4000', '⇔ x ≥ 2500 (ít nhất 2500!)'], '#059669')
          }
        ]
      },
      {
        id: 'b6-type-1',
        group: 'Bài 6 (SGK Tập 1): Bất phương trình bậc nhất một ẩn',
        kind: 'ex-type',
        icon: '📐',
        title: 'Dạng 6.1: Giải bất phương trình bậc nhất (Cơ bản, Ngoặc & Mẫu số)',
        shortTitle: 'Dạng 6.1: Giải BPT bậc nhất',
        desc: 'Thành thạo giải BPT có ngoặc, có phân số (quy đồng khử mẫu dương) và tìm nghiệm nguyên lớn nhất / nhỏ nhất.',
        cheatTag: 'Công thức Dạng 6.1',
        cheatSummary: '• Quy đồng mẫu số DƯƠNG → khử mẫu giữ nguyên chiều.<br/>• Gom x về 1 vế, số về 1 vế → chia cho hệ số a (a < 0 đổi chiều!).',
        generalFormula: [
          'Bước 1: Phá ngoặc hoặc quy đồng khử mẫu số dương.',
          'Bước 2: Chuyển hạng tử chứa x sang vế trái, hằng số sang vế phải (chuyển vế đổi dấu).',
          'Bước 3: Chia cả hai vế cho hệ số của x (nhớ ĐỔI CHIỀU nếu hệ số âm!).'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • BPT có mẫu số',
            heading: 'Giải BPT: (2x − 1)/3 − (x + 2)/2 < 1',
            math: 'MTC = 6 (> 0) ⇒ 2(2x − 1) − 3(x + 2) < 6  ⇔  4x − 2 − 3x − 6 < 6  ⇔  x < 14',
            explain: 'Nhân cả 2 vế với 6 (> 0) nên giữ nguyên chiều. Chú ý dấu trừ trước 3(x + 2): −3(x + 2) = −3x − 6! Thu gọn được x − 8 < 6 ⇒ x < 14.',
            why: 'Cẩn thận dấu trừ trước phân thức — luôn đặt ngoặc khi nhân khử mẫu!',
            visual: box('Giải BPT có phân số', ['(2x − 1)/3 − (x + 2)/2 < 1  (× 6)', '⇔ 2(2x − 1) − 3(x + 2) < 6', '⇔ x − 8 < 6 ⇔ x < 14'], '#2563EB')
          }
        ],
        lineByLine: [
          { math: 'Nhân cả hai vế với MTC = 6 (> 0): 2(2x − 1) − 3(x + 2) < 6.', why: 'Nhân với số dương 6 nên giữ nguyên chiều "<".' },
          { math: 'Phá ngoặc: 4x − 2 − 3x − 6 < 6 ⇔ x − 8 < 6.', why: 'Chú ý −3 · (+2) = −6.' },
          { math: '⇔ x < 14. Vậy nghiệm của BPT là x < 14.', why: 'Chuyển −8 sang phải thành +8.' }
        ],
        exercises: [
          mkQ('q-6-1', 'Bất phương trình nào sau đây là bất phương trình bậc nhất một ẩn?', '0x + 3 > 0', 'x² − 1 ≤ 0', '2x − 5 < 0', 'x + y > 1', 'c', 'Dạng ax + b < 0 với a ≠ 0 và chỉ có 1 ẩn x.', '2x − 5 < 0 có a = 2 ≠ 0, bậc 1, 1 ẩn x.'),
          mkQ('q-6-2', 'Nghiệm của bất phương trình −2x + 6 > 0 là:', 'x > 3', 'x < 3', 'x > −3', 'x < −3', 'b', '−2x > −6 ⇒ chia cho −2 (< 0) phải ĐỔI CHIỀU!', 'x < (−6)/(−2) ⇔ x < 3!'),
          mkQ('q-6-3', 'Nghiệm nguyên LỚN NHẤT của bất phương trình 3x − 10 < 0 là:', 'x = 2', 'x = 3', 'x = 4', 'x = 1', 'b', '3x < 10 ⇔ x < 10/3 ≈ 3,33.', 'Số nguyên lớn nhất nhỏ hơn 3,33 là x = 3!'),
          mkQ('q-6-4', 'Nghiệm của bất phương trình 5 − 4x ≤ 17 là:', 'x ≥ −3', 'x ≤ −3', 'x ≥ 3', 'x ≤ 3', 'a', '−4x ≤ 12 ⇒ chia −4 đổi chiều thành ≥!', 'x ≥ 12/(−4) ⇔ x ≥ −3!'),
          mkQ('q-6-5', 'Giá trị x = −2 là nghiệm của bất phương trình nào sau đây?', '2x + 1 > 0', '3 − x < 4', '−3x + 1 ≥ 7', 'x + 5 ≤ 2', 'c', 'Thay x = −2 vào từng bất phương trình.', '−3·(−2) + 1 = 6 + 1 = 7 ≥ 7 (Đúng!).')
        ]
      },
      {
        id: 'b6-type-2',
        group: 'Bài 6 (SGK Tập 1): Bất phương trình bậc nhất một ẩn',
        kind: 'ex-type',
        icon: '💰',
        title: 'Dạng 6.2: Bài toán thực tế giải bằng cách lập Bất phương trình',
        shortTitle: 'Dạng 6.2: Toán thực tế BPT',
        desc: 'Bài toán tiết kiệm, điểm thi trung bình, mua sắm có giới hạn ngân sách và bài toán trắc nghiệm cộng/trừ điểm.',
        cheatTag: 'Công thức Dạng 6.2',
        cheatSummary: '• Điểm trung bình ≥ 8 ⇒ Tổng điểm ≥ 8 × số môn.<br/>• Trắc nghiệm n câu: làm đúng x câu, sai (n − x) câu.',
        generalFormula: [
          'Bước 1: Gọi đại lượng cần tìm là x (điều kiện x > 0 hoặc x ∈ ℕ*).',
          'Bước 2: Lập bất phương trình theo từ khóa ("ít nhất" → ≥; "không quá" → ≤).',
          'Bước 3: Giải BPT và chọn giá trị nguyên nhỏ nhất / lớn nhất phù hợp thực tế.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Bài thi trắc nghiệm cộng/trừ điểm',
            heading: 'Đề có 20 câu: đúng +5 điểm, sai −2 điểm. Cần ít nhất 72 điểm ⇒ phải đúng ít nhất mấy câu?',
            math: '5x − 2(20 − x) ≥ 72  ⇔  7x − 40 ≥ 72  ⇔  7x ≥ 112  ⇔  x ≥ 16',
            explain: 'Gọi x là số câu đúng (x ∈ ℕ, 0 ≤ x ≤ 20) ⇒ số câu sai là 20 − x. Tổng điểm là 5x − 2(20 − x) ≥ 72 ⇒ 7x ≥ 112 ⇒ x ≥ 16. Vậy phải trả lời đúng ít nhất 16 câu!',
            why: 'Bài toán đề thi trắc nghiệm cực kỳ phổ biến trong các đề kiểm tra Toán 9 hiện nay!',
            visual: box('Bài thi trắc nghiệm', ['Đúng x câu (+5), sai 20−x câu (−2)', '5x − 2(20 − x) ≥ 72 ⇔ 7x ≥ 112', '⇒ x ≥ 16 (ít nhất 16 câu đúng!)'], '#BE185D')
          }
        ],
        lineByLine: [
          { math: 'Gọi số câu trả lời đúng là x (x ∈ ℕ, 0 ≤ x ≤ 20) ⇒ số câu sai là 20 − x.', why: 'Mỗi câu chỉ có đúng hoặc sai.' },
          { math: 'Tổng điểm đạt được: 5x − 2(20 − x) ≥ 72.', why: '"Ít nhất 72 điểm" ứng với dấu ≥ 72.' },
          { math: '⇔ 7x − 40 ≥ 72 ⇔ 7x ≥ 112 ⇔ x ≥ 16. Vậy cần đúng ít nhất 16 câu.', why: 'Kết luận chính xác số nguyên nhỏ nhất thỏa mãn.' }
        ],
        exercises: [
          mkQ('q-6-6', '(Vở ghi Câu 17) Bạn An có 4000 nghìn đồng, cần thêm x nghìn đồng để đủ ít nhất 6500 nghìn đồng mua máy tính. Bất phương trình đúng là:', '4000 + x > 6500', '4000 + x ≥ 6500', '4000 + x ≤ 6500', '4000 − x ≥ 6500', 'b', '"Ít nhất" dùng dấu ≥!', '4000 + x ≥ 6500 ⇒ x ≥ 2500.'),
          mkQ('q-6-7', 'Ba bài kiểm tra của Mai lần lượt đạt 7; 8; 8 điểm. Bài thứ tư Mai cần đạt ít nhất bao nhiêu điểm để trung bình 4 bài không dưới 8,0?', '8 điểm', '8,5 điểm', '9 điểm', '9,5 điểm', 'c', '(7 + 8 + 8 + x)/4 ≥ 8 ⇔ 23 + x ≥ 32.', 'x ≥ 32 − 23 = 9 điểm!'),
          mkQ('q-6-8', 'Một thang máy chịu tải tối đa 600 kg. Đã có 1 người nặng 65 kg và 1 kiện hàng 15 kg. Hỏi có thể chở thêm tối đa bao nhiêu thùng hàng, mỗi thùng nặng 40 kg?', '12 thùng', '13 thùng', '14 thùng', '15 thùng', 'b', '65 + 15 + 40x ≤ 600 ⇔ 40x ≤ 520.', 'x ≤ 520 / 40 = 13 thùng!'),
          mkQ('q-6-9', 'Một quyển sách giá 35 nghìn đồng. Có 250 nghìn đồng thì mua được nhiều nhất bao nhiêu quyển sách?', '6 quyển', '7 quyển', '8 quyển', '9 quyển', 'b', '35x ≤ 250 ⇔ x ≤ 7,14.', 'Số nguyên lớn nhất ≤ 7,14 là 7 quyển!'),
          mkQ('q-6-10', 'Số nguyên DƯƠNG nhỏ nhất thỏa mãn bất phương trình 4x − 9 > 2x + 3 là:', 'x = 6', 'x = 7', 'x = 5', 'x = 8', 'b', '2x > 12 ⇔ x > 6 (không lấy dấu =).', 'Số nguyên nhỏ nhất lớn hơn hẳn 6 là x = 7!')
        ]
      }
    ]
  };

  window.SCAFFOLD_ESSAYS['b6-type-1'] = [
    mkE('es-6-1-1', 1, 'Bài Tự luận 1 (Mức 1): Giải BPT 2x − 8 ≥ 0', 'Giải bất phương trình 2x − 8 ≥ 0:', [
      mkS('Dòng 1: Chuyển −8 sang phải được 2x ≥ 8. Chia 2 (> 0) ⇒ x ≥ ?', 'x ≥', '', ['4'], 'x ≥ 8 / 2 = 4.', '💡 Hệ số 2 > 0 nên giữ nguyên chiều ≥.')
    ]),
    mkE('es-6-1-2', 1, 'Bài Tự luận 2 (Mức 1): Giải BPT −3x + 12 > 0', 'Giải bất phương trình −3x + 12 > 0 (cẩn thận đổi chiều!):', [
      mkS('Dòng 1: Chuyển vế: −3x > −12. Chia cho −3 (< 0) đổi chiều thành x < ?', 'x <', '', ['4'], '(−12)/(−3) = 4 ⇒ x < 4.', '💡 Chia số âm −3 phải đổi ">" thành "<"!')
    ]),
    mkE('es-6-1-3', 2, 'Bài Tự luận 3 (Mức 2): Giải BPT 4(x − 1) < 2x + 6', 'Phá ngoặc và giải bất phương trình 4(x − 1) < 2x + 6:', [
      mkS('Dòng 1: 4x − 4 < 2x + 6 ⇔ 2x < 10 ⇒ x < ?', 'x <', '', ['5'], '4x − 2x = 2x; 6 + 4 = 10 ⇒ x < 5.')
    ]),
    mkE('es-6-1-4', 3, 'Bài Tự luận 4 (Mức 3): Giải BPT (x + 1)/2 − (2x − 1)/3 ≤ 1', 'Quy đồng MTC = 6 và giải (x + 1)/2 − (2x − 1)/3 ≤ 1:', [
      mkS('Dòng 1: Khử mẫu: 3(x + 1) − 2(2x − 1) ≤ 6 ⇔ −x + 5 ≤ 6 ⇔ −x ≤ 1 ⇒ Chia −1 đổi chiều thành x ≥ ?', 'x ≥', '', ['-1'], '−x ≤ 1 ⇔ x ≥ −1!')
    ]),
    mkE('es-6-1-5', 3, 'Bài Tự luận 5 (Mức 3): Tìm nghiệm nguyên dương LỚN NHẤT của 5x − 3(x + 2) < 9', 'Giải bất phương trình 5x − 3(x + 2) < 9 rồi tìm số nguyên lớn nhất:', [
      mkS('Dòng 1: 5x − 3x − 6 < 9 ⇔ 2x < 15 ⇔ x < 7,5. Nghiệm nguyên lớn nhất là:', 'x =', '', ['7'], 'Số nguyên lớn nhất nhỏ hơn 7,5 là 7!')
    ])
  ];

  window.SCAFFOLD_ESSAYS['b6-type-2'] = [
    mkE('es-6-2-1', 1, 'Bài Tự luận 6 (Mức 1 • Vở ghi Câu 17): Tiết kiệm mua máy tính', 'Giải bất phương trình 4000 + x ≥ 6500 để tìm số tiền ít nhất cần thêm:', [
      mkS('Dòng 1: x ≥ 6500 − 4000 ⇒ Số tiền ít nhất là:', 'x ≥', 'nghìn đồng', ['2500'], '6500 − 4000 = 2500 nghìn đồng.')
    ]),
    mkE('es-6-2-2', 2, 'Bài Tự luận 7 (Mức 2): Mua vở với 150 nghìn đồng', 'Mỗi quyển vở giá 12 nghìn đồng, hộp bút giá 30 nghìn đồng. Có 150 nghìn đồng, sau khi mua 1 hộp bút thì mua được tối đa bao nhiêu quyển vở?', [
      mkS('Dòng 1: Lập BPT 30 + 12x ≤ 150 ⇔ 12x ≤ 120 ⇒ Số quyển vở tối đa là:', 'x =', 'quyển', ['10'], '120 / 12 = 10 quyển!')
    ]),
    mkE('es-6-2-3', 2, 'Bài Tự luận 8 (Mức 2): Trung bình 4 môn thi đạt ít nhất 8,5', 'Ba môn đầu đạt 8; 8,5; 8,5 điểm. Môn thứ 4 cần ít nhất bao nhiêu điểm để điểm trung bình 4 môn ≥ 8,5?', [
      mkS('Dòng 1: (8 + 8,5 + 8,5 + x)/4 ≥ 8,5 ⇔ 25 + x ≥ 34 ⇒ x ≥ ?', 'x ≥', 'điểm', ['9'], '34 − 25 = 9 điểm!')
    ]),
    mkE('es-6-2-4', 3, 'Bài Tự luận 9 (Mức 3): Đề thi 25 câu (đúng +4, sai −1, cần ≥ 70 điểm)', 'Một bài thi có 25 câu, làm hết tất cả các câu. Đúng +4 điểm, sai −1 điểm. Để đạt ít nhất 70 điểm cần làm đúng ít nhất mấy câu?', [
      mkS('Dòng 1: Lập BPT 4x − 1·(25 − x) ≥ 70 ⇔ 5x − 25 ≥ 70 ⇔ 5x ≥ 95 ⇒ x ≥ ?', 'x ≥', 'câu', ['19'], '95 / 5 = 19 câu!')
    ]),
    mkE('es-6-2-5', 3, 'Bài Tự luận 10 (Mức 3 • Thực tế): Gửi tiết kiệm / Cước taxi', 'Taxi tính giá mở cửa 15 nghìn đồng và mỗi km tiếp theo giá 12 nghìn đồng. Với 195 nghìn đồng, hành khách đi được tối đa bao nhiêu km?', [
      mkS('Dòng 1: Lập BPT 15 + 12x ≤ 195 ⇔ 12x ≤ 180 ⇒ Số km tối đa là:', 'x =', 'km', ['15'], '180 / 12 = 15 km!')
    ])
  ];
})();
