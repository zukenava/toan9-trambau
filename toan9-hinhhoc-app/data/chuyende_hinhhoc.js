// CHUYÊN ĐỀ LUYỆN TẬP BỔ SUNG & NÂNG CAO DẦN (MỨC 2 → MỨC 3 → MỨC 4 VẬN DỤNG CAO) — HÌNH HỌC CHƯƠNG IV & V
// Biên soạn từ: Hệ thống bài tập Chương IV & V (Hải Phòng), Tài liệu Bồi dưỡng HS Toán 9 KNTT, Bộ đề Hưng Yên

(() => {
  window.SCAFFOLD_ESSAYS = window.SCAFFOLD_ESSAYS || {};

  const box = (title, lines, accent = '#4F46E5', foot = '') => () =>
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
  // CHƯƠNG IV — CHUYÊN ĐỀ NÂNG CAO (Gắn cuối Bài 12 / Chương IV)
  // =========================================================================
  if (window.LESSON_12 && window.LESSON_12.items) {
    window.LESSON_12.items.push({
      id: 'c4-chuyende',
      group: '🏆 Chuyên đề Bổ sung & Nâng cao Chương IV',
      kind: 'ex-type',
      icon: '🏆',
      title: 'Chuyên đề Chương IV: Biến đổi Lượng giác nâng cao, 2 Góc nâng & Diện tích tam giác',
      shortTitle: '🏆 Chuyên đề Nâng cao Chương IV',
      desc: 'Nâng dần từ Mức 2 → Mức 3 → Mức 4 (Vận dụng cao): ghép cặp sin²α + cos²α = 1, chia cho cos α tính biểu thức khi biết tan α, bài toán 2 vị trí đo chiều cao tháp và công thức S = (1/2)ab·sin C.',
      cheatTag: 'Chuyên đề Chương IV',
      cheatSummary: `
        • <b>Ghép cặp phụ nhau:</b> <code>sin²α + sin²(90° − α) = sin²α + cos²α = 1</code>.<br/>
        • <b>Biết tan α → tính biểu thức sin, cos:</b> Chia cả tử và mẫu cho <code>cos α</code> để đổi hết về <code>tan α</code>!<br/>
        • <b>Đo chiều cao 2 góc nâng (α &lt; β):</b> <code>h = d / (cot α − cot β)</code>.<br/>
        • <b>Diện tích tam giác:</b> <code>S = (1/2) · a · b · sin C</code>.
      `,
      generalFormula: [
        'Bước 1 (Biểu thức lượng giác dài): Ghép từng cặp 2 góc có tổng = 90° (vd 10° với 80°, 20° với 70°) để đổi về sin² + cos² = 1 hoặc tan·cot = 1.',
        'Bước 2 (Biết tan α): Chia cả tử và mẫu của phân thức bậc nhất theo sin α, cos α cho cos α (vì sin α / cos α = tan α).',
        'Bước 3 (Bài toán 2 góc nâng): Gọi chiều cao là h, viết khoảng cách ngang theo h·cot α và h·cot β rồi trừ nhau bằng khoảng cách d.'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ Chuyên đề • Bài toán 2 góc nâng đo chiều cao tháp',
          heading: 'Đứng tại A nhìn đỉnh tháp góc 30°, tiến lại gần 40 m tới B nhìn góc 60°. Tính chiều cao h!',
          math: 'AB = h·cot 30° − h·cot 60° = h(√3 − √3/3) = (2√3/3)·h = 40  ⇒  h = 20√3 (m)',
          explain: 'Trong ΔAHC vuông tại H: AH = h·cot 30° = h√3. Trong ΔBHC vuông tại H: BH = h·cot 60° = h√3/3. Do AB = AH − BH = 40 nên h(2√3/3) = 40 ⇒ h = 60/√3 = 20√3 ≈ 34,6 m!',
          why: 'Bài toán 2 góc nâng là dạng thực tế phân hóa điểm 9–10 cực phổ biến trong đề thi vào 10!',
          visual: box('Bài toán 2 góc nâng (30° & 60°)', ['AH = h·cot 30° = h√3 ; BH = h·cot 60° = h√3/3', 'AB = AH − BH = h·(2√3/3) = 40 m', '⇒ h = 20√3 ≈ 34,6 m'], '#4F46E5')
        }
      ],
      lineByLine: [
        { math: 'Gọi H là chân tháp, C là đỉnh tháp, đặt h = CH > 0. Ta có AH = h·cot 30° = h√3 và BH = h·cot 60° = h√3/3.', why: 'Áp dụng Định lí 2 trong hai tam giác vuông ΔAHC và ΔBHC.' },
        { math: 'Vì B nằm giữa A và H nên AB = AH − BH ⇔ 40 = h√3 − h√3/3 = (2√3/3)h.', why: 'Thay khoảng cách di chuyển AB = 40 m vào phương trình ẩn h.' },
        { math: '⇒ h = 40 : (2√3/3) = 60/√3 = 20√3 ≈ 34,6 (m).', why: 'Trục căn thức ở mẫu cho kết quả gọn đẹp.' }
      ],
      exercises: [
        mkQ('cd4-q1', '(Mức 2) Giá trị của biểu thức A = sin²10° + sin²20° + sin²70° + sin²80° bằng:', '1', '2', '4', '0', 'b', 'Ghép (sin²10° + sin²80°) + (sin²20° + sin²70°)!', '(sin²10° + cos²10°) + (sin²20° + cos²20°) = 1 + 1 = 2!'),
        mkQ('cd4-q2', '(Mức 2) Giá trị của tích B = tan 15° · tan 25° · tan 65° · tan 75° bằng:', '0', '1', '2', '4', 'b', 'tan 75° = cot 15° và tan 65° = cot 25°!', '(tan 15°·cot 15°) · (tan 25°·cot 25°) = 1 · 1 = 1!'),
        mkQ('cd4-q3', '(Mức 3) Cho ΔABC có AB = 6 cm, AC = 8 cm và góc ∠A = 30°. Diện tích ΔABC bằng:', '12 cm²', '24 cm²', '12√3 cm²', '48 cm²', 'a', 'S = (1/2) · AB · AC · sin A = (1/2) · 6 · 8 · sin 30°.', 'S = 24 · (1/2) = 12 cm²!'),
        mkQ('cd4-q4', '(Mức 3 • Bồi dưỡng) Cho góc nhọn α biết tan α = 2. Giá trị của biểu thức P = (3sin α + 2cos α) / (sin α − cos α) là:', '4', '6', '8', '5', 'c', 'Chia cả tử và mẫu cho cos α: P = (3tan α + 2) / (tan α − 1)!', 'Thay tan α = 2: P = (3·2 + 2)/(2 − 1) = 8 / 1 = 8!'),
        mkQ('cd4-q5', '(Mức 4 • 2 góc nâng) Đứng tại A nhìn đỉnh tháp góc 30°, đi thẳng về chân tháp 40 m tới B nhìn góc 60°. Chiều cao tháp bằng:', '20 m', '20√3 m', '40√3 m', '10√3 m', 'b', 'h = 40 / (cot 30° − cot 60°) = 40 / (2√3/3).', 'h = 20√3 m (≈ 34,6 m)!'),
        mkQ('cd4-q6', '(Mức 4 • Vận dụng cao) Cho góc nhọn α biết sin α = 3/5. Giá trị của biểu thức Q = cos α + tan α bằng:', '31/20', '7/5', '23/20', '9/5', 'a', 'cos α = √(1 − 9/25) = 4/5; tan α = sin α / cos α = 3/4.', '4/5 + 3/4 = 16/20 + 15/20 = 31/20!')
      ]
    });

    window.SCAFFOLD_ESSAYS['c4-chuyende'] = [
      mkE('cd4-e1', 2, 'Chuyên đề 1 (Mức 2): Tính tổng M = sin²10° + sin²20° + sin²30° + ... + sin²80°', 'Ghép từng cặp góc phụ nhau (10° & 80°, 20° & 70°, 30° & 60°, 40° & 50°) để tính M:', [
        mkS('Dòng 1: Có tất cả 4 cặp, mỗi cặp có tổng sin²α + cos²α = 1 ⇒ M =', 'M =', '', ['4'], '4 cặp × 1 = 4!')
      ], 'M = (sin²10° + cos²10°) + (sin²20° + cos²20°) + (sin²30° + cos²30°) + (sin²40° + cos²40°) = 1 + 1 + 1 + 1 = 4.'),

      mkE('cd4-e2', 3, 'Chuyên đề 2 (Mức 3 • Bồi dưỡng): Biết tan α = 3, tính P = (2sin α − cos α) / (sin α + 2cos α)', 'Chia cả tử và mẫu cho cos α (cos α ≠ 0) để đưa về tan α rồi thay tan α = 3:', [
        mkS('Dòng 1: P = (2tan α − 1) / (tan α + 2) = (2·3 − 1) / (3 + 2) =', 'P =', '', ['1'], '5 / 5 = 1!')
      ], 'Chia cả tử và mẫu cho cos α ≠ 0: P = (2tan α − 1)/(tan α + 2) = (6 − 1)/(3 + 2) = 5/5 = 1.'),

      mkE('cd4-e3', 3, 'Chuyên đề 3 (Mức 3): Tính diện tích ΔABC biết AB = 10 cm, AC = 12 cm, ∠A = 60°', 'Áp dụng công thức S = (1/2)·AB·AC·sin A (giữ dạng a√3):', [
        mkS('Dòng 1: S = (1/2) · 10 · 12 · (√3/2) =', 'S =', 'cm²', ['30√3', '30can3'], '60 · (√3/2) = 30√3 cm²!')
      ], 'Kẻ đường cao BH ⇒ BH = AB·sin 60° = 5√3 cm ⇒ S = (1/2)·AC·BH = (1/2)·12·5√3 = 30√3 cm².'),

      mkE('cd4-e4', 4, 'Chuyên đề 4 (Mức 4 • 2 góc nâng 45° & 30°): Đo chiều cao ngọn hải đăng', 'Từ vị trí A nhìn đỉnh hải đăng góc 30°, tiến lại gần chân hải đăng 100 m tới B nhìn góc 45°. Biết h = 100 / (cot 30° − cot 45°) = 100 / (√3 − 1). Trục căn thức tính h (dạng a(√3 + 1) hoặc làm tròn 1 chữ số thập phân):', [
        mkS('Dòng 1: Trục căn 100 / (√3 − 1) = 100(√3 + 1) / 2 = 50(√3 + 1). Tính giá trị làm tròn 1 chữ số thập phân (lấy √3 ≈ 1,732):', 'h ≈', 'm', ['136.6', '136,6', '50(√3+1)'], '50 × 2,732 = 136,6 m!')
      ], 'AH = h·cot 30° = h√3; BH = h·cot 45° = h ⇒ AB = h(√3 − 1) = 100 ⇒ h = 100/(√3 − 1) = 50(√3 + 1) ≈ 136,6 m.'),

      mkE('cd4-e5', 4, 'Chuyên đề 5 (Mức 4 • Biết sin α tính cos α, tan α): Cho sin α = 5/13 (α nhọn)', 'Dùng sin²α + cos²α = 1 tìm cos α và tan α (dạng phân số tối giản):', [
        mkS('Dòng 1: cos α = √(1 − (5/13)²) = √(144/169) =', 'cos α =', '', ['12/13'], '12 / 13.'),
        mkS('Dòng 2: tan α = sin α / cos α =', 'tan α =', '', ['5/12'], '(5/13) / (12/13) = 5/12!')
      ], 'Vì α nhọn nên cos α > 0 ⇒ cos α = √(1 − 25/169) = 12/13 ⇒ tan α = sin α / cos α = 5/12.'),

      mkE('cd4-e6', 4, 'Chuyên đề 6 (Mức 4 • Bồi dưỡng): Tính nhanh (sin α + cos α)² − 2sin α·cos α', 'Khai triển hằng đẳng thức (sin α + cos α)² và dùng sin²α + cos²α = 1:', [
        mkS('Dòng 1: sin²α + 2sin α·cos α + cos²α − 2sin α·cos α = sin²α + cos²α =', '', '', ['1'], 'Luôn bằng 1 với mọi góc nhọn α!')
      ], '(sin α + cos α)² − 2sin α·cos α = sin²α + cos²α = 1.')
    ];
  }

  // =========================================================================
  // CHƯƠNG V — CHUYÊN ĐỀ NÂNG CAO (Gắn cuối Bài 17 / Chương V)
  // =========================================================================
  if (window.LESSON_17 && window.LESSON_17.items) {
    window.LESSON_17.items.push({
      id: 'c5-chuyende',
      group: '🏆 Chuyên đề Bổ sung & Nâng cao Chương V',
      kind: 'ex-type',
      icon: '🏆',
      title: 'Chuyên đề Chương V: Hình viên phân, Đường tròn nội tiếp, Tiếp tuyến chung & Cực trị dây',
      shortTitle: '🏆 Chuyên đề Nâng cao Chương V',
      desc: 'Trích từ Hệ thống bài tập Đường tròn (Hải Phòng Câu 20) & Tài liệu Bồi dưỡng: diện tích hình viên phân, bán kính nội tiếp Δ vuông, tiếp tuyến chung trong/ngoài và cực trị dây cung.',
      cheatTag: 'Chuyên đề Chương V',
      cheatSummary: `
        • <b>Hình viên phân (Đề Hải Phòng Câu 20):</b> <code>S_viên_phân = S_quạt − S_ΔOAB</code>.<br/>
        • <b>Bán kính đường tròn nội tiếp Δ vuông (cạnh vuông a, b; huyền c):</b> <code>r = (a + b − c) / 2</code>!<br/>
        • <b>Tiếp tuyến chung ngoài:</b> <code>√(OO'² − (R − r)²)</code> ; <b>Tiếp tuyến chung trong:</b> <code>√(OO'² − (R + r)²)</code>.<br/>
        • <b>Cực trị dây qua điểm M bên trong (O; R):</b> Dây dài nhất = <code>2R</code> ; Dây ngắn nhất ⊥ OM = <code>2√(R² − OM²)</code>!
      `,
      generalFormula: [
        'Bước 1 (Hình viên phân): Tính S_quạt = πR²n/360 và S_ΔOAB = (1/2)R²·sin(n°) rồi lấy S_quạt − S_ΔOAB.',
        'Bước 2 (Tiếp tuyến chung 2 đường tròn): Kẻ đường song song với tiếp tuyến chung đi qua tâm đường tròn nhỏ để tạo tam giác vuông có cạnh huyền OO\'.',
        'Bước 3 (Cực trị dây cung qua M): Dây càng gần tâm càng dài (max = 2R qua tâm O), càng xa tâm càng ngắn (min khi khoảng cách = OM, tức dây ⊥ OM).'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ Chuyên đề • Hệ thống bài tập Đường tròn (Câu 20)',
          heading: 'Cho (O; 8 cm), dây AB chắn cung 120°. Tính diện tích hình viên phân (π ≈ 3,14)',
          math: 'S_quạt = π·8²·120/360 ≈ 67,0 cm²  |  S_ΔOAB = (1/2)·8²·sin 120° = 16√3 ≈ 27,7 cm²  ⇒  S_vp ≈ 39,3 cm²',
          explain: 'Hình viên phân là phần gạch chéo nằm giữa dây AB và cung nhỏ AB. Ta chỉ cần lấy diện tích miếng bánh Pizza (hình quạt OAB) trừ đi diện tích tam giác cân ΔOAB!',
          why: 'Trích trực tiếp từ Câu 20 (ý d — Vận dụng cao) trong tài liệu Hệ thống bài tập Đường tròn Hải Phòng!',
          visual: box('Diện tích Hình viên phân (Câu 20)', ['S_quạt = 64π/3 ≈ 67,0 cm²', 'S_ΔOAB = (1/2)·64·(√3/2) = 16√3 ≈ 27,7 cm²', '⇒ S_viên_phân = S_quạt − S_Δ ≈ 39,3 cm²'], '#4F46E5')
        }
      ],
      lineByLine: [
        { math: 'Diện tích hình quạt tròn AOB (R = 8 cm, n = 120°): S_quạt = (π · 8² · 120) / 360 = 64π / 3 ≈ 67,0 (cm²).', why: 'Áp dụng công thức diện tích hình quạt ở Bài 15.' },
        { math: 'Diện tích ΔOAB cân tại O (OA = OB = 8 cm, ∠AOB = 120°): S_ΔOAB = (1/2) · 8 · 8 · sin 120° = 16√3 ≈ 27,7 (cm²).', why: 'Hoặc kẻ OH ⊥ AB tính OH = 4, AB = 8√3 ⇒ S = 4 · 4√3 = 16√3.' },
        { math: 'Diện tích hình viên phân: S_vp = S_quạt − S_ΔOAB ≈ 67,0 − 27,7 = 39,3 ≈ 39 (cm²).', why: 'Khớp chính xác đáp án Câu 20d trong tài liệu ôn thi Hải Phòng!' }
      ],
      exercises: [
        mkQ('cd5-q1', '(Đề Hải Phòng Câu 20 — Mức 3) Cho (O; 8 cm), dây AB chắn cung 120° (π ≈ 3,14). Diện tích hình viên phân giới hạn bởi dây AB và cung nhỏ AB làm tròn đến hàng đơn vị là:', '28 cm²', '39 cm²', '67 cm²', '45 cm²', 'b', 'S_vp = S_quạt (≈ 67) − S_ΔOAB (16√3 ≈ 27,7).', '67 − 27,7 ≈ 39,3 ≈ 39 cm²!'),
        mkQ('cd5-q2', '(Mức 3 • Đường tròn nội tiếp) Cho ΔABC vuông tại A có AB = 6 cm, AC = 8 cm, BC = 10 cm. Bán kính r của đường tròn nội tiếp ΔABC là:', '1 cm', '2 cm', '3 cm', '5 cm', 'b', 'Công thức vàng: r = (AB + AC − BC) / 2!', 'r = (6 + 8 − 10) / 2 = 4 / 2 = 2 cm!'),
        mkQ('cd5-q3', '(Mức 3 • Cực trị dây cung) Cho điểm M nằm trong (O; 10 cm) sao cho OM = 6 cm. Độ dài dây cung NGẮN NHẤT đi qua M là:', '8 cm', '12 cm', '16 cm', '20 cm', 'c', 'Dây ngắn nhất đi qua M là dây vuông góc OM ⇒ độ dài = 2√(R² − OM²)!', '2√(10² − 6²) = 2 · 8 = 16 cm!'),
        mkQ('cd5-q4', '(Mức 4 • Tiếp tuyến chung ngoài) Cho (O; 7 cm) và (O\'; 2 cm) có đoạn nối tâm OO\' = 13 cm. Độ dài đoạn tiếp tuyến chung ngoài AB bằng:', '10 cm', '12 cm', '11 cm', '5√5 cm', 'b', 'AB = √(OO\'² − (R − r)²) = √(13² − 5²)!', '√(169 − 25) = √144 = 12 cm!'),
        mkQ('cd5-q5', '(Mức 4 • Tiếp tuyến chung trong) Cho (O; 6 cm) và (O\'; 3 cm) có đoạn nối tâm OO\' = 15 cm. Độ dài đoạn tiếp tuyến chung trong CD bằng:', '12 cm', '10 cm', '9 cm', '6√5 cm', 'a', 'CD = √(OO\'² − (R + r)²) = √(15² − 9²)!', '√(225 − 81) = √144 = 12 cm!'),
        mkQ('cd5-q6', '(Mức 4 • Hình viên phân 90°) Cho (O; 4 cm), dây AB chắn cung 90°. Diện tích hình viên phân giới hạn bởi dây AB và cung nhỏ AB bằng:', '4π − 8 (cm²)', '4π − 16 (cm²)', '8π − 8 (cm²)', '2π − 4 (cm²)', 'a', 'S_quạt = π·4²·90/360 = 4π; S_ΔOAB = (1/2)·4·4 = 8.', 'S_vp = 4π − 8 (cm²)!')
      ]
    });

    window.SCAFFOLD_ESSAYS['c5-chuyende'] = [
      mkE('cd5-e1', 2, 'Chuyên đề 1 (Mức 2 • Nội tiếp Δ vuông): Tính bán kính đường tròn nội tiếp Δ vuông 5 − 12 − 13', 'Cho ΔABC vuông tại A có AB = 5 cm, AC = 12 cm, BC = 13 cm. Áp dụng công thức r = (AB + AC − BC)/2 tính bán kính đường tròn nội tiếp:', [
        mkS('Dòng 1: r = (5 + 12 − 13) / 2 =', 'r =', 'cm', ['2'], '4 / 2 = 2 cm!')
      ], 'Theo tính chất 2 tiếp tuyến cắt nhau từ 3 đỉnh, ta chứng minh được r = (AB + AC − BC)/2 = (5 + 12 − 13)/2 = 2 cm.'),

      mkE('cd5-e2', 3, 'Chuyên đề 2 (Mức 3 • Cực trị dây cung): Dây ngắn nhất & dài nhất qua điểm M trong (O; 13 cm)', 'Cho (O; 13 cm) và điểm M bên trong đường tròn sao cho OM = 5 cm. Tìm độ dài dây cung LỚN NHẤT và NHỎ NHẤT đi qua M:', [
        mkS('Dòng 1: Dây lớn nhất đi qua M chính là đường kính = 2R =', 'd_max =', 'cm', ['26'], '2 × 13 = 26 cm.'),
        mkS('Dòng 2: Dây nhỏ nhất đi qua M vuông góc với OM ⇒ d_min = 2√(13² − 5²) =', 'd_min =', 'cm', ['24'], '2 × 12 = 24 cm!')
      ], 'Mọi dây qua M đều có khoảng cách OH ≤ OM = 5 ⇒ dài nhất là đường kính 2R = 26 cm, ngắn nhất khi H ≡ M (dây ⊥ OM) bằng 2√(13² − 5²) = 24 cm.'),

      mkE('cd5-e3', 3, 'Chuyên đề 3 (Mức 3 • Hình viên phân 90°): Tính diện tích hình viên phân (O; 6 cm), n = 90°', 'Cho (O; 6 cm), dây AB chắn cung 90° (ΔOAB vuông cân tại O). Tính S_quạt theo π và S_ΔOAB:', [
        mkS('Dòng 1: S_quạt = (π · 6² · 90) / 360 =', 'S_quạt =', 'cm²', ['9π', '9pi'], '36π / 4 = 9π cm².'),
        mkS('Dòng 2: S_ΔOAB = (1/2) · 6 · 6 =', 'S_Δ =', 'cm²', ['18'], '18 cm² (vậy S_viên_phân = 9π − 18 cm²!).')
      ], 'S_quạt = 9π cm²; S_ΔOAB = (1/2)·6·6 = 18 cm² ⇒ S_viên_phân = 9π − 18 ≈ 10,27 cm².'),

      mkE('cd5-e4', 4, 'Chuyên đề 4 (Mức 4 • Tiếp tuyến chung ngoài): R = 10 cm, r = 4 cm, OO\' = 10 cm', 'Cho hai đường tròn (O; 10 cm) và (O\'; 4 cm) có OO\' = 10 cm. Tính độ dài đoạn tiếp tuyến chung ngoài AB = √(OO\'² − (R − r)²):', [
        mkS('Dòng 1: AB = √(10² − (10 − 4)²) = √(100 − 36) =', 'AB =', 'cm', ['8'], '√64 = 8 cm!')
      ], 'Kẻ O\'H ⊥ OA ⇒ OH = R − r = 6 cm. Trong ΔOHO\' vuông tại H: AB = O\'H = √(10² − 6²) = 8 cm.'),

      mkE('cd5-e5', 4, 'Chuyên đề 5 (Mức 4 • Tiếp tuyến chung trong): R = 5 cm, r = 3 cm, OO\' = 17 cm', 'Cho hai đường tròn (O; 5 cm) và (O\'; 3 cm) ở ngoài nhau có OO\' = 17 cm. Tính độ dài đoạn tiếp tuyến chung trong CD = √(OO\'² − (R + r)²):', [
        mkS('Dòng 1: R + r = 8 cm ⇒ CD = √(17² − 8²) =', 'CD =', 'cm', ['15'], '√(289 − 64) = √225 = 15 cm!')
      ], 'Kẻ O\'K // CD cắt tia OA kéo dài tại K ⇒ OK = R + r = 8 cm. Trong ΔOKO\' vuông tại K: CD = O\'K = √(17² − 8²) = 15 cm.'),

      mkE('cd5-e6', 4, 'Chuyên đề 6 (Mức 4 • Bồi dưỡng HSG): Chu vi ΔMCD bằng 2·MA (Tiếp tuyến thứ 3)', 'Từ M ngoài (O), kẻ 2 tiếp tuyến MA = MB = 15 cm. Lấy điểm E bất kỳ trên cung nhỏ AB, kẻ tiếp tuyến tại E cắt MA, MB lần lượt tại C và D. Tính chu vi ΔMCD (nhớ CE = CA, DE = DB!):', [
        mkS('Dòng 1: Chu vi ΔMCD = MC + CD + MD = (MC + CA) + (MD + DB) = MA + MB =', 'P_ΔMCD =', 'cm', ['30'], '15 + 15 = 30 cm (không đổi khi E chạy trên cung nhỏ AB!)')
      ], 'Theo tính chất 2 tiếp tuyến cắt nhau: CE = CA và DE = DB ⇒ P_ΔMCD = MC + CE + ED + DM = (MC + CA) + (MD + DB) = MA + MB = 2·15 = 30 cm!')
    ];
  }
})();
