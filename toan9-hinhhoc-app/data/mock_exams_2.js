// BỘ ĐỀ THI THỬ VÀO LỚP 10 (CHUẨN 34 CÂU — KẾT NỐI TRI THỨC — HƯNG YÊN)
// Phần 2: Đề 03 (Đề Luyện Tương Tự Số 1) & Đề 04 (Đề Luyện Tương Tự Số 2)

(() => {
  window.MOCK_EXAMS = window.MOCK_EXAMS || [];

  const q1 = (n, prompt, a, b, c, d, answer, explain, diagram = null) => ({
    num: n, type: 'mcq', prompt,
    options: [
      { value: 'a', label: a },
      { value: 'b', label: b },
      { value: 'c', label: c },
      { value: 'd', label: d }
    ],
    answer, explain, diagram
  });

  const q2 = (n, prompt, items, diagram = null) => ({
    num: n, type: 'tf', prompt, items, diagram
  });

  const q3 = (n, prompt, accepts, unit, explain, diagram = null) => ({
    num: n, type: 'short', prompt, accepts, unit, explain, diagram
  });

  const svgTower = (h, deg) => () => `
    <svg viewBox="0 0 320 145" style="max-width:320px; width:100%; height:auto;">
      <rect width="320" height="145" rx="12" fill="#f0f9ff" stroke="#bae6fd"/>
      <line x1="28" y1="118" x2="292" y2="118" stroke="#0284c7" stroke-width="2.5"/>
      <line x1="255" y1="118" x2="255" y2="28" stroke="#7c3aed" stroke-width="5"/>
      <line x1="55" y1="118" x2="255" y2="28" stroke="#4f46e5" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="150" y1="28" x2="255" y2="28" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
      <path d="M 218 28 A 37 37 0 0 0 223 42" fill="none" stroke="#e11d48" stroke-width="2"/>
      <text x="196" y="45" font-size="12" font-weight="800" fill="#e11d48">${deg}°</text>
      <text x="263" y="78" font-size="12" font-weight="800" fill="#7c3aed">${h} m</text>
      <circle cx="55" cy="118" r="4" fill="#0f172a"/>
      <text x="44" y="135" font-size="12" font-weight="800" fill="#0f172a">B</text>
      <text x="248" y="135" font-size="12" font-weight="800" fill="#0f172a">H</text>
      <text x="263" y="25" font-size="12" font-weight="800" fill="#0f172a">A</text>
    </svg>
  `;

  // =========================================================================
  // ĐỀ 03 — ĐỀ LUYỆN TƯƠNG TỰ SỐ 1 (PHONG CÁCH MÃ 121E • TỔNG HỢP HK1)
  // =========================================================================
  window.MOCK_EXAMS.push({
    id: 'exam-03',
    code: 'Đề Luyện 01',
    title: 'Đề Thi Thử Số 03 — Đề Luyện Tương Tự Số 1 (Tổng hợp HK1)',
    shortTitle: 'Đề 03 (Tương tự 1)',
    durationMin: 90,
    levelTag: 'Mức Khá → Giỏi',
    desc: 'Thiết kế 34 câu mới 100% tương tự Đề 121E: PT ẩn ở mẫu, BPT trung bình, lên dốc xuống dốc, rút gọn nguyên tố, cột cờ 2 góc nâng, tối ưu lợi nhuận và diện tích 2 tiếp tuyến.',
    questions: [
      q1(1, 'Nghiệm của phương trình (x − 2)/(x − 1) + 4/[(x − 1)(x − 3)] = (x + 2)/(x − 3) là:',
        'S = {2}', 'S = {3}', 'S = {1}', 'S = {−2}', 'a',
        'ĐK x ≠ 1, x ≠ 3. Quy đồng: (x − 2)(x − 3) + 4 = (x + 2)(x − 1) ⇔ x² − 5x + 10 = x² + x − 2 ⇔ 6x = 12 ⇔ x = 2 (thỏa mãn).'),
      q1(2, 'Bạn Minh kiểm tra 2 lần môn Tin học đạt 68 và 74 điểm (thang 100). Để điểm trung bình sau 3 lần đạt ít nhất 78 điểm thì lần thứ ba Minh phải đạt ít nhất bao nhiêu điểm?',
        '88', '90', '92', '94', 'c',
        '(68 + 74 + x)/3 ≥ 78 ⇔ 142 + x ≥ 234 ⇔ x ≥ 92.'),
      q1(3, 'Diện tích hình quạt tròn có bán kính 10 cm và số đo cung bằng 72° là:',
        '10π cm²', '20π cm²', '15π cm²', '25π cm²', 'b',
        'S = (π·10²·72)/360 = 100π/5 = 20π cm².'),
      q1(4, 'Rút gọn biểu thức A = (√10 − √2)/(√5 − 1) − 4/(√2 + 1) + 3√(3 − 2√2) ta được:',
        'A = 1', 'A = 2', 'A = 3', 'A = √2', 'a',
        'A = √2 − 4(√2 − 1) + 3(√2 − 1) = √2 − (√2 − 1) = 1.'),
      q1(5, 'Cho hai đường thẳng (d₁): y = (m² − 1)x + 5 và (d₂): y = 3x + m + 3. Giá trị của m để (d₁) song song với (d₂) là:',
        'm = 2', 'm = −2', 'm ∈ {2; −2}', 'm = 4', 'b',
        'Song song ⇔ m² − 1 = 3 và 5 ≠ m + 3 ⇔ m = ±2 và m ≠ 2 ⇒ m = −2.'),
      q1(6, 'Quãng đường AB gồm đoạn lên dốc 6 km và xuống dốc 12 km. Đi A→B hết 1 giờ 30 phút (= 3/2 giờ), đi B→A hết 2 giờ. Gọi vận tốc lên dốc là x, xuống dốc là y (y > x > 0). Hệ phương trình đúng là:',
        '{ 6/x + 12/y = 3/2 ; 12/x + 6/y = 2 }',
        '{ 6/x + 12/y = 2 ; 12/x + 6/y = 3/2 }',
        '{ 6x + 12y = 3/2 ; 12x + 6y = 2 }',
        '{ 6/y + 12/x = 3/2 ; 12/y + 6/x = 2 }', 'a',
        'Đi A→B: 6/x + 12/y = 3/2; về B→A: 12/x + 6/y = 2.'),
      q1(7, 'Hệ phương trình nào dưới đây là hệ phương trình bậc nhất hai ẩn?',
        '{ 2x − 5y = 7 ; x + 3y = −1 }',
        '{ x² + y = 2 ; 2x − y = 1 }',
        '{ 0x + 0y = 3 ; x + y = 5 }',
        '{ 1/x + y = 2 ; x − y = 4 }', 'a',
        'Hệ A có cả hai phương trình đều là bậc nhất hai ẩn với hệ số (a,b) ≠ (0,0).'),
      q1(8, 'Giá trị của biểu thức N = 8·cos 54° / sin 36° − 5·tan 22°·tan 68° + cos 60° là:',
        '5/2', '7/2', '9/2', '3', 'b',
        'cos 54° = sin 36°; tan 22°·tan 68° = 1; cos 60° = 1/2 ⇒ N = 8 − 5 + 1/2 = 7/2.'),
      q1(9, 'Từ điểm M nằm ngoài đường tròn (O; R) kẻ tiếp tuyến MA (A là tiếp điểm). Biết MA = R, số đo góc ∠AMO bằng:',
        '30°', '45°', '60°', '90°', 'b',
        'tan(∠AMO) = OA/MA = R/R = 1 ⇒ ∠AMO = 45°.'),
      q1(10, 'Cho đường tròn (O; 8 cm) và đường thẳng d có khoảng cách từ O đến d bằng 5 cm. Số điểm chung của d và (O) là:',
        '0', '1', '2', '3', 'c',
        'Vì d = 5 < R = 8 nên đường thẳng cắt đường tròn tại 2 điểm phân biệt.'),
      q1(11, 'Cho hai đường tròn (O; R) và (O\'; r) với R > r, đặt d = OO\'. Hai đường tròn cắt nhau khi và chỉ khi:',
        'd = R + r', 'd = R − r', 'R − r < d < R + r', 'd > R + r', 'c',
        'Hai đường tròn cắt nhau ⇔ R − r < d < R + r.'),
      q1(12, 'Khi m = 2 thì hệ phương trình { mx + y = 5 ; 3x − my = 4 } có nghiệm là:',
        '(2; 1)', '(1; 3)', '(3; −1)', '(2; −1)', 'a',
        'Với m = 2: { 2x + y = 5 ; 3x − 2y = 4 }. Nhân PT(1) với 2 rồi cộng PT(2): 7x = 14 ⇒ x = 2 ⇒ y = 1.'),
      q1(13, 'Cho đường tròn (O; 10 cm), khoảng cách từ tâm O đến dây cung AB là 6 cm. Độ dài dây cung AB bằng:',
        '8 cm', '12 cm', '16 cm', '4√3 cm', 'c',
        'HB = √(10² − 6²) = 8 cm ⇒ AB = 2HB = 16 cm.'),
      q1(14, 'Cho (O; 7 cm) và (I; 4 cm). Nếu OI = 11 cm thì hai đường tròn:',
        'Cắt nhau', 'Tiếp xúc ngoài', 'Tiếp xúc trong', 'Ở ngoài nhau', 'b',
        'Vì OI = 11 = 7 + 4 = R + r nên hai đường tròn tiếp xúc ngoài.'),
      q1(15, 'Độ dài của một đường tròn bằng 31,4 cm (lấy π ≈ 3,14). Bán kính của đường tròn đó bằng:',
        '5 cm', '10 cm', '2,5 cm', '15 cm', 'a',
        'C = 2πR ⇒ R = 31,4 / (2·3,14) = 5 cm.'),
      q1(16, 'Cho đường tròn (O; R), vẽ dây AB = R. Số đo của cung LỚN AB bằng:',
        '60°', '120°', '240°', '300°', 'd',
        'ΔOAB đều ⇒ ∠AOB = 60° ⇒ cung nhỏ AB = 60° ⇒ cung lớn AB = 360° − 60° = 300°.'),
      q1(17, 'Biết hệ { ax − 2y = 4 ; 3x + by = −1 } nhận cặp số (1; −1) là nghiệm. Giá trị của a, b là:',
        'a = 2, b = 4', 'a = 2, b = −4', 'a = 6, b = 4', 'a = −2, b = 4', 'a',
        'Thay x = 1, y = −1: a + 2 = 4 ⇒ a = 2; 3 − b = −1 ⇒ b = 4.'),
      q1(18, 'Giá trị của biểu thức 30 / tan 40° (làm tròn đến chữ số hàng phần mười) là:',
        '35,8', '25,2', '46,7', '38,5', 'a',
        '30 / tan 40° ≈ 30 / 0,8391 ≈ 35,75 ≈ 35,8.'),
      q1(19, 'Cho các số thực a, b thỏa mãn a² + b² = 18. Giá trị nhỏ nhất của biểu thức P = ab + 6(a + b) + 2026 là:',
        '1999', '2006', '2017', '2000', 'a',
        'Đặt t = a + b ⇒ t ∈ [−6; 6]. Thay ab = (t² − 18)/2 ⇒ P = (1/2)t² + 6t + 2017 = (1/2)(t + 6)² + 1999 ≥ 1999 (đạt tại a = b = −3).'),
      q1(20, 'Từ đỉnh tháp quan sát cao 40 m so với mặt nước biển, người ta nhìn thấy một con tàu dưới góc hạ 30°. Khoảng cách từ con tàu đến chân tháp bằng:',
        '40√3 m', '(40√3)/3 m', '20 m', '80 m', 'a',
        'BH = 40 / tan 30° = 40√3 m.', svgTower(40, 30)),
      q1(21, 'Phương trình nào sau đây là phương trình tích?',
        '(x − 1)(2x + 5) = 0', '(x − 1)(2x + 5) = 3', 'x(x + 2) + 1 = 0', '(x + 1)² = 4', 'a',
        'Phương trình tích có vế trái là tích các nhân tử và vế phải bằng 0.'),
      q1(22, 'Trong một đường tròn, khẳng định nào sau đây ĐÚNG?',
        'Đường kính là dây cung nhỏ nhất.',
        'Đường kính vuông góc với một dây thì đi qua trung điểm của dây ấy.',
        'Hai dây bằng nhau thì dây này gần tâm hơn dây kia.',
        'Dây nào xa tâm hơn thì dây đó lớn hơn.', 'b',
        'Định lí quan hệ vuông góc giữa đường kính và dây: đường kính vuông góc với dây thì đi qua trung điểm dây ấy.'),
      q1(23, 'Nghiệm của bất phương trình 3x(x − 2) − 2x(x + 1) ≤ (x − 3)² là:',
        'x ≥ −9/2', 'x ≤ −9/2', 'x ≥ 9/2', 'x ≤ 9/2', 'a',
        'x² − 8x ≤ x² − 6x + 9 ⇔ −2x ≤ 9 ⇔ x ≥ −9/2.'),
      q1(24, 'Cho biểu thức A = (4√x)/(√x + 1) với x ≥ 0. Giá trị của A tại x = 9 là:',
        '3', '4', '2', '6', 'a',
        'Tại x = 9 (√x = 3): A = (4·3)/(3 + 1) = 12/4 = 3.'),
      q1(25, 'Kết quả rút gọn biểu thức √(48y³) / √(3y) với y > 0 là:',
        '4y', '16y', '4y²', '−4y', 'a',
        '√(48y³ / 3y) = √(16y²) = 4y (vì y > 0).'),
      q1(26, 'Điều kiện xác định của phương trình √(x + 2) − √(3x) = 2x − 2 là:',
        'x ≥ −2', 'x > 0', 'x ≥ 0', 'x ≥ 1', 'c',
        'x + 2 ≥ 0 và 3x ≥ 0 ⇔ x ≥ 0.'),

      // PHẦN II: ĐÚNG / SAI
      q2(27, 'Cho biểu thức A = √x/(√x − 3) − 6√x/(x − 9) − 3/(√x + 3). Xét tính Đúng/Sai:', [
        { label: 'a)', text: 'Điều kiện xác định của A là x ≥ 0, x ≠ 9.', answer: true, explain: 'x ≥ 0 và √x − 3 ≠ 0 ⇔ x ≥ 0, x ≠ 9 (Đúng).' },
        { label: 'b)', text: 'Rút gọn biểu thức A được A = (√x − 3)/(√x + 3).', answer: true, explain: 'Tử số = x + 3√x − 6√x − 3√x + 9 = (√x − 3)² ⇒ A = (√x − 3)/(√x + 3) (Đúng).' },
        { label: 'c)', text: 'Tại x = 16, giá trị của A bằng 1/7.', answer: true, explain: 'Tại x = 16: A = (4 − 3)/(4 + 3) = 1/7 (Đúng).' },
        { label: 'd)', text: 'Có đúng 2 giá trị nguyên dương của x để P = 1/A là số nguyên tố.', answer: false, explain: 'P = 1 + 6/(√x − 3). Các giá trị √x − 3 ∈ {1; 3; 6} cho 3 giá trị x ∈ {16; 36; 81} ứng với P ∈ {7; 3; 2} đều là số nguyên tố → Sai!' }
      ]),
      q2(28, 'Cho đường tròn (O; 5 cm), từ điểm M ngoài đường tròn sao cho OM = 10 cm kẻ hai tiếp tuyến MA, MB (A, B là tiếp điểm). Gọi H là giao điểm của OM và AB. Xét tính Đúng/Sai:', [
        { label: 'a)', text: 'OM vuông góc với AB tại trung điểm H của AB.', answer: true, explain: 'OA = OB và MA = MB nên OM là đường trung trực của AB (Đúng).' },
        { label: 'b)', text: 'Số đo góc ∠AOB bằng 120°.', answer: true, explain: 'cos(∠AOM) = OA/OM = 5/10 = 1/2 ⇒ ∠AOM = 60° ⇒ ∠AOB = 120° (Đúng).' },
        { label: 'c)', text: 'Độ dài đoạn thẳng OH bằng 3 cm.', answer: false, explain: 'Trong ΔOAM vuông tại A: OA² = OH·OM ⇒ OH = 25/10 = 2,5 cm (không phải 3 cm) → Sai!' },
        { label: 'd)', text: 'Chu vi tam giác MAB bằng 15√3 cm.', answer: true, explain: 'MA = MB = √(10² − 5²) = 5√3; ∠AMB = 60° nên ΔMAB đều ⇒ chu vi = 3·5√3 = 15√3 cm (Đúng).' }
      ]),

      // PHẦN III: TRẢ LỜI NGẮN
      q3(29, 'Tìm nghiệm của phương trình √(x + 2) − √(3x) = 2x − 2:',
        ['1'], '',
        'ĐK x ≥ 0. Nhân liên hợp: (2 − 2x)/(√(x+2) + √(3x)) = 2x − 2 ⇔ (2x − 2)[1 + 1/(√(x+2) + √(3x))] = 0 ⇔ x = 1.'),
      q3(30, 'Trên nóc một tòa nhà có cột cờ thẳng cao 5 m. Từ vị trí A cao 6 m so với mặt đất nhìn thấy đỉnh và chân cột cờ dưới góc 55° và 45° so với phương nằm ngang. Tính chiều cao CH của tòa nhà (làm tròn 1 chữ số thập phân):',
        ['17.7', '17,7'], 'm',
        'AD = 5 / (tan 55° − tan 45°) ≈ 5 / 0,42815 ≈ 11,68 m ⇒ CD = AD·tan 45° ≈ 11,68 m ⇒ CH = 11,68 + 6 ≈ 17,7 m.'),
      q3(31, 'Cho hệ phương trình { mx + y = 3 ; x + my = 3 }. Tìm m ≠ ±1 để nghiệm duy nhất (x; y) của hệ thỏa mãn x + y = 2:',
        ['2'], '',
        'Cộng hai PT: (m + 1)(x + y) = 6 ⇒ x + y = 6/(m + 1) = 2 ⇔ m + 1 = 3 ⇔ m = 2.'),
      q3(32, 'Một nông trại bán sỉ nông sản cho công ty với giá m (triệu/tấn), chi phí sản xuất 40 triệu/tấn. Công ty nhập x tấn, tốn chi phí vận hành C(x) = x² + 10x (triệu) và bán lẻ 150 triệu/tấn; công ty luôn nhập x để lợi nhuận công ty cao nhất. Nông trại nên chọn giá m bằng bao nhiêu (triệu/tấn) để lợi nhuận cao nhất?',
        ['90'], 'triệu/tấn',
        'L_ct = −x² + (140 − m)x đạt max tại x = (140 − m)/2. L_nt = (m − 40)(140 − m)/2 đạt max tại m = (40 + 140)/2 = 90 triệu/tấn.'),
      q3(33, 'Cho A = (√x − 2)/2 và B = (x + 8)/(x√x − 8) + √x/(x + 2√x + 4) + 1/(2 − √x) với x ≥ 0, x ≠ 4. Đặt P = A/B. Tìm giá trị nhỏ nhất của P:',
        ['2'], '',
        'Rút gọn B = (√x − 2)/(x + 2√x + 4) ⇒ P = (x + 2√x + 4)/2 ≥ 4/2 = 2 (đạt khi x = 0).'),
      q3(34, 'Cho đường tròn (O; 6 cm) và điểm M sao cho OM = 12 cm. Từ M vẽ hai tiếp tuyến MA, MB. Tính diện tích phần giới hạn bởi MA, MB và cung nhỏ AB (làm tròn đến hàng đơn vị):',
        ['25'], 'cm²',
        '∠AOB = 120°, MA = 6√3 ⇒ S = S_OAMB − S_quạt = 36√3 − 12π ≈ 62,35 − 37,70 = 24,65 ≈ 25 cm².')
    ]
  });

  // =========================================================================
  // ĐỀ 04 — ĐỀ LUYỆN TƯƠNG TỰ SỐ 2 (PHONG CÁCH THCS LẠC ĐẠO • CHINH PHỤC 9–10)
  // =========================================================================
  window.MOCK_EXAMS.push({
    id: 'exam-04',
    code: 'Đề Luyện 02',
    title: 'Đề Thi Thử Số 04 — Đề Luyện Tương Tự Số 2 (Chinh phục 9–10)',
    shortTitle: 'Đề 04 (Tương tự 2)',
    durationMin: 90,
    levelTag: 'Chinh phục 9–10',
    desc: 'Thiết kế 34 câu mới 100% tương tự Đề THCS Lạc Đạo: lãi suất 2 ngân hàng, bài toán Newton bò ăn cỏ, PT phân thức 2028, 2 đội công nhân và hệ thức lượng tam giác vuông.',
    questions: [
      q1(1, 'Bác Lan có 800 triệu đồng gửi vào hai ngân hàng A (lãi suất 6%/năm) và B (lãi suất 8%/năm). Sau 1 năm bác thu được cả gốc lẫn lãi là 854 triệu đồng. Số tiền bác gửi vào ngân hàng A là:',
        '300 triệu đồng', '500 triệu đồng', '450 triệu đồng', '350 triệu đồng', 'b',
        'Hệ { x + y = 800 ; 0,06x + 0,08y = 54 } ⇒ 2y = 600 ⇒ y = 300 ⇒ x = 500 triệu đồng.'),
      q1(2, 'Cho ΔDEF vuông tại D, ∠E = 60° thì cos E bằng:',
        '1/2', '√3/2', '√2/2', '1', 'a',
        'cos 60° = 1/2.'),
      q1(3, 'Cho ΔABC vuông tại A, biết AB = 6 cm, ∠C = 30°. Độ dài cạnh BC là:',
        '12 cm', '6√3 cm', '4√3 cm', '3√3 cm', 'a',
        'BC = AB / sin 30° = 6 / (1/2) = 12 cm.'),
      q1(4, 'Từ đỉnh ngọn hải đăng cao 120 m, người ta nhìn thấy chiếc tàu theo góc hạ 25° so với phương nằm ngang. Khoảng cách từ chân tháp đến tàu (làm tròn đến mét) là:',
        '257 m', '56 m', '284 m', '132 m', 'a',
        'BH = 120 / tan 25° ≈ 120 / 0,4663 ≈ 257 m.', svgTower(120, 25)),
      q1(5, 'Điều kiện xác định của phương trình 3x/(x − 4) = 7/(x + 5) là:',
        'x ≠ 4', 'x ≠ 4 và x ≠ −5', 'x ≠ −5', 'x ≠ 4 hoặc x ≠ −5', 'b',
        'Cả hai mẫu khác 0 đồng thời: x ≠ 4 và x ≠ −5.'),
      q1(6, 'Căn bậc hai số học của 9 là:',
        '3 và −3', '3', '−3', '81', 'b',
        'Căn bậc hai SỐ HỌC của số dương 9 là số không âm √9 = 3.'),
      q1(7, 'Một ô tô đi từ A đến B với vận tốc 40 km/h, lúc về B→A đi với vận tốc 60 km/h. Biết thời gian đi nhiều hơn thời gian về là 1 giờ. Quãng đường AB dài:',
        '100 km', '120 km', '150 km', '80 km', 'b',
        'x/40 − x/60 = 1 ⇔ x/120 = 1 ⇔ x = 120 km.'),
      q1(8, 'Phương trình nào sau đây là phương trình bậc nhất hai ẩn?',
        '2x − 5y = 9', 'x² − y = 1', 'xy + 2 = 0', '3/x + y = 4', 'a',
        '2x − 5y = 9 có dạng chuẩn ax + by = c.'),
      q1(9, 'Giá trị của a, b để hệ { ax + 2y = 8 ; 2x − by = 1 } có nghiệm (2; 1) là:',
        'a = 3, b = 3', 'a = 3, b = −3', 'a = 2, b = 3', 'a = 4, b = 3', 'a',
        'Thay (2; 1): 2a + 2 = 8 ⇒ a = 3; 4 − b = 1 ⇒ b = 3.'),
      q1(10, 'Số nghiệm nguyên dương của bất phương trình 11 − 3x > −7 là:',
        '4', '5', '6', '7', 'b',
        '−3x > −18 ⇔ x < 6 ⇒ x ∈ {1; 2; 3; 4; 5}: có 5 nghiệm nguyên dương.'),
      q1(11, 'Rút gọn biểu thức √(9 − 6x + x²) với x < 3 ta được:',
        'x − 3', '3 − x', 'x + 3', '−x − 3', 'b',
        '√((3 − x)²) = |3 − x| = 3 − x (do x < 3 ⇒ 3 − x > 0).'),
      q1(12, 'Cho a < b, bất đẳng thức nào sau đây là ĐÚNG?',
        '−2a < −2b', '3a + 1 > 3b + 1', '−4a + 5 > −4b + 2', 'a − 3 > b − 2', 'c',
        'a < b ⇒ −4a > −4b ⇒ −4a + 5 > −4b + 5 > −4b + 2.'),
      q1(13, 'Nghiệm của phương trình 2/(x − 2) − 3/(x + 1) = 0 là:',
        'S = {8}', 'S = {−8}', 'S = {4}', 'S = {2}', 'a',
        '2(x + 1) − 3(x − 2) = 0 ⇔ −x + 8 = 0 ⇔ x = 8 (thỏa mãn ĐK).'),
      q1(14, 'Một khúc sông rộng 150 m. Chiếc đò bị dòng nước đẩy phải chèo 250 m mới tới bờ bên kia. Dòng nước đã đẩy chiếc đò đi một góc α xấp xỉ:',
        '53°', '37°', '45°', '60°', 'a',
        'cos α = 150/250 = 0,6 ⇒ α ≈ 53,13° ≈ 53°.'),
      q1(15, 'Tâm đối xứng của đường tròn (O; R) là:',
        'Mọi điểm trên đường tròn', 'Tâm O của đường tròn', 'Không có tâm đối xứng', 'Vô số điểm', 'b',
        'Đường tròn có duy nhất 1 tâm đối xứng chính là tâm O.'),
      q1(16, 'Cho ΔABC vuông tại A, khẳng định nào sau đây SAI?',
        'sin B = cos C', 'sin²B + sin²C = 1', 'tan B · tan C = 1', 'cos B / sin C = 2', 'd',
        'Vì B + C = 90° nên cos B = sin C ⇒ cos B / sin C = 1 ≠ 2 → Câu D sai.'),
      q1(17, 'Hệ phương trình { 3x − y = 5 ; x + y = 3 } có nghiệm duy nhất (x; y). Giá trị của biểu thức 2026x − y² bằng:',
        '4051', '4052', '2025', '4053', 'a',
        'Cộng 2 PT: 4x = 8 ⇒ x = 2 ⇒ y = 1. Vậy 2026·2 − 1² = 4052 − 1 = 4051.'),
      q1(18, 'Cặp số nào sau đây là nghiệm của phương trình 3x + 2y = 7?',
        '(1; 2)', '(2; 1)', '(−1; 4)', '(3; 1)', 'a',
        '3·1 + 2·2 = 7 (đúng).'),
      q1(19, 'Nghiệm tổng quát của phương trình 3x − y = 5 là:',
        '{ x ∈ ℝ ; y = 3x − 5 }', '{ x ∈ ℝ ; y = 3x + 5 }', '{ x ∈ ℝ ; y = −3x + 5 }', '{ x ∈ ℝ ; y = 5 − 3x }', 'a',
        'Chuyển y sang phải, 5 sang trái: y = 3x − 5 với x ∈ ℝ.'),
      q1(20, 'Cho góc nhọn α biết cos α = 4/5. Khi đó tan α bằng:',
        '3/4', '4/3', '3/5', '5/4', 'a',
        'sin α = √(1 − 16/25) = 3/5 ⇒ tan α = sin α / cos α = 3/4.'),
      q1(21, 'Cho đường tròn (O; 9 cm) và điểm M nằm trong đường tròn (O; 9 cm). Độ dài OM luôn:',
        'Nhỏ hơn 9 cm', 'Lớn hơn 9 cm', 'Bằng 9 cm', 'Lớn hơn hoặc bằng 9 cm', 'a',
        'Điểm M nằm trong (O; R) ⇔ OM < R = 9 cm.'),
      q1(22, 'Cho ΔABC vuông tại A, đường cao AH. Biết HB = 9 cm, HC = 16 cm. Độ dài đường cao AH bằng:',
        '10 cm', '12 cm', '14 cm', '15 cm', 'b',
        'AH² = HB·HC = 9·16 = 144 ⇒ AH = 12 cm.'),
      q1(23, 'Phương trình (2x − 1)² = 6x − 3 có hai nghiệm là x = a, x = b. Giá trị của 4ab bằng:',
        '2', '−2', '4', '−4', 'c',
        '(2x − 1)² − 3(2x − 1) = 0 ⇔ (2x − 1)(2x − 4) = 0 ⇒ a = 1/2, b = 2 ⇒ 4ab = 4·(1/2)·2 = 4.'),
      q1(24, 'Điều kiện xác định của biểu thức √(6 − 3x) là:',
        'x ≥ 2', 'x ≤ 2', 'x < 2', 'x ≤ −2', 'b',
        '6 − 3x ≥ 0 ⇔ 3x ≤ 6 ⇔ x ≤ 2.'),
      q1(25, 'Cho ΔMNP vuông tại P, khi đó sin M bằng:',
        'NP / MN', 'MP / MN', 'NP / MP', 'MN / NP', 'a',
        'ΔMNP vuông tại P có cạnh huyền MN, cạnh đối góc M là NP ⇒ sin M = NP / MN.'),
      q1(26, 'Tập nghiệm của phương trình (x − 2025)(x + 2027) = 0 là:',
        '{2025; −2027}', '{−2025; 2027}', '{2025; 2027}', '{−2025; −2027}', 'a',
        'x = 2025 hoặc x = −2027.'),

      // PHẦN II: ĐÚNG / SAI
      q2(27, 'Bạn Nam có 50.000 đồng, muốn mua 1 hộp màu giá 15.000 đồng và x quyển vở giá 4.000 đồng/quyển. Xét tính Đúng/Sai:', [
        { label: 'a)', text: 'Bất phương trình biểu diễn số tiền Nam chi không vượt quá số tiền đang có là 15000 + 4000x ≤ 50000.', answer: true, explain: 'Tổng tiền mua không vượt quá 50.000đ ⇒ 15000 + 4000x ≤ 50000 (Đúng).' },
        { label: 'b)', text: 'Với số tiền đó, Nam có thể mua 1 hộp màu và tối đa 8 quyển vở.', answer: true, explain: '4000x ≤ 35000 ⇔ x ≤ 8,75 ⇒ tối đa 8 quyển (Đúng).' },
        { label: 'c)', text: 'Nếu Nam mua 1 hộp màu và 8 quyển vở thì còn thừa 5.000 đồng.', answer: false, explain: '15000 + 8·4000 = 47.000đ ⇒ còn thừa 3.000đ (không phải 5.000đ) → Sai!' },
        { label: 'd)', text: 'Nếu Nam mua 2 hộp màu và 5 quyển vở thì vừa đủ hết 50.000 đồng.', answer: true, explain: '2·15000 + 5·4000 = 30.000 + 20.000 = 50.000đ (Đúng).' }
      ]),
      q2(28, 'Cho ΔABC vuông tại A, đường cao AH, biết AB = 6 cm và ∠B = 60°. Xét tính Đúng/Sai:', [
        { label: 'a)', text: 'Độ dài cạnh huyền BC bằng 12 cm.', answer: true, explain: 'BC = AB / cos 60° = 6 / (1/2) = 12 cm (Đúng).' },
        { label: 'b)', text: 'Độ dài cạnh AC bằng 6√3 cm.', answer: true, explain: 'AC = AB·tan 60° = 6√3 cm (Đúng).' },
        { label: 'c)', text: 'Độ dài đường cao AH bằng 3√3 cm.', answer: true, explain: 'AH = AB·sin 60° = 6·(√3/2) = 3√3 cm (Đúng).' },
        { label: 'd)', text: 'Diện tích ΔABC bằng 36√3 cm².', answer: false, explain: 'S = (1/2)·AB·AC = (1/2)·6·6√3 = 18√3 cm² (không phải 36√3) → Sai!' }
      ]),

      // PHẦN III: TRẢ LỜI NGẮN
      q3(29, 'Một cái cây cao 6 m có bóng in trên mặt đất dài 4 m. Tính góc tạo bởi tia nắng mặt trời với mặt đất lúc đó (làm tròn đến chữ số thập phân thứ nhất):',
        ['56.3', '56,3'], '°',
        'tan α = 6/4 = 1,5 ⇒ α ≈ 56,31° ≈ 56,3°.'),
      q3(30, 'Cho ΔABC vuông tại C có AB = 20 và cos A = 4/5. Độ dài cạnh AC bằng bao nhiêu?',
        ['16'], '',
        'cos A = AC / AB ⇒ AC = 20·(4/5) = 16.'),
      q3(31, 'Trên một cánh đồng cỏ mọc đều như nhau, 12 con bò ăn hết cỏ trong 4 tuần, 9 con bò ăn hết cỏ trong 6 tuần. Hỏi bao nhiêu con bò ăn hết cỏ trên cánh đồng đó trong 12 tuần?',
        ['6'], 'con bò',
        'Hệ { a + 4b = 48 ; a + 6b = 54 } ⇒ b = 3, a = 36. Trong 12 tuần: 36 + 12·3 = 72 ⇒ 72 : 12 = 6 con bò.'),
      q3(32, 'Giải phương trình (x − 2)/2026 + (x − 3)/2025 = (x − 4)/2024 + (x − 5)/2023. Giá trị của x bằng bao nhiêu?',
        ['2028'], '',
        'Trừ 1 vào mỗi phân thức ở hai vế được (x − 2028)(1/2026 + 1/2025 − 1/2024 − 1/2023) = 0 ⇔ x = 2028.'),
      q3(33, 'Hai đội công nhân cùng làm một công việc thì xong trong 6 giờ. Nếu đội I làm 2 giờ và đội II làm 3 giờ thì hoàn thành được 13/30 công việc. Hỏi đội I làm một mình hoàn thành công việc trong bao nhiêu giờ?',
        ['15'], 'giờ',
        'Hệ { u + v = 1/6 ; 2u + 3v = 13/30 } ⇒ v = 13/30 − 2/6 = 1/10 ⇒ u = 1/6 − 1/10 = 1/15 ⇒ đội I làm riêng mất 15 giờ.'),
      q3(34, 'Cho hệ phương trình { x + 3y = m + 2 ; 2x − y = 3m − 1 } (m là tham số). Tìm m để hệ có nghiệm duy nhất (x; y) thỏa mãn x + y = −2:',
        ['-2'], '',
        'Giải hệ theo m: x = (10m − 1)/7, y = (5 − m)/7 ⇒ x + y = (9m + 4)/7 = −2 ⇔ 9m = −18 ⇔ m = −2.')
    ]
  });
})();
