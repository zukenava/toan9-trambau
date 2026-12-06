// BÀI TẬP BỔ SUNG CHUẨN ĐỀ THI THỬ VÀO 10 (THÁNG 12+1 — KẾT NỐI TRI THỨC — HƯNG YÊN)
// Bổ sung Tự luận từng dòng (SCAFFOLD_ESSAYS) + Trắc nghiệm (MCQ) vào 5 Chuyên đề Chương I–V

(() => {
  window.SCAFFOLD_ESSAYS = window.SCAFFOLD_ESSAYS || {};

  const mkS = (label, prefix, suffix, accepts, hint, scaffold = '') =>
    ({ label, prefix, suffix, accepts, hint, scaffold });
  const mkE = (id, level, title, prompt, steps, solution = '') =>
    ({ id, level, title, prompt, steps, solution });
  const mkQ = (id, prompt, a, b, c, d, answer, hint, explain) => ({
    id, prompt,
    options: [{ value: 'a', label: a }, { value: 'b', label: b }, { value: 'c', label: c }, { value: 'd', label: d }],
    answer, hint, explain
  });

  function pushToItem(lessonObj, itemId, mcqs, essays) {
    if (lessonObj && lessonObj.items) {
      const it = lessonObj.items.find(x => x.id === itemId);
      if (it && mcqs && mcqs.length) {
        it.exercises = it.exercises || [];
        it.exercises.push(...mcqs);
      }
    }
    if (essays && essays.length) {
      window.SCAFFOLD_ESSAYS[itemId] = window.SCAFFOLD_ESSAYS[itemId] || [];
      window.SCAFFOLD_ESSAYS[itemId].push(...essays);
    }
  }

  // =========================================================================
  // CHƯƠNG I — HỆ PT THỰC TẾ, THAM SỐ m & BÀI TOÁN NEWTON BÒ ĂN CỎ
  // =========================================================================
  pushToItem(
    window.LESSON_3,
    'c1-chuyende',
    [
      mkQ('tt1-q1', '(Chuẩn Thi thử vào 10 — Mức 2) Bác Mai có 1 tỉ đồng gửi vào hai ngân hàng A (lãi suất 6%/năm) và B (lãi suất 8%/năm). Sau 1 năm bác thu được cả gốc lẫn lãi là 1,075 tỉ đồng. Số tiền bác gửi vào ngân hàng A là:',
        '750 triệu đồng', '250 triệu đồng', '600 triệu đồng', '400 triệu đồng', 'b',
        'Tổng tiền lãi sau 1 năm là 75 triệu. Lập hệ { x + y = 1000 ; 0,06x + 0,08y = 75 }.',
        'Nhân PT(2) với 100 được 6x + 8y = 7500; trừ 6(x + y) = 6000 ⇒ 2y = 1500 ⇒ y = 750 ⇒ x = 250 triệu đồng!'),
      mkQ('tt1-q2', '(Chuẩn Thi thử vào 10 — Mức 2) Quãng đường AB gồm đoạn lên dốc 5 km và xuống dốc 10 km. Đi A→B hết 1 giờ 10 phút (= 7/6 giờ), đi B→A hết 1 giờ 20 phút (= 4/3 giờ). Gọi vận tốc lên dốc là x, xuống dốc là y (y > x > 0). Hệ phương trình đúng là:',
        '{ 5/x + 10/y = 7/6 ; 10/x + 5/y = 4/3 }', '{ 5x + 10y = 7/6 ; 10x + 5y = 4/3 }',
        '{ 5/x + 10/y = 4/3 ; 10/x + 5/y = 7/6 }', '{ 5/y + 10/x = 7/6 ; 10/y + 5/x = 4/3 }', 'a',
        'Thời gian = Quãng đường / Vận tốc. Lúc về B→A thì đoạn 10 km thành lên dốc, đoạn 5 km thành xuống dốc!',
        'Đi A→B: 5/x + 10/y = 7/6; về B→A: 10/x + 5/y = 4/3!'),
      mkQ('tt1-q3', '(Chuẩn Thi thử vào 10 — Mức 3) Cho hệ { mx + y = 1 ; 4x + my = 2 }. Với giá trị nào của m thì hệ có nghiệm duy nhất (x; y) thỏa mãn x − y = 1?',
        'm = 1', 'm = −1', 'm = 3', 'm = −3', 'a',
        'ĐK nghiệm duy nhất: m² ≠ 4 ⇔ m ≠ ±2. Cộng/trừ hoặc rút y = 1 − mx thay vào PT(2), rồi thay vào x − y = 1!',
        'Giải ra x = (m − 2)/(m² − 4) = 1/(m + 2), y = (2m − 4)/(m² − 4) = 2/(m + 2). Khi đó x − y = −1/(m + 2) = 1 ⇔ m + 2 = −1 ⇒ m = −3!'),
      mkQ('tt1-q4', '(Chuẩn Thi thử vào 10 — Mức 4 • Bài toán Newton) Trên cánh đồng cỏ mọc đều, 9 con bò ăn hết cỏ trong 2 tuần, 6 con bò ăn hết cỏ trong 4 tuần. Hỏi mấy con bò ăn hết cỏ trong 6 tuần?',
        '4 con', '5 con', '3 con', '2 con', 'b',
        'Gọi lượng cỏ ban đầu là a, lượng cỏ mọc mỗi tuần là b (đơn vị: suất ăn của 1 con bò trong 1 tuần). Ta có a + 2b = 18 và a + 4b = 24!',
        'Trừ hai PT được 2b = 6 ⇒ b = 3 ⇒ a = 12. Trong 6 tuần tổng lượng cỏ là a + 6b = 12 + 18 = 30 ⇒ Cần 30 : 6 = 5 con bò!')
    ],
    [
      mkE('tt1-e1', 2, 'Đề Thi thử 1 (Mức 2 • Lãi suất ngân hàng): Gửi 800 triệu vào 2 ngân hàng A (6%) và B (8%)',
        'Bác Lan gửi tổng cộng 800 triệu đồng vào hai ngân hàng A (lãi suất 6%/năm) và B (lãi suất 8%/năm). Sau 1 năm tổng tiền lãi thu được là 54 triệu đồng. Tìm số tiền gửi ở mỗi ngân hàng (triệu đồng):', [
          mkS('Dòng 1: Lập hệ { x + y = 800 ; 0,06x + 0,08y = 54 }. Giải tìm số tiền gửi ngân hàng B (y):', 'y =', 'triệu đồng', ['300'], 'Nhân PT(2) với 100 được 6x + 8y = 5400. Trừ đi 6(x + y) = 4800 ⇒ 2y = 600 ⇒ y = 300.'),
          mkS('Dòng 2: Suy ra số tiền gửi ngân hàng A (x = 800 − y):', 'x =', 'triệu đồng', ['500'], 'x = 800 − 300 = 500 triệu đồng!')
        ], 'Hệ { x + y = 800 ; 0,06x + 0,08y = 54 } ⇒ 6x + 8y = 5400 ⇒ 2y = 600 ⇒ y = 300 (triệu), x = 500 (triệu).'),

      mkE('tt1-e2', 3, 'Đề Thi thử 2 (Mức 3 • Lên dốc & Xuống dốc): Đi A→B hết 1 giờ, về B→A hết 1 giờ 15 phút',
        'Quãng đường AB gồm đoạn lên dốc 5 km và đoạn xuống dốc 10 km. Một người đi xe đạp từ A→B hết 1 giờ và từ B→A hết 1 giờ 15 phút (= 5/4 giờ). Tìm vận tốc lên dốc x và xuống dốc y (km/h):', [
          mkS('Dòng 1: Hệ { 5/x + 10/y = 1 ; 10/x + 5/y = 5/4 }. Đặt u = 1/x, v = 1/y. Nhân PT(1) với 2 rồi trừ PT(2): 15v = 3/4 ⇒ v = 1/20 ⇒ Vận tốc xuống dốc y =', 'y =', 'km/h', ['20'], '2 − 5/4 = 3/4 ⇒ v = 3/60 = 1/20 ⇒ y = 20 km/h.'),
          mkS('Dòng 2: Thay v = 1/20 vào 5u + 10v = 1 ⇒ 5u = 1/2 ⇒ u = 1/10 ⇒ Vận tốc lên dốc x =', 'x =', 'km/h', ['10'], 'u = 1/10 ⇒ x = 10 km/h!')
        ], 'Đặt u = 1/x, v = 1/y ⇒ { 5u + 10v = 1 ; 10u + 5v = 5/4 } ⇒ u = 1/10, v = 1/20 ⇒ x = 10 km/h, y = 20 km/h.'),

      mkE('tt1-e3', 3, 'Đề Thi thử 3 (Mức 3 • Công việc chung riêng — Đề Lạc Đạo Câu 33): Hai đội công nhân',
        'Hai đội công nhân cùng làm một công việc thì hoàn thành trong 12 giờ. Nếu đội I làm 4 giờ và đội II làm 9 giờ thì hoàn thành được 1/2 công việc. Tìm thời gian mỗi đội làm riêng xong công việc:', [
          mkS('Dòng 1: Đặt u = 1/x, v = 1/y. Từ { u + v = 1/12 ; 4u + 9v = 1/2 } lấy PT(2) − 4·PT(1) ⇒ 5v = 1/6 ⇒ Đội II làm riêng y =', 'y =', 'giờ', ['30'], '1/2 − 4/12 = 1/2 − 1/3 = 1/6 ⇒ v = 1/30 ⇒ y = 30 giờ.'),
          mkS('Dòng 2: Thay v = 1/30 tìm u = 1/12 − 1/30 = 1/20 ⇒ Đội I làm riêng x =', 'x =', 'giờ', ['20'], '5/60 − 2/60 = 3/60 = 1/20 ⇒ x = 20 giờ!')
        ], 'Hệ { u + v = 1/12 ; 4u + 9v = 1/2 } ⇒ v = 1/30, u = 1/20 ⇒ Đội I làm riêng 20 giờ, đội II làm riêng 30 giờ.'),

      mkE('tt1-e4', 3, 'Đề Thi thử 4 (Mức 3 • Tham số m — Đề Lạc Đạo Câu 34): Tìm m để x + y = −3',
        'Cho hệ phương trình { x + 2y = m + 3 ; 2x − 3y = 4m }. Biết x = (11m + 9)/7 và y = (6 − 2m)/7. Tìm m để hệ có nghiệm duy nhất thỏa mãn x + y = −3:', [
          mkS('Dòng 1: Cộng x + y = (9m + 15)/7 = −3 ⇒ 9m + 15 = −21 ⇒ Tìm m:', 'm =', '', ['-4'], '9m = −36 ⇒ m = −4!')
        ], 'Rút x = m + 3 − 2y thế vào PT(2) được y = (6 − 2m)/7, x = (11m + 9)/7. Từ x + y = −3 ⇔ (9m + 15)/7 = −3 ⇔ m = −4.'),

      mkE('tt1-e5', 4, 'Đề Thi thử 5 (Mức 4 • Bài toán Newton bò ăn cỏ mọc đều): Cánh đồng 12 bò (4 tuần) & 9 bò (6 tuần)',
        'Trên một cánh đồng cỏ mọc đều như nhau, 12 con bò ăn hết cỏ trong 4 tuần, 9 con bò ăn hết cỏ trong 6 tuần. Hỏi bao nhiêu con bò ăn hết cỏ trong 12 tuần?', [
          mkS('Dòng 1: Gọi lượng cỏ ban đầu là a, mọc mỗi tuần là b (suất/tuần). Từ a + 4b = 48 và a + 6b = 54 ⇒ Tìm b:', 'b =', 'suất/tuần', ['3'], '2b = 54 − 48 = 6 ⇒ b = 3.'),
          mkS('Dòng 2: Suy ra a = 48 − 4·3 = 36. Tổng cỏ trong 12 tuần là a + 12b = 72 ⇒ Số con bò cần là 72 : 12 =', '', 'con bò', ['6'], '36 + 36 = 72 ⇒ 72 : 12 = 6 con bò!')
        ], 'Hệ { a + 4b = 48 ; a + 6b = 54 } ⇒ b = 3, a = 36. Trong 12 tuần có 36 + 12·3 = 72 suất ăn ⇒ Cần 72 : 12 = 6 con bò.')
    ]
  );
  // Fix tt1-q3 answer to 'd' (m = -3)
  if (window.LESSON_3 && window.LESSON_3.items) {
    const c1 = window.LESSON_3.items.find(x => x.id === 'c1-chuyende');
    const q3 = c1 && c1.exercises.find(q => q.id === 'tt1-q3');
    if (q3) q3.answer = 'd';
  }

  // =========================================================================
  // CHƯƠNG II — BPT THỰC TẾ, PT CỘNG 1, CỰC TRỊ ĐỐI XỨNG & LỢI NHUẬN KINH DOANH
  // =========================================================================
  pushToItem(
    window.LESSON_6,
    'c2-chuyende',
    [
      mkQ('tt2-q1', '(Chuẩn Thi thử vào 10 — Mức 2) Bạn An kiểm tra tiếng Anh 2 lần được 61 và 66 điểm (thang 100). Để điểm trung bình 3 lần ít nhất là 70 thì lần thứ 3 An phải đạt ít nhất bao nhiêu điểm?',
        '79', '67', '87', '83', 'd',
        'Lập BPT: (61 + 66 + x) / 3 ≥ 70 ⇒ 127 + x ≥ 210!',
        'x ≥ 210 − 127 = 83 điểm!'),
      mkQ('tt2-q2', '(Chuẩn Thi thử vào 10 — Mức 2) Phương trình (3x + 2)² = 9x + 6 có hai nghiệm x = a, x = b. Giá trị của biểu thức 36ab bằng:',
        '−8', '−24', '24', '8', 'a',
        'Chuyển vế đặt nhân tử chung (3x + 2): (3x + 2)² − 3(3x + 2) = 0 ⇔ (3x + 2)(3x − 1) = 0!',
        'Hai nghiệm là a = −2/3 và b = 1/3 ⇒ 36ab = 36 · (−2/3) · (1/3) = −8!'),
      mkQ('tt2-q3', '(Chuẩn Thi thử vào 10 — Mức 3) Nghiệm của phương trình (x − 2)/2025 + (x − 1)/2026 = (x − 3)/2024 + (x − 4)/2023 là:',
        'x = 2025', 'x = 2026', 'x = 2027', 'x = 2024', 'c',
        'Trừ 1 vào từng phân thức ở cả hai vế để xuất hiện tử chung (x − 2027)!',
        '(x − 2027)(1/2025 + 1/2026 − 1/2024 − 1/2023) = 0 ⇒ x = 2027!'),
      mkQ('tt2-q4', '(Chuẩn Thi thử vào 10 — Mức 4) Cho các số thực a, b thỏa mãn a² + b² = 8. Giá trị nhỏ nhất của biểu thức P = ab + 6(a + b) + 2026 là:',
        '2026', '2025', '2006', '2005', 'c',
        'Đặt t = a + b. Vì (a + b)² ≤ 2(a² + b²) = 16 nên −4 ≤ t ≤ 4. Thay ab = (t² − 8)/2 vào P!',
        'P = (1/2)t² + 6t + 2022 = (1/2)(t + 6)² + 2004 ≥ (1/2)(-4 + 6)² + 2004 = 2006 (khi a = b = −2)!')
    ],
    [
      mkE('tt2-e1', 2, 'Đề Thi thử 1 (Mức 2 • BPT điểm trung bình): Phấn đấu trung bình 75 điểm',
        'Bạn Minh qua hai bài kiểm tra đạt 64 và 71 điểm (thang 100). Muốn đạt điểm trung bình ít nhất 75 sau 3 lần kiểm tra, lần thứ ba Minh phải đạt ít nhất bao nhiêu điểm?', [
          mkS('Dòng 1: BPT (64 + 71 + x) / 3 ≥ 75 ⇔ 135 + x ≥ 225 ⇒ x ≥', 'x ≥', 'điểm', ['90'], '225 − 135 = 90 điểm!')
        ], 'Gọi điểm lần 3 là x. Ta có (64 + 71 + x)/3 ≥ 75 ⇔ 135 + x ≥ 225 ⇔ x ≥ 90. Vậy Minh cần đạt ít nhất 90 điểm.'),

      mkE('tt2-e2', 3, 'Đề Thi thử 2 (Mức 3 • PT phân thức cộng/trừ 1 — Đề Lạc Đạo Câu 32): Giải PT năm 2026',
        'Giải phương trình: (x − 2)/2025 + (x − 1)/2026 = (x − 3)/2024 + (x − 4)/2023', [
          mkS('Dòng 1: Trừ 1 vào mỗi phân thức ở hai vế: (x − 2)/2025 − 1 = (x − k)/2025. Tìm hằng số k:', 'k =', '', ['2027'], 'x − 2 − 2025 = x − 2027!'),
          mkS('Dòng 2: Đặt nhân tử chung (x − 2027) ⇒ Nghiệm duy nhất của phương trình là x =', 'x =', '', ['2027'], 'Vì 1/2025 + 1/2026 − 1/2024 − 1/2023 ≠ 0 nên x − 2027 = 0 ⇔ x = 2027!')
        ], 'Trừ 2 vào hai vế (mỗi phân thức trừ 1) được (x − 2027)(1/2025 + 1/2026 − 1/2024 − 1/2023) = 0 ⇔ x = 2027.'),

      mkE('tt2-e3', 4, 'Đề Thi thử 3 (Mức 4 • Cực trị đối xứng 2 biến — Đề 121E Câu 19): a² + b² = 8',
        'Cho các số thực a, b thỏa mãn a² + b² = 8. Đặt t = a + b (t ∈ [−4; 4]). Tìm GTNN của P = ab + 6(a + b) + 2026:', [
          mkS('Dòng 1: Từ ab = (t² − 8)/2 ⇒ P = (1/2)t² + 6t + 2022 = (1/2)(t + 6)² + c. Tìm c:', 'c =', '', ['2004'], '(1/2)(t² + 12t + 36) = (1/2)t² + 6t + 18 ⇒ 2022 − 18 = 2004.'),
          mkS('Dòng 2: Vì t ≥ −4 nên t + 6 ≥ 2 ⇒ GTNN của P = (1/2)·2² + 2004 =', 'GTNN =', '', ['2006'], '2 + 2004 = 2006 (đạt tại a = b = −2)!')
        ], 'Đặt t = a + b ∈ [−4; 4]. P = (1/2)(t + 6)² + 2004 ≥ (1/2)·2² + 2004 = 2006. Dấu "=" khi a = b = −2.'),

      mkE('tt2-e4', 4, 'Đề Thi thử 4 (Mức 4 • Tối ưu lợi nhuận kinh doanh — Đề 121E Câu 32): Tìm giá bán sỉ m',
        'Ông An bán sỉ trái cây giá m (triệu/tấn), chi phí chăm sóc 50 triệu/tấn. Công ty nhập x tấn, bán lẻ 130 triệu/tấn và tốn chi phí vận hành C(x) = x² + 10x. Công ty luôn chọn x để lợi nhuận công ty cao nhất. Tìm m để lợi nhuận ông An cao nhất:', [
          mkS('Dòng 1: Lợi nhuận công ty L_ct = 130x − mx − (x² + 10x) = −x² + (120 − m)x đạt GTLN tại x = (120 − m)/k. Nhập k:', 'k =', '', ['2'], 'Đỉnh parabol −x² + bx là x = b/2 ⇒ x = (120 − m)/2!'),
          mkS('Dòng 2: Lợi nhuận ông An L_An = (m − 50)·(120 − m)/2 đạt GTLN tại trung điểm của 50 và 120 ⇒ m =', 'm =', 'triệu/tấn', ['85'], '(50 + 120)/2 = 85 triệu đồng/tấn!')
        ], 'L_ct(x) = −x² + (120 − m)x đạt max tại x = (120 − m)/2. L_An(m) = (m − 50)(120 − m)/2 = −(1/2)(m − 85)² + 612,5 ≤ 612,5 ⇒ max khi m = 85 triệu đồng/tấn.')
    ]
  );

  // =========================================================================
  // CHƯƠNG III — RÚT GỌN NGUYÊN TỐ, PT VÔ TỈ LIÊN HỢP & CỰC TRỊ P = A/B
  // =========================================================================
  pushToItem(
    window.LESSON_10,
    'c3-chuyende',
    [
      mkQ('tt3-q1', '(Chuẩn Thi thử vào 10 — Mức 2) Rút gọn biểu thức B = (√6 − √2)/(√3 − 1) − 3/(√2 + 1) + 2√(3 − 2√2) ta được:',
        'B = 1', 'B = 2', 'B = 3', 'B = 4', 'a',
        '(√6 − √2)/(√3 − 1) = √2; 3/(√2 + 1) = 3(√2 − 1); √(3 − 2√2) = √2 − 1!',
        'B = √2 − 3(√2 − 1) + 2(√2 − 1) = √2 − (√2 − 1) = 1!'),
      mkQ('tt3-q2', '(Chuẩn Thi thử vào 10 — Mức 3) Cho A = (√x − 5)/(√x + 5) (x ≥ 0, x ≠ 25). Có bao nhiêu giá trị nguyên dương của x để P = 1/A là một số nguyên tố?',
        '1 giá trị', '2 giá trị', '3 giá trị', '4 giá trị', 'c',
        'P = (√x + 5)/(√x − 5) = 1 + 10/(√x − 5). Xét các ước dương của 10 cho √x − 5 ∈ {1; 2; 5; 10}!',
        '√x − 5 = 1 ⇒ x = 36 (P = 11 nguyên tố); = 2 ⇒ P = 6 (loại); = 5 ⇒ x = 100 (P = 3 nguyên tố); = 10 ⇒ x = 225 (P = 2 nguyên tố). Vậy có 3 giá trị!'),
      mkQ('tt3-q3', '(Chuẩn Thi thử vào 10 — Mức 4) Nghiệm duy nhất của phương trình √(x + 1) − √(3x) = 2x − 1 là:',
        'x = 0', 'x = 1/2', 'x = 1', 'x = 2', 'b',
        'ĐK x ≥ 0. Chú ý (x + 1) − 3x = 1 − 2x = −(2x − 1) ⇒ nhân lượng liên hợp!',
        'Nhân liên hợp được (2x − 1)[1 + 1/(√(x+1) + √(3x))] = 0 ⇒ 2x − 1 = 0 ⇔ x = 1/2!'),
      mkQ('tt3-q4', '(Chuẩn Thi thử vào 10 — Mức 4) Cho P = (x + √x + 1) / 2 với x ≥ 0, x ≠ 1. Giá trị nhỏ nhất của P bằng:',
        '1/2', '1', '3/2', '0', 'a',
        'Vì x ≥ 0 và √x ≥ 0 nên x + √x + 1 ≥ 1!',
        'P ≥ 1/2, dấu "=" xảy ra khi x = 0 (thỏa mãn ĐKXĐ)!')
    ],
    [
      mkE('tt3-e1', 3, 'Đề Thi thử 1 (Mức 3 • Đề 121E Câu 27): Rút gọn A & tìm x để 1/A là số nguyên tố',
        'Cho A = √x/(√x − 5) − 10√x/(x − 25) − 5/(√x + 5) (x ≥ 0, x ≠ 25). Rút gọn được A = (√x − 5)/(√x + 5). Tính A tại x = 9 và tìm x nhỏ nhất để P = 1/A là số nguyên tố:', [
          mkS('Dòng 1: Tại x = 9 (√x = 3), tính A = (3 − 5)/(3 + 5) =', 'A =', '', ['-1/4', '-0.25', '-0,25'], '−2 / 8 = −1/4!'),
          mkS('Dòng 2: P = 1 + 10/(√x − 5) nguyên tố khi √x − 5 ∈ {1; 5; 10}. Giá trị x NHỎ NHẤT ứng với √x − 5 = 1 là:', 'x =', '', ['36'], '√x = 6 ⇒ x = 36 (khi đó P = 11 là số nguyên tố)!')
        ], 'Tại x = 9: A = −1/4. Với P = 1 + 10/(√x − 5) nguyên tố ⇒ x ∈ {36; 100; 225}, nhỏ nhất là x = 36.'),

      mkE('tt3-e2', 4, 'Đề Thi thử 2 (Mức 4 • PT vô tỉ liên hợp — Đề 121E Câu 29): √(x + 1) − √(3x) = 2x − 1',
        'Nhận xét (x + 1) − 3x = −(2x − 1). Nhân lượng liên hợp giải phương trình √(x + 1) − √(3x) = 2x − 1 (ĐK: x ≥ 0):', [
          mkS('Dòng 1: Sau khi liên hợp ta có (2x − 1) · [1 + 1/(√(x+1) + √(3x))] = 0 ⇒ Tìm nghiệm x:', 'x =', '', ['1/2', '0.5', '0,5'], '2x − 1 = 0 ⇔ x = 1/2 (thỏa mãn x ≥ 0)!')
        ], 'ĐK x ≥ 0. Nhân liên hợp vế trái: (1 − 2x)/(√(x+1) + √(3x)) = 2x − 1 ⇔ (2x − 1)[1 + 1/(√(x+1) + √(3x))] = 0 ⇔ x = 1/2.'),

      mkE('tt3-e3', 4, 'Đề Thi thử 3 (Mức 4 • Rút gọn & GTNN — Đề 121E Câu 33): P = A / B',
        'Cho A = (√x − 1)/2 và B = (x + 2)/(x√x − 1) + √x/(x + √x + 1) + 1/(1 − √x) (x ≥ 0, x ≠ 1). Sau khi rút gọn B = (√x − 1)/(x + √x + 1), tính GTNN của P = A/B:', [
          mkS('Dòng 1: P = A / B = (x + √x + 1) / 2. Vì x ≥ 0 nên x + √x + 1 ≥ 1 ⇒ GTNN của P =', 'GTNN =', '', ['1/2', '0.5', '0,5'], 'Đạt được khi x = 0: P = (0 + 0 + 1)/2 = 1/2!')
        ], 'Quy đồng B với mẫu (√x − 1)(x + √x + 1) được tử (√x − 1)² ⇒ B = (√x − 1)/(x + √x + 1) ⇒ P = (x + √x + 1)/2 ≥ 1/2 (tại x = 0).')
    ]
  );

  // =========================================================================
  // CHƯƠNG IV — CỘT ĂNG-TEN 2 GÓC NÂNG, NGỌN HẢI ĐĂNG & CHIẾC ĐÒ QUA SÔNG
  // =========================================================================
  pushToItem(
    window.LESSON_12,
    'c4-chuyende',
    [
      mkQ('tt4-q1', '(Chuẩn Thi thử vào 10 — Mức 2) Giá trị của biểu thức M = 6·sin 62°/cos 28° − 9·tan 35°·tan 55° + sin 45° là:',
        '(6 + √2) / 2', '(6 − √2) / 2', '(−6 + √2) / 2', '(−6 − √2) / 2', 'c',
        'sin 62° = cos 28°; tan 35°·tan 55° = 1; sin 45° = √2/2!',
        'M = 6 − 9 + √2/2 = −3 + √2/2 = (−6 + √2)/2!'),
      mkQ('tt4-q2', '(Chuẩn Thi thử vào 10 — Mức 2) Từ đỉnh ngọn hải đăng cao 150 m, người ta nhìn thấy chiếc tàu theo góc hạ 20° so với phương nằm ngang. Khoảng cách từ chân tháp đến tàu (làm tròn đến mét) là:',
        '55 m', '412 m', '141 m', '51 m', 'b',
        'Góc so le trong tại tàu cũng là 20° ⇒ BH = 150 / tan 20°!',
        '150 / tan 20° ≈ 150 / 0,36397 ≈ 412 m!'),
      mkQ('tt4-q3', '(Chuẩn Thi thử vào 10 — Mức 2) Một khúc sông rộng 240 m. Chiếc đò bị nước đẩy phải chèo 300 m mới tới bờ bên kia. Dòng nước đã đẩy chiếc đò đi một góc α xấp xỉ:',
        '51°', '37°', '52°', '36°', 'b',
        'cos α = 240 / 300 = 0,8 ⇒ bấm SHIFT cos 0.8!',
        'cos α = 0,8 ⇒ α ≈ 36,87° ≈ 37°!'),
      mkQ('tt4-q4', '(Chuẩn Thi thử vào 10 — Mức 3) Cho ΔABC vuông tại C có AB = 12 và sin A = 3/4. Độ dài cạnh BC bằng:',
        '9', '8', '16', '6', 'a',
        'Trong ΔABC vuông tại C: sin A = Đối / Huyền = BC / AB!',
        'BC = AB · sin A = 12 · (3/4) = 9!')
    ],
    [
      mkE('tt4-e1', 3, 'Đề Thi thử 1 (Mức 3 • Cột ăng-ten trên nóc nhà — Đề 121E Câu 30): Hai góc nâng 50° & 40°',
        'Trên nóc tòa nhà có cột ăng-ten cao BC = 4 m. Từ vị trí A cao 7 m so với mặt đất nhìn đỉnh B và chân C dưới góc 50° và 40° so với phương nằm ngang. Tính chiều cao CH của tòa nhà (làm tròn 1 chữ số thập phân):', [
          mkS('Dòng 1: Gọi AD = d là khoảng cách ngang. Từ d·(tan 50° − tan 40°) = 4 ⇒ d ≈ 4 / (1,1918 − 0,8391) ≈ 11,34 m. Tính đoạn CD = d·tan 40° (làm tròn 1 chữ số thập phân):', 'CD ≈', 'm', ['9.5', '9,5'], '11,3426 × 0,8391 ≈ 9,5 m!'),
          mkS('Dòng 2: Chiều cao tòa nhà CH = CD + 7 ≈', 'CH ≈', 'm', ['16.5', '16,5'], '9,5 + 7 = 16,5 m!')
        ], 'AD = 4 / (tan 50° − tan 40°) ≈ 11,34 m ⇒ CD = AD·tan 40° ≈ 9,52 m ⇒ CH = CD + 7 ≈ 16,5 m.'),

      mkE('tt4-e2', 2, 'Đề Thi thử 2 (Mức 2 • Bóng cột điện — Đề Lạc Đạo Câu 29): Góc tạo bởi tia nắng',
        'Một cột điện AB cao 4 m có bóng in trên mặt đất AC = 2,3 m. Tính góc tạo bởi tia nắng mặt trời với mặt đất (làm tròn đến chữ số thập phân thứ nhất):', [
          mkS('Dòng 1: tan C = AB / AC = 4 / 2,3 ⇒ bấm SHIFT tan(4 / 2,3) ra góc C ≈', '∠C ≈', '°', ['60.1', '60,1'], 'arctan(4 / 2,3) ≈ 60,09° ≈ 60,1°!')
        ], 'Trong ΔABC vuông tại A: tan C = AB/AC = 4/2,3 ⇒ ∠C ≈ 60,1°.')
    ]
  );

  // =========================================================================
  // CHƯƠNG V — DIỆN TÍCH GIỚI HẠN BỞI 2 TIẾP TUYẾN & ĐƯỜNG TRÒN QUA 4 ĐIỂM
  // =========================================================================
  pushToItem(
    window.LESSON_17,
    'c5-chuyende',
    [
      mkQ('tt5-q1', '(Chuẩn Thi thử vào 10 — Mức 2) Cho đường tròn (O; R). Từ M ngoài đường tròn kẻ tiếp tuyến MA (A là tiếp điểm). Nếu MA = R√3 thì số đo góc ∠AMO bằng:',
        '30°', '60°', '45°', '90°', 'a',
        'ΔOAM vuông tại A có tan(∠AMO) = OA / MA = R / (R√3) = 1/√3!',
        'tan(∠AMO) = √3/3 ⇒ ∠AMO = 30°!'),
      mkQ('tt5-q2', '(Chuẩn Thi thử vào 10 — Mức 2) Cho đường tròn (O; R), vẽ dây AB = R√2. Số đo của cung LỚN AnB bằng:',
        '90°', '180°', '270°', '240°', 'c',
        'OA² + OB² = 2R² = AB² ⇒ ΔOAB vuông tại O ⇒ cung nhỏ AB = 90°!',
        'Cung lớn AnB = 360° − 90° = 270°!'),
      mkQ('tt5-q3', '(Chuẩn Thi thử vào 10 — Mức 3) Cho (O; 3 cm), điểm M thỏa mãn OM = 6 cm. Vẽ hai tiếp tuyến MA, MB. Diện tích phần giới hạn bởi MA, MB và cung nhỏ AB (làm tròn đến hàng đơn vị) là:',
        '6 cm²', '9 cm²', '10 cm²', '16 cm²', 'a',
        '∠AOB = 120°, MA = 3√3 ⇒ S = S_OAMB − S_quạt(OAB) = 9√3 − 3π!',
        '9√3 − 3π ≈ 15,59 − 9,42 = 6,16 ≈ 6 cm²!'),
      mkQ('tt5-q4', '(Chuẩn Thi thử vào 10 — Mức 4) Cho ΔABC nhọn, đường tròn (O) đường kính BC = 16 cm cắt AC, AB tại D, E; BD ∩ CE = H; I là trung điểm AH với AH = 12 cm. Bán kính đường tròn đi qua 4 điểm I, E, O, D bằng:',
        '5 cm', '6 cm', '8 cm', '10 cm', 'a',
        'Chứng minh ∠IEO = ∠IDO = 90° ⇒ 4 điểm cùng thuộc đường tròn đường kính IO. Tính IO = √(OE² + IE²)!',
        'OE = BC/2 = 8 cm, IE = AH/2 = 6 cm ⇒ IO = √(8² + 6²) = 10 cm ⇒ Bán kính R = IO/2 = 5 cm!')
    ],
    [
      mkE('tt5-e1', 3, 'Đề Thi thử 1 (Mức 3 • Đề 121E Câu 34): Diện tích giới hạn bởi 2 tiếp tuyến & cung nhỏ AB',
        'Cho (O; 3 cm) và điểm M sao cho OM = 6 cm. Từ M vẽ hai tiếp tuyến MA, MB. Tính diện tích phần giới hạn bởi MA, MB và cung nhỏ AB (làm tròn đến hàng đơn vị):', [
          mkS('Dòng 1: Trong ΔOAM vuông tại A: cos(∠AOM) = 3/6 = 1/2 ⇒ ∠AOM = 60° ⇒ ∠AOB = 120° và MA = 3√3. Tính S_OAMB = OA·MA ≈ (làm tròn 1 chữ số thập phân)', 'S_OAMB ≈', 'cm²', ['15.6', '15,6', '9√3'], '3 · 3√3 = 9√3 ≈ 15,59 ≈ 15,6 cm².'),
          mkS('Dòng 2: S_quạt = π·3²·120/360 = 3π ≈ 9,42 cm² ⇒ S = 15,59 − 9,42 ≈ (làm tròn hàng đơn vị)', 'S ≈', 'cm²', ['6'], '6,16 ≈ 6 cm²!')
        ], '∠AOB = 120°, MA = 3√3 ⇒ S_OAMB = 9√3 ≈ 15,59 cm²; S_quạt = 3π ≈ 9,42 cm² ⇒ S = 9√3 − 3π ≈ 6 cm².'),

      mkE('tt5-e2', 4, 'Đề Thi thử 2 (Mức 4 • Đề 121E Câu 28d): Bán kính đường tròn đi qua 4 điểm I, E, O, D',
        'Cho ΔABC nhọn. Đường tròn (O) đường kính BC = 16 cm cắt AC, AB tại D, E. Gọi H = BD ∩ CE và I là trung điểm AH (AH = 12 cm). Biết ∠IEO = ∠IDO = 90°, tính bán kính đường tròn đi qua 4 điểm I, E, O, D:', [
          mkS('Dòng 1: Tính cạnh OE = BC/2 và IE = AH/2 (trung tuyến ứng với cạnh huyền ΔAEH). Áp dụng Pythagore trong ΔIEO vuông tại E tìm đường kính IO:', 'IO =', 'cm', ['10'], 'OE = 8 cm, IE = 6 cm ⇒ IO = √(8² + 6²) = 10 cm!'),
          mkS('Dòng 2: Bán kính đường tròn đường kính IO là R = IO / 2 =', 'R =', 'cm', ['5'], '10 / 2 = 5 cm!')
        ], 'Ta có ∠IEO = ∠IDO = 90° nên I, E, O, D cùng thuộc đường tròn đường kính IO. Với OE = 8, IE = 6 ⇒ IO = 10 ⇒ R = 5 cm.')
    ]
  );
})();
