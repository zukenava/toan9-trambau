// BỘ ĐỀ THI THỬ VÀO LỚP 10 (CHUẨN 34 CÂU — KẾT NỐI TRI THỨC — HƯNG YÊN)
// Phần 1: Đề 01 (Mã 121E — Tháng 12+1) & Đề 02 (THCS Lạc Đạo — CĐOT)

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

  // Mini SVG helpers for exam questions
  const svgLighthouse = (h, deg) => () => `
    <svg viewBox="0 0 320 145" style="max-width:320px; width:100%; height:auto;">
      <rect width="320" height="145" rx="12" fill="#f0f9ff" stroke="#bae6fd"/>
      <line x1="28" y1="118" x2="292" y2="118" stroke="#0284c7" stroke-width="2.5"/>
      <line x1="255" y1="118" x2="255" y2="28" stroke="#dc2626" stroke-width="5"/>
      <polygon points="248,28 262,28 255,16" fill="#dc2626"/>
      <line x1="55" y1="118" x2="255" y2="28" stroke="#4f46e5" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="150" y1="28" x2="255" y2="28" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
      <path d="M 218 28 A 37 37 0 0 0 223 42" fill="none" stroke="#e11d48" stroke-width="2"/>
      <text x="196" y="45" font-size="12" font-weight="800" fill="#e11d48">${deg}°</text>
      <text x="263" y="78" font-size="12" font-weight="800" fill="#dc2626">${h} m</text>
      <circle cx="55" cy="118" r="4" fill="#0f172a"/>
      <text x="44" y="135" font-size="12" font-weight="800" fill="#0f172a">Tàu / Đảo</text>
      <text x="248" y="135" font-size="12" font-weight="800" fill="#0f172a">H</text>
      <text x="263" y="25" font-size="12" font-weight="800" fill="#0f172a">A</text>
    </svg>
  `;

  const svgAntenna = (antH, eyeH, a1, a2) => () => `
    <svg viewBox="0 0 320 175" style="max-width:320px; width:100%; height:auto;">
      <rect width="320" height="175" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
      <line x1="20" y1="152" x2="300" y2="152" stroke="#334155" stroke-width="2"/>
      <rect x="42" y="110" width="44" height="42" fill="#c7d2fe" stroke="#4f46e5" stroke-width="2"/>
      <rect x="218" y="58" width="54" height="94" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
      <line x1="218" y1="58" x2="218" y2="20" stroke="#0f172a" stroke-width="3"/>
      <line x1="86" y1="110" x2="218" y2="110" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="86" y1="110" x2="218" y2="58" stroke="#0284c7" stroke-width="2"/>
      <line x1="86" y1="110" x2="218" y2="20" stroke="#7c3aed" stroke-width="2"/>
      <text x="72" y="106" font-size="12" font-weight="800" fill="#0f172a">A</text>
      <text x="224" y="22" font-size="12" font-weight="800" fill="#0f172a">B (${antH}m)</text>
      <text x="224" y="55" font-size="12" font-weight="800" fill="#e11d48">C</text>
      <text x="224" y="114" font-size="12" font-weight="800" fill="#0f172a">D</text>
      <text x="212" y="168" font-size="12" font-weight="800" fill="#0f172a">H</text>
      <text x="90" y="138" font-size="11.5" font-weight="800" fill="#4f46e5">${eyeH}m</text>
      <text x="128" y="104" font-size="11" font-weight="800" fill="#0284c7">${a2}°</text>
      <text x="118" y="84" font-size="11" font-weight="800" fill="#7c3aed">${a1}°</text>
    </svg>
  `;

  const svgTwoTangents = (r, om) => () => `
    <svg viewBox="0 0 300 155" style="max-width:300px; width:100%; height:auto;">
      <rect width="300" height="155" rx="12" fill="#f0fdf4" stroke="#bbf7d0"/>
      <circle cx="95" cy="78" r="46" fill="#ffffff" stroke="#16a34a" stroke-width="2.5"/>
      <line x1="95" y1="78" x2="235" y2="78" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="95" y1="78" x2="118" y2="38" stroke="#0284c7" stroke-width="2"/>
      <line x1="95" y1="78" x2="118" y2="118" stroke="#0284c7" stroke-width="2"/>
      <line x1="118" y1="38" x2="235" y2="78" stroke="#e11d48" stroke-width="2.5"/>
      <line x1="118" y1="118" x2="235" y2="78" stroke="#e11d48" stroke-width="2.5"/>
      <circle cx="95" cy="78" r="3" fill="#0f172a"/>
      <circle cx="235" cy="78" r="3" fill="#0f172a"/>
      <text x="80" y="82" font-size="12" font-weight="800" fill="#0f172a">O</text>
      <text x="115" y="30" font-size="12" font-weight="800" fill="#0f172a">A</text>
      <text x="115" y="134" font-size="12" font-weight="800" fill="#0f172a">B</text>
      <text x="242" y="82" font-size="12" font-weight="800" fill="#0f172a">M</text>
      <text x="88" y="58" font-size="11" font-weight="800" fill="#0284c7">R=${r}</text>
      <text x="155" y="73" font-size="11" font-weight="800" fill="#475569">OM=${om}</text>
    </svg>
  `;

  // =========================================================================
  // ĐỀ 01 — MÃ 121E (THÁNG 12+1 — KẾT NỐI TRI THỨC — HƯNG YÊN)
  // =========================================================================
  window.MOCK_EXAMS.push({
    id: 'exam-01',
    code: 'Mã 121E',
    title: 'Đề Thi Thử Số 01 — Chuẩn Tháng 12+1 (Hưng Yên • KNTT)',
    shortTitle: 'Đề 01 (Mã 121E)',
    durationMin: 90,
    levelTag: 'Chuẩn Đề Sở GD',
    desc: 'Gồm 34 câu chuẩn cấu trúc mới: 26 câu Trắc nghiệm nhiều phương án, 2 câu Đúng/Sai và 6 câu Trả lời ngắn (đã rà soát và hiệu chỉnh đầy đủ).',
    questions: [
      q1(1, 'Nghiệm nào dưới đây thỏa mãn phương trình (x − 1)/(x − 2) + 8/[(x − 2)(x − 4)] = (x + 3)/(x − 4)?',
        'S = {1}', 'S = {2/3}', 'S = {3}', 'S = {3/2 ; 1/2}', 'c',
        'ĐK: x ≠ 2, x ≠ 4. Quy đồng khử mẫu: (x − 1)(x − 4) + 8 = (x + 3)(x − 2) ⇔ x² − 5x + 12 = x² + x − 6 ⇔ 6x = 18 ⇔ x = 3 (thỏa mãn).'),
      q1(2, 'Bạn An học tiếng Anh ở trung tâm. Qua 2 bài kiểm tra bạn đạt lần lượt 61 và 66 điểm (thang 100). Để đạt điểm trung bình ít nhất là 70 sau 3 lần kiểm tra, ở lần thứ ba bạn An phải đạt ít nhất bao nhiêu điểm?',
        '79', '67', '87', '83', 'd',
        'Gọi điểm lần 3 là x. Ta có (61 + 66 + x)/3 ≥ 70 ⇔ 127 + x ≥ 210 ⇔ x ≥ 83.'),
      q1(3, 'Diện tích hình quạt tròn có bán kính 6 cm và số đo cung bằng 36° là:',
        '(6/5)π cm²', '(36/5)π cm²', '(18/5)π cm²', '(12/5)π cm²', 'c',
        'S = (π·R²·n)/360 = (π·36·36)/360 = 3,6π = (18/5)π cm².'),
      q1(4, 'Rút gọn biểu thức B = (√6 − √2)/(√3 − 1) − 3/(√2 + 1) + 2√(3 − 2√2) ta được:',
        'B = 1', 'B = 2', 'B = 3', 'B = 4', 'a',
        'B = √2 − 3(√2 − 1) + 2(√2 − 1) = √2 − (√2 − 1) = 1.'),
      q1(5, 'Cho hai đường thẳng (d₁): y = (a² + 1)x + 7 và (d₂): y = 5x + a + 5. Giá trị của a để hai đường thẳng song song với nhau là:',
        'a = 5', 'a ∈ {2; −2}', 'a = −2', 'a = 2', 'c',
        'Song song ⇔ a² + 1 = 5 và 7 ≠ a + 5 ⇔ a = ±2 và a ≠ 2 ⇒ a = −2.'),
      q1(6, 'Quãng đường AB gồm đoạn lên dốc dài 5 km và đoạn xuống dốc dài 10 km. Một người đi xe đạp từ A đến B hết 1 giờ 10 phút (= 7/6 giờ) và đi từ B về A hết 1 giờ 20 phút (= 4/3 giờ). Gọi vận tốc lên dốc là x (km/h), xuống dốc là y (km/h) với y > x > 0. Hệ phương trình biểu diễn bài toán là:',
        '{ 5/x + 10/y = 7/6 ; 10/x + 5/y = 4/3 }',
        '{ 5x + 10 = 7/6 ; 10x + 5y = 4/3 }',
        '{ 5x + 10 = 4/3 ; 10x + 5y = 7/6 }',
        '{ (4/3)x + (4/3)y = 5/10 ; 10x + 5y = 7/6 }', 'a',
        'Lúc đi A→B: lên 5 km, xuống 10 km ⇒ 5/x + 10/y = 7/6. Lúc về B→A ngược lại: 10/x + 5/y = 4/3.'),
      q1(7, 'Hệ phương trình nào dưới đây là hệ phương trình bậc nhất hai ẩn?',
        '{ x + 3y = 2 ; 31x² + 5y² = −1 }',
        '{ −4x + 7y = −10 ; 3x + 8y = −19 }',
        '{ 2x + 3y² = 1 ; −3x = 18 }',
        '{ 0,5x − 0,2y = −0,1 ; 0x + 0y = −0,4 }', 'b',
        'Hệ PT bậc nhất hai ẩn có dạng { ax + by = c ; a\'x + b\'y = c\' } với (a,b) ≠ (0,0) và (a\',b\') ≠ (0,0). Câu D có 0x + 0y = −0,4 nên loại.'),
      q1(8, 'Tính giá trị của biểu thức M = 6·sin 62° / cos 28° − 9·tan 35°·tan 55° + sin 45°:',
        '(6 + √2) / 2', '(6 − √2) / 2', '(−6 + √2) / 2', '(−6 − √2) / 2', 'c',
        'sin 62° = cos 28°, tan 35°·tan 55° = 1, sin 45° = √2/2 ⇒ M = 6 − 9 + √2/2 = (−6 + √2)/2.'),
      q1(9, 'Cho đường tròn (O; R). Từ điểm M nằm ngoài đường tròn kẻ tiếp tuyến MA (A là tiếp điểm). Nếu MA = R√3 thì số đo góc ∠AMO bằng:',
        '30°', '60°', '45°', '90°', 'a',
        'ΔOAM vuông tại A có tan(∠AMO) = OA/MA = R/(R√3) = 1/√3 ⇒ ∠AMO = 30°.'),
      q1(10, 'Cho đường tròn (O; 2027 cm), biết khoảng cách từ tâm O đến đường thẳng d bằng 2027 cm. Số điểm chung của đường thẳng d và đường tròn (O; 2027 cm) là:',
        '0', '1', '2', '3', 'b',
        'Vì khoảng cách d = R = 2027 cm nên đường thẳng tiếp xúc với đường tròn → có đúng 1 điểm chung.'),
      q1(11, 'Cho hai đường tròn (O; R) và (O\'; r) với R > r. Gọi d là khoảng cách OO\'. Đường tròn (O) tiếp xúc trong với đường tròn (O\') khi:',
        'd = R − r', 'd < R + r', 'd = R + r', 'R − r < d < R + r', 'a',
        'Hai đường tròn tiếp xúc trong khi và chỉ khi d = R − r (với R > r).'),
      q1(12, 'Khi m = −1 thì hệ phương trình { mx + y = 1 ; 4x + my = 2 } có nghiệm là:',
        '(x; y) = (−1; −2)', '(x; y) = (−2; −1)', '(x; y) = (2; 1)', '(x; y) = (1; 2)', 'd',
        'Với m = −1: { −x + y = 1 ; 4x − y = 2 }. Cộng hai PT: 3x = 3 ⇒ x = 1 ⇒ y = 2.'),
      q1(13, 'Cho đường tròn (O) có bán kính 6 cm, khoảng cách từ tâm O đến dây cung AB bằng 3 cm. Độ dài dây cung AB bằng:',
        '3 cm', '1,5 cm', '6√3 cm', '3√3 cm', 'c',
        'Gọi H là trung điểm AB ⇒ OH ⊥ AB ⇒ HB = √(R² − OH²) = √(36 − 9) = 3√3 ⇒ AB = 2HB = 6√3 cm.'),
      q1(14, 'Cho hai đường tròn (O; 5 cm) và (A; 3 cm). Nếu OA = 2 cm thì hai đường tròn:',
        'Không giao nhau', 'Tiếp xúc ngoài', 'Tiếp xúc trong', 'Cắt nhau', 'c',
        'Vì OA = 2 = 5 − 3 = R − r nên hai đường tròn tiếp xúc trong.'),
      q1(15, 'Độ dài của một đường tròn bằng 25,12 cm (lấy π ≈ 3,14). Đường kính của đường tròn đó bằng:',
        '4 cm', '4 m', '8 cm', '8 m', 'c',
        'C = π·d ⇒ d = 25,12 / 3,14 = 8 cm.'),
      q1(16, 'Cho đường tròn (O; R), vẽ dây AB = R√2. Số đo của cung LỚN AnB bằng:',
        '90°', '180°', '270°', '120°', 'c',
        'Ta có OA² + OB² = 2R² = AB² ⇒ ΔOAB vuông tại O ⇒ ∠AOB = 90° ⇒ sđ cung lớn AnB = 360° − 90° = 270°.'),
      q1(17, 'Biết hệ phương trình { ax + 3y = 1 ; x + by = −2 } nhận cặp số (x; y) = (−2; 3) là một nghiệm. Khi đó giá trị của a, b là:',
        'a = 4, b = 0', 'a = 2, b = 2', 'a = 0, b = 4', 'a = −2, b = −2', 'a',
        'Thay x = −2, y = 3 vào hệ: −2a + 9 = 1 ⇒ a = 4; −2 + 3b = −2 ⇒ b = 0.'),
      q1(18, 'Giá trị của biểu thức 45 / tan 36° (làm tròn đến chữ số hàng phần mười) là:',
        '61,9', '24,7', '87,9', '45,7', 'a',
        '45 / tan 36° ≈ 45 / 0,72654 ≈ 61,9.'),
      q1(19, 'Cho các số thực a, b thỏa mãn a² + b² = 8. Giá trị nhỏ nhất của biểu thức P = ab + 6(a + b) + 2026 là:',
        '2026', '2025', '2006', '2005', 'c',
        'Đặt t = a + b ⇒ t² ≤ 2(a² + b²) = 16 ⇒ −4 ≤ t ≤ 4. Thay ab = (t² − 8)/2 ⇒ P = (1/2)(t + 6)² + 2004 ≥ (1/2)·2² + 2004 = 2006 (khi a = b = −2).'),
      q1(20, 'Từ đỉnh một ngọn đèn biển cao 35 m so với mặt nước biển, người ta nhìn thấy một hòn đảo dưới góc 30° so với phương nằm ngang. Khoảng cách từ đảo đến chân đèn bằng:',
        '35√3 m', '(35√3)/3 m', '35/2 m', '(35√3)/2 m', 'a',
        'Góc tạo bởi tia nhìn và mặt biển bằng 30° (so le trong) ⇒ d = 35 / tan 30° = 35√3 m.', svgLighthouse(35, 30)),
      q1(21, 'Trong các phương trình sau, phương trình tích là:',
        'm(x − 2)²(x + 2) = 2', '(3x − 2)(x + 2) = 0', '(x − 2)²(x + 2) = 2(x + 2)', 'm(x − 2)²(x + 2) + (x + 2) = 0', 'b',
        'Phương trình tích có dạng A(x)·B(x) = 0 ⇒ chọn (3x − 2)(x + 2) = 0.'),
      q1(22, 'Trong các khẳng định sau, khẳng định nào SAI?',
        'Cho hai dây cung của một đường tròn, dây nào lớn hơn thì gần tâm hơn.',
        'Cho hai dây cung của một đường tròn, hai dây bằng nhau thì cách đều tâm.',
        'Cho hai dây cung của một đường tròn, dây nào nhỏ hơn thì xa tâm hơn.',
        'Cho hai dây cung của một đường tròn, dây nào lớn hơn thì xa tâm hơn.', 'd',
        'Trong một đường tròn, dây lớn hơn thì GẦN tâm hơn (nên khẳng định D sai).'),
      q1(23, 'Nghiệm của bất phương trình 2x(x − 5) + x(4 − x) ≤ (x − 2)² là:',
        'x ≥ −2', 'x ≤ 2', 'x ≤ −2', 'x ≥ 2', 'a',
        '2x² − 10x + 4x − x² ≤ x² − 4x + 4 ⇔ −6x ≤ −4x + 4 ⇔ −2x ≤ 4 ⇔ x ≥ −2.'),
      q1(24, 'Cho biểu thức A = 3√x / (√x − 1) với x ≥ 0, x ≠ 1. Giá trị của A tại x = 16 là:',
        '1', '2', '3', '4', 'd',
        'Tại x = 16 (√x = 4): A = (3·4)/(4 − 1) = 12/3 = 4.'),
      q1(25, 'Kết quả rút gọn biểu thức √(63y³) / √(7y) với y > 0 là:',
        '3y²', '9y', '3y', '−3y', 'c',
        '√(63y³ / 7y) = √(9y²) = 3|y| = 3y (vì y > 0).'),
      q1(26, 'Điều kiện xác định của phương trình √(x + 1) − √(3x) = 2x − 1 là:',
        'x > 0', 'x ≥ 0', 'x ≥ 1/2', 'x ≥ −1', 'b',
        'Cần x + 1 ≥ 0 và 3x ≥ 0 ⇔ x ≥ −1 và x ≥ 0 ⇔ x ≥ 0.'),

      // PHẦN II: ĐÚNG / SAI (Câu 27–28)
      q2(27, 'Cho biểu thức A = √x / (√x − 5) − 10√x / (x − 25) − 5 / (√x + 5). Xét tính Đúng/Sai của các khẳng định sau:', [
        { label: 'a)', text: 'Điều kiện xác định của biểu thức A là x ≥ 0, x ≠ 25.', answer: true, explain: 'Cần x ≥ 0 và √x − 5 ≠ 0 ⇔ x ≥ 0, x ≠ 25 (Đúng).' },
        { label: 'b)', text: 'Rút gọn biểu thức A được kết quả A = (√x − 5) / (√x + 5).', answer: true, explain: 'Quy đồng tử số = x + 5√x − 10√x − 5√x + 25 = (√x − 5)² ⇒ A = (√x − 5)/(√x + 5) (Đúng).' },
        { label: 'c)', text: 'Tại x = 9, giá trị biểu thức A bằng −1/4.', answer: true, explain: 'Tại x = 9: A = (3 − 5)/(3 + 5) = −2/8 = −1/4 (Đúng).' },
        { label: 'd)', text: 'Có đúng một giá trị nguyên dương của x để biểu thức P = 1/A là một số nguyên tố.', answer: false, explain: 'P = 1 + 10/(√x − 5). Thử ước dương của 10: √x − 5 ∈ {1; 5; 10} cho 3 giá trị x ∈ {36; 100; 225} ứng với P ∈ {11; 3; 2} đều là số nguyên tố → Sai!' }
      ]),
      q2(28, 'Cho ΔABC (AB < AC) có ba góc nhọn. Đường tròn (O) đường kính BC cắt AC, AB lần lượt tại D và E. Gọi giao điểm của BD với CE là H, và I là trung điểm của AH. Xét tính Đúng/Sai:', [
        { label: 'a)', text: '∠DOE là góc ở tâm chắn cung DE.', answer: true, explain: 'O là tâm đường tròn, D và E thuộc (O) nên ∠DOE là góc ở tâm chắn cung nhỏ DE (Đúng).' },
        { label: 'b)', text: '∠EBD + ∠DCE = 2·∠EOD.', answer: false, explain: '∠EBD và ∠DCE là hai góc nội tiếp cùng chắn cung DE nên ∠EBD = ∠DCE = (1/2)∠EOD ⇒ ∠EBD + ∠DCE = ∠EOD (không phải 2∠EOD) → Sai!' },
        { label: 'c)', text: '(1/2)·∠BOD + ∠HAC = 90°.', answer: true, explain: 'Ta có (1/2)∠BOD = ∠BCD = ∠ACB. Do H là trực tâm ΔABC nên AH ⊥ BC ⇒ ∠HAC + ∠ACB = 90° (Đúng).' },
        { label: 'd)', text: 'Cho BC = 16 cm, AH = 12 cm. Khi đó độ dài bán kính đường tròn đi qua bốn điểm I, E, O, D bằng 6 cm.', answer: false, explain: 'Chứng minh được ∠IEO = ∠IDO = 90° nên đường kính là IO. Với OE = 8 cm, IE = 6 cm ⇒ IO = √(8² + 6²) = 10 cm ⇒ R = 5 cm (không phải 6 cm) → Sai!' }
      ]),

      // PHẦN III: TRẢ LỜI NGẮN (Câu 29–34)
      q3(29, 'Tìm nghiệm thỏa mãn phương trình √(x + 1) − √(3x) = 2x − 1 (nhập phân số hoặc số thập phân):',
        ['0.5', '0,5', '1/2'], '',
        'ĐK x ≥ 0. Nhân lượng liên hợp: (1 − 2x)/(√(x+1) + √(3x)) = 2x − 1 ⇔ (2x − 1)[1 + 1/(√(x+1) + √(3x))] = 0 ⇔ x = 1/2 = 0,5.'),
      q3(30, 'Trên nóc một tòa nhà có cột ăng-ten thẳng cao 4 m. Từ vị trí quan sát A cao 7 m so với mặt đất nhìn thấy đỉnh B và chân C của cột ăng-ten lần lượt dưới góc 50° và 40° so với phương nằm ngang. Tính chiều cao CH của tòa nhà (làm tròn 1 chữ số thập phân):',
        ['16.5', '16,5'], 'm',
        'AD = 4 / (tan 50° − tan 40°) ≈ 11,34 m ⇒ CD = AD·tan 40° ≈ 9,52 m ⇒ CH = CD + 7 ≈ 16,5 m.', svgAntenna(4, 7, 50, 40)),
      q3(31, 'Cho hệ phương trình { mx + y = 1 ; 4x + my = 2 } (m là tham số). Xác định m để hệ có nghiệm duy nhất (x; y) thỏa mãn x − y = 1:',
        ['-3'], '',
        'ĐK nghiệm duy nhất m ≠ ±2. Giải được x = 1/(m + 2), y = 2/(m + 2). Từ x − y = 1 ⇔ −1/(m + 2) = 1 ⇔ m = −3 (nhận).'),
      q3(32, 'Ông An bán sỉ trái cây cho công ty Bình Minh với giá m (triệu đồng/tấn), chi phí chăm sóc là 50 triệu/tấn. Công ty nhập x tấn, tốn thêm chi phí vận hành C(x) = x² + 10x (triệu) và bán lẻ 130 triệu/tấn; công ty luôn nhập x sao cho lợi nhuận công ty cao nhất. Hỏi ông An nên chọn giá m bằng bao nhiêu (triệu đồng/tấn) để lợi nhuận của ông đạt cao nhất?',
        ['85'], 'triệu đồng/tấn',
        'Lợi nhuận công ty: −x² + (120 − m)x đạt max khi x = (120 − m)/2. Lợi nhuận ông An: (m − 50)(120 − m)/2 đạt max tại m = (50 + 120)/2 = 85 triệu/tấn.'),
      q3(33, 'Cho A = (√x − 1)/2 và B = (x + 2)/(x√x − 1) + √x/(x + √x + 1) + 1/(1 − √x) với x ≥ 0, x ≠ 1. Đặt P = A/B. Tìm giá trị nhỏ nhất của P:',
        ['0.5', '0,5', '1/2'], '',
        'Rút gọn B = (√x − 1)/(x + √x + 1) ⇒ P = A/B = (x + √x + 1)/2 ≥ 1/2 (đạt được khi x = 0).'),
      q3(34, 'Cho đường tròn (O; 3 cm) và điểm M sao cho OM = 6 cm. Từ M vẽ hai tiếp tuyến AM, BM (A, B là tiếp điểm). Tính diện tích giới hạn bởi hai tiếp tuyến AM, BM và cung nhỏ AB (làm tròn đến chữ số hàng đơn vị):',
        ['6'], 'cm²',
        'cos(∠AOM) = 3/6 = 1/2 ⇒ ∠AOB = 120°, MA = 3√3. S = S_OAMB − S_quạt = 9√3 − 3π ≈ 15,59 − 9,42 = 6,16 ≈ 6 cm².', svgTwoTangents(3, 6))
    ]
  });

  // =========================================================================
  // ĐỀ 02 — THCS LẠC ĐẠO (CĐOT — KẾT NỐI TRI THỨC — HƯNG YÊN)
  // =========================================================================
  window.MOCK_EXAMS.push({
    id: 'exam-02',
    code: 'THCS Lạc Đạo',
    title: 'Đề Thi Thử Số 02 — THCS Lạc Đạo (CĐOT • Hưng Yên)',
    shortTitle: 'Đề 02 (Lạc Đạo)',
    durationMin: 90,
    levelTag: 'Chuẩn Đề Sở GD',
    desc: 'Gồm 34 câu chuẩn cấu trúc Hưng Yên (đã cập nhật Câu 33 bản sửa đề chính thức và hoàn thiện đầy đủ lời giải chi tiết).',
    questions: [
      q1(1, 'Bác Mai có 1 tỉ đồng gửi vào hai ngân hàng A và B, lãi suất ngân hàng A là 6%/năm, ngân hàng B là 8%/năm. Sau 1 năm bác thu được cả gốc và lãi là 1,075 tỉ đồng. Hỏi bác Mai gửi vào ngân hàng A bao nhiêu triệu đồng?',
        '750 triệu đồng', '250 triệu đồng', '600 triệu đồng', '400 triệu đồng', 'b',
        'Hệ { x + y = 1000 ; 0,06x + 0,08y = 75 } ⇒ 2y = 1500 ⇒ y = 750 ⇒ x = 250 triệu đồng.'),
      q1(2, 'Cho ΔMNP vuông tại M, ∠N = 30° thì sin N bằng:',
        '1/2', '1/5', '4/10', '3/10', 'a',
        'sin 30° = 1/2.'),
      q1(3, 'Cho ΔABC vuông tại A, biết AC = 4 cm, ∠B = 60°. Độ dài cạnh BC là:',
        '(19√3)/6 cm', '(8√3)/3 cm', '(11√3)/3 cm', '(13√3)/6 cm', 'b',
        'BC = AC / sin 60° = 4 / (√3/2) = 8/√3 = (8√3)/3 cm.'),
      q1(4, 'Từ trên tháp quan sát của ngọn hải đăng cao 150 m so với mực nước biển, người ta nhìn thấy một chiếc tàu theo phương BA tạo với phương nằm ngang một góc 20°. Khoảng cách BH từ chân tháp đến tàu (làm tròn đến mét) là:',
        '55 m', '412 m', '141 m', '51 m', 'b',
        'BH = 150 / tan 20° ≈ 150 / 0,36397 ≈ 412 m.', svgLighthouse(150, 20)),
      q1(5, 'Điều kiện xác định của phương trình 5x/(x + 3) = 9/(x − 2) là:',
        'x ≠ −3', 'x ≠ 2 và x ≠ −3', 'x ≠ 2 hoặc x ≠ −3', 'x ≠ 2', 'b',
        'Cả hai mẫu đồng thời khác 0: x + 3 ≠ 0 và x − 2 ≠ 0 ⇔ x ≠ −3 và x ≠ 2.'),
      q1(6, 'Căn bậc hai của 4 là:',
        '2 và −2', '4', '16', '2', 'a',
        'Số dương 4 có hai căn bậc hai là √4 = 2 và −√4 = −2.'),
      q1(7, 'Một người đi xe máy từ A đến B với vận tốc 50 km/h, lúc từ B về A chạy với vận tốc 60 km/h. Biết thời gian đi nhiều hơn thời gian về là 30 phút (= 1/2 giờ). Quãng đường AB là:',
        '150 km', '120 km', '90 km', '180 km', 'a',
        'x/50 − x/60 = 1/2 ⇔ x/300 = 1/2 ⇔ x = 150 km.'),
      q1(8, 'Phương trình nào sau đây là phương trình bậc nhất hai ẩn?',
        '6x + y = 2', 'x + y² = 3', '3x − 2y² = 6', '4x + 3/y = 0', 'a',
        'Phương trình bậc nhất hai ẩn có dạng ax + by = c (bậc 1 ở cả x, y) ⇒ 6x + y = 2.'),
      q1(9, 'Các giá trị của a, b để hệ phương trình { ax + 3y = 5 ; x − by = 5 } có nghiệm (x; y) = (1; 1) là:',
        'a = 2, b = −4', 'a = 2, b = 4', 'a = 2, b = 3', 'a = 2, b = 2', 'a',
        'Thay x = 1, y = 1: a + 3 = 5 ⇒ a = 2; 1 − b = 5 ⇒ b = −4.'),
      q1(10, 'Số nghiệm nguyên dương của bất phương trình 7 − 6x > −20 là:',
        '2', '3', '5', '4', 'd',
        '−6x > −27 ⇔ x < 4,5 ⇒ nghiệm nguyên dương là {1; 2; 3; 4}: có 4 nghiệm.'),
      q1(11, 'Rút gọn biểu thức √(4 − 4x + x²) với x > 2 ta được:',
        'x − 2', '−2 − x', '2 − x', 'x + 2', 'a',
        '√((x − 2)²) = |x − 2| = x − 2 (do x > 2).'),
      q1(12, 'Cho a > b, khi đó bất đẳng thức nào sau đây là ĐÚNG?',
        '3a + 3 > −3b + 3', '2a + 5 < 2b + 5', '−3a + 2 < −3b − 1', '2a − 2 > 2b − 3', 'd',
        'Từ a > b ⇒ 2a > 2b ⇒ 2a − 2 > 2b − 2 > 2b − 3.'),
      q1(13, 'Nghiệm của phương trình 1/(x − 1) − 2/(x + 2) = 0 là:',
        'S = {−1}', 'S = {0}', 'S = {−4}', 'S = {4}', 'd',
        'ĐK x ≠ 1, x ≠ −2. Quy đồng: (x + 2) − 2(x − 1) = 0 ⇔ −x + 4 = 0 ⇔ x = 4 (nhận).'),
      q1(14, 'Một khúc sông rộng 240 m. Một chiếc đò qua sông bị dòng nước đẩy phải chèo 300 m mới tới bờ bên kia. Dòng nước đã đẩy chiếc đò đi một góc α xấp xỉ:',
        '51°', '37°', '52°', '36°', 'b',
        'cos α = 240/300 = 0,8 ⇒ α ≈ 36,87° ≈ 37°.'),
      q1(15, 'Cho đường tròn (O; R), đường tròn có bao nhiêu trục đối xứng?',
        '0', 'Vô số', '1', '2', 'b',
        'Mọi đường thẳng đi qua tâm O đều là trục đối xứng của đường tròn → có vô số.'),
      q1(16, 'Cho ΔABC vuông tại A, khẳng định nào sau đây SAI?',
        'sin B = cos C', 'tan B = cot C', 'sin B / sin C = AC / BC', 'cos B / cos C = AB / AC', 'c',
        'Ta có sin B / sin C = (AC/BC) : (AB/BC) = AC/AB ≠ AC/BC → Câu C sai.'),
      q1(17, 'Hệ phương trình { 2x + y = 3 ; x − y = 0 } có nghiệm duy nhất (x; y). Giá trị của biểu thức 2026x² − y bằng:',
        '2027', '2026', '2025', '2024', 'c',
        'Cộng hai PT: 3x = 3 ⇒ x = 1 ⇒ y = 1. Do đó 2026·1² − 1 = 2025.'),
      q1(18, 'Cặp số nào sau đây là nghiệm của phương trình 2x − y = 1?',
        '(−1; 3)', '(−1; −3)', '(2; 2)', '(−2; −2)', 'b',
        'Thay x = −1, y = −3: 2(−1) − (−3) = −2 + 3 = 1 (đúng).'),
      q1(19, 'Nghiệm tổng quát của phương trình −2x + y = −4 là:',
        '{ x ∈ ℝ ; y = −2x + 4 }', '{ x ∈ ℝ ; y = 2x + 4 }', '{ x ∈ ℝ ; y = −2x − 4 }', '{ x ∈ ℝ ; y = 2x − 4 }', 'd',
        'Chuyển −2x sang vế phải: y = 2x − 4 với x ∈ ℝ.'),
      q1(20, 'Cho góc nhọn α biết sin α = 3/10. Khi đó cos α (làm tròn đến chữ số thập phân thứ hai) bằng:',
        '0,96', '17,27', '17,45', '0,95', 'd',
        'cos α = √(1 − 9/100) = √0,91 ≈ 0,9539 ≈ 0,95.'),
      q1(21, 'Cho đường tròn (O; 6 cm) và điểm M nằm ngoài đường tròn (O; 6 cm). Độ dài OM lớn hơn bao nhiêu xăng-ti-mét?',
        '6 cm', '5 cm', '4 cm', '3 cm', 'a',
        'Điểm M nằm ngoài (O; R) ⇔ OM > R = 6 cm.'),
      q1(22, 'Cho ΔABC vuông tại A, kẻ đường cao AH (H ∈ BC). Biết HB = 4 cm, HC = 16 cm. Độ dài đoạn AH bằng:',
        '6 cm', '12 cm', '4 cm', '8 cm', 'd',
        'Theo hệ thức lượng (hoặc ΔAHB ∽ ΔCHA): AH² = HB·HC = 4·16 = 64 ⇒ AH = 8 cm.'),
      q1(23, 'Phương trình (3x + 2)² = 9x + 6 có hai nghiệm là x = a, x = b. Giá trị của biểu thức 36ab bằng:',
        '−8', '−24', '24', '8', 'a',
        '(3x + 2)² − 3(3x + 2) = 0 ⇔ (3x + 2)(3x − 1) = 0 ⇒ a = −2/3, b = 1/3 ⇒ 36ab = −8.'),
      q1(24, 'Điều kiện xác định của biểu thức √(4 − 2x) là:',
        'x = 2', 'x ≤ 0', 'x ≤ 2', 'x ≥ 2', 'c',
        '4 − 2x ≥ 0 ⇔ 2x ≤ 4 ⇔ x ≤ 2.'),
      q1(25, 'Cho ΔABC vuông tại C, khi đó cos B bằng:',
        'BC / AB', 'AC / BC', 'AC / BA', 'AB / BC', 'a',
        'ΔABC vuông tại C có cạnh huyền AB, cạnh kề góc B là BC ⇒ cos B = BC / AB.'),
      q1(26, 'Nghiệm của phương trình (x + 2026)(x − 2027) = 0 là:',
        'S = {2026; 2027}', 'S = {−2026; −2027}', 'S = {−2026; 2027}', 'S = {2026; −2027}', 'c',
        'x + 2026 = 0 hoặc x − 2027 = 0 ⇒ x = −2026 hoặc x = 2027.'),

      // PHẦN II: ĐÚNG / SAI (Câu 27–28)
      q2(27, 'Bạn Huyền có 30.000 đồng, muốn mua 1 bút giá 8.000 đồng và x quyển vở (mỗi quyển giá 3.000 đồng). Xét tính Đúng/Sai:', [
        { label: 'a)', text: 'Với số tiền trên bạn Huyền có thể mua được 1 cái bút và tối đa 7 quyển vở.', answer: true, explain: '8000 + 3000x ≤ 30000 ⇔ x ≤ 22/3 ≈ 7,33 ⇒ tối đa 7 quyển (Đúng).' },
        { label: 'b)', text: 'Giá trị của x luôn nhỏ hơn 6.', answer: false, explain: 'x có thể bằng 6 hoặc 7 nên khẳng định luôn nhỏ hơn 6 là Sai.' },
        { label: 'c)', text: 'Nếu Huyền mua 2 cái bút và 5 quyển vở loại như trên thì Huyền còn 1.000 đồng.', answer: false, explain: '2·8000 + 5·3000 = 31.000 > 30.000 đồng (thiếu 1.000đ chứ không phải còn 1.000đ) → Sai.' },
        { label: 'd)', text: 'Bất phương trình biểu diễn số tiền mua bút, vở và số tiền Huyền có là: 8000 + 3000x ≤ 30000.', answer: true, explain: 'Tổng tiền không vượt quá 30.000 đồng ⇒ 8000 + 3000x ≤ 30000 (Đúng).' }
      ]),
      q2(28, 'Cho ΔABC vuông tại A, kẻ đường cao AH, biết AC = 8 cm và ∠C = 40°. Xét tính Đúng/Sai:', [
        { label: 'a)', text: 'Diện tích tam giác ABC là S = (1/2)·AC²·cot B.', answer: true, explain: 'Vì AB = AC·cot B nên S = (1/2)·AC·AB = (1/2)·AC²·cot B (Đúng).' },
        { label: 'b)', text: 'Độ dài đường cao AH làm tròn đến hàng phần trăm là 5,15 cm.', answer: false, explain: 'AH = AC·sin 40° = 8·sin 40° ≈ 5,1423 ≈ 5,14 cm (không phải 5,15 cm) → Sai.' },
        { label: 'c)', text: 'Kẻ KH ⊥ AC tại K. Khi đó HK = AB·cos²C.', answer: true, explain: 'Ta có AH = AB·cos C (do ∠BAH = ∠C) và trong ΔAHK vuông tại K thì HK = AH·cos(∠AHK) = AH·cos C = AB·cos²C (Đúng).' },
        { label: 'd)', text: 'Giá trị của sin B làm tròn đến hàng phần trăm là 0,77.', answer: true, explain: '∠B = 90° − 40° = 50° ⇒ sin 50° ≈ 0,7660 ≈ 0,77 (Đúng).' }
      ]),

      // PHẦN III: TRẢ LỜI NGẮN (Câu 29–34)
      q3(29, 'Tại một thời điểm trong ngày, một cột điện AB cao 4 m có bóng in trên mặt đất AC dài 2,3 m. Số đo góc tạo bởi tia nắng mặt trời với mặt đất lúc đó là bao nhiêu độ? (Làm tròn đến chữ số thập phân thứ nhất):',
        ['60.1', '60,1'], '°',
        'tan C = AB/AC = 4/2,3 ≈ 1,7391 ⇒ ∠C ≈ 60,1°.'),
      q3(30, 'Cho ΔABC vuông tại C, AB = 12, sin A = 3/4. Độ dài cạnh BC bằng bao nhiêu?',
        ['9'], '',
        'sin A = BC / AB ⇒ BC = AB·sin A = 12·(3/4) = 9.'),
      q3(31, 'Giả sử có một cánh đồng cỏ mọc cao đều như nhau. Biết 9 con bò ăn hết cỏ trong 2 tuần, 6 con bò ăn hết cỏ trong 4 tuần. Hỏi bao nhiêu con bò ăn hết cỏ trên cánh đồng đó trong 6 tuần?',
        ['5'], 'con bò',
        'Gọi cỏ ban đầu là a, mọc mỗi tuần là b: { a + 2b = 18 ; a + 4b = 24 } ⇒ b = 3, a = 12. Trong 6 tuần: 12 + 6·3 = 30 ⇒ 30 : 6 = 5 con bò.'),
      q3(32, 'Biết (x − 2)/2025 + (x − 1)/2026 = (x − 3)/2024 + (x − 4)/2023. Giá trị của x bằng bao nhiêu?',
        ['2027'], '',
        'Trừ 1 vào mỗi phân thức hai vế được (x − 2027)(1/2025 + 1/2026 − 1/2024 − 1/2023) = 0 ⇔ x = 2027.'),
      q3(33, 'Hai đội công nhân cùng làm một công việc thì hoàn thành trong 12 giờ. Nếu đội thứ nhất làm trong 4 giờ và đội thứ hai làm trong 9 giờ thì cả hai đội hoàn thành được 1/2 công việc. Hỏi thời gian đội thứ hai làm một mình hoàn thành công việc là bao nhiêu giờ?',
        ['30'], 'giờ',
        'Hệ { u + v = 1/12 ; 4u + 9v = 1/2 } ⇒ 5v = 1/2 − 4/12 = 1/6 ⇒ v = 1/30 ⇒ đội II làm riêng mất 30 giờ.'),
      q3(34, 'Cho hệ phương trình { x + 2y = m + 3 ; 2x − 3y = 4m } (m là tham số). Tìm m để hệ có nghiệm duy nhất (x; y) thỏa mãn x + y = −3:',
        ['-4'], '',
        'Giải hệ theo m: x = (11m + 9)/7, y = (6 − 2m)/7 ⇒ x + y = (9m + 15)/7 = −3 ⇔ 9m = −36 ⇔ m = −4.')
    ]
  });
})();
