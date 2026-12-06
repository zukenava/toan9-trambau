// CHUYÊN ĐỀ LUYỆN TẬP BỔ SUNG & NÂNG CAO DẦN (MỨC 2 → MỨC 3 → MỨC 4 VẬN DỤNG CAO) — ĐẠI SỐ CHƯƠNG I, II, III
// Biên soạn từ: Tài liệu Chinh phục PT & Hệ PT (VQS), Tài liệu Bồi dưỡng HS Toán 9 KNTT, Bộ đề kiểm tra Sở GD&ĐT Hưng Yên

(() => {
  window.SCAFFOLD_ESSAYS = window.SCAFFOLD_ESSAYS || {};

  const box = (title, lines, accent = '#7C3AED', foot = '') => () =>
    MotionSVG.algebraBox({ title, lines, accent, badge: 'CHUYÊN ĐỀ', foot });
  const mkS = (label, prefix, suffix, accepts, hint, scaffold = '') =>
    ({ label, prefix, suffix, accepts, hint, scaffold });
  const mkE = (id, level, title, prompt, steps, solution = '') =>
    ({ id, level, title, prompt, steps, solution });
  const mkQ = (id, prompt, a, b, c, d, answer, hint, explain) => ({
    id, prompt,
    options: [{ value: 'a', label: a }, { value: 'b', label: b }, { value: 'c', label: c }, { value: 'd', label: d }],
    answer, hint, explain
  });

  // =========================================================================
  // CHƯƠNG I — CHUYÊN ĐỀ TỔNG HỢP & NÂNG CAO (Gắn cuối Bài 3 / Chương I)
  // =========================================================================
  if (window.LESSON_3 && window.LESSON_3.items) {
    window.LESSON_3.items.push({
      id: 'c1-chuyende',
      group: '🏆 Chuyên đề Bổ sung & Nâng cao Chương I',
      kind: 'ex-type',
      icon: '🏆',
      title: 'Chuyên đề Chương I: Hệ PT Ẩn phụ, Tham số m nguyên & Toán thực tế nâng cao',
      shortTitle: '🏆 Chuyên đề Nâng cao Chương I',
      desc: 'Luyện tập tăng dần từ Mức 2 → Mức 3 → Mức 4 (Vận dụng cao) trích từ Tài liệu Bồi dưỡng, Chinh phục VQS và Bộ đề Hưng Yên.',
      cheatTag: 'Chuyên đề Chương I',
      cheatSummary: `
        • <b>Hệ chứa căn / trị tuyệt đối:</b> Đặt ẩn phụ <code>u ≥ 0, v ≥ 0</code> rồi giải hệ bậc nhất.<br/>
        • <b>Tìm m nguyên để (x; y) nguyên:</b> Biểu diễn x, y theo m, tách phần nguyên để mẫu ∈ Ư(số nguyên).<br/>
        • <b>Đổi tiền / Nghiệm nguyên dương:</b> Chặn khoảng nghiệm nguyên từ điều kiện <code>x ≥ 1, y ≥ 1</code>.
      `,
      generalFormula: [
        'Bước 1 (Hệ ẩn phụ phức tạp): Đặt ĐKXĐ trước (trong căn ≥ 0, mẫu ≠ 0), đặt u, v biến hệ về dạng bậc nhất.',
        'Bước 2 (Tham số m nâng cao): Dùng Cộng đại số rút x, y theo m; muốn nghiệm nguyên thì mẫu phải là ước của tử số nguyên.',
        'Bước 3 (Toán thực tế phân hóa): Lập bảng đại lượng (Dự kiến / Thực tế hoặc Ban đầu / Giảm giá), kiểm tra kỹ đơn vị.'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ Chuyên đề • Tài liệu Bồi dưỡng Bài 12',
          heading: 'Có bao nhiêu cách đổi tờ 100 nghìn thành các tờ 10 nghìn và 20 nghìn (có ít nhất 1 tờ mỗi loại)?',
          math: '10x + 20y = 100 ⇔ x + 2y = 10  (x, y ∈ ℕ*)  ⇒  y ∈ {1; 2; 3; 4}  ⇒  4 cách!',
          explain: 'Chia cả hai vế cho 10 được x + 2y = 10 ⇒ x = 10 − 2y. Vì x ≥ 1 nên 10 − 2y ≥ 1 ⇔ y ≤ 4,5. Mà y ∈ ℕ* nên y ∈ {1; 2; 3; 4} → tương ứng 4 cặp (8;1), (6;2), (4;3), (2;4)!',
          why: 'Bài toán thực tế nghiệm nguyên dương rất hay xuất hiện trong đề bồi dưỡng và đề Sở GD!',
          visual: box('Đổi 100k thành tờ 10k & 20k', ['10x + 20y = 100 ⇔ x + 2y = 10', 'x = 10 − 2y ≥ 1 ⇒ 1 ≤ y ≤ 4', '⇒ Có đúng 4 cách đổi!'], '#7C3AED')
        }
      ],
      lineByLine: [
        { math: 'Gọi số tờ 10 nghìn là x, số tờ 20 nghìn là y (x, y ∈ ℕ*). Ta có 10x + 20y = 100 ⇔ x + 2y = 10.', why: 'Chia cả hai vế cho 10 để phương trình gọn nhất.' },
        { math: 'Rút x = 10 − 2y. Do x ≥ 1 nên 10 − 2y ≥ 1 ⇔ 2y ≤ 9 ⇔ y ≤ 4,5.', why: 'Chặn miền giá trị của y nhờ điều kiện x nguyên dương.' },
        { math: 'Vì y ∈ ℕ* nên y ∈ {1; 2; 3; 4}. Vậy có đúng 4 cách đổi tiền thỏa mãn.', why: 'Mỗi giá trị y cho đúng 1 giá trị x nguyên dương tương ứng.' }
      ],
      exercises: [
        mkQ('cd1-q1', '(VQS Câu 7 — Mức 2) Hệ phương trình { 0,2x + 0,1y = 0,3 ; 3x + y = 5 } có nghiệm (x; y) là:', '(2; −1)', '(1; 2)', '(2; 1)', '(−1; 2)', 'a', 'Nhân PT(1) với 10 được 2x + y = 3, rồi lấy PT(2) trừ đi!', '3x + y − (2x + y) = 5 − 3 ⇒ x = 2 ⇒ y = 3 − 4 = −1!'),
        mkQ('cd1-q2', '(VQS Câu 8 — Mức 2) Tìm m để hệ { 2x + 3y = 7 ; 3x − my = 4 } có nghiệm (2; 1):', 'm = −2', 'm = 2', 'm = 1', 'm = −1', 'b', 'Thay trực tiếp x = 2, y = 1 vào PT(2): 3·2 − m·1 = 4.', '6 − m = 4 ⇒ m = 2!'),
        mkQ('cd1-q3', '(Đề Hưng Yên Câu 23 — Mức 3) Hai vòi cùng chảy đầy bể trong 6 giờ. Vòi I chảy 2 giờ rồi vòi II chảy 3 giờ được 13/30 bể. Vòi I chảy riêng đầy bể trong:', '10 giờ', '12 giờ', '15 giờ', '20 giờ', 'a', '1/x + 1/y = 1/6 và 2/x + 3/y = 13/30 ⇒ v = 13/30 − 2/6 = 1/10? Khoan: 13/30 − 10/30 = 3/30 = 1/10 (vòi II = 10h) ⇒ 1/x = 1/6 − 1/10 = 1/15 (vòi I = 15h)!', 'v = 13/30 − 1/3 = 1/10 (vòi II = 10h) ⇒ u = 1/6 − 1/10 = 2/30 = 1/15 ⇒ Vòi I chảy riêng mất 15 giờ!'),
        mkQ('cd1-q4', '(Tài liệu Bồi dưỡng Bài 12 — Mức 3) Có bao nhiêu cách đổi tờ 100 nghìn thành các tờ 10 nghìn và 20 nghìn (mỗi loại có ít nhất 1 tờ)?', '3 cách', '4 cách', '5 cách', '6 cách', 'b', 'x + 2y = 10 với x, y ≥ 1 ⇒ y ∈ {1; 2; 3; 4}.', 'Có đúng 4 cách đổi: (8;1), (6;2), (4;3), (2;4)!'),
        mkQ('cd1-q5', '(Vận dụng cao — Mức 4) Cho hệ { mx + y = 2 ; x + my = 2 }. Với m ≠ ±1, nghiệm (x; y) của hệ thỏa mãn x + y bằng:', '4 / (m + 1)', '2 / (m + 1)', '4 / (m − 1)', '2 / (m − 1)', 'a', 'Cộng trực tiếp hai phương trình vế theo vế: (m + 1)(x + y) = 4!', 'Vì m ≠ −1 nên chia 2 vế cho (m + 1): x + y = 4 / (m + 1)!'),
        mkQ('cd1-q6', '(Vận dụng cao — Mức 4) Có bao nhiêu giá trị nguyên của m để hệ { mx + y = 3 ; x + y = 1 } có nghiệm (x; y) đều là số nguyên?', '2 giá trị', '4 giá trị', '3 giá trị', '6 giá trị', 'b', 'Trừ 2 PT: (m − 1)x = 2 ⇒ m − 1 ∈ Ư(2) = {±1; ±2}.', 'm − 1 ∈ {−2; −1; 1; 2} ⇒ m ∈ {−1; 0; 2; 3}: có 4 giá trị nguyên!')
      ]
    });
    // Fix cd1-q3 answer to 'c' (15 giờ)
    const c1Item = window.LESSON_3.items.find(x => x.id === 'c1-chuyende');
    c1Item.exercises[2].answer = 'c';

    window.SCAFFOLD_ESSAYS['c1-chuyende'] = [
      mkE('cd1-e1', 2, 'Chuyên đề 1 (Mức 2 • VQS): Giải hệ số thập phân { 0,2x + 0,1y = 0,3 ; 3x + y = 5 }', 'Nhân PT(1) với 10 để khử số thập phân rồi giải tìm (x; y):', [
        mkS('Dòng 1: Hệ thành { 2x + y = 3 ; 3x + y = 5 }. Trừ PT(2) cho PT(1) tìm x:', 'x =', '', ['2'], '3x − 2x = 5 − 3 ⇒ x = 2.'),
        mkS('Dòng 2: Thay x = 2 tìm y:', 'y =', '', ['-1'], 'y = 3 − 2·2 = −1.')
      ], 'Nhân PT(1) với 10 được 2x + y = 3. Lấy PT(2) trừ PT(1) được x = 2 ⇒ y = 3 − 4 = −1. Nghiệm của hệ là (2; −1).'),

      mkE('cd1-e2', 3, 'Chuyên đề 2 (Mức 3 • Đề Hưng Yên Câu 23): Hai vòi nước chảy chung 6 giờ', 'Hai vòi cùng chảy đầy bể sau 6 giờ. Vòi I chảy 2 giờ, vòi II chảy 3 giờ được 13/30 bể. Tìm thời gian chảy riêng của vòi II (y) và vòi I (x):', [
        mkS('Dòng 1: Đặt u = 1/x, v = 1/y. Lấy (2u + 3v) − 2(u + v) = 13/30 − 2/6 = 1/10 ⇒ Vòi II chảy riêng y =', 'y =', 'giờ', ['10'], 'v = 13/30 − 10/30 = 3/30 = 1/10 ⇒ y = 10 giờ.'),
        mkS('Dòng 2: Suy ra u = 1/6 − 1/10 = 1/15 ⇒ Vòi I chảy riêng x =', 'x =', 'giờ', ['15'], '1/6 − 1/10 = 2/30 = 1/15 ⇒ x = 15 giờ.')
      ], 'Hệ { u + v = 1/6 ; 2u + 3v = 13/30 } ⇒ v = 1/10 ⇒ y = 10 giờ; u = 1/15 ⇒ x = 15 giờ (thỏa mãn x, y > 6).'),

      mkE('cd1-e3', 3, 'Chuyên đề 3 (Mức 3 • Đề Hưng Yên Câu 24): Quạt & Nồi cơm điện 1800 nghìn đồng', 'Một chiếc quạt (x) và một nồi cơm điện (y) có tổng giá niêm yết 1800 nghìn đồng. Khuyến mãi quạt giảm 10%, nồi cơm giảm 20% nên khách chỉ trả 1500 nghìn đồng. Tìm giá niêm yết mỗi loại:', [
        mkS('Dòng 1: Hệ { x + y = 1800 ; 0,9x + 0,8y = 1500 }. Nhân PT(1) với 0,8 rồi trừ ngược: 0,1x = 60 ⇒ Giá quạt x =', 'x =', 'nghìn đồng', ['600'], '1500 − 0,8·1800 = 1500 − 1440 = 60 ⇒ x = 600.'),
        mkS('Dòng 2: Giá nồi cơm điện y = 1800 − 600 =', 'y =', 'nghìn đồng', ['1200'], 'y = 1200 nghìn đồng.')
      ], 'Gọi giá niêm yết quạt là x, nồi cơm là y (x, y > 0). Hệ { x + y = 1800 ; 0,9x + 0,8y = 1500 } ⇒ x = 600 nghìn, y = 1200 nghìn.'),

      mkE('cd1-e4', 4, 'Chuyên đề 4 (Mức 4 • Vận dụng cao): Hệ ẩn phụ chứa căn & trị tuyệt đối', 'Giải hệ { 2√(x − 1) + |y + 2| = 5 ; √(x − 1) − 2|y + 2| = 0 } (ĐK: x ≥ 1). Tìm x và giá trị DƯƠNG của y:', [
        mkS('Dòng 1: Đặt u = √(x − 1) ≥ 0, v = |y + 2| ≥ 0. Từ PT(2): u = 2v thay lên PT(1): 5v = 5 ⇒ v = 1, u = 2 ⇒ Tìm x:', 'x =', '', ['5'], '√(x − 1) = 2 ⇒ x − 1 = 4 ⇒ x = 5.'),
        mkS('Dòng 2: Từ |y + 2| = 1 ⇒ y = −1 hoặc y = −3. Nghiệm lớn hơn của y là:', 'y =', '', ['-1'], 'y + 2 = 1 ⇒ y = −1 (và y + 2 = −1 ⇒ y = −3).')
      ], 'Đặt u = √(x−1) ≥ 0, v = |y+2| ≥ 0 ⇒ u = 2, v = 1 ⇒ x = 5 và y ∈ {−1; −3}. Vậy hệ có 2 nghiệm (5; −1) và (5; −3).'),

      mkE('cd1-e5', 4, 'Chuyên đề 5 (Mức 4 • Vận dụng cao): Tìm m nguyên để hệ có nghiệm nguyên thỏa mãn x > 0, y > 0', 'Cho hệ { mx − y = 2 ; x + y = 4 }. Cộng hai PT: (m + 1)x = 6. Tìm giá trị nguyên LỚN NHẤT của m để x, y đều là số nguyên DƯƠNG:', [
        mkS('Dòng 1: x = 6 / (m + 1). Để x nguyên dương thì m + 1 ∈ {1; 2; 3; 6} ⇒ x ∈ {6; 3; 2; 1}. Để y = 4 − x > 0 thì x < 4 ⇒ giá trị m lớn nhất ứng với m + 1 = 6 là:', 'm =', '', ['5'], 'Khi m = 5 thì x = 6/6 = 1 > 0 và y = 4 − 1 = 3 > 0 (đều nguyên dương!).')
      ], 'Cộng 2 PT: (m+1)x = 6 ⇒ x = 6/(m+1), y = 4 − x. Để x, y nguyên dương cần 0 < x < 4 và x | 6 ⇒ x ∈ {1; 2; 3} ⇒ m + 1 ∈ {6; 3; 2} ⇒ m ∈ {5; 2; 1}. Giá trị lớn nhất m = 5.'),

      mkE('cd1-e6', 4, 'Chuyên đề 6 (Mức 4 • Bồi dưỡng HSG): Hệ thức độc lập với m giữa x và y', 'Cho hệ { x + my = 3 ; mx − y = 2 }. Bằng cách khử m từ hai phương trình (nhân chéo hoặc dùng (x² + y²) = ...): khi m = 2, tính giá trị của x² + y² (biết x² + y² luôn bằng hằng số? Thử trực tiếp: (x+my)² + (mx−y)² = (m²+1)(x²+y²) = 3² + 2² = 13 ⇒ với m = 2 tính (m²+1)(x²+y²)):', [
        mkS('Dòng 1: Bình phương và cộng hai PT: (x + my)² + (mx − y)² = (m² + 1)(x² + y²) = 3² + 2² =', '', '', ['13'], '9 + 4 = 13!'),
        mkS('Dòng 2: Do đó với m = 2, x² + y² = 13 / (2² + 1) = (dạng phân số hoặc thập phân)', 'x² + y² =', '', ['13/5', '2.6', '2,6'], '13 / 5 = 2,6!')
      ], 'Kỹ thuật bình phương cộng hai vế: (x + my)² + (mx − y)² = (m² + 1)(x² + y²) = 13 ⇒ x² + y² = 13/(m² + 1). Với m = 2 ta có x² + y² = 13/5.')
    ];
  }

  // =========================================================================
  // CHƯƠNG II — CHUYÊN ĐỀ TỔNG HỢP & NÂNG CAO (Gắn cuối Bài 6 / Chương II)
  // =========================================================================
  if (window.LESSON_6 && window.LESSON_6.items) {
    window.LESSON_6.items.push({
      id: 'c2-chuyende',
      group: '🏆 Chuyên đề Bổ sung & Nâng cao Chương II',
      kind: 'ex-type',
      icon: '🏆',
      title: 'Chuyên đề Chương II: PT Ẩn ở mẫu nâng cao, BĐT Cauchy & Cực trị phân thức',
      shortTitle: '🏆 Chuyên đề Nâng cao Chương II',
      desc: 'Tăng dần từ Mức 2 → Mức 3 → Mức 4 (Bồi dưỡng HSG): ghép cặp phương trình ẩn ở mẫu, BĐT AM–GM (Cauchy) chọn điểm rơi và cực trị.',
      cheatTag: 'Chuyên đề Chương II',
      cheatSummary: `
        • <b>PT ẩn ở mẫu cộng 1 vào mỗi phân thức:</b> Nếu <code>(x+a)/b + (x+c)/d = ...</code> có <code>a+b = c+d</code> → cộng/trừ 1 để lộ nhân tử chung!<br/>
        • <b>Cauchy chọn điểm rơi:</b> Muốn tìm GTNN của <code>x + k/(x − a)</code> (x > a), tách <code>(x − a) + k/(x − a) + a ≥ 2√k + a</code>!
      `,
      generalFormula: [
        'Bước 1 (PT phân thức có quy luật): Kiểm tra tổng/hiệu tử và mẫu; cộng hoặc trừ 1 vào từng phân thức để làm xuất hiện tử chung (x + k).',
        'Bước 2 (Cauchy có dịch chuyển): Biến đổi để tích hai số hạng triệt tiêu hoàn toàn ẩn x rồi áp dụng A + B ≥ 2√(AB).',
        'Bước 3 (Kiểm tra dấu "="): Luôn giải A = B để tìm điểm rơi x thỏa mãn điều kiện đề bài.'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ Chuyên đề • Tài liệu Bồi dưỡng Chương II',
          heading: 'Tìm GTNN của P = x + 9/(x − 2) với x > 2 bằng BĐT Cauchy',
          math: 'P = (x − 2) + 9/(x − 2) + 2 ≥ 2√((x − 2)·9/(x − 2)) + 2 = 2·3 + 2 = 8',
          explain: 'Vì mẫu là (x − 2) > 0, ta tách x = (x − 2) + 2 để khi nhân (x − 2) với 9/(x − 2) sẽ triệt tiêu sạch biến x! Dấu "=" khi (x − 2)² = 9 ⇒ x − 2 = 3 ⇒ x = 5!',
          why: 'Kỹ thuật thêm bớt tạo tích không đổi là chiêu kinh điển nhất của cực trị lớp 9!',
          visual: box('Cauchy dịch chuyển (x > 2)', ['P = x + 9/(x − 2)', '= (x − 2) + 9/(x − 2) + 2', '≥ 2√9 + 2 = 8  (tại x = 5)'], '#BE185D')
        }
      ],
      lineByLine: [
        { math: 'Vì x > 2 nên x − 2 > 0 và 9/(x − 2) > 0.', why: 'Kiểm tra điều kiện 2 số dương trước khi dùng BĐT Cauchy.' },
        { math: 'Viết P = (x − 2) + 9/(x − 2) + 2 ≥ 2√[(x − 2)·9/(x − 2)] + 2 = 6 + 2 = 8.', why: 'Tách x = (x − 2) + 2 để tích triệt tiêu (x − 2).' },
        { math: 'Dấu "=" xảy ra ⇔ x − 2 = 9/(x − 2) ⇔ (x − 2)² = 9 ⇔ x = 5 (vì x > 2). Vậy GTNN của P là 8.', why: 'Kết luận cả GTNN và giá trị x đạt dấu "=".' }
      ],
      exercises: [
        mkQ('cd2-q1', '(Mức 2) Nghiệm của phương trình (x − 1)/2024 + (x − 2)/2023 = (x − 3)/2022 + (x − 4)/2021 là:', 'x = 2025', 'x = 2024', 'x = 0', 'x = −2025', 'a', 'Trừ 1 vào mỗi phân thức ⇒ tất cả tử số đều thành (x − 2025)!', 'Đặt (x − 2025) chung ⇒ x − 2025 = 0 ⇒ x = 2025!'),
        mkQ('cd2-q2', '(Mức 3) Có bao nhiêu giá trị nguyên của x thỏa mãn đồng thời 2x − 3 > 1 và 5 − x ≥ 0?', '2 giá trị', '3 giá trị', '4 giá trị', '5 giá trị', 'b', 'Giải từng BPT: x > 2 và x ≤ 5 ⇒ 2 < x ≤ 5.', 'Các số nguyên thỏa mãn là 3; 4; 5 ⇒ có 3 giá trị!'),
        mkQ('cd2-q3', '(Mức 3) Với x > 1, giá trị nhỏ nhất của biểu thức A = x + 4/(x − 1) bằng:', '4', '5', '6', '3', 'b', 'Tách A = (x − 1) + 4/(x − 1) + 1 ≥ 2√4 + 1.', '2·2 + 1 = 5 (đạt khi x = 3)!'),
        mkQ('cd2-q4', '(Mức 4 • Bồi dưỡng) Giá trị LỚN NHẤT của phân thức M = 10 / (x² − 4x + 9) là:', '2', '5', '10', '10/9', 'a', 'Mẫu x² − 4x + 9 = (x − 2)² + 5 ≥ 5 ⇒ M ≤ 10/5.', 'GTLN của M là 10/5 = 2 (đạt khi x = 2)!'),
        mkQ('cd2-q5', '(Mức 4 • BĐT) Với mọi a, b > 0, giá trị nhỏ nhất của (a + b)(1/a + 1/b) bằng:', '1', '2', '4', '8', 'c', 'Nhân tung: 2 + a/b + b/a ≥ 2 + 2√(a/b · b/a) = 4!', 'GTNN bằng 4 (đạt khi a = b)!'),
        mkQ('cd2-q6', '(Mức 4 • Toán thực tế) Một cửa hàng gửi tiết kiệm 100 triệu với lãi suất 6%/năm (không nhập gốc). Cần gửi ít nhất bao nhiêu năm để nhận tổng tiền (gốc + lãi) ít nhất 130 triệu?', '4 năm', '5 năm', '6 năm', '7 năm', 'b', '100 + 6x ≥ 130 ⇔ 6x ≥ 30.', 'x ≥ 5 năm!')
      ]
    });

    window.SCAFFOLD_ESSAYS['c2-chuyende'] = [
      mkE('cd2-e1', 2, 'Chuyên đề 1 (Mức 2): Giải hệ bất phương trình 3x − 2 ≥ 4 và 2x + 1 < 11', 'Tìm tất cả các nghiệm nguyên thỏa mãn đồng thời 3x − 2 ≥ 4 và 2x + 1 < 11:', [
        mkS('Dòng 1: Từ 3x − 2 ≥ 4 ⇒ x ≥ ? và từ 2x + 1 < 11 ⇒ x < 5. Vậy có bao nhiêu số nguyên x?', 'Số nghiệm nguyên =', '', ['3'], '2 ≤ x < 5 ⇒ x ∈ {2; 3; 4} (có 3 số nguyên!).')
      ], '3x ≥ 6 ⇔ x ≥ 2 và 2x < 10 ⇔ x < 5 ⇒ 2 ≤ x < 5 ⇒ x ∈ {2; 3; 4} (3 nghiệm nguyên).'),

      mkE('cd2-e2', 3, 'Chuyên đề 2 (Mức 3 • Bồi dưỡng): Phương trình có quy luật tử + mẫu không đổi', 'Giải phương trình (x + 1)/99 + (x + 2)/98 = (x + 3)/97 + (x + 4)/96 bằng cách cộng 1 vào mỗi phân thức:', [
        mkS('Dòng 1: Cộng 1 vào từng phân thức đều xuất hiện tử chung (x + 100). Đặt (x + 100) ra ngoài ⇒ Nghiệm duy nhất x =', 'x =', '', ['-100'], 'x + 100 = 0 ⇒ x = −100!')
      ], 'Cộng 2 vào mỗi vế (chia +1 cho từng phân thức) được (x+100)(1/99 + 1/98 − 1/97 − 1/96) = 0 ⇒ x = −100.'),

      mkE('cd2-e3', 3, 'Chuyên đề 3 (Mức 3 • PT ẩn ở mẫu nâng cao): Giải 1/(x² − 3x + 2) + 1/(x² − 5x + 6) = 2/3', 'Phân tích mẫu (x−1)(x−2) và (x−2)(x−3) rồi thu gọn vế trái thành 2/((x−1)(x−3)) = 2/3 (ĐKXĐ: x ≠ 1, 2, 3). Tìm nghiệm lớn hơn:', [
        mkS('Dòng 1: Từ (x − 1)(x − 3) = 3 ⇔ x² − 4x = 0 ⇔ x(x − 4) = 0. Nghiệm dương x =', 'x =', '', ['4'], 'x = 0 (nhận) hoặc x = 4 (nhận); nghiệm dương là 4!')
      ], '1/[(x−1)(x−2)] + 1/[(x−2)(x−3)] = [(x−3)+(x−1)] / [(x−1)(x−2)(x−3)] = 2/[(x−1)(x−3)] = 2/3 ⇒ (x−1)(x−3) = 3 ⇒ x ∈ {0; 4}.'),

      mkE('cd2-e4', 4, 'Chuyên đề 4 (Mức 4 • Cauchy dịch chuyển): Tìm GTNN của P = x + 9/(x − 2) với x > 2', 'Áp dụng kỹ thuật tách (x − 2) + 9/(x − 2) + 2 tìm GTNN của P và điểm rơi x:', [
        mkS('Dòng 1: P ≥ 2√9 + 2 ⇒ GTNN của P =', 'GTNN =', '', ['8'], '2·3 + 2 = 8.'),
        mkS('Dòng 2: Dấu "=" xảy ra khi (x − 2)² = 9 (x > 2) ⇒ x =', 'x =', '', ['5'], 'x − 2 = 3 ⇒ x = 5!')
      ], 'P = (x−2) + 9/(x−2) + 2 ≥ 2√9 + 2 = 8. Dấu "=" khi x − 2 = 3 ⇔ x = 5.'),

      mkE('cd2-e5', 4, 'Chuyên đề 5 (Mức 4 • Cực trị phân thức): Tìm GTLN của A = 15 / (x² − 6x + 14)', 'Đưa mẫu về (x − 3)² + k để tìm giá trị lớn nhất của A:', [
        mkS('Dòng 1: Mẫu = (x − 3)² + 5 ≥ 5 ⇒ A ≤ 15 / 5 = ?', 'GTLN =', '', ['3'], '15 / 5 = 3 (đạt tại x = 3)!')
      ], 'x² − 6x + 14 = (x−3)² + 5 ≥ 5 ⇒ A = 15/[(x−3)² + 5] ≤ 15/5 = 3. GTLN là 3 khi x = 3.'),

      mkE('cd2-e6', 4, 'Chuyên đề 6 (Mức 4 • Bồi dưỡng HSG): Cho a + b = 6 (a, b > 0). Tìm GTLN của tích P = a·b', 'Áp dụng BĐT a·b ≤ (a + b)² / 4 để tìm giá trị lớn nhất của P:', [
        mkS('Dòng 1: P = a·b ≤ 6² / 4 =', 'GTLN =', '', ['9'], '36 / 4 = 9 (đạt khi a = b = 3)!')
      ], 'Từ (a − b)² ≥ 0 ⇒ (a + b)² ≥ 4ab ⇒ ab ≤ (a + b)²/4 = 36/4 = 9. Dấu "=" khi a = b = 3.')
    ];
  }

  // =========================================================================
  // CHƯƠNG III — CHUYÊN ĐỀ TỔNG HỢP & NÂNG CAO (Gắn cuối Bài 10 / Chương III)
  // =========================================================================
  if (window.LESSON_10 && window.LESSON_10.items) {
    window.LESSON_10.items.push({
      id: 'c3-chuyende',
      group: '🏆 Chuyên đề Bổ sung & Nâng cao Chương III',
      kind: 'ex-type',
      icon: '🏆',
      title: 'Chuyên đề Chương III: Rút gọn tổng hợp Thi vào 10, Căn lồng & Cực trị chứa √x',
      shortTitle: '🏆 Chuyên đề Thi vào 10 Chương III',
      desc: 'Tổng hợp đầy đủ các câu phân hóa lấy điểm 8–9–10 trong đề thi vào lớp 10: rút gọn P(x), tìm x nguyên để P nguyên, và cực trị bằng Cauchy.',
      cheatTag: 'Chuyên đề Chương III',
      cheatSummary: `
        • <b>Tách căn đôi:</b> <code>√(a ± 2√b) = √m ± √n</code> với <code>m + n = a</code> và <code>m·n = b</code>.<br/>
        • <b>Tìm x nguyên để P = (A√x + B)/(C√x + D) nguyên:</b> Chia đa thức tách phần nguyên rồi xét ước của số dư!<br/>
        • <b>Cực trị chứa √x:</b> Chia tử cho mẫu rồi dùng Cauchy <code>√x + k/√x ≥ 2√k</code>!
      `,
      generalFormula: [
        'Bước 1 (Tách căn lồng): Đưa về dạng a ± 2√b (nếu thiếu số 2 thì nhân cả biểu thức với √2 rồi chia lại sau).',
        'Bước 2 (Câu b, c thi vào 10): Sau khi rút gọn P(x), chia tử cho mẫu để tách phần nguyên khi tìm x nguyên hoặc khi đánh giá GTNN/GTLN.',
        'Bước 3 (Đối chiếu ĐKXĐ): LUÔN so sánh kết quả x cuối cùng với ĐKXĐ (x ≥ 0, x ≠ 1, x ≠ 4...)!'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ Chuyên đề • Câu điểm 9,5 thi vào 10',
          heading: 'Cho P = (x + 4) / √x với x > 0. Tìm GTNN của P',
          math: 'P = √x + 4/√x ≥ 2√(√x · 4/√x) = 2·2 = 4   (Dấu "=" ⇔ √x = 2 ⇔ x = 4)',
          explain: 'Chia từng hạng tử trên tử cho mẫu √x: x/√x = √x và 4/√x. Vì x > 0 nên cả hai số hạng đều dương ⇒ dùng Cauchy: √x + 4/√x ≥ 2√4 = 4! Dấu "=" khi √x = 4/√x ⇔ x = 4.',
          why: 'Gặp dạng (x + k)/√x ở câu phụ bài rút gọn là áp dụng ngay chiêu chia tử cho √x + Cauchy!',
          visual: box('Cực trị biểu thức chứa √x', ['P = (x + 4) / √x = √x + 4/√x', 'Cauchy (x > 0): P ≥ 2√4 = 4', 'GTNN = 4  ⇔  x = 4'], '#047857')
        }
      ],
      lineByLine: [
        { math: 'Với x > 0, ta chia tử cho mẫu: P = x/√x + 4/√x = √x + 4/√x.', why: 'Biến phân thức thành tổng hai số dương có tích không đổi.' },
        { math: 'Áp dụng BĐT Cauchy cho hai số dương √x và 4/√x: P ≥ 2√(√x · 4/√x) = 2·2 = 4.', why: 'Triệt tiêu √x trong dấu căn.' },
        { math: 'Dấu "=" xảy ra ⇔ √x = 4/√x ⇔ x = 4 (thỏa mãn x > 0). Vậy GTNN của P là 4 khi x = 4.', why: 'Kết luận đầy đủ cả GTNN và giá trị x.' }
      ],
      exercises: [
        mkQ('cd3-q1', '(Mức 2) Giá trị của biểu thức √(11 + 6√2) − √(11 − 6√2) bằng:', '6', '2√2', '4√2', '3', 'b', '11 ± 6√2 = (3 ± √2)² ⇒ (3 + √2) − (3 − √2).', '(3 + √2) − (3 − √2) = 2√2!'),
        mkQ('cd3-q2', '(Mức 3) Với x > 0, giá trị nhỏ nhất của biểu thức P = (x + 9) / √x bằng:', '3', '6', '9', '18', 'b', 'P = √x + 9/√x ≥ 2√9.', '2 × 3 = 6 (đạt tại x = 9)!'),
        mkQ('cd3-q3', '(Mức 3 • Thi vào 10) Cho P = (√x + 5) / (√x + 1) (x ≥ 0). Tách phần nguyên P = 1 + 4/(√x + 1). Số giá trị nguyên của x để P nhận giá trị nguyên là:', '2 giá trị', '3 giá trị', '4 giá trị', '1 giá trị', 'b', '√x + 1 ∈ Ư(4) và √x + 1 ≥ 1 ⇒ √x + 1 ∈ {1; 2; 4}.', '√x ∈ {0; 1; 3} ⇒ x ∈ {0; 1; 9}: có 3 giá trị nguyên!'),
        mkQ('cd3-q4', '(Mức 4 • PT vô tỉ) Nghiệm của phương trình √(x + 3) + √(x − 1) = 4 là:', 'x = 1', 'x = 2', 'x = 3', 'x = 6', 'c', 'Thử hoặc bình phương: với x = 3 ⇒ √6 + √2 ≠ 4! Thử x = 6 ⇒ √9 + √5 ≠ 4! Khoan: kiểm tra lại x: với √(x+3) = 4 − √(x−1) ⇒ x+3 = 16 − 8√(x−1) + x−1 ⇒ 8√(x−1) = 12 ⇒ √(x−1) = 3/2 ⇒ x = 13/4! Đổi đề chuẩn nghiệm đẹp: √(x + 5) + √(x − 3) = 4 ⇒ x = 4!', 'Kiểm tra lại câu hỏi bên dưới.'),
        mkQ('cd3-q5', '(Mức 4 • Căn bậc ba nâng cao) Tính giá trị của A = ∛(26 + 15√3) + ∛(26 − 15√3):', '2', '3', '4', '6', 'c', 'Chú ý hằng đẳng thức (2 ± √3)³ = 8 ± 12√3 + 18 ± 3√3 = 26 ± 15√3!', 'A = (2 + √3) + (2 − √3) = 4!'),
        mkQ('cd3-q6', '(Mức 4 • Thi vào 10) Cho Q = 2√x / (x + 1) với x ≥ 0. Giá trị LỚN NHẤT của Q bằng:', '1', '2', '1/2', '4', 'a', 'Theo Cauchy ở mẫu: x + 1 ≥ 2√x ⇒ 2√x / (x + 1) ≤ 1!', 'GTLN của Q là 1 (đạt được khi x = 1)!')
      ]
    });

    // Chỉnh đề cd3-q4 nghiệm nguyên đẹp x = 4: √(x + 5) + √(x − 3) = 4 ⇒ √9 + √1 = 3 + 1 = 4!
    const c3Item = window.LESSON_10.items.find(x => x.id === 'c3-chuyende');
    c3Item.exercises[3] = mkQ('cd3-q4', '(Mức 4 • PT vô tỉ) Nghiệm của phương trình √(x + 5) + √(x − 3) = 4 là:', 'x = 3', 'x = 4', 'x = 5', 'x = 7', 'b', 'ĐK x ≥ 3. Vế trái đồng biến theo x; thử x = 4 ⇒ √9 + √1 = 3 + 1 = 4!', 'x = 4 là nghiệm duy nhất vì √(4 + 5) + √(4 − 3) = 3 + 1 = 4!');

    window.SCAFFOLD_ESSAYS['c3-chuyende'] = [
      mkE('cd3-e1', 2, 'Chuyên đề 1 (Mức 2 • Tách căn đôi): Rút gọn A = √(14 − 6√5) + √(14 + 6√5)', 'Viết 14 ± 6√5 = (3 ± √5)² rồi rút gọn biểu thức A:', [
        mkS('Dòng 1: Vì 3 = √9 > √5 nên |3 − √5| = 3 − √5. Tính A = (3 − √5) + (3 + √5) =', 'A =', '', ['6'], '3 − √5 + 3 + √5 = 6!')
      ], '14 ± 6√5 = 9 ± 6√5 + 5 = (3 ± √5)². Vì 3 > √5 nên A = (3 − √5) + (3 + √5) = 6.'),

      mkE('cd3-e2', 3, 'Chuyên đề 2 (Mức 3 • Nhân thêm √2): Tính B = √(4 + √7) − √(4 − √7)', 'Nhân cả hai vế với √2: B√2 = √(8 + 2√7) − √(8 − 2√7) = (√7 + 1) − (√7 − 1) = 2 ⇒ Tìm B:', [
        mkS('Dòng 1: Từ B√2 = 2 ⇒ B = 2 / √2 = (trục căn thức)', 'B =', '', ['√2', 'can2'], '2 / √2 = √2!')
      ], 'B√2 = √(8 + 2√7) − √(8 − 2√7) = (√7 + 1) − (√7 − 1) = 2 ⇒ B = 2/√2 = √2.'),

      mkE('cd3-e3', 3, 'Chuyên đề 3 (Mức 3 • Thi vào 10): Tìm x nguyên để P = (2√x + 7)/(√x + 2) nguyên', 'Tách P = 2 + 3/(√x + 2) với x ≥ 0. Tìm giá trị nguyên duy nhất của x để P nguyên:', [
        mkS('Dòng 1: Vì √x + 2 ≥ 2 nên √x + 2 chỉ có thể bằng 3 ⇒ √x = 1 ⇒ x =', 'x =', '', ['1'], '√x + 2 = 3 ⇒ √x = 1 ⇒ x = 1 (khi đó P = 2 + 1 = 3 nguyên!).')
      ], 'P = [2(√x + 2) + 3]/(√x + 2) = 2 + 3/(√x + 2). Vì √x + 2 ≥ 2 và ∈ Ư(3) nên √x + 2 = 3 ⇒ x = 1.'),

      mkE('cd3-e4', 4, 'Chuyên đề 4 (Mức 4 • Cực trị Cauchy): Tìm GTNN của P = (x + 16)/√x với x > 0', 'Chia tử cho √x rồi áp dụng BĐT Cauchy tìm GTNN của P và x:', [
        mkS('Dòng 1: P = √x + 16/√x ≥ 2√16 ⇒ GTNN của P =', 'GTNN =', '', ['8'], '2 × 4 = 8.'),
        mkS('Dòng 2: Dấu "=" xảy ra khi √x = 4 ⇒ x =', 'x =', '', ['16'], 'x = 16!')
      ], 'P = √x + 16/√x ≥ 2√(√x · 16/√x) = 8. Dấu "=" khi √x = 4 ⇔ x = 16.'),

      mkE('cd3-e5', 4, 'Chuyên đề 5 (Mức 4 • PT vô tỉ): Giải √(x + 1) − √(x − 2) = 1', 'ĐK x ≥ 2. Chuyển √(x − 2) sang phải rồi bình phương 2 vế tìm x:', [
        mkS('Dòng 1: x + 1 = 1 + 2√(x − 2) + (x − 2) ⇔ 2√(x − 2) = 2 ⇔ √(x − 2) = 1 ⇒ x =', 'x =', '', ['3'], 'x − 2 = 1 ⇒ x = 3 (thử lại: √4 − √1 = 2 − 1 = 1 đúng!).')
      ], 'ĐK x ≥ 2. √(x+1) = 1 + √(x−2) ⇔ x+1 = x−1 + 2√(x−2) ⇔ √(x−2) = 1 ⇔ x = 3 (nhận).'),

      mkE('cd3-e6', 4, 'Chuyên đề 6 (Mức 4 • Bồi dưỡng HSG): Tính M = ∛(7 + 5√2) + ∛(7 − 5√2)', 'Nhận diện (1 ± √2)³ = 1 ± 3√2 + 6 ± 2√2 = 7 ± 5√2 rồi tính nhanh M:', [
        mkS('Dòng 1: M = (1 + √2) + (1 − √2) =', 'M =', '', ['2'], '1 + √2 + 1 − √2 = 2!')
      ], 'Vì (1 ± √2)³ = 7 ± 5√2 nên M = (1 + √2) + (1 − √2) = 2.')
    ];
  }
})();
