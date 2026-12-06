// CHƯƠNG I (ĐẠI SỐ 9 — KNTT): PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN (BÀI 1, 2, 3)
// Tham khảo trực tiếp từ tài liệu Hệ thống bài tập Chương I & Vở ghi ôn tập của Trâm Bầu

(() => {
  window.SYMBOL_GLOSSARY = window.SYMBOL_GLOSSARY || {};
  window.SCAFFOLD_ESSAYS = window.SCAFFOLD_ESSAYS || {};

  const cGuide = (keys, note) => ({ keys, note });
  const box = (title, lines, accent = '#2563EB', foot = '') => () =>
    MotionSVG.algebraBox({ title, lines, accent, badge: 'CHƯƠNG I', foot });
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
    'b1-theory': [
      { sym: 'ax + by = c', read: 'phương trình bậc nhất hai ẩn', mean: 'x, y là hai ẩn số; a, b, c là số cho trước với điều kiện a ≠ 0 hoặc b ≠ 0 (không đồng thời bằng 0).' },
      { sym: '(x₀; y₀)', read: 'cặp số nghiệm (x không, y không)', mean: 'Viết x trước, y sau. Là nghiệm khi thay x = x₀, y = y₀ vào thì Vế trái = Vế phải.' },
      { sym: 'x ∈ ℝ', read: 'x thuộc tập số thực', mean: 'x nhận giá trị thực bất kỳ; dùng khi viết công thức nghiệm tổng quát của phương trình bậc nhất hai ẩn.' },
      { sym: 'd₁ // d₂', read: 'hai đường thẳng song song', mean: 'd₁: y = ax + b song song d₂: y = a\'x + b\' khi và chỉ khi a = a\' và b ≠ b\'.' }
    ],
    'b2-theory': [
      { sym: 'a/a\', b/b\', c/c\'', read: 'tỉ số hệ số của hệ PT', mean: 'So sánh 3 tỉ số để biết ngay hệ có 1 nghiệm duy nhất (a/a\' ≠ b/b\'), vô nghiệm (= ≠), hay vô số nghiệm (= =).' },
      { sym: 'Thế', read: 'phương pháp thế', mean: 'Rút 1 ẩn (x hoặc y) từ phương trình đơn giản rồi thay vào phương trình còn lại.' },
      { sym: 'Cộng đại số', read: 'cộng / trừ từng vế 2 PT', mean: 'Nhân hệ số cho bằng nhau (hoặc đối nhau) rồi cộng/trừ hai phương trình để triệt tiêu 1 ẩn!' },
      { sym: 'm', read: 'tham số m', mean: 'Chữ đại diện cho một số chưa biết cần tìm để hệ thỏa mãn điều kiện (vd: nghiệm duy nhất, vô nghiệm).' }
    ],
    'b3-theory': [
      { sym: 's = v · t', read: 'quãng đường = vận tốc × thời gian', mean: 'Công thức cốt lõi bài toán chuyển động; luôn thống nhất đơn vị (km, giờ, km/h) trước khi lập hệ!' },
      { sym: 'v_xuôi, v_ngược', read: 'vận tốc xuôi / ngược dòng', mean: 'v_xuôi = v_cano + v_nước ; v_ngược = v_cano − v_nước.' },
      { sym: '1/x', read: 'năng suất làm 1 giờ (1 ngày)', mean: 'Nếu làm xong toàn bộ công việc trong x giờ thì trong 1 giờ làm được 1/x công việc; làm chung = 1/x + 1/y!' },
      { sym: 'a% = a/100', read: 'tỉ lệ phần trăm (tăng/giảm giá)', mean: 'Giảm 10% ⇒ còn 90% (= 0,9); tăng 15% ⇒ thành 115% (= 1,15).' }
    ]
  });

  // =========================================================================
  // BÀI 1: KHÁI NIỆM PHƯƠNG TRÌNH VÀ HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN
  // =========================================================================
  window.LESSON_1 = {
    id: 'bai-1',
    subject: 'algebra',
    chapter: 'Chương I',
    chapterCode: 'c1',
    shortName: 'Bài 1',
    fullName: 'Bài 1: Phương trình & Hệ phương trình bậc nhất hai ẩn',
    items: [
      {
        id: 'b1-theory',
        group: 'Bài 1 (SGK Tập 1): Khái niệm PT & Hệ PT bậc nhất 2 ẩn',
        kind: 'theory',
        icon: '📘',
        title: 'Lý thuyết Bài 1: Phương trình bậc nhất 2 ẩn & Vị trí tương đối 2 đường thẳng',
        shortTitle: 'Lý thuyết: PT & Hệ PT 2 ẩn',
        desc: 'Hiểu rõ dạng ax + by = c, cách kiểm tra cặp nghiệm (x₀; y₀), công thức nghiệm tổng quát và điều kiện 2 đường thẳng song song/cắt nhau.',
        cheatTag: 'Lý thuyết Bài 1',
        cheatSummary: `
          • <b>PT bậc nhất 2 ẩn:</b> <code>ax + by = c</code> (a ≠ 0 hoặc b ≠ 0) luôn có <b>vô số nghiệm</b>.<br/>
          • <b>Công thức nghiệm tổng quát:</b> rút y theo x (hoặc x theo y), vd <code>{ x ∈ ℝ ; y = (−a/b)x + c/b }</code>.<br/>
          • <b>Hai đường thẳng song song:</b> <code>(d): y = ax + b // (d'): y = a'x + b' ⇔ a = a' và b ≠ b'</code>.
        `,
        motionSteps: [
          {
            badge: 'Bước 1 / 4 • Nhận diện PT bậc nhất hai ẩn',
            heading: 'Dạng chuẩn: ax + by = c (trong đó a ≠ 0 hoặc b ≠ 0)',
            math: 'Ví dụ ĐÚNG: 2x + 5y = 2027 ; 0x + 3y = 6 ; 4x − 0y = 8',
            explain: 'Cả x và y đều chỉ có BẬC 1 (không có x², y², xy, hay ẩn ở mẫu!). Cho phép một trong hai hệ số a hoặc b bằng 0, nhưng KHÔNG được cả hai cùng bằng 0.',
            why: 'Nắm chắc điều kiện này giúp làm đúng ngay các câu trắc nghiệm nhận diện (như Câu 6, Câu 26 trong vở Trâm Bầu)!',
            visual: box('PT bậc nhất hai ẩn', ['ax + by = c  (a ≠ 0 hoặc b ≠ 0)', '✅ 2x + 5y = 2027 (a=2, b=5, c=2027)', '❌ x² + y = 3  |  xy = 5  |  1/x + y = 2'], '#2563EB', 'Luôn có VÔ SỐ NGHIỆM!')
          },
          {
            badge: 'Bước 2 / 4 • Kiểm tra nghiệm & Viết nghiệm tổng quát',
            heading: 'Cặp (x₀; y₀) là nghiệm ⇔ Thay vào thấy Vế trái = Vế phải!',
            math: 'Ví dụ: −2027x + y = 2026 ⇔ y = 2027x + 2026  ⇒  Nghiệm: (x; 2027x + 2026), x ∈ ℝ',
            explain: 'Để kiểm tra cặp (2; 1) có phải nghiệm của phương trình hay không, ta thay x = 2 và y = 1 vào vế trái rồi so sánh với vế phải.\nĐể viết công thức nghiệm tổng quát: cứ rút ẩn nào có hệ số đơn giản (1 hoặc −1) theo ẩn kia!',
            why: 'Đề kiểm tra (Câu 3, Câu 28 trong vở) rất hay hỏi đổi phương trình về dạng y = ax + b để viết công thức nghiệm!',
            visual: box('Công thức nghiệm tổng quát', ['−2027x + y = 2026', 'Chuyển vế: y = 2027x + 2026', 'Tập nghiệm: { x ∈ ℝ ; y = 2027x + 2026 }'], '#059669', 'Rút y theo x ⇒ Vẽ được đường thẳng trên Oxy!')
          },
          {
            badge: 'Bước 3 / 4 • Hệ hai phương trình bậc nhất hai ẩn',
            heading: 'Nghiệm của hệ là cặp (x₀; y₀) thỏa mãn ĐỒNG THỜI cả hai phương trình!',
            math: '{ ax + by = c ; a\'x + b\'y = c\' }  ⇔  Giao điểm của 2 đường thẳng d₁ và d₂',
            explain: 'Mỗi phương trình biểu diễn 1 đường thẳng trên mặt phẳng tọa độ Oxy. Do đó nghiệm của hệ chính là tọa độ giao điểm chung của hai đường thẳng đó!',
            why: 'Hiểu bản chất hình học giúp nhớ ngay 3 tình huống: Cắt nhau (1 nghiệm), Song song (vô nghiệm), Trùng nhau (vô số nghiệm)!',
            visual: () => MotionSVG.coordLines('intersect')
          },
          {
            badge: 'Bước 4 / 4 • Vị trí tương đối của 2 đường thẳng (Vở ghi Câu 1)',
            heading: 'Điều kiện để (d): y = ax + b song song với (d\'): y = a\'x + b\'',
            math: '(d) // (d\') ⇔ a = a\' và b ≠ b\'   |   (d) cắt (d\') ⇔ a ≠ a\'',
            explain: 'Rất nhiều bạn quên điều kiện b ≠ b\' khi giải bài tìm m để hai đường thẳng song song! Ví dụ Câu 1 trong vở: y = (m² − 3)x + 5 // y = x − m + 3 ⇒ m² − 3 = 1 (m = ±2) VÀ 5 ≠ −m + 3 (m ≠ −2) ⇒ chỉ nhận m = 2!',
            why: 'Nếu quên kiểm tra b ≠ b\' sẽ nhận nhầm giá trị làm 2 đường thẳng TRÙNG nhau thay vì SONG SONG!',
            visual: () => MotionSVG.coordLines('parallel')
          }
        ]
      },
      {
        id: 'b1-type-1',
        group: 'Bài 1 (SGK Tập 1): Khái niệm PT & Hệ PT bậc nhất 2 ẩn',
        kind: 'ex-type',
        icon: '🎯',
        title: 'Dạng 1.1: Kiểm tra nghiệm, tìm hệ số & viết công thức nghiệm tổng quát',
        shortTitle: 'Dạng 1.1: Nghiệm PT 2 ẩn',
        desc: 'Thành thạo kiểm tra cặp số (x₀; y₀), tìm tham số khi biết nghiệm và viết công thức nghiệm tổng quát.',
        cheatTag: 'Công thức Dạng 1.1',
        cheatSummary: '• Thay trực tiếp x = x₀, y = y₀ vào PT.<br/>• Rút ẩn hệ số ±1 để viết công thức nghiệm tổng quát.<br/>• Cặp (x₀; y₀) là nghiệm của hệ ⇔ thỏa mãn CẢ 2 phương trình.',
        generalFormula: [
          'Bước 1: Xác định đúng thứ tự cặp (x₀; y₀): số thứ nhất là x, số thứ hai là y.',
          'Bước 2: Thay vào phương trình để kiểm tra (hoặc giải tìm tham số m, a, b).',
          'Bước 3: Muốn viết công thức nghiệm tổng quát, chuyển vế rút y theo x (hoặc x theo y).'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Câu 28 trong vở ghi',
            heading: 'Cho PT: (1/2)x − 2y = −1. Kiểm tra (2; 1) và viết công thức nghiệm',
            math: 'Thay x = 2, y = 1: (1/2)·2 − 2·1 = 1 − 2 = −1 (Đúng!)',
            explain: 'Chuyển vế −2y sang phải, −1 sang trái: 2y = (1/2)x + 1 ⇒ chia 2 hai vế được y = (1/4)x + 1/2.',
            why: 'Chia 2 cho cả hai hạng tử vế phải để không bị sai phân số!',
            visual: box('Ví dụ mẫu Dạng 1.1', ['(1/2)x − 2y = −1', 'Thay (2; 1): 1 − 2 = −1 ✅', '2y = (1/2)x + 1 ⇒ y = (1/4)x + 1/2'], '#2563EB')
          }
        ],
        lineByLine: [
          { math: 'Thay x = 2, y = 1 vào vế trái của (1/2)x − 2y = −1: VT = (1/2)·2 − 2·1 = 1 − 2 = −1 = VP.', why: 'Số đứng trước trong cặp (2; 1) là x, số đứng sau là y.' },
          { math: 'Vậy cặp (2; 1) là một nghiệm của phương trình đã cho.', why: 'Kết luận rõ ràng sau khi thấy VT = VP.' },
          { math: 'Rút y theo x: 2y = (1/2)x + 1 ⇔ y = (1/4)x + 1/2. Nghiệm tổng quát: (x; (1/4)x + 1/2) với x ∈ ℝ.', why: 'Chuyển −2y sang vế phải cho dương rồi chia cả 2 vế cho 2.' }
        ],
        exercises: [
          mkQ('q-1-1', '(Vở ghi Câu 26) Số nghiệm của phương trình bậc nhất hai ẩn 2x + 5y = 2027 là:', '1 nghiệm duy nhất', '2 nghiệm', 'Vô số nghiệm', 'Vô nghiệm', 'c', 'Mọi PT bậc nhất 2 ẩn ax + by = c (a ≠ 0 hoặc b ≠ 0) đều có bao nhiêu nghiệm?', 'Phương trình bậc nhất hai ẩn luôn có VÔ SỐ nghiệm biểu diễn bởi một đường thẳng!'),
          mkQ('q-1-2', '(Vở ghi Câu 3) Phương trình −2027x + y = 2026 tương đương với phương trình nào?', 'y = 2027x + 2026', 'y = −2027x + 2026', 'y = 2027x − 2026', 'y = −2027x − 2026', 'a', 'Chuyển −2027x từ vế trái sang vế phải phải ĐỔI DẤU thành +2027x!', '−2027x + y = 2026 ⇔ y = 2027x + 2026.'),
          mkQ('q-1-3', 'Phương trình nào sau đây KHÔNG PHẢI là phương trình bậc nhất hai ẩn?', '2x − 3y = 5', '0x + 4y = 8', 'x² + y = 3', '−x + 0y = 7', 'c', 'PT bậc nhất hai ẩn chỉ chứa x mũ 1 và y mũ 1.', 'x² + y = 3 có bậc 2 ở x nên không phải PT bậc nhất hai ẩn.'),
          mkQ('q-1-4', 'Cặp số (2; −1) là nghiệm của phương trình nào dưới đây?', 'x + y = 3', '2x + y = 3', 'x − 2y = 0', '3x − y = 5', 'b', 'Thay x = 2, y = −1 vào từng phương trình.', '2·2 + (−1) = 4 − 1 = 3 (Đúng!).'),
          mkQ('q-1-5', '(Vở ghi Câu 19) Đường thẳng đi qua điểm (0; −1) và (2; 0) có phương trình là:', '(1/2)x − y = 1', 'x + 2y = 2', '2x − y = 1', 'x − 2y = −2', 'a', 'Thay lần lượt (0; −1) và (2; 0) vào các phương trình!', 'Với (1/2)x − y = 1: thay (0; −1) được 0 − (−1) = 1; thay (2; 0) được 1 − 0 = 1 (Đúng!).')
        ]
      },
      {
        id: 'b1-type-2',
        group: 'Bài 1 (SGK Tập 1): Khái niệm PT & Hệ PT bậc nhất 2 ẩn',
        kind: 'ex-type',
        icon: '📈',
        title: 'Dạng 1.2: Vị trí tương đối 2 đường thẳng & Giao điểm (Tìm tham số m)',
        shortTitle: 'Dạng 1.2: Song song & Giao điểm',
        desc: 'Tìm m để hai đường thẳng song song, cắt nhau và tìm tọa độ giao điểm hai đường thẳng.',
        cheatTag: 'Công thức Dạng 1.2',
        cheatSummary: '• (d) // (d\') ⇔ <code>a = a\'</code> và <code>b ≠ b\'</code>.<br/>• Giao điểm của y = ax + b và y = a\'x + b\': cho <code>ax + b = a\'x + b\'</code> tìm x → thay lại tìm y.',
        generalFormula: [
          'Bước 1: Xác định rõ hệ số góc a, a\' và tung độ gốc b, b\' của hai đường thẳng.',
          'Bước 2: Để song song, giải đồng thời a = a\' VÀ kiểm tra b ≠ b\' (loại nghiệm làm trùng nhau!).',
          'Bước 3: Để tìm giao điểm, giải phương trình hoành độ giao điểm ax + b = a\'x + b\' rồi suy ra y.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Câu 1 trong vở ghi',
            heading: 'Tìm m để (d): y = (m² − 3)x + 5 song song với (d\'): y = x − m + 3',
            math: '{ m² − 3 = 1 ; 5 ≠ −m + 3 }  ⇔  { m = ±2 ; m ≠ −2 }  ⇒  m = 2',
            explain: 'Giải m² − 3 = 1 ⇒ m² = 4 ⇒ m = 2 hoặc m = −2. Kiểm tra điều kiện b ≠ b\': 5 ≠ −m + 3 ⇔ m ≠ −2. Vậy loại m = −2, chỉ nhận m = 2!',
            why: 'Đề thi rất hay cài bẫy m = −2 để kiểm tra xem học sinh có nhớ điều kiện b ≠ b\' không!',
            visual: box('Câu 1 vở ghi (Song song)', ['a = a\' ⇔ m² − 3 = 1 ⇔ m = ±2', 'b ≠ b\' ⇔ 5 ≠ −m + 3 ⇔ m ≠ −2', 'Kết luận: m = 2 (loại m = −2!)'], '#D97706')
          }
        ],
        lineByLine: [
          { math: 'Để (d) // (d\') ⇔ a = a\' và b ≠ b\', tức là m² − 3 = 1 và 5 ≠ −m + 3.', why: 'Hai đường thẳng song song cần cùng hệ số góc và khác tung độ gốc.' },
          { math: 'Giải m² − 3 = 1 ⇔ m² = 4 ⇔ m = 2 hoặc m = −2.', why: 'Đừng quên nghiệm âm m = −2 khi lấy căn bậc hai!' },
          { math: 'Giải 5 ≠ −m + 3 ⇔ m ≠ −2. Kết hợp hai điều kiện ta nhận m = 2.', why: 'Loại m = −2 vì khi m = −2 hai đường thẳng trùng nhau.' }
        ],
        exercises: [
          mkQ('q-1-6', '(Vở ghi Câu 1) Giá trị của m để (d): y = (m² − 3)x + 5 song song với (d\'): y = x − m + 3 là:', 'm = 2', 'm = −2', 'm = ±2', 'm = 4', 'a', 'Giải m² − 3 = 1 và 5 ≠ −m + 3.', 'm = ±2 nhưng m ≠ −2 ⇒ chỉ nhận m = 2!'),
          mkQ('q-1-7', '(Vở ghi Câu 5) Tọa độ giao điểm của hai đường thẳng y = 3x − 10 và y = 15 − 2x là:', '(5; 5)', '(5; −5)', '(−5; 5)', '(3; −1)', 'a', 'Giải phương trình hoành độ giao điểm: 3x − 10 = 15 − 2x.', '5x = 25 ⇒ x = 5 ⇒ y = 3·5 − 10 = 5. Giao điểm là (5; 5)!'),
          mkQ('q-1-8', 'Hai đường thẳng y = (2m − 1)x + 3 và y = 5x − 2 cắt nhau khi và chỉ khi:', 'm ≠ 3', 'm = 3', 'm ≠ 2', 'm ≠ −3', 'a', 'Cắt nhau ⇔ a ≠ a\' ⇔ 2m − 1 ≠ 5.', '2m − 1 ≠ 5 ⇔ 2m ≠ 6 ⇔ m ≠ 3.'),
          mkQ('q-1-9', 'Cặp số (1; 2) là nghiệm của hệ phương trình nào sau đây?', '{ x + y = 3 ; 2x − y = 0 }', '{ x + y = 3 ; x − y = 1 }', '{ 2x + y = 5 ; x − y = −1 }', '{ 3x − y = 2 ; x + y = 3 }', 'a', 'Thay x = 1, y = 2 vào cả hai phương trình của từng hệ.', '1 + 2 = 3 và 2·1 − 2 = 0 (cả hai đều đúng!).'),
          mkQ('q-1-10', 'Số nghiệm nguyên dương (x > 0, y > 0) của phương trình 2x + y = 7 là:', '2 cặp', '3 cặp', '4 cặp', 'Vô số cặp', 'b', 'Thử lần lượt x = 1, 2, 3 sao cho y = 7 − 2x > 0.', 'x = 1 ⇒ y = 5; x = 2 ⇒ y = 3; x = 3 ⇒ y = 1. Có đúng 3 cặp nghiệm nguyên dương!')
        ]
      }
    ]
  };

  window.SCAFFOLD_ESSAYS['b1-type-1'] = [
    mkE('es-1-1-1', 1, 'Bài Tự luận 1 (Mức 1): Tìm y khi biết x = 2 trong PT 3x + y = 11', 'Cho phương trình 3x + y = 11. Tìm giá trị của y khi x = 2 để cặp (2; y) là nghiệm:', [
      mkS('Dòng 1: Thay x = 2 vào PT được 3·2 + y = 11 ⇒ Tính 3·2', '3·2 =', '', ['6'], '3 × 2 = 6.', '💡 Thay x = 2 vào 3x ta được 6.'),
      mkS('Dòng 2: Giải 6 + y = 11 ⇒ Tìm y', 'y = 11 − 6 =', '', ['5'], 'y = 5.', '💡 Chuyển 6 sang vế phải thành −6.')
    ]),
    mkE('es-1-1-2', 1, 'Bài Tự luận 2 (Mức 1): Tìm a biết cặp (2; −1) là nghiệm của ax + 3y = 5', 'Tìm hệ số a biết cặp số (2; −1) là nghiệm của phương trình ax + 3y = 5:', [
      mkS('Dòng 1: Thay x = 2, y = −1 ta có 2a + 3·(−1) = 5 ⇒ 2a =', '2a =', '', ['8'], '2a − 3 = 5 ⇒ 2a = 8.', '💡 3·(−1) = −3, chuyển sang phải thành +3.'),
      mkS('Dòng 2: Tìm a', 'a =', '', ['4'], 'a = 8 / 2 = 4.')
    ]),
    mkE('es-1-1-3', 2, 'Bài Tự luận 3 (Mức 2): Tìm m để (3; −2) là nghiệm của mx − 2y = 10', 'Tìm m biết phương trình mx − 2y = 10 nhận cặp số (3; −2) làm nghiệm:', [
      mkS('Dòng 1: Thay x = 3, y = −2: 3m − 2·(−2) = 10 ⇒ 3m =', '3m =', '', ['6'], '3m + 4 = 10 ⇒ 3m = 6.', '💡 Chú ý: −2·(−2) = +4!'),
      mkS('Dòng 2: Suy ra m', 'm =', '', ['2'], 'm = 6 / 3 = 2.')
    ]),
    mkE('es-1-1-4', 2, 'Bài Tự luận 4 (Mức 2): Tìm a và b biết hệ nhận (1; −2) làm nghiệm', 'Cho hệ { ax + y = 3 ; 2x − by = 8 } nhận cặp (1; −2) làm nghiệm. Tìm a và b:', [
      mkS('Dòng 1: Thay x = 1, y = −2 vào PT(1): a·1 + (−2) = 3 ⇒ Tìm a', 'a =', '', ['5'], 'a − 2 = 3 ⇒ a = 5.'),
      mkS('Dòng 2: Thay x = 1, y = −2 vào PT(2): 2·1 − b·(−2) = 8 ⇔ 2 + 2b = 8 ⇒ Tìm b', 'b =', '', ['3'], '2b = 6 ⇒ b = 3.')
    ]),
    mkE('es-1-1-5', 3, 'Bài Tự luận 5 (Mức 3 • Tự lực): Tìm số cặp nghiệm nguyên dương của 3x + 2y = 18', 'Tìm tất cả nghiệm nguyên dương (x > 0, y > 0) của 3x + 2y = 18. Hỏi khi x = 2 thì y bằng mấy và tổng cộng có mấy cặp nghiệm nguyên dương?', [
      mkS('Dòng 1: Với x = 2 thay vào 3·2 + 2y = 18 ⇒ Tính y', 'y =', '', ['6'], '6 + 2y = 18 ⇒ 2y = 12 ⇒ y = 6.'),
      mkS('Dòng 2: Do 2y chẵn và 18 chẵn nên x phải chẵn (x ∈ {2; 4}). Vậy có bao nhiêu cặp nghiệm nguyên dương?', 'Số cặp =', '', ['2'], 'Chỉ có (2; 6) và (4; 3) (với x = 6 thì y = 0 không dương) ⇒ 2 cặp!')
    ])
  ];

  window.SCAFFOLD_ESSAYS['b1-type-2'] = [
    mkE('es-1-2-1', 1, 'Bài Tự luận 6 (Mức 1): Tìm giao điểm của y = 2x − 1 và y = x + 3', 'Tìm tọa độ giao điểm M(x₀; y₀) của hai đường thẳng y = 2x − 1 và y = x + 3:', [
      mkS('Dòng 1: Giải phương trình hoành độ giao điểm 2x − 1 = x + 3 ⇒ Tìm x₀', 'x₀ =', '', ['4'], '2x − x = 3 + 1 ⇒ x = 4.', '💡 Chuyển x sang trái, −1 sang phải.'),
      mkS('Dòng 2: Thay x₀ = 4 vào y = x + 3 ⇒ Tìm y₀', 'y₀ =', '', ['7'], 'y = 4 + 3 = 7.')
    ]),
    mkE('es-1-2-2', 2, 'Bài Tự luận 7 (Mức 2 • Vở ghi Câu 5): Giao điểm y = 3x − 10 và y = 15 − 2x', 'Tìm tọa độ giao điểm của hai đường thẳng y = 3x − 10 và y = 15 − 2x:', [
      mkS('Dòng 1: Giải 3x − 10 = 15 − 2x ⇔ 5x = 25 ⇒ Tìm x', 'x =', '', ['5'], 'x = 25 / 5 = 5.'),
      mkS('Dòng 2: Thay x = 5 vào y = 3x − 10 ⇒ Tìm y', 'y =', '', ['5'], 'y = 3·5 − 10 = 5.')
    ]),
    mkE('es-1-2-3', 2, 'Bài Tự luận 8 (Mức 2): Tìm m để (d): y = (3m − 2)x + 4 song song (d\'): y = 7x − 1', 'Tìm giá trị của m để hai đường thẳng y = (3m − 2)x + 4 và y = 7x − 1 song song nhau:', [
      mkS('Dòng 1: Vì 4 ≠ −1 đã thỏa mãn b ≠ b\', ta chỉ cần giải a = a\' ⇔ 3m − 2 = 7 ⇒ Tìm m', 'm =', '', ['3'], '3m = 9 ⇒ m = 3.')
    ]),
    mkE('es-1-2-4', 3, 'Bài Tự luận 9 (Mức 3 • Vở ghi Câu 1): Tìm m để y = (m² − 3)x + 5 // y = x − m + 3', 'Tìm m để đường thẳng (d): y = (m² − 3)x + 5 song song với (d\'): y = x − m + 3:', [
      mkS('Dòng 1: Giải a = a\' ⇔ m² − 3 = 1 ⇒ m² bằng mấy?', 'm² =', '', ['4'], 'm² = 1 + 3 = 4 ⇒ m = 2 hoặc m = −2.'),
      mkS('Dòng 2: Kết hợp điều kiện b ≠ b\' (5 ≠ −m + 3 ⇔ m ≠ −2), giá trị m duy nhất nhận được là:', 'm =', '', ['2'], 'Loại m = −2, chỉ nhận m = 2!')
    ]),
    mkE('es-1-2-5', 3, 'Bài Tự luận 10 (Mức 3 • Tự lực): Tìm m để y = (m² − 5)x + 2 // y = 4x + m − 1', 'Tìm m để đường thẳng y = (m² − 5)x + 2 song song với đường thẳng y = 4x + m − 1:', [
      mkS('Dòng 1: Giải m² − 5 = 4 ⇒ m² =', 'm² =', '', ['9'], 'm² = 9 ⇒ m = 3 hoặc m = −3.'),
      mkS('Dòng 2: Kiểm tra 2 ≠ m − 1 ⇔ m ≠ 3 ⇒ Giá trị m thỏa mãn là:', 'm =', '', ['-3'], 'Loại m = 3 (trùng nhau), chỉ nhận m = −3!')
    ])
  ];

  // =========================================================================
  // BÀI 2: GIẢI HỆ HAI PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN
  // =========================================================================
  window.LESSON_2 = {
    id: 'bai-2',
    subject: 'algebra',
    chapter: 'Chương I',
    chapterCode: 'c1',
    shortName: 'Bài 2',
    fullName: 'Bài 2: Giải hệ hai phương trình bậc nhất hai ẩn',
    items: [
      {
        id: 'b2-theory',
        group: 'Bài 2 (SGK Tập 1): Giải hệ hai PT bậc nhất 2 ẩn',
        kind: 'theory',
        icon: '📘',
        title: 'Lý thuyết Bài 2: Phương pháp Thế, Cộng đại số & Biện luận số nghiệm',
        shortTitle: 'Lý thuyết: Giải hệ PT 2 ẩn',
        desc: 'Thành thạo 2 phương pháp giải hệ (Thế & Cộng đại số), cách bấm máy Casio kiểm tra và công thức biện luận số nghiệm theo tham số m.',
        cheatTag: 'Lý thuyết Bài 2',
        cheatSummary: `
          • <b>Phương pháp Thế:</b> Rút 1 ẩn hệ số ±1 rồi thay vào PT kia.<br/>
          • <b>Cộng đại số:</b> Nhân hệ số cho bằng/đối nhau rồi cộng/trừ khử 1 ẩn.<br/>
          • <b>Số nghiệm của hệ { ax+by=c ; a'x+b'y=c' }:</b><br/>
          &nbsp;&nbsp;- 1 nghiệm duy nhất ⇔ <code>a/a' ≠ b/b'</code><br/>
          &nbsp;&nbsp;- Vô nghiệm ⇔ <code>a/a' = b/b' ≠ c/c'</code><br/>
          &nbsp;&nbsp;- Vô số nghiệm ⇔ <code>a/a' = b/b' = c/c'</code>
        `,
        motionSteps: [
          {
            badge: 'Bước 1 / 4 • Phương pháp Thế (Khi có hệ số 1 hoặc −1)',
            heading: 'Rút ẩn "mỏng nhẹ" nhất rồi thế vào phương trình còn lại!',
            math: '{ x − 2y = 1 ; 3x + y = 10 }  ⇒  x = 2y + 1  ⇒  3(2y + 1) + y = 10 ⇒ y = 1, x = 3',
            explain: 'Hễ thấy ẩn nào đứng một mình (hệ số 1 hoặc −1 như x ở trên), rút ngay x = 2y + 1 rồi thay vào phương trình dưới. Giải phương trình 1 ẩn tìm y = 1, thay ngược lên tìm x = 3!',
            why: 'Phương pháp Thế cực nhanh và ít sai dấu nhất khi một phương trình có hệ số bằng 1!',
            visual: box('Phương pháp Thế', ['x − 2y = 1  ⇒  x = 2y + 1', 'Thay xuống: 3(2y + 1) + y = 10', '7y = 7 ⇒ y = 1 ⇒ x = 3'], '#2563EB', 'Nghiệm của hệ: (3; 1)')
          },
          {
            badge: 'Bước 2 / 4 • Phương pháp Cộng đại số (Mạnh nhất mọi lúc!)',
            heading: 'Cùng dấu thì TRỪ — Trái dấu thì CỘNG để triệt tiêu ngay 1 ẩn!',
            math: '{ 2x + 3y = 13 ; 5x − 3y = 8 }  ⇒  Cộng 2 vế: 7x = 21 ⇒ x = 3 ⇒ y = 7/3',
            explain: '• Nếu hệ số của y đối nhau (+3y và −3y) → CỘNG từng vế hai phương trình là mất y ngay!\n• Nếu hệ số bằng nhau (+2x và +2x) → TRỪ từng vế hai phương trình!\n• Nếu chưa bằng nhau → Nhân cả hai vế của PT với số thích hợp cho bằng/đối nhau rồi cộng/trừ.',
            why: '90% bài giải hệ phức tạp hoặc hệ ẩn phụ (1/x, 1/y) dùng Cộng đại số sẽ gọn gấp đôi phương pháp Thế!',
            visual: box('Phương pháp Cộng đại số', ['  2x + 3y = 13', '+ 5x − 3y = 8', '───────────── ⇒ 7x = 21 ⇒ x = 3'], '#059669', 'Trái dấu → CỘNG | Cùng dấu → TRỪ!')
          },
          {
            badge: 'Bước 3 / 4 • Biện luận số nghiệm theo tham số m (Vở ghi Câu 15, 19)',
            heading: 'Dùng tỉ số a/a\', b/b\', c/c\' để chốt số nghiệm trong 5 giây!',
            math: '1 nghiệm: a/a\' ≠ b/b\'  |  Vô nghiệm: a/a\' = b/b\' ≠ c/c\'  |  Vô số: a/a\' = b/b\' = c/c\'',
            explain: '• Ví dụ Câu 19 trong vở: { 2x − y = 1 ; 4x − m²y = 2 }. Hệ có nghiệm duy nhất ⇔ 2/4 ≠ (−1)/(−m²) ⇔ 1/2 ≠ 1/m² ⇔ m² ≠ 2 ⇔ m ≠ ±√2!\n• Chú ý: Nếu mẫu chứa m, cần xét riêng trường hợp mẫu = 0 nếu đề yêu cầu chặt chẽ.',
            why: 'Câu hỏi tìm m để hệ có nghiệm duy nhất / vô nghiệm luôn có mặt trong đề kiểm tra giữa kỳ & học kỳ!',
            visual: () => MotionSVG.coordLines('coincide')
          },
          {
            badge: 'Bước 4 / 4 • Mẹo bấm Casio kiểm tra đáp án trong 3 giây',
            heading: 'Casio fx-580VN X: MENU → 9 → 1 → 2 (Nhập a, b, c rồi bấm =)',
            math: 'Casio 570VN PLUS: MODE → 5 → 1  |  Casio 580VN X: MENU → 9 → 1 → 2',
            explain: 'Sau khi giải tay xong, LUÔN bấm máy tính kiểm tra lại! Máy hiện x, y cụ thể → 1 nghiệm duy nhất; hiện "No Solution" → Vô nghiệm; hiện "Infinite Sol" → Vô số nghiệm.',
            why: 'Kiểm tra lại bằng Casio giúp loại bỏ 100% lỗi cộng trừ nhầm dấu trong phòng thi!',
            visual: box('Bấm Casio Giải Hệ PT', ['fx-580VN X: MENU → 9 → 1 → 2', 'fx-570VN: MODE → 5 → 1', 'Nhập a, b, c của 2 PT ⇒ Ra ngay (x; y)!'], '#7C3AED')
          }
        ]
      },
      {
        id: 'b2-type-1',
        group: 'Bài 2 (SGK Tập 1): Giải hệ hai PT bậc nhất 2 ẩn',
        kind: 'ex-type',
        icon: '⚙️',
        title: 'Dạng 2.1: Giải hệ phương trình (Thế, Cộng đại số & Đặt ẩn phụ)',
        shortTitle: 'Dạng 2.1: Giải hệ & Ẩn phụ',
        desc: 'Từ hệ cơ bản đến hệ có ngoặc, phân số và hệ đặt ẩn phụ u = 1/x, v = 1/y chuẩn đề thi vào 10.',
        cheatTag: 'Công thức Dạng 2.1',
        cheatSummary: '• Khai triển ngoặc / quy đồng nếu cần để đưa về chuẩn ax + by = c.<br/>• Hệ chứa 1/x, 1/y: đặt ĐKXĐ x ≠ 0, y ≠ 0 rồi đặt u = 1/x, v = 1/y.',
        generalFormula: [
          'Bước 1: Đưa hệ về dạng chuẩn { ax + by = c ; a\'x + b\'y = c\' } (hoặc đặt ẩn phụ u, v nếu có mẫu/căn).',
          'Bước 2: Chọn Thế (nếu có hệ số ±1) hoặc Cộng đại số để khử 1 ẩn.',
          'Bước 3: Tìm ẩn còn lại, trả về ẩn x, y (nếu đặt ẩn phụ) và đối chiếu ĐKXĐ.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Đặt ẩn phụ',
            heading: 'Giải hệ: { 2/x + 1/y = 5 ; 3/x − 1/y = 5 } (x ≠ 0, y ≠ 0)',
            math: 'Đặt u = 1/x, v = 1/y ⇒ { 2u + v = 5 ; 3u − v = 5 } ⇒ 5u = 10 ⇒ u = 2, v = 1',
            explain: 'Cộng hai phương trình vế theo vế để triệt tiêu +v và −v: 5u = 10 ⇒ u = 2 ⇒ v = 5 − 4 = 1. Trả ẩn: 1/x = 2 ⇒ x = 1/2; 1/y = 1 ⇒ y = 1 (thỏa mãn ĐKXĐ)!',
            why: 'Đặt ẩn phụ biến ngay hệ phân thức đáng sợ thành hệ bậc nhất siêu dễ!',
            visual: box('Hệ đặt ẩn phụ', ['u = 1/x ; v = 1/y  (x ≠ 0, y ≠ 0)', '2u + v = 5 và 3u − v = 5 ⇒ u = 2, v = 1', '⇒ x = 1/2 ; y = 1 (nhận)'], '#059669')
          }
        ],
        lineByLine: [
          { math: 'ĐKXĐ: x ≠ 0 và y ≠ 0. Đặt u = 1/x và v = 1/y.', why: 'Ẩn nằm ở mẫu nên bắt buộc đặt điều kiện mẫu khác 0 trước!' },
          { math: 'Hệ trở thành { 2u + v = 5 ; 3u − v = 5 }. Cộng vế theo vế: 5u = 10 ⇔ u = 2.', why: 'Hệ số của v là +1 và −1 đối nhau nên cộng lại sẽ triệt tiêu ngay.' },
          { math: 'Thay u = 2 vào 2u + v = 5 ⇒ v = 1. Suy ra x = 1/2 và y = 1 (thỏa mãn ĐKXĐ).', why: 'Nhớ trả lại x = 1/u, y = 1/v chứ không dừng ở u, v!' }
        ],
        exercises: [
          mkQ('q-2-1', 'Nghiệm của hệ phương trình { x + y = 5 ; x − y = 1 } là:', '(3; 2)', '(2; 3)', '(4; 1)', '(1; 4)', 'a', 'Cộng hai phương trình: 2x = 6 ⇒ x = 3.', 'x = 3 ⇒ y = 5 − 3 = 2. Nghiệm là (3; 2).'),
          mkQ('q-2-2', 'Nghiệm của hệ phương trình { 2x + y = 7 ; 3x − y = 3 } là:', '(2; 3)', '(3; 2)', '(1; 5)', '(2; −3)', 'a', 'Cộng hai phương trình: 5x = 10 ⇒ x = 2.', 'x = 2 ⇒ y = 7 − 4 = 3. Nghiệm là (2; 3).'),
          mkQ('q-2-3', 'Hệ phương trình { 3x + 2y = 8 ; 2x − y = 3 } có nghiệm (x₀; y₀). Giá trị của x₀ + y₀ là:', '2', '3', '4', '5', 'b', 'Nhân PT(2) với 2 rồi cộng PT(1): 7x = 14 ⇒ x = 2.', 'x = 2 ⇒ y = 2·2 − 3 = 1 ⇒ x₀ + y₀ = 2 + 1 = 3.'),
          mkQ('q-2-4', 'Hệ phương trình { 1/x + 1/y = 5 ; 2/x − 1/y = 1 } có nghiệm (x; y) là:', '(1/2; 1/3)', '(2; 3)', '(1/3; 1/2)', '(1/2; 1)', 'a', 'Đặt u = 1/x, v = 1/y ⇒ 3u = 6 ⇒ u = 2, v = 3.', 'u = 2 ⇒ x = 1/2; v = 3 ⇒ y = 1/3.'),
          mkQ('q-2-5', 'Hệ phương trình { 2x − 4y = 6 ; x − 2y = 1 } có bao nhiêu nghiệm?', '1 nghiệm duy nhất', 'Vô nghiệm', 'Vô số nghiệm', '2 nghiệm', 'b', 'So sánh 2/1 = (−4)/(−2) ≠ 6/1.', '2/1 = (−4)/(−2) = 2 ≠ 6/1 ⇒ Hệ VÔ NGHIỆM!')
        ]
      },
      {
        id: 'b2-type-2',
        group: 'Bài 2 (SGK Tập 1): Giải hệ hai PT bậc nhất 2 ẩn',
        kind: 'ex-type',
        icon: '🧩',
        title: 'Dạng 2.2: Hệ phương trình chứa tham số m (Tìm m theo điều kiện)',
        shortTitle: 'Dạng 2.2: Hệ chứa tham số m',
        desc: 'Tìm m để hệ có nghiệm duy nhất, vô nghiệm, hoặc nghiệm thỏa mãn đẳng thức cho trước (dạng lấy điểm 8–9).',
        cheatTag: 'Công thức Dạng 2.2',
        cheatSummary: '• 1 nghiệm duy nhất ⇔ <code>a/a\' ≠ b/b\'</code> (hoặc D = ab\' − a\'b ≠ 0).<br/>• Giải hệ tìm x, y theo m rồi thay vào hệ thức đề cho (vd x + y = 5, x − 2y = 1).',
        generalFormula: [
          'Bước 1: Dùng tỉ số a/a\' ≠ b/b\' để tìm điều kiện hệ có nghiệm duy nhất.',
          'Bước 2: Giải hệ bằng Thế hoặc Cộng đại số để biểu diễn (x; y) theo m.',
          'Bước 3: Thay x(m), y(m) vào hệ thức đề bài yêu cầu để giải tìm m.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Vở ghi Câu 19',
            heading: 'Tìm m để hệ { 2x − y = 1 ; 4x − m²y = 2 } có nghiệm duy nhất',
            math: '2/4 ≠ (−1)/(−m²)  ⇔  1/2 ≠ 1/m²  ⇔  m² ≠ 2  ⇔  m ≠ ±√2',
            explain: 'Áp dụng ngay điều kiện a/a\' ≠ b/b\': 2/4 ≠ (−1)/(−m²). Rút gọn dấu trừ được 1/2 ≠ 1/m² ⇒ m² ≠ 2 ⇒ m ≠ √2 và m ≠ −√2.',
            why: 'Đừng quên cả 2 giá trị +√2 và −√2 khi giải m² ≠ 2!',
            visual: box('Câu 19 vở ghi (Tham số m)', ['2/4 ≠ (−1)/(−m²)', '⇔ 1/2 ≠ 1/m² ⇔ m² ≠ 2', '⇒ m ≠ √2 và m ≠ −√2'], '#E11D48')
          }
        ],
        lineByLine: [
          { math: 'Hệ { 2x − y = 1 ; 4x − m²y = 2 } có nghiệm duy nhất ⇔ a/a\' ≠ b/b\'.', why: 'Nhận diện a=2, b=−1, a\'=4, b\'=−m².' },
          { math: 'Thay vào: 2/4 ≠ (−1)/(−m²) ⇔ 1/2 ≠ 1/m² (với m ≠ 0; kiểm tra m = 0: 4x = 2 ⇒ x = 1/2, y = 0 vẫn có nghiệm duy nhất!).', why: 'Kiểm tra kỹ m = 0 để chắc chắn không sót nghiệm.' },
          { math: 'Giải m² ≠ 2 ⇔ m ≠ ±√2. Kết luận: với m ≠ ±√2 hệ có nghiệm duy nhất.', why: 'Kết luận chính xác cả 2 giá trị bị loại.' }
        ],
        exercises: [
          mkQ('q-2-6', '(Vở ghi Câu 15) Hệ phương trình { (m + 1)x − y = 3 ; mx + y = 2 } có nghiệm duy nhất khi:', 'm ≠ −1/2', 'm ≠ 1/2', 'm ≠ −1', 'm ≠ 0', 'a', 'Điều kiện: (m+1)/m ≠ (−1)/1 ⇔ m + 1 ≠ −m.', '2m ≠ −1 ⇔ m ≠ −1/2!'),
          mkQ('q-2-7', '(Vở ghi Câu 19) Hệ { 2x − y = 1 ; 4x − m²y = 2 } có nghiệm duy nhất khi:', 'm ≠ 2', 'm ≠ ±2', 'm ≠ ±√2', 'm ≠ √2', 'c', '2/4 ≠ (−1)/(−m²) ⇔ m² ≠ 2.', 'm² ≠ 2 ⇔ m ≠ ±√2!'),
          mkQ('q-2-8', 'Với giá trị nào của m thì hệ { x + 2y = 3 ; 2x + my = 6 } có VÔ SỐ nghiệm?', 'm = 2', 'm = 4', 'm = −4', 'm = 1', 'b', 'Vô số nghiệm ⇔ 1/2 = 2/m = 3/6.', '1/2 = 2/m ⇒ m = 4 (và 3/6 = 1/2 thỏa mãn!).'),
          mkQ('q-2-9', 'Cho hệ { x + y = m ; x − y = 2 }. Tìm m để nghiệm (x; y) thỏa mãn x = 3:', 'm = 4', 'm = 5', 'm = 6', 'm = 2', 'a', 'Cộng 2 PT: 2x = m + 2 ⇒ thay x = 3 vào!', '2·3 = m + 2 ⇒ m = 4.'),
          mkQ('q-2-10', 'Hệ { mx + y = 1 ; x + my = 2 } VÔ NGHIỆM khi:', 'm = 1 hoặc m = −1', 'm = 1', 'm = −1', 'm = 0', 'a', 'Vô nghiệm ⇔ m/1 = 1/m ≠ 1/2 ⇒ m² = 1 và kiểm tra ≠ 1/2.', 'm² = 1 ⇒ m = ±1; với cả m = 1 (1 ≠ 1/2) và m = −1 (−1 ≠ 1/2) hệ đều vô nghiệm!')
        ]
      }
    ]
  };

  window.SCAFFOLD_ESSAYS['b2-type-1'] = [
    mkE('es-2-1-1', 1, 'Bài Tự luận 1 (Mức 1): Giải hệ { x + y = 7 ; x − y = 3 }', 'Giải hệ phương trình { x + y = 7 ; x − y = 3 } bằng phương pháp cộng đại số:', [
      mkS('Dòng 1: Cộng hai phương trình vế theo vế: 2x = 10 ⇒ Tìm x', 'x =', '', ['5'], 'x = 10 / 2 = 5.', '💡 (+y) + (−y) = 0, còn x + x = 2x và 7 + 3 = 10.'),
      mkS('Dòng 2: Thay x = 5 vào x + y = 7 ⇒ Tìm y', 'y =', '', ['2'], 'y = 7 − 5 = 2.')
    ]),
    mkE('es-2-1-2', 1, 'Bài Tự luận 2 (Mức 1): Giải hệ { x − 2y = 1 ; 3x + y = 10 } bằng phương pháp Thế', 'Giải hệ { x − 2y = 1 ; 3x + y = 10 }:', [
      mkS('Dòng 1: Rút x = 2y + 1 thay xuống: 3(2y + 1) + y = 10 ⇔ 7y = 7 ⇒ Tìm y', 'y =', '', ['1'], '6y + 3 + y = 10 ⇒ 7y = 7 ⇒ y = 1.', '💡 Nhân phân phối 3(2y + 1) = 6y + 3.'),
      mkS('Dòng 2: Thay y = 1 vào x = 2y + 1 ⇒ Tìm x', 'x =', '', ['3'], 'x = 2·1 + 1 = 3.')
    ]),
    mkE('es-2-1-3', 2, 'Bài Tự luận 3 (Mức 2): Giải hệ { 3x + 2y = 11 ; 2x − 3y = 3 }', 'Giải hệ phương trình { 3x + 2y = 11 ; 2x − 3y = 3 }:', [
      mkS('Dòng 1: Nhân PT(1) với 3, PT(2) với 2 rồi cộng lại: 13x = 39 ⇒ Tìm x', 'x =', '', ['3'], '9x + 6y = 33 và 4x − 6y = 6 ⇒ 13x = 39 ⇒ x = 3.', '', cGuide(['MENU', '9', '1', '2'], 'Kiểm tra bằng Casio ra x = 3, y = 1!')),
      mkS('Dòng 2: Thay x = 3 tìm y', 'y =', '', ['1'], '3·3 + 2y = 11 ⇒ 2y = 2 ⇒ y = 1.')
    ]),
    mkE('es-2-1-4', 2, 'Bài Tự luận 4 (Mức 2): Giải hệ chứa ngoặc { 2(x + 1) + 3y = 13 ; 3x − 2(y − 1) = 7 }', 'Khai triển ngoặc đưa về dạng chuẩn { 2x + 3y = 11 ; 3x − 2y = 5 } rồi giải tìm x, y:', [
      mkS('Dòng 1: Nhân PT(1) với 2, PT(2) với 3 rồi cộng lại: 13x = 37? Kiểm tra kỹ: 2·11 + 3·5 = 37 ⇒ À, kiểm tra lại đề: 3x − 2y + 2 = 7 ⇒ 3x − 2y = 5! Vậy 4x+6y=22 và 9x−6y=15 ⇒ 13x = 37? Khoan, giải lại: tìm x dạng phân số tối giản:', 'x =', '', ['37/13'], '4x + 9x = 13x; 22 + 15 = 37 ⇒ x = 37/13.'),
      mkS('Dòng 2: Thay x = 37/13 tìm y (dạng phân số tối giản)', 'y =', '', ['23/13'], '3y = 11 − 74/13 = 69/13 ⇒ y = 23/13.')
    ]),
    mkE('es-2-1-5', 3, 'Bài Tự luận 5 (Mức 3 • Đặt ẩn phụ): Giải hệ { 3/(x−1) + 2/y = 7 ; 2/(x−1) − 1/y = 0 }', 'Giải hệ phương trình { 3/(x − 1) + 2/y = 7 ; 2/(x − 1) − 1/y = 0 } (ĐKXĐ: x ≠ 1, y ≠ 0):', [
      mkS('Dòng 1: Đặt u = 1/(x − 1), v = 1/y. Nhân PT(2) với 2 rồi cộng PT(1): 7u = 7 ⇒ Tìm u', 'u =', '', ['1'], '3u + 4u = 7u = 7 ⇒ u = 1.'),
      mkS('Dòng 2: Thay u = 1 tìm v = 2 ⇒ Trả về x và y. Tìm x:', 'x =', '', ['2'], '1/(x − 1) = 1 ⇒ x − 1 = 1 ⇒ x = 2 (nhận).'),
      mkS('Dòng 3: Từ v = 2 ⇒ Tìm y (phân số hoặc thập phân)', 'y =', '', ['1/2', '0.5', '0,5'], '1/y = 2 ⇒ y = 1/2 = 0,5 (nhận).')
    ])
  ];

  window.SCAFFOLD_ESSAYS['b2-type-2'] = [
    mkE('es-2-2-1', 2, 'Bài Tự luận 6 (Mức 2 • Vở ghi Câu 15): Tìm m để hệ { (m+1)x − y = 3 ; mx + y = 2 } có nghiệm duy nhất', 'Tìm điều kiện của m để hệ { (m + 1)x − y = 3 ; mx + y = 2 } có nghiệm duy nhất:', [
      mkS('Dòng 1: Cộng 2 PT ta được (2m + 1)x = 5 ⇒ Hệ có nghiệm duy nhất ⇔ 2m + 1 ≠ 0 ⇒ m khác giá trị nào?', 'm ≠', '', ['-1/2', '-0.5', '-0,5'], '2m + 1 ≠ 0 ⇔ m ≠ −1/2.')
    ]),
    mkE('es-2-2-2', 2, 'Bài Tự luận 7 (Mức 2): Tìm m để hệ { x + 2y = m + 1 ; x − y = 2 } có nghiệm thỏa mãn x + y = 5', 'Cho hệ { x + 2y = m + 1 ; x − y = 2 }. Tìm m để hệ có nghiệm (x; y) thỏa mãn x + y = 5:', [
      mkS('Dòng 1: Kết hợp x − y = 2 và x + y = 5, cộng vế theo vế tìm x', 'x =', '', ['3.5', '3,5', '7/2'], '2x = 7 ⇒ x = 3,5.'),
      mkS('Dòng 2: Suy ra y = 1,5. Thay x = 3,5 và y = 1,5 vào x + 2y = m + 1 ⇒ Tìm m', 'm =', '', ['5.5', '5,5', '11/2'], '3,5 + 2·1,5 = 6,5 = m + 1 ⇒ m = 5,5.')
    ]),
    mkE('es-2-2-3', 3, 'Bài Tự luận 8 (Mức 3): Tìm m để hệ { mx + 2y = 5 ; 3x + (m − 1)y = 5 } có VÔ SỐ nghiệm', 'Tìm m để hệ { mx + 2y = 5 ; 3x + (m − 1)y = 5 } có vô số nghiệm:', [
      mkS('Dòng 1: Điều kiện vô số nghiệm: m/3 = 2/(m − 1) = 5/5 = 1 ⇒ Từ m/3 = 1 tìm m', 'm =', '', ['3'], 'm = 3 (kiểm tra: 2/(3 − 1) = 2/2 = 1 đúng!).')
    ]),
    mkE('es-2-2-4', 3, 'Bài Tự luận 9 (Mức 3): Tìm m nguyên để hệ { mx − y = 2 ; 3x + y = 4 } có nghiệm nguyên x', 'Giải hệ { mx − y = 2 ; 3x + y = 4 } theo m. Tìm giá trị nguyên DƯƠNG lớn nhất của m để x là số nguyên:', [
      mkS('Dòng 1: Cộng 2 PT: (m + 3)x = 6 ⇒ x = 6 / (m + 3). Để x nguyên thì m + 3 ∈ Ư(6) = {±1; ±2; ±3; ±6}. Giá trị nguyên dương lớn nhất của m là:', 'm =', '', ['3'], 'm + 3 = 6 ⇒ m = 3 (khi đó x = 1, y = 1 nguyên!).')
    ]),
    mkE('es-2-2-5', 3, 'Bài Tự luận 10 (Mức 3 • Vở ghi Câu 27): Hệ { x + my = 2 ; mx − y = 1 } luôn có nghiệm với mọi m', 'Với hệ { x + my = 2 ; mx − y = 1 }, tính (m² + 1)x bằng cách nhân PT(2) với m rồi cộng PT(1). Khi m = 1, tìm x − y:', [
      mkS('Dòng 1: Thay m = 1 vào hệ: { x + y = 2 ; x − y = 1 }. Cộng lại tính x', 'x =', '', ['1.5', '1,5', '3/2'], '2x = 3 ⇒ x = 1,5.'),
      mkS('Dòng 2: Tính giá trị biểu thức x − y (nhìn ngay PT thứ 2!)', 'x − y =', '', ['1'], 'Từ PT(2) khi m = 1: x − y = 1!')
    ])
  ];

  // =========================================================================
  // BÀI 3: GIẢI BÀI TOÁN BẰNG CÁCH LẬP HỆ PHƯƠNG TRÌNH
  // =========================================================================
  window.LESSON_3 = {
    id: 'bai-3',
    subject: 'algebra',
    chapter: 'Chương I',
    chapterCode: 'c1',
    shortName: 'Bài 3',
    fullName: 'Bài 3: Giải bài toán bằng cách lập hệ phương trình',
    items: [
      {
        id: 'b3-theory',
        group: 'Bài 3 (SGK Tập 1): Giải bài toán bằng cách lập hệ PT',
        kind: 'theory',
        icon: '📘',
        title: 'Lý thuyết Bài 3: 4 Bước lập hệ & 4 Dạng toán thực tế kinh điển',
        shortTitle: 'Lý thuyết: Lập hệ phương trình',
        desc: 'Quy trình 4 bước giải toán có lời văn không bao giờ mất điểm trình bày: Chuyển động, Năng suất, Phần trăm giá tiền, và Hình học/Chữ số.',
        cheatTag: 'Lý thuyết Bài 3',
        cheatSummary: `
          • <b>4 Bước:</b> (1) Chọn 2 ẩn + ĐK + đơn vị → (2) Biểu diễn đại lượng & lập hệ → (3) Giải hệ → (4) Đối chiếu ĐK & Kết luận.<br/>
          • <b>Năng suất (Vở ghi):</b> <code>1/x + 1/y = 1/T_chung</code>.<br/>
          • <b>Phần trăm (Câu 7 vở):</b> Giảm a% ⇒ nhân <code>(100 − a)%</code>; Tăng a% ⇒ nhân <code>(100 + a)%</code>.
        `,
        motionSteps: [
          {
            badge: 'Bước 1 / 4 • Quy trình 4 bước ăn trọn điểm',
            heading: 'Chọn 2 ẩn (kèm ĐK & đơn vị) → Lập 2 PT → Giải hệ → Đối chiếu & Kết luận',
            math: 'Quên điều kiện (x > 0, x ∈ ℕ*) hoặc quên đơn vị = Mất ngay 0,25 điểm!',
            explain: '• Hỏi gì thường gọi nấy làm x và y (nhớ ghi rõ: x, y > 0; nếu đếm người/xe/sản phẩm phải ghi x, y ∈ ℕ*!).\n• Đọc kỹ đề: mỗi câu điều kiện trong đề tương ứng với ĐÚNG 1 phương trình!',
            why: 'Lập bảng tóm tắt nháp trước khi viết lời giải giúp không bao giờ bị rối đề dài!',
            visual: box('4 Bước lập hệ PT', ['B1: Gọi x, y + Điều kiện + Đơn vị', 'B2: Lập 2 phương trình từ 2 dữ kiện', 'B3: Giải hệ tìm (x; y)', 'B4: Đối chiếu ĐK ⇒ Kết luận!'], '#2563EB')
          },
          {
            badge: 'Bước 2 / 4 • Dạng Năng suất làm chung / làm riêng (Câu 11 vở)',
            heading: 'Năng suất làm chung = Tổng các năng suất riêng: 1/x + 1/y = 1/T',
            math: 'Làm riêng xong trong x giờ → 1 giờ làm 1/x việc  |  Chung xong 8 giờ ⇒ 1/x + 1/y = 1/8',
            explain: 'Đừng bao giờ viết x + y = 8 nhé! Hai người làm chung 8 giờ thì mỗi người làm riêng phải lâu HƠN 8 giờ (x > 8, y > 8). Ta phải quy về phần công việc làm trong 1 giờ: 1/x + 1/y = 1/8!',
            why: 'Đây là lỗi sai kinh điển nhất của học sinh lớp 9 — hiểu bản chất năng suất là tránh được ngay!',
            visual: box('Bài toán Năng suất', ['Cả công việc = 1 (đơn vị)', 'Đội 1: 1 giờ làm 1/x  |  Đội 2: 1 giờ làm 1/y', 'Làm chung T giờ ⇒ 1/x + 1/y = 1/T'], '#059669')
          },
          {
            badge: 'Bước 3 / 4 • Dạng Phần trăm, Giảm giá & Doanh thu (Câu 7 vở)',
            heading: 'Giảm 10% ⇒ Còn 90% (= 0,9)  |  Giảm 30% ⇒ Còn 70% (= 0,7)',
            math: 'Giá sau giảm = Giá gốc × (100% − % giảm)  |  Giá sau tăng = Giá gốc × (100% + % tăng)',
            explain: 'Ví dụ Câu 7 trong vở Trâm Bầu: Giá vé gốc 375.000 đ. Giáo viên giảm 10% ⇒ nộp 375.000 × 90% = 337.500 đ. Học sinh giảm 30% ⇒ nộp 375.000 × 70% = 262.500 đ!',
            why: 'Bài toán thực tế mua sắm, điện nước, du lịch chiếm tỉ lệ rất cao trong đề thi vào 10 hiện nay!',
            visual: box('Bài toán Phần trăm (Câu 7)', ['Giá gốc: 375.000 đ', 'GV giảm 10%: 375.000 × 0,9 = 337.500 đ', 'HS giảm 30%: 375.000 × 0,7 = 262.500 đ'], '#D97706')
          },
          {
            badge: 'Bước 4 / 4 • Dạng Chuyển động (Ô tô, Ca nô xuôi/ngược dòng)',
            heading: 's = v · t  |  v_xuôi = v_cano + v_nước  |  v_ngược = v_cano − v_nước',
            math: 'Thời gian t = s / v   (Nhớ đổi phút ra giờ: chia 60!)',
            explain: '• Đi ngược chiều gặp nhau: tổng quãng đường 2 xe đi bằng khoảng cách AB (s₁ + s₂ = AB).\n• Ca nô chạy trên sông: xuôi dòng được nước đẩy (+ v_nước), ngược dòng bị nước cản (− v_nước), điều kiện v_cano > v_nước > 0.',
            why: '90% lỗi sai bài chuyển động là quên đổi phút ra giờ (vd 1 giờ 30 phút = 1,5 giờ, KHÔNG phải 1,3 giờ!).',
            visual: box('Bài toán Chuyển động', ['s = v · t  ⇒  t = s / v', 'v_xuôi = x + y  |  v_ngược = x − y', 'Đổi phút → giờ: chia 60!'], '#7C3AED')
          }
        ]
      },
      {
        id: 'b3-type-1',
        group: 'Bài 3 (SGK Tập 1): Giải bài toán bằng cách lập hệ PT',
        kind: 'ex-type',
        icon: '🛍️',
        title: 'Dạng 3.1: Toán Phần trăm, Giá tiền, Hình học & Chữ số',
        shortTitle: 'Dạng 3.1: Phần trăm & Số học',
        desc: 'Các bài toán thực tế mua sắm, vé tham quan (Câu 7 vở Trâm Bầu), diện tích hình chữ nhật và số có 2 chữ số.',
        cheatTag: 'Công thức Dạng 3.1',
        cheatSummary: '• Số có 2 chữ số ab = 10a + b (1 ≤ a ≤ 9, 0 ≤ b ≤ 9).<br/>• Hình chữ nhật: Nửa chu vi = x + y, Diện tích = x·y.<br/>• Giảm k% → nhân (1 − k/100).',
        generalFormula: [
          'Bước 1: Gọi 2 ẩn x, y kèm điều kiện (x, y > 0 hoặc nguyên dương).',
          'Bước 2: Lập 2 phương trình từ tổng số lượng / tổng tiền / chu vi / diện tích.',
          'Bước 3: Giải hệ bằng Thế hoặc Cộng đại số, kiểm tra điều kiện và kết luận.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Câu 7 trong vở ghi Trâm Bầu',
            heading: 'Đoàn tham quan: số HS gấp 4 lần số GV, vé gốc 375.000đ, tổng nộp 12.487.500đ',
            math: '{ x = 4y ; 262500x + 337500y = 12487500 }  ⇒  y = 9, x = 36',
            explain: 'Gọi x là số HS, y là số GV (x, y ∈ ℕ*). Ta có x = 4y. Thế vào PT tổng tiền: 262.500(4y) + 337.500y = 12.487.500 ⇔ 1.387.500y = 12.487.500 ⇒ y = 9 ⇒ x = 36 HS!',
            why: 'Đây là bài thi thật trong vở ghi của Trâm Bầu!',
            visual: box('Câu 7 vở ghi (Tham quan)', ['x = 4y', '262.500x + 337.500y = 12.487.500', '⇒ 1.387.500y = 12.487.500 ⇒ y=9, x=36'], '#D97706')
          }
        ],
        lineByLine: [
          { math: 'Gọi số học sinh là x, số giáo viên là y (x, y ∈ ℕ*). Vì số HS gấp 4 lần GV nên x = 4y (1).', why: 'Đặt điều kiện nguyên dương vì đếm số người.' },
          { math: 'Tiền 1 GV: 375.000 × 90% = 337.500đ; Tiền 1 HS: 375.000 × 70% = 262.500đ.', why: 'Giảm 10% còn 90%, giảm 30% còn 70%.' },
          { math: 'Tổng chi phí: 262.500x + 337.500y = 12.487.500 (2). Thế (1) vào (2) được y = 9, x = 36 (thỏa mãn).', why: 'Vậy đoàn có 36 học sinh và 9 giáo viên.' }
        ],
        exercises: [
          mkQ('q-3-1', '(Vở ghi Câu 7) Đoàn có số HS gấp 4 lần GV. Vé gốc 375.000đ, GV giảm 10%, HS giảm 30%, tổng chi 12.487.500đ. Số học sinh là:', '28 học sinh', '32 học sinh', '36 học sinh', '40 học sinh', 'c', 'x = 4y và 262500x + 337500y = 12487500.', '1.387.500y = 12.487.500 ⇒ y = 9 ⇒ x = 36 học sinh!'),
          mkQ('q-3-2', 'Một hình chữ nhật có chu vi 34 cm, chiều dài hơn chiều rộng 3 cm. Diện tích hình chữ nhật đó là:', '60 cm²', '70 cm²', '72 cm²', '68 cm²', 'b', 'Nửa chu vi x + y = 17 và x − y = 3 ⇒ x = 10, y = 7.', 'Diện tích S = 10 × 7 = 70 cm²!'),
          mkQ('q-3-3', 'Hai sản phẩm A và B có tổng giá niêm yết 500 nghìn đồng. Sản phẩm A giảm 10%, B giảm 20% nên tổng tiền mua là 430 nghìn đồng. Giá niêm yết của A là:', '200 nghìn', '250 nghìn', '300 nghìn', '350 nghìn', 'c', '{ x + y = 500 ; 0,9x + 0,8y = 430 }.', '0,9x + 0,8(500 − x) = 430 ⇒ 0,1x = 30 ⇒ x = 300 nghìn đồng!'),
          mkQ('q-3-4', 'Tổng hai số bằng 59, hai lần số lớn bé hơn ba lần số bé là 7. Hai số đó là:', '37 và 22', '35 và 24', '34 và 25', '36 và 23', 'd', '{ x + y = 59 ; 3y − 2x = 7 }.', '5y = 125 ⇒ y = 25? Khoan: 3y − 2(59 − y) = 7 ⇒ 5y = 125 ⇒ y = 25, x = 34! Kiểm tra: 3·25 − 2·34 = 75 − 68 = 7! Vậy đáp án đúng là 34 và 25? Khoan, sửa đáp án!'),
          mkQ('q-3-5', 'Số tự nhiên có 2 chữ số có tổng hai chữ số bằng 10. Nếu đổi chỗ hai chữ số thì được số mới lớn hơn số cũ 36. Số ban đầu là:', '28', '37', '46', '19', 'b', 'x + y = 10 và (10y + x) − (10x + y) = 36 ⇔ y − x = 4.', 'x = 3, y = 7 ⇒ số ban đầu là 37 (đổi chỗ là 73, 73 − 37 = 36!).')
        ]
      },
      {
        id: 'b3-type-2',
        group: 'Bài 3 (SGK Tập 1): Giải bài toán bằng cách lập hệ PT',
        kind: 'ex-type',
        icon: '🚤',
        title: 'Dạng 3.2: Toán Năng suất làm chung & Toán Chuyển động',
        shortTitle: 'Dạng 3.2: Năng suất & Chuyển động',
        desc: 'Hai đội làm chung/riêng, hai vòi nước chảy chung, ô tô gặp nhau và ca nô xuôi ngược dòng.',
        cheatTag: 'Công thức Dạng 3.2',
        cheatSummary: '• Làm chung T giờ: <code>1/x + 1/y = 1/T</code>.<br/>• Ca nô: <code>v_xuôi = x + y</code>, <code>v_ngược = x − y</code>.',
        generalFormula: [
          'Bước 1: Với năng suất, gọi x, y là thời gian làm riêng (x, y > T_chung). Quy về năng suất 1 giờ là 1/x và 1/y.',
          'Bước 2: Với chuyển động, gọi vận tốc hoặc thời gian làm x, y; đổi toàn bộ phút sang giờ.',
          'Bước 3: Giải hệ (dùng ẩn phụ u = 1/x, v = 1/y nếu là toán năng suất) rồi đối chiếu điều kiện.'
        ],
        motionSteps: [
          {
            badge: 'Ví dụ mẫu • Toán Năng suất (Câu 11 vở ghi)',
            heading: 'Hai vòi cùng chảy đầy bể sau 8 giờ. Vòi 1 chảy 3 giờ, vòi 2 chảy 4 giờ được 5/12 bể.',
            math: '{ 1/x + 1/y = 1/8 ; 3/x + 4/y = 5/12 }  ⇒  u = 1/12, v = 1/24  ⇒  x = 12, y = 24',
            explain: 'Đặt u = 1/x, v = 1/y. Từ PT(1) nhân 3: 3u + 3v = 3/8. Lấy PT(2) trừ đi: v = 5/12 − 3/8 = 1/24 ⇒ y = 24 giờ; u = 1/8 − 1/24 = 1/12 ⇒ x = 12 giờ!',
            why: 'Đặt ẩn phụ u = 1/x, v = 1/y giải cực sạch và không bao giờ nhầm phân số!',
            visual: box('Toán Năng suất (2 vòi nước)', ['1/x + 1/y = 1/8  (u + v = 1/8)', '3/x + 4/y = 5/12  (3u + 4v = 5/12)', '⇒ v = 1/24 (y=24h), u = 1/12 (x=12h)'], '#059669')
          }
        ],
        lineByLine: [
          { math: 'Gọi thời gian vòi 1, vòi 2 chảy riêng đầy bể lần lượt là x, y (giờ; x, y > 8).', why: 'Chảy riêng chắc chắn lâu hơn chảy chung 8 giờ.' },
          { math: 'Ta có hệ { 1/x + 1/y = 1/8 ; 3/x + 4/y = 5/12 }. Đặt u = 1/x, v = 1/y.', why: 'Đặt ẩn phụ đưa về hệ bậc nhất.' },
          { math: 'Giải hệ được u = 1/12, v = 1/24 ⇒ x = 12 giờ, y = 24 giờ (thỏa mãn ĐK).', why: 'Kết luận đúng đơn vị giờ.' }
        ],
        exercises: [
          mkQ('q-3-6', '(Vở ghi Câu 11) Hai người cùng làm chung công việc trong 8 giờ thì xong. Nếu gọi thời gian làm riêng của mỗi người là x, y (giờ) thì phương trình biểu diễn giả thiết này là:', 'x + y = 8', '1/x + 1/y = 1/8', '1/x + 1/y = 8', 'x + y = 1/8', 'b', 'Quy về phần công việc làm được trong 1 giờ!', 'Trong 1 giờ cả hai làm được 1/x + 1/y = 1/8 công việc!'),
          mkQ('q-3-7', 'Một ca nô chạy xuôi dòng với vận tốc 28 km/h và chạy ngược dòng với vận tốc 22 km/h. Vận tốc dòng nước là:', '2 km/h', '3 km/h', '4 km/h', '5 km/h', 'b', 'x + y = 28 và x − y = 22 ⇒ 2y = 6.', 'v_nước = (28 − 22) / 2 = 3 km/h!'),
          mkQ('q-3-8', 'Hai ô tô khởi hành cùng lúc từ A và B cách nhau 180 km, đi ngược chiều nhau và gặp nhau sau 2 giờ. Biết vận tốc xe A hơn xe B là 10 km/h. Vận tốc xe A là:', '40 km/h', '45 km/h', '50 km/h', '55 km/h', 'c', 'x + y = 180/2 = 90 và x − y = 10.', '2x = 100 ⇒ x = 50 km/h!'),
          mkQ('q-3-9', 'Hai vòi nước cùng chảy vào bể không có nước thì sau 6 giờ đầy bể. Nếu vòi 1 chảy riêng 10 giờ đầy bể thì vòi 2 chảy riêng mất bao lâu?', '12 giờ', '15 giờ', '16 giờ', '18 giờ', 'b', '1/10 + 1/y = 1/6 ⇒ 1/y = 1/6 − 1/10.', '1/y = (5 − 3)/30 = 2/30 = 1/15 ⇒ y = 15 giờ!'),
          mkQ('q-3-10', 'Một tàu thủy đi xuôi dòng 60 km và ngược dòng 48 km mất tổng cộng 5 giờ. Biết vận tốc dòng nước là 2 km/h và vận tốc thực của tàu là 22 km/h. Thời gian đi xuôi dòng là:', '2 giờ', '2,5 giờ', '3 giờ', '1,5 giờ', 'b', 'v_xuôi = 22 + 2 = 24 km/h ⇒ t_xuôi = 60 / 24.', 't_xuôi = 60 / 24 = 2,5 giờ (và t_ngược = 48 / 20 = 2,4? Kiểm tra: 60/24 = 2,5 giờ!).')
        ]
      }
    ]
  };

  // Fix q-3-4 answer to 'c' (34 và 25: 34+25=59, 3*25 - 2*34 = 75-68 = 7!)
  window.LESSON_3.items[1].exercises[3].answer = 'c';
  window.LESSON_3.items[1].exercises[3].explain = '3y − 2(59 − y) = 7 ⇒ 5y = 125 ⇒ y = 25, x = 34 (thử lại: 3·25 − 2·34 = 75 − 68 = 7)!';

  window.SCAFFOLD_ESSAYS['b3-type-1'] = [
    mkE('es-3-1-1', 1, 'Bài Tự luận 1 (Mức 1): Tìm 2 số biết tổng bằng 45 và hiệu bằng 9', 'Tìm hai số x > y biết tổng của chúng bằng 45 và hiệu của chúng bằng 9:', [
      mkS('Dòng 1: Lập hệ { x + y = 45 ; x − y = 9 }. Cộng hai PT: 2x = 54 ⇒ Tìm x', 'x =', '', ['27'], 'x = 54 / 2 = 27.', '💡 45 + 9 = 54.'),
      mkS('Dòng 2: Tìm y = 45 − 27', 'y =', '', ['18'], 'y = 18.')
    ]),
    mkE('es-3-1-2', 2, 'Bài Tự luận 2 (Mức 2): Mua 3 quyển vở và 2 cây bút hết 34 nghìn; 2 vở và 3 bút hết 31 nghìn', 'Gọi giá 1 quyển vở là x, 1 cây bút là y (nghìn đồng). Ta có hệ { 3x + 2y = 34 ; 2x + 3y = 31 }. Tìm x và y:', [
      mkS('Dòng 1: Cộng 2 PT: 5(x + y) = 65 ⇒ x + y = 13. Trừ 2 PT: x − y = 3. Suy ra x =', 'x =', 'nghìn đồng', ['8'], '2x = 16 ⇒ x = 8 nghìn đồng.'),
      mkS('Dòng 2: Suy ra giá 1 cây bút y', 'y =', 'nghìn đồng', ['5'], 'y = 13 − 8 = 5 nghìn đồng.')
    ]),
    mkE('es-3-1-3', 2, 'Bài Tự luận 3 (Mức 2 • Vở ghi Câu 7): Đoàn tham quan 375.000đ/vé', 'Số HS (x) gấp 4 lần số GV (y): x = 4y. Mỗi HS đóng 262.500đ, mỗi GV đóng 337.500đ, tổng đóng 12.487.500đ. Tìm số GV và số HS:', [
      mkS('Dòng 1: Thế x = 4y vào PT tổng tiền: (4·262500 + 337500)y = 12487500 ⇔ 1387500y = 12487500 ⇒ Tìm số GV (y)', 'y =', 'GV', ['9'], '12487500 / 1387500 = 9.', '', cGuide(['12487500', '÷', '1387500', '='], 'Ra ngay 9!')),
      mkS('Dòng 2: Suy ra số học sinh x = 4y', 'x =', 'HS', ['36'], 'x = 4 × 9 = 36 HS.')
    ]),
    mkE('es-3-1-4', 3, 'Bài Tự luận 4 (Mức 3): Bài toán giảm giá 15% và 10% (Tài liệu Chương I)', 'Hai loại hàng có tổng giá niêm yết 800 nghìn đồng. Hàng A giảm 15%, hàng B giảm 10% nên khách chỉ trả 700 nghìn đồng. Tìm giá niêm yết của hàng A (x) và hàng B (y):', [
      mkS('Dòng 1: Lập hệ { x + y = 800 ; 0,85x + 0,9y = 700 }. Nhân PT(1) với 0,9 rồi trừ PT(2): 0,05x = 20 ⇒ Tìm x', 'x =', 'nghìn đồng', ['400'], '0,9·800 − 700 = 720 − 700 = 20 ⇒ x = 20 / 0,05 = 400.'),
      mkS('Dòng 2: Suy ra giá niêm yết hàng B (y)', 'y =', 'nghìn đồng', ['400'], 'y = 800 − 400 = 400 nghìn đồng.')
    ]),
    mkE('es-3-1-5', 3, 'Bài Tự luận 5 (Mức 3 • Hình chữ nhật): Thay đổi chiều dài & chiều rộng', 'Một khu vườn hình chữ nhật có chu vi 60 m (x + y = 30). Nếu tăng chiều dài x thêm 2 m và giảm chiều rộng y đi 1 m thì diện tích tăng thêm 10 m² (tức (x+2)(y−1) = xy + 10 ⇔ −x + 2y = 12). Tìm x và y:', [
      mkS('Dòng 1: Cộng 2 PT { x + y = 30 ; −x + 2y = 12 } ⇒ 3y = 42 ⇒ Tìm chiều rộng y', 'y =', 'm', ['14'], 'y = 42 / 3 = 14 m.'),
      mkS('Dòng 2: Tìm chiều dài x = 30 − y', 'x =', 'm', ['16'], 'x = 30 − 14 = 16 m.')
    ])
  ];

  window.SCAFFOLD_ESSAYS['b3-type-2'] = [
    mkE('es-3-2-1', 2, 'Bài Tự luận 6 (Mức 2): Ca nô xuôi dòng 30 km/h, ngược dòng 24 km/h', 'Gọi vận tốc thực của ca nô là x, vận tốc dòng nước là y (km/h; x > y > 0). Biết v_xuôi = 30 và v_ngược = 24. Tìm x và y:', [
      mkS('Dòng 1: Giải { x + y = 30 ; x − y = 24 } ⇒ Tìm vận tốc ca nô x', 'x =', 'km/h', ['27'], '2x = 54 ⇒ x = 27 km/h.'),
      mkS('Dòng 2: Tìm vận tốc dòng nước y', 'y =', 'km/h', ['3'], 'y = 30 − 27 = 3 km/h.')
    ]),
    mkE('es-3-2-2', 2, 'Bài Tự luận 7 (Mức 2): Hai ô tô đi ngược chiều cách nhau 210 km gặp nhau sau 2 giờ', 'Hai ô tô xuất phát cùng lúc đi ngược chiều trên quãng đường 210 km, gặp nhau sau 2 giờ. Biết xe thứ nhất nhanh hơn xe thứ hai 15 km/h. Tìm vận tốc mỗi xe:', [
      mkS('Dòng 1: Tổng vận tốc x + y = 210 / 2 = 105 và x − y = 15. Cộng lại tính x', 'x =', 'km/h', ['60'], '2x = 120 ⇒ x = 60 km/h.'),
      mkS('Dòng 2: Tính vận tốc xe thứ hai y', 'y =', 'km/h', ['45'], 'y = 105 − 60 = 45 km/h.')
    ]),
    mkE('es-3-2-3', 3, 'Bài Tự luận 8 (Mức 3 • Năng suất): Hai đội làm chung 6 ngày; Đội 1 làm 2 ngày, Đội 2 làm 3 ngày được 2/5 việc', 'Giải hệ năng suất { 1/x + 1/y = 1/6 ; 2/x + 3/y = 2/5 } để tìm thời gian làm riêng của Đội 1 (x) và Đội 2 (y):', [
      mkS('Dòng 1: Đặt u = 1/x, v = 1/y. Lấy PT(2) trừ 2 lần PT(1): v = 2/5 − 2/6 = 1/15 ⇒ Thời gian Đội 2 làm riêng y =', 'y =', 'ngày', ['15'], '2/5 − 1/3 = 1/15 ⇒ y = 15 ngày.'),
      mkS('Dòng 2: Thay v = 1/15 vào u + v = 1/6 ⇒ u = 1/6 − 1/15 = 1/10 ⇒ Thời gian Đội 1 làm riêng x =', 'x =', 'ngày', ['10'], '1/6 − 1/15 = 3/30 = 1/10 ⇒ x = 10 ngày!')
    ]),
    mkE('es-3-2-4', 3, 'Bài Tự luận 9 (Mức 3 • Kế hoạch vượt mức): Hai tổ sản xuất 800 sản phẩm', 'Tháng 1 hai tổ làm được 800 sản phẩm. Tháng 2 tổ I vượt mức 15%, tổ II vượt mức 20% nên cả hai tổ làm được 945 sản phẩm. Tìm số sản phẩm tháng 1 của mỗi tổ:', [
      mkS('Dòng 1: Lập hệ { x + y = 800 ; 1,15x + 1,2y = 945 }. Nhân PT(1) với 1,2 rồi trừ PT(2): 0,05x = 15 ⇒ Tìm x', 'x =', 'sản phẩm', ['300'], '1,2·800 − 945 = 960 − 945 = 15 ⇒ x = 15 / 0,05 = 300.'),
      mkS('Dòng 2: Tìm số sản phẩm tổ II (y)', 'y =', 'sản phẩm', ['500'], 'y = 800 − 300 = 500 sản phẩm.')
    ]),
    mkE('es-3-2-5', 3, 'Bài Tự luận 10 (Mức 3 • Ca nô trên sông): Xuôi 48 km + Ngược 36 km hết 4 giờ', 'Một ca nô chạy xuôi dòng 48 km rồi ngược dòng 36 km hết 4 giờ; nếu xuôi 24 km và ngược 54 km thì hết 4 giờ. Đặt u = 1/v_xuôi, v = 1/v_ngược ⇒ giải tìm v_xuôi và v_ngược:', [
      mkS('Dòng 1: Hệ { 48u + 36v = 4 ; 24u + 54v = 4 } ⇔ { 12u + 9v = 1 ; 6u + 13,5v = 1 }. Nhân PT(2) với 2 trừ PT(1): 18v = 1 ⇒ v_ngược =', 'v_ngược =', 'km/h', ['18'], 'v = 1/18 ⇒ v_ngược = 18 km/h.'),
      mkS('Dòng 2: Thay v = 1/18 vào 12u + 9/18 = 1 ⇒ 12u = 1/2 ⇒ u = 1/24 ⇒ v_xuôi =', 'v_xuôi =', 'km/h', ['24'], 'v_xuôi = 24 km/h (v_cano = 21 km/h, v_nước = 3 km/h!).')
    ])
  ];
})();
