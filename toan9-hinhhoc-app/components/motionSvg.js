// Công cụ vẽ hình động SVG trực quan cho Bài 11: Tỉ số lượng giác của góc nhọn

window.MotionSVG = (() => {
  // 1. Tam giác vuông tổng quát với hiệu ứng phát sáng từng cạnh (Đối / Kề / Huyền)
  function rightTriangle(opts = {}) {
    const {
      vRight = 'A',
      vLeft = 'B',
      vTop = 'C',
      angleAt = 'left', // 'left' | 'top' | 'both' | 'none'
      angleLabel = 'α',
      angleTopLabel = 'β',
      oppLabel = 'Cạnh đối',
      adjLabel = 'Cạnh kề',
      hypLabel = 'Cạnh huyền',
      highlight = [], // ['opp', 'adj', 'hyp', 'right', 'sight']
      caption = ''
    } = opts;

    // Coordinates: Left(55, 200), RightAngle(275, 200), Top(275, 45)
    const lx = 55, ly = 200;
    const rx = 275, ry = 200;
    const tx = 275, ty = 45;

    const isOpp = highlight.includes('opp');
    const isAdj = highlight.includes('adj');
    const isHyp = highlight.includes('hyp');
    const isSight = highlight.includes('sight');

    const oppColor = isOpp ? '#E11D48' : '#334155';
    const adjColor = isAdj ? '#0284C7' : '#334155';
    const hypColor = isHyp ? '#7C3AED' : '#334155';

    const oppW = isOpp ? 5.5 : 2.8;
    const adjW = isAdj ? 5.5 : 2.8;
    const hypW = isHyp ? 5.5 : 2.8;

    return `
      <svg viewBox="0 0 360 245">
        <defs>
          <marker id="arrowRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#E11D48"/>
          </marker>
        </defs>
        <!-- Nền tam giác -->
        <polygon points="${lx},${ly} ${rx},${ry} ${tx},${ty}" fill="#F8FAFC" />

        <!-- Ký hiệu góc vuông tại A -->
        <rect x="${rx - 18}" y="${ry - 18}" width="18" height="18" fill="${highlight.includes('right') ? '#FEF08A' : 'none'}" stroke="#0F172A" stroke-width="2.2"/>

        <!-- Cung góc nhọn trái (B) -->
        ${(angleAt === 'left' || angleAt === 'both') ? `
          <path d="M ${lx + 42},${ly} A 42,42 0 0,0 ${lx + 34},${ly - 24}" fill="#FEF3C7" stroke="#D97706" stroke-width="2.6"/>
          <text x="${lx + 50}" y="${ly - 10}" font-size="16" font-weight="900" fill="#B45309">${angleLabel}</text>
        ` : ''}

        <!-- Cung góc nhọn trên (C) -->
        ${(angleAt === 'top' || angleAt === 'both') ? `
          <path d="M ${tx},${ty + 38} A 38,38 0 0,1 ${tx - 29},${ty + 21}" fill="#E0E7FF" stroke="#4F46E5" stroke-width="2.6"/>
          <text x="${tx - 32}" y="${ty + 54}" font-size="15" font-weight="900" fill="#3730A3">${angleTopLabel}</text>
        ` : ''}

        <!-- Tia nhìn từ góc trái sang cạnh đối -->
        ${isSight ? `
          <line x1="${lx + 65}" y1="${ly - 24}" x2="${rx - 16}" y2="${(ry + ty)/2}" stroke="#E11D48" stroke-width="2.5" stroke-dasharray="6,5" marker-end="url(#arrowRed)"/>
          <text x="155" y="138" font-size="12" font-weight="800" fill="#E11D48">👀 Nhìn thẳng sang</text>
        ` : ''}

        <!-- 3 Cạnh -->
        <line x1="${rx}" y1="${ry}" x2="${tx}" y2="${ty}" stroke="${oppColor}" stroke-width="${oppW}" stroke-linecap="round"/>
        <line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="${adjColor}" stroke-width="${adjW}" stroke-linecap="round"/>
        <line x1="${lx}" y1="${ly}" x2="${tx}" y2="${ty}" stroke="${hypColor}" stroke-width="${hypW}" stroke-linecap="round"/>

        <!-- Tên 3 đỉnh -->
        <text x="${lx - 18}" y="${ly + 8}" font-size="17" font-weight="900" fill="#0F172A">${vLeft}</text>
        <text x="${rx + 10}" y="${ry + 12}" font-size="17" font-weight="900" fill="#0F172A">${vRight}</text>
        <text x="${tx + 8}" y="${ty - 4}" font-size="17" font-weight="900" fill="#0F172A">${vTop}</text>

        <!-- Nhãn 3 cạnh -->
        <text x="${rx + 12}" y="${(ry + ty)/2 + 5}" font-size="13.5" font-weight="900" fill="${isOpp ? '#E11D48' : '#475569'}">${oppLabel}</text>
        <text x="${(lx + rx)/2}" y="${ly + 24}" text-anchor="middle" font-size="13.5" font-weight="900" fill="${isAdj ? '#0284C7' : '#475569'}">${adjLabel}</text>
        <text x="${(lx + tx)/2 - 14}" y="${(ly + ty)/2 - 12}" text-anchor="end" font-size="13.5" font-weight="900" fill="${isHyp ? '#7C3AED' : '#475569'}">${hypLabel}</text>

        ${caption ? `<text x="180" y="240" text-anchor="middle" font-size="12.5" font-weight="800" fill="#64748B">${caption}</text>` : ''}
      </svg>
    `;
  }

  // 2. Tam giác đồng dạng (SGK Hình 4.4): Phóng to / Thu nhỏ tỉ số không đổi
  function similarityScale(step = 0) {
    return `
      <svg viewBox="0 0 360 240">
        <polygon points="40,200 180,200 180,115" fill="#DBEAFE" opacity="0.7"/>
        <polygon points="40,200 310,200 310,36" fill="#EEF2FF" opacity="0.45"/>
        <line x1="40" y1="200" x2="310" y2="200" stroke="#0F172A" stroke-width="3"/>
        <line x1="40" y1="200" x2="310" y2="36" stroke="#7C3AED" stroke-width="3.2"/>
        <!-- Đường cao nhỏ -->
        <line x1="180" y1="200" x2="180" y2="115" stroke="#0284C7" stroke-width="3.5" stroke-dasharray="${step === 0 ? '5,4' : '0'}"/>
        <rect x="168" y="188" width="12" height="12" fill="none" stroke="#0284C7" stroke-width="2"/>
        <!-- Đường cao lớn -->
        <line x1="310" y1="200" x2="310" y2="36" stroke="#E11D48" stroke-width="3.5"/>
        <rect x="296" y="186" width="14" height="14" fill="none" stroke="#E11D48" stroke-width="2"/>
        <!-- Góc chung alpha -->
        <path d="M 85,200 A 45,45 0 0,0 78,177" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
        <text x="92" y="191" font-size="16" font-weight="900" fill="#B45309">α</text>
        <!-- Nhãn số liệu -->
        <text x="186" y="162" font-size="13" font-weight="900" fill="#0284C7">3</text>
        <text x="108" y="150" font-size="13" font-weight="900" fill="#7C3AED">5</text>
        <text x="318" y="124" font-size="13.5" font-weight="900" fill="#E11D48">6</text>
        <text x="235" y="74" font-size="13.5" font-weight="900" fill="#7C3AED">10</text>
        <rect x="45" y="16" width="215" height="34" rx="10" fill="#ECFDF5" stroke="#10B981" stroke-width="1.8"/>
        <text x="152" y="38" text-anchor="middle" font-size="13.5" font-weight="900" fill="#065F46">3 / 5 = 6 / 10 = 0,6 (Không đổi!)</text>
      </svg>
    `;
  }

  // 3. Tam giác vuông cân 45° (SGK Hình 4.7a)
  function special45(highlight = []) {
    const showHyp = highlight.includes('hyp');
    return `
      <svg viewBox="0 0 360 235">
        <polygon points="75,185 285,185 180,80" fill="#FEFCE8" stroke="#CA8A04" stroke-width="2.8"/>
        <!-- Góc vuông ở đỉnh A -->
        <polygon points="180,80 192,92 180,104 168,92" fill="none" stroke="#0F172A" stroke-width="2"/>
        <!-- 2 cạnh bằng nhau -->
        <line x1="75" y1="185" x2="180" y2="80" stroke="${highlight.includes('side') ? '#E11D48' : '#334155'}" stroke-width="${highlight.includes('side') ? 5 : 3}"/>
        <line x1="180" y1="80" x2="285" y2="185" stroke="${highlight.includes('side') ? '#0284C7' : '#334155'}" stroke-width="${highlight.includes('side') ? 5 : 3}"/>
        <line x1="75" y1="185" x2="285" y2="185" stroke="${showHyp ? '#7C3AED' : '#334155'}" stroke-width="${showHyp ? 5 : 3}"/>
        <!-- Góc 45 -->
        <path d="M 110,185 A 35,35 0 0,0 100,160" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
        <text x="112" y="177" font-size="14" font-weight="900" fill="#B45309">45°</text>
        <text x="236" y="177" font-size="14" font-weight="900" fill="#B45309">45°</text>
        <!-- Đỉnh -->
        <text x="180" y="68" text-anchor="middle" font-size="16" font-weight="900" fill="#0F172A">A</text>
        <text x="58" y="192" font-size="16" font-weight="900" fill="#0F172A">B</text>
        <text x="293" y="192" font-size="16" font-weight="900" fill="#0F172A">C</text>
        <!-- Nhãn cạnh -->
        <text x="112" y="124" font-size="15" font-weight="900" fill="#E11D48">a</text>
        <text x="242" y="124" font-size="15" font-weight="900" fill="#0284C7">a</text>
        <text x="180" y="210" text-anchor="middle" font-size="16" font-weight="900" fill="#7C3AED">a√2</text>
      </svg>
    `;
  }

  // 4. Cắt đôi tam giác đều tạo góc 30° và 60° (SGK Hình 4.7b)
  function special3060(highlight = []) {
    return `
      <svg viewBox="0 0 360 245">
        <!-- Nửa trái mờ, nửa phải đậm -->
        <polygon points="70,200 180,200 180,35" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5,4"/>
        <polygon points="180,200 290,200 180,35" fill="#EEF2FF" stroke="#4F46E5" stroke-width="3"/>
        <rect x="180" y="185" width="15" height="15" fill="none" stroke="#0F172A" stroke-width="2"/>
        <!-- Đường cao AH -->
        <line x1="180" y1="35" x2="180" y2="200" stroke="${highlight.includes('height') ? '#E11D48' : '#0284C7'}" stroke-width="${highlight.includes('height') ? 5 : 3.2}"/>
        <!-- Đỉnh -->
        <text x="180" y="25" text-anchor="middle" font-size="16" font-weight="900">A</text>
        <text x="54" y="206" font-size="16" font-weight="900" fill="#64748B">B</text>
        <text x="180" y="220" text-anchor="middle" font-size="16" font-weight="900">H</text>
        <text x="298" y="206" font-size="16" font-weight="900">C</text>
        <!-- Góc 30 và 60 -->
        <text x="188" y="80" font-size="14" font-weight="900" fill="#E11D48">30°</text>
        <text x="248" y="190" font-size="14" font-weight="900" fill="#4F46E5">60°</text>
        <!-- Độ dài cạnh -->
        <text x="250" y="114" font-size="15" font-weight="900" fill="#7C3AED">2a</text>
        <text x="235" y="219" text-anchor="middle" font-size="15" font-weight="900" fill="#0F172A">a</text>
        <text x="142" y="128" font-size="15" font-weight="900" fill="#E11D48">a√3</text>
        <text x="125" y="219" text-anchor="middle" font-size="13" font-weight="700" fill="#94A3B8">a</text>
      </svg>
    `;
  }

  // 5. Hai góc phụ nhau: Đối góc này = Kề góc kia!
  function complementaryFlip(mode = 'both') {
    return `
      <svg viewBox="0 0 360 245">
        <polygon points="55,195 275,195 275,45" fill="#F8FAFC" stroke="#334155" stroke-width="2.5"/>
        <rect x="257" y="177" width="18" height="18" fill="none" stroke="#0F172A" stroke-width="2"/>
        <!-- Góc alpha (trái) -->
        <path d="M 97,195 A 42,42 0 0,0 89,172" fill="#FEF3C7" stroke="#D97706" stroke-width="2.6"/>
        <text x="103" y="186" font-size="16" font-weight="900" fill="#B45309">α</text>
        <!-- Góc beta (trên) -->
        <path d="M 275,85 A 40,40 0 0,1 244,67" fill="#E0E7FF" stroke="#4F46E5" stroke-width="2.6"/>
        <text x="242" y="102" font-size="16" font-weight="900" fill="#3730A3">β</text>

        <!-- Cạnh AC phát sáng đặc biệt -->
        <line x1="275" y1="195" x2="275" y2="45" stroke="#E11D48" stroke-width="6" stroke-linecap="round"/>
        <line x1="55" y1="195" x2="275" y2="45" stroke="#7C3AED" stroke-width="4" stroke-linecap="round"/>

        <!-- Đỉnh -->
        <text x="38" y="202" font-size="16" font-weight="900">A</text>
        <text x="283" y="204" font-size="16" font-weight="900">C</text>
        <text x="282" y="42" font-size="16" font-weight="900">B</text>

        <!-- Nhãn 2 vai trò của cùng 1 cạnh BC -->
        <rect x="284" y="92" width="72" height="54" rx="9" fill="#FFF1F2" stroke="#FB7185" stroke-width="1.6"/>
        <text x="320" y="112" text-anchor="middle" font-size="11.5" font-weight="900" fill="#B45309">ĐỐI của α</text>
        <text x="320" y="125" text-anchor="middle" font-size="11" font-weight="900" fill="#64748B">chính là</text>
        <text x="320" y="139" text-anchor="middle" font-size="11.5" font-weight="900" fill="#3730A3">KỀ của β!</text>

        <rect x="35" y="12" width="215" height="32" rx="10" fill="#ECFDF5" stroke="#10B981" stroke-width="1.6"/>
        <text x="142" y="33" text-anchor="middle" font-size="13.5" font-weight="900" fill="#065F46">α + β = 90° ⇒ sin α = cos β</text>
      </svg>
    `;
  }

  // 6. Mô phỏng Máy tính cầm tay Casio
  function casioVisual(opts = {}) {
    const { expr = 'sin(27°)', res = '0.4539904997', glowKeys = ['sin', '='] } = opts;
    const keys = [
      { id: 'SHIFT', label: 'SHIFT', cls: 'shift' },
      { id: 'sin', label: 'sin', cls: 'func' },
      { id: 'cos', label: 'cos', cls: 'func' },
      { id: 'tan', label: 'tan', cls: 'func' },
      { id: 'dms', label: "° ' \"", cls: '' },
      { id: 'inv', label: 'x⁻¹', cls: '' },
      { id: 'num', label: 'Số', cls: '' },
      { id: '=', label: '=', cls: 'eq' }
    ];
    return `
      <div class="casio-box">
        <div class="casio-brand"><span>CASIO fx-580VN X</span><span>DEG (D)</span></div>
        <div class="casio-screen">
          <div class="casio-expr">${expr}</div>
          <div class="casio-res">${res}</div>
        </div>
        <div class="casio-keys">
          ${keys.map(k => `<button type="button" class="casio-key ${k.cls} ${glowKeys.includes(k.id) ? 'glow' : ''}">${k.label}</button>`).join('')}
        </div>
      </div>
    `;
  }

  // 7. Hình vẽ bài toán thực tế (Dốc xe lăn / Cái thang / Cột cờ)
  function realWorldScene(type = 'ramp', opts = {}) {
    if (type === 'ramp') {
      const { hyp = '4 m', opp = '0,4 m', angle = 'α = ?' } = opts;
      return `
        <svg viewBox="0 0 360 220">
          <!-- Mặt đất -->
          <line x1="20" y1="180" x2="340" y2="180" stroke="#64748B" stroke-width="3"/>
          <!-- Bậc thềm chung cư -->
          <rect x="285" y="105" width="55" height="75" fill="#CBD5E1" stroke="#475569" stroke-width="2"/>
          <!-- Đoạn dốc -->
          <polygon points="50,180 285,180 285,105" fill="#FEF3C7" stroke="#D97706" stroke-width="3.5"/>
          <rect x="271" y="166" width="14" height="14" fill="none" stroke="#0F172A" stroke-width="2"/>
          <!-- Cạnh nổi bật -->
          <line x1="50" y1="180" x2="285" y2="105" stroke="#7C3AED" stroke-width="4.5"/>
          <line x1="285" y1="180" x2="285" y2="105" stroke="#E11D48" stroke-width="4.5"/>
          <!-- Góc dốc -->
          <path d="M 100,180 A 50,50 0 0,0 97,165" fill="none" stroke="#D97706" stroke-width="2.5"/>
          <text x="108" y="172" font-size="14" font-weight="900" fill="#B45309">${angle}</text>
          <!-- Biểu tượng xe lăn -->
          <text x="152" y="122" font-size="24">♿</text>
          <!-- Nhãn -->
          <text x="155" y="132" text-anchor="end" font-size="13.5" font-weight="900" fill="#7C3AED">Dốc dài ${hyp}</text>
          <text x="294" y="148" font-size="13.5" font-weight="900" fill="#E11D48">Cao ${opp}</text>
          <text x="180" y="205" text-anchor="middle" font-size="12.5" font-weight="800" fill="#475569">Đường nằm ngang (mặt đất)</text>
        </svg>
      `;
    }
    if (type === 'ladder') {
      const { hyp = '4,1 m', opp = '3,5 m', angle = 'α = ?' } = opts;
      return `
        <svg viewBox="0 0 360 230">
          <line x1="30" y1="195" x2="330" y2="195" stroke="#64748B" stroke-width="3"/>
          <!-- Bức tường -->
          <rect x="255" y="35" width="45" height="160" fill="#E2E8F0" stroke="#475569" stroke-width="2"/>
          <!-- Tam giác vuông -->
          <polygon points="105,195 255,195 255,55" fill="#F0F9FF"/>
          <rect x="240" y="180" width="15" height="15" fill="none" stroke="#0F172A" stroke-width="2"/>
          <!-- Cái thang -->
          <line x1="105" y1="195" x2="255" y2="55" stroke="#B45309" stroke-width="6" stroke-linecap="round"/>
          <line x1="255" y1="195" x2="255" y2="55" stroke="#E11D48" stroke-width="4"/>
          <path d="M 145,195 A 40,40 0 0,0 135,167" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
          <text x="150" y="186" font-size="14" font-weight="900" fill="#B45309">${angle}</text>
          <text x="165" y="112" text-anchor="end" font-size="13.5" font-weight="900" fill="#92400E">Thang ${hyp}</text>
          <text x="263" y="130" font-size="13.5" font-weight="900" fill="#E11D48">Tường ${opp}</text>
        </svg>
      `;
    }
    // flagpole
    const { opp = '10 m', adj = '3,3 m', angle = 'α = ?' } = opts;
    return `
      <svg viewBox="0 0 360 230">
        <circle cx="305" cy="40" r="20" fill="#FDE047" stroke="#F59E0B" stroke-width="2.5"/>
        <line x1="30" y1="195" x2="330" y2="195" stroke="#64748B" stroke-width="3"/>
        <polygon points="85,195 245,195 245,50" fill="#FEFCE8" opacity="0.6"/>
        <rect x="230" y="180" width="15" height="15" fill="none" stroke="#0F172A" stroke-width="2"/>
        <!-- Cột cờ -->
        <line x1="245" y1="195" x2="245" y2="50" stroke="#E11D48" stroke-width="5"/>
        <polygon points="245,50 285,62 245,74" fill="#EF4444"/>
        <!-- Bóng trên mặt đất -->
        <line x1="85" y1="195" x2="245" y2="195" stroke="#0284C7" stroke-width="5"/>
        <!-- Tia nắng -->
        <line x1="85" y1="195" x2="245" y2="50" stroke="#F59E0B" stroke-width="3" stroke-dasharray="6,4"/>
        <path d="M 128,195 A 43,43 0 0,0 118,166" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
        <text x="134" y="185" font-size="14" font-weight="900" fill="#B45309">${angle}</text>
        <text x="255" y="130" font-size="13.5" font-weight="900" fill="#E11D48">Cột cao ${opp}</text>
        <text x="165" y="216" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0284C7">Bóng dài ${adj}</text>
      </svg>
    `;
  }

  return {
    rightTriangle,
    similarityScale,
    special45,
    special3060,
    complementaryFlip,
    casioVisual,
    realWorldScene
  };
})();

// ==================== MỞ RỘNG HÌNH ĐỘNG SVG CHO BÀI 12 & CHƯƠNG V (ĐƯỜNG TRÒN) ====================
Object.assign(window.MotionSVG, {
  // Bài 12: Tam giác nhọn kẻ thêm đường cao AH chia thành 2 tam giác vuông
  acuteSplit(opts = {}) {
    const {
      bAngle = '65°', cAngle = '45°', ab = '2,8 cm', ah = 'AH = ?', ac = 'AC = ?',
      highlight = ['ah']
    } = opts;
    const isAH = highlight.includes('ah');
    const isLeft = highlight.includes('left');
    const isRight = highlight.includes('right');
    return `
      <svg viewBox="0 0 360 235">
        <polygon points="45,190 145,190 145,45" fill="${isLeft ? '#DBEAFE' : '#F8FAFC'}" />
        <polygon points="145,190 305,190 145,45" fill="${isRight ? '#FEF3C7' : '#F8FAFC'}" />
        <polygon points="45,190 305,190 145,45" fill="none" stroke="#334155" stroke-width="2.8"/>
        <line x1="145" y1="45" x2="145" y2="190" stroke="${isAH ? '#E11D48' : '#0284C7'}" stroke-width="${isAH ? 4.5 : 3}" stroke-dasharray="6,4"/>
        <rect x="145" y="176" width="14" height="14" fill="none" stroke="#0F172A" stroke-width="2"/>
        <text x="145" y="34" text-anchor="middle" font-size="16" font-weight="900">A</text>
        <text x="30" y="196" font-size="16" font-weight="900">B</text>
        <text x="312" y="196" font-size="16" font-weight="900">C</text>
        <text x="145" y="210" text-anchor="middle" font-size="15" font-weight="900" fill="#E11D48">H</text>
        <text x="64" y="182" font-size="13.5" font-weight="900" fill="#1D4ED8">${bAngle}</text>
        <text x="255" y="182" font-size="13.5" font-weight="900" fill="#B45309">${cAngle}</text>
        <text x="80" y="112" text-anchor="end" font-size="13" font-weight="900" fill="#1D4ED8">${ab}</text>
        <text x="153" y="125" font-size="13" font-weight="900" fill="#E11D48">${ah}</text>
        <text x="238" y="112" font-size="13" font-weight="900" fill="#7C3AED">${ac}</text>
      </svg>
    `;
  },

  // Bài 12 thực tế: Con đò qua sông bị dòng nước đẩy
  boatRiver(opts = {}) {
    const { width = '250 m', angle = '20°', path = 'Quãng đường = ?' } = opts;
    return `
      <svg viewBox="0 0 360 225">
        <rect x="20" y="55" width="320" height="125" fill="#E0F2FE" rx="10"/>
        <line x1="20" y1="55" x2="340" y2="55" stroke="#0284C7" stroke-width="3.5"/>
        <line x1="20" y1="180" x2="340" y2="180" stroke="#0284C7" stroke-width="3.5"/>
        <!-- Tam giác vuông ABC -->
        <polygon points="95,180 95,55 245,55" fill="#FEF3C7" opacity="0.65"/>
        <rect x="95" y="55" width="14" height="14" fill="none" stroke="#0F172A" stroke-width="2"/>
        <line x1="95" y1="180" x2="95" y2="55" stroke="#0284C7" stroke-width="4" stroke-dasharray="6,4"/>
        <line x1="95" y1="180" x2="245" y2="55" stroke="#E11D48" stroke-width="4.5"/>
        <text x="86" y="198" font-size="15" font-weight="900">A (Xuất phát)</text>
        <text x="86" y="45" font-size="15" font-weight="900">B</text>
        <text x="242" y="45" font-size="15" font-weight="900">C (Bờ bên kia)</text>
        <text x="86" y="122" text-anchor="end" font-size="13" font-weight="900" fill="#0369A1">Rộng ${width}</text>
        <text x="184" y="135" font-size="13" font-weight="900" fill="#E11D48">${path}</text>
        <text x="112" y="148" font-size="13.5" font-weight="900" fill="#B45309">${angle}</text>
        <text x="165" y="108" font-size="22">🚣</text>
      </svg>
    `;
  },

  // Bài 13: Điểm trong, trên, ngoài đường tròn (O; R) & Đối xứng
  circlePoints(mode = 'positions') {
    if (mode === 'symmetry') {
      return `
        <svg viewBox="0 0 360 230">
          <circle cx="180" cy="115" r="78" fill="#EEF2FF" stroke="#4F46E5" stroke-width="3.5"/>
          <line x1="65" y1="115" x2="295" y2="115" stroke="#E11D48" stroke-width="2.5" stroke-dasharray="7,5"/>
          <line x1="180" y1="18" x2="180" y2="212" stroke="#059669" stroke-width="2.5" stroke-dasharray="7,5"/>
          <line x1="108" y1="43" x2="252" y2="187" stroke="#D97706" stroke-width="2.2" stroke-dasharray="6,5"/>
          <circle cx="180" cy="115" r="6" fill="#1E293B"/>
          <text x="190" y="107" font-size="15" font-weight="900">O (Tâm ĐX)</text>
          <text x="180" y="226" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065F46">Mọi đường thẳng đi qua tâm O đều là Trục đối xứng!</text>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 360 230">
        <circle cx="155" cy="115" r="74" fill="#F0F9FF" stroke="#0284C7" stroke-width="3.5"/>
        <circle cx="155" cy="115" r="4.5" fill="#0F172A"/>
        <text x="140" y="128" font-size="15" font-weight="900">O</text>
        <!-- Điểm M bên trong -->
        <line x1="155" y1="115" x2="122" y2="80" stroke="#059669" stroke-width="3"/>
        <circle cx="122" cy="80" r="5" fill="#059669"/>
        <text x="72" y="75" font-size="12.5" font-weight="900" fill="#059669">M (OM &lt; R)</text>
        <!-- Điểm A nằm trên -->
        <line x1="155" y1="115" x2="207" y2="63" stroke="#4F46E5" stroke-width="3"/>
        <circle cx="207" cy="63" r="5" fill="#4F46E5"/>
        <text x="215" y="60" font-size="12.5" font-weight="900" fill="#4F46E5">A (OA = R)</text>
        <!-- Điểm N bên ngoài -->
        <line x1="155" y1="115" x2="275" y2="145" stroke="#E11D48" stroke-width="3" stroke-dasharray="5,4"/>
        <circle cx="275" cy="145" r="5" fill="#E11D48"/>
        <text x="242" y="168" font-size="12.5" font-weight="900" fill="#E11D48">N (ON &gt; R)</text>
      </svg>
    `;
  },

  // Bài 13 Dạng 2: 4 đỉnh hình chữ nhật / 3 đỉnh tam giác vuông cùng thuộc đường tròn
  circleRect(mode = 'rect') {
    if (mode === 'tri') {
      return `
        <svg viewBox="0 0 360 230">
          <circle cx="180" cy="115" r="80" fill="#F0FDF4" stroke="#059669" stroke-width="3"/>
          <polygon points="100,115 260,115 145,43" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.8"/>
          <line x1="180" y1="115" x2="145" y2="43" stroke="#E11D48" stroke-width="3" stroke-dasharray="5,4"/>
          <circle cx="180" cy="115" r="5" fill="#E11D48"/>
          <text x="82" y="120" font-size="15" font-weight="900">B</text>
          <text x="268" y="120" font-size="15" font-weight="900">C</text>
          <text x="142" y="34" font-size="15" font-weight="900">A (90°)</text>
          <text x="176" y="135" font-size="14" font-weight="900" fill="#E11D48">O (Trung điểm BC)</text>
          <text x="180" y="218" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065F46">OA = OB = OC = BC/2 ⇒ 3 đỉnh cùng thuộc (O; BC/2)</text>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 360 230">
        <circle cx="180" cy="115" r="80" fill="#EEF2FF" stroke="#4F46E5" stroke-width="3"/>
        <rect x="116" y="67" width="128" height="96" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.8"/>
        <line x1="116" y1="67" x2="244" y2="163" stroke="#E11D48" stroke-width="2.5" stroke-dasharray="5,4"/>
        <line x1="244" y1="67" x2="116" y2="163" stroke="#E11D48" stroke-width="2.5" stroke-dasharray="5,4"/>
        <circle cx="180" cy="115" r="5" fill="#E11D48"/>
        <text x="102" y="64" font-size="15" font-weight="900">A</text>
        <text x="250" y="64" font-size="15" font-weight="900">B</text>
        <text x="250" y="175" font-size="15" font-weight="900">C</text>
        <text x="102" y="175" font-size="15" font-weight="900">D</text>
        <text x="188" y="112" font-size="14" font-weight="900" fill="#E11D48">O</text>
        <text x="180" y="218" text-anchor="middle" font-size="12.5" font-weight="800" fill="#3730A3">OA = OB = OC = OD = R ⇒ A, B, C, D cùng thuộc (O; R)</text>
      </svg>
    `;
  },

  // Bài 14 Dạng 1: Dây cung AB và khoảng cách OH ⊥ AB
  chordDistance(opts = {}) {
    const { rLabel = 'R = 5', dLabel = 'OH = ?', halfLabel = 'HA = 4', chordLabel = 'AB = 8' } = opts;
    return `
      <svg viewBox="0 0 360 230">
        <circle cx="180" cy="112" r="82" fill="#F8FAFC" stroke="#4F46E5" stroke-width="3.2"/>
        <!-- Dây AB -->
        <line x1="114" y1="160" x2="246" y2="160" stroke="#0284C7" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Tam giác vuông OHA -->
        <polygon points="180,112 180,160 114,160" fill="#FEF3C7" opacity="0.7"/>
        <line x1="180" y1="112" x2="180" y2="160" stroke="#E11D48" stroke-width="4"/>
        <line x1="180" y1="112" x2="114" y2="160" stroke="#7C3AED" stroke-width="4"/>
        <rect x="168" y="148" width="12" height="12" fill="none" stroke="#0F172A" stroke-width="2"/>
        <circle cx="180" cy="112" r="4.5" fill="#0F172A"/>
        <text x="180" y="100" text-anchor="middle" font-size="15" font-weight="900">O</text>
        <text x="98" y="168" font-size="15" font-weight="900">A</text>
        <text x="252" y="168" font-size="15" font-weight="900">B</text>
        <text x="180" y="178" text-anchor="middle" font-size="14" font-weight="900" fill="#E11D48">H</text>
        <text x="135" y="128" text-anchor="end" font-size="13" font-weight="900" fill="#7C3AED">${rLabel}</text>
        <text x="188" y="140" font-size="13" font-weight="900" fill="#E11D48">${dLabel}</text>
        <text x="146" y="177" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0284C7">${halfLabel}</text>
        <text x="180" y="218" text-anchor="middle" font-size="12.5" font-weight="800" fill="#475569">OH ⊥ AB ⇒ H là trung điểm AB (${chordLabel})</text>
      </svg>
    `;
  },

  // Bài 14 Dạng 2: Góc ở tâm & Cung nhỏ / Cung lớn
  centralArc(opts = {}) {
    const { deg = 100 } = opts;
    const major = 360 - deg;
    const rad = (deg * Math.PI) / 180;
    const cx = 180, cy = 115, r = 74;
    const x1 = cx + r, y1 = cy;
    const x2 = cx + r * Math.cos(-rad), y2 = cy + r * Math.sin(-rad);
    const largeArc = deg > 180 ? 1 : 0;
    return `
      <svg viewBox="0 0 360 230">
        <!-- Cung lớn (xanh) -->
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#F8FAFC" stroke="#0284C7" stroke-width="5"/>
        <!-- Cung nhỏ (đỏ) -->
        <path d="M ${x1},${y1} A ${r},${r} 0 ${largeArc},0 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="#E11D48" stroke-width="6.5" stroke-linecap="round"/>
        <!-- Hai bán kính OA, OB -->
        <line x1="${cx}" y1="${cy}" x2="${x1}" y2="${y1}" stroke="#0F172A" stroke-width="2.8"/>
        <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#0F172A" stroke-width="2.8"/>
        <circle cx="${cx}" cy="${cy}" r="4.5" fill="#0F172A"/>
        <text x="${cx - 16}" y="${cy + 14}" font-size="15" font-weight="900">O</text>
        <text x="${x1 + 8}" y="${y1 + 5}" font-size="15" font-weight="900">A</text>
        <text x="${x2.toFixed(1) - 10}" y="${y2.toFixed(1) - 10}" font-size="15" font-weight="900">B</text>
        <text x="${cx + 18}" y="${cy - 18}" font-size="14.5" font-weight="900" fill="#E11D48">${deg}°</text>
        <text x="292" y="55" text-anchor="middle" font-size="12.5" font-weight="900" fill="#E11D48">Cung nhỏ = ${deg}°</text>
        <text x="180" y="218" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0284C7">Cung lớn = 360° − ${deg}° = ${major}°</text>
      </svg>
    `;
  },

  // Bài 15: Hình quạt tròn (miếng pizza) & Hình vành khuyên (đĩa CD)
  sectorAndRing(mode = 'sector', opts = {}) {
    if (mode === 'ring') {
      const { R = '6 cm', r = '4 cm' } = opts;
      return `
        <svg viewBox="0 0 360 230">
          <circle cx="180" cy="112" r="82" fill="#FDE68A" stroke="#D97706" stroke-width="3.5"/>
          <circle cx="180" cy="112" r="46" fill="#FFFFFF" stroke="#0284C7" stroke-width="3"/>
          <circle cx="180" cy="112" r="4" fill="#0F172A"/>
          <line x1="180" y1="112" x2="226" y2="112" stroke="#0284C7" stroke-width="3"/>
          <line x1="180" y1="112" x2="122" y2="54" stroke="#B45309" stroke-width="3"/>
          <text x="196" y="106" font-size="13" font-weight="900" fill="#0284C7">r = ${r}</text>
          <text x="148" y="75" text-anchor="end" font-size="13" font-weight="900" fill="#92400E">R = ${R}</text>
          <text x="180" y="218" text-anchor="middle" font-size="13" font-weight="900" fill="#92400E">Hình vành khuyên (phần vàng): S = π(R² − r²)</text>
        </svg>
      `;
    }
    const { deg = 60, R = '10 cm' } = opts;
    const rad = (deg * Math.PI) / 180;
    const cx = 180, cy = 115, rPx = 78;
    const x1 = cx + rPx, y1 = cy;
    const x2 = cx + rPx * Math.cos(-rad), y2 = cy + rPx * Math.sin(-rad);
    const largeArc = deg > 180 ? 1 : 0;
    return `
      <svg viewBox="0 0 360 230">
        <circle cx="${cx}" cy="${cy}" r="${rPx}" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2.5" stroke-dasharray="5,4"/>
        <path d="M ${cx},${cy} L ${x1},${y1} A ${rPx},${rPx} 0 ${largeArc},0 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="#FDE68A" stroke="#D97706" stroke-width="3.5"/>
        <path d="M ${x1},${y1} A ${rPx},${rPx} 0 ${largeArc},0 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="#E11D48" stroke-width="5.5"/>
        <circle cx="${cx}" cy="${cy}" r="4" fill="#0F172A"/>
        <text x="${cx - 16}" y="${cy + 14}" font-size="15" font-weight="900">O</text>
        <text x="${cx + 22}" y="${cy - 14}" font-size="14" font-weight="900" fill="#B45309">${deg}°</text>
        <text x="${cx + 42}" y="${cy + 18}" font-size="13.5" font-weight="900" fill="#4F46E5">R = ${R}</text>
        <text x="180" y="218" text-anchor="middle" font-size="12.5" font-weight="900" fill="#E11D48">Cung đỏ (l) • Miếng bánh vàng (Hình quạt S)</text>
      </svg>
    `;
  },

  // Bài 16: Vị trí tương đối đường thẳng & đường tròn
  lineCirclePos(mode = 'tangent') {
    const cx = 165, cy = 110, r = 64;
    let lineY = cy + r; // tangent
    let label = 'd = R → TIẾP XÚC (1 điểm chung • Tiếp tuyến!)';
    let color = '#059669';
    if (mode === 'cut') {
      lineY = cy + 34;
      label = 'd < R → CẮT NHAU (2 điểm chung A, B)';
      color = '#4F46E5';
    } else if (mode === 'outside') {
      lineY = cy + 88;
      label = 'd > R → KHÔNG GIAO NHAU (0 điểm chung)';
      color = '#E11D48';
    }
    return `
      <svg viewBox="0 0 360 230">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#F0F9FF" stroke="#0284C7" stroke-width="3.2"/>
        <line x1="40" y1="${lineY}" x2="310" y2="${lineY}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
        <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${lineY}" stroke="#E11D48" stroke-width="3" stroke-dasharray="5,3"/>
        <rect x="${cx}" y="${lineY - 12}" width="12" height="12" fill="none" stroke="#0F172A" stroke-width="2"/>
        <circle cx="${cx}" cy="${cy}" r="4.5" fill="#0F172A"/>
        <text x="${cx - 16}" y="${cy - 4}" font-size="15" font-weight="900">O</text>
        <text x="${cx + 8}" y="${(cy + lineY)/2}" font-size="13.5" font-weight="900" fill="#E11D48">d</text>
        <text x="315" y="${lineY + 5}" font-size="14" font-weight="900" fill="${color}">a</text>
        <text x="180" y="220" text-anchor="middle" font-size="12.5" font-weight="900" fill="${color}">${label}</text>
      </svg>
    `;
  },

  // Bài 16 Dạng 2: Hai tiếp tuyến cắt nhau MA, MB
  twoTangents(opts = {}) {
    const { rLabel = 'R', moLabel = 'OM', maLabel = 'MA = MB' } = opts;
    return `
      <svg viewBox="0 0 360 230">
        <circle cx="115" cy="115" r="64" fill="#EEF2FF" stroke="#4F46E5" stroke-width="3.2"/>
        <!-- Điểm M ngoài (290, 115) -->
        <!-- Tiếp điểm A(138, 55), B(138, 175) xấp xỉ trực quan đẹp -->
        <line x1="290" y1="115" x2="140" y2="56" stroke="#059669" stroke-width="4"/>
        <line x1="290" y1="115" x2="140" y2="174" stroke="#059669" stroke-width="4"/>
        <line x1="115" y1="115" x2="140" y2="56" stroke="#7C3AED" stroke-width="3"/>
        <line x1="115" y1="115" x2="140" y2="174" stroke="#7C3AED" stroke-width="3"/>
        <line x1="115" y1="115" x2="290" y2="115" stroke="#E11D48" stroke-width="3" stroke-dasharray="6,4"/>
        <circle cx="115" cy="115" r="4.5" fill="#0F172A"/>
        <circle cx="140" cy="56" r="4.5" fill="#059669"/>
        <circle cx="140" cy="174" r="4.5" fill="#059669"/>
        <circle cx="290" cy="115" r="5" fill="#E11D48"/>
        <text x="98" y="120" font-size="15" font-weight="900">O</text>
        <text x="138" y="45" font-size="15" font-weight="900">A (90°)</text>
        <text x="138" y="193" font-size="15" font-weight="900">B (90°)</text>
        <text x="298" y="120" font-size="15" font-weight="900" fill="#E11D48">M</text>
        <text x="218" y="75" font-size="13.5" font-weight="900" fill="#059669">${maLabel}</text>
        <text x="112" y="84" font-size="13" font-weight="900" fill="#7C3AED">${rLabel}</text>
        <text x="208" y="132" font-size="13" font-weight="900" fill="#E11D48">${moLabel}</text>
        <text x="180" y="218" text-anchor="middle" font-size="12.5" font-weight="900" fill="#065F46">MA = MB • MO là phân giác góc M và góc O!</text>
      </svg>
    `;
  },

  // Bài 17: Vị trí tương đối của 2 đường tròn (5 trường hợp)
  twoCircles(mode = 'intersect') {
    const R = 58, r = 36;
    const x1 = 128, y1 = 110;
    let x2 = 205, title = 'CẮT NHAU: R − r < OO\' < R + r', col = '#4F46E5';
    if (mode === 'outside') { x2 = 248; title = 'NGOÀI NHAU: OO\' > R + r'; col = '#0284C7'; }
    if (mode === 'tangent-out') { x2 = x1 + R + r; title = 'TIẾP XÚC NGOÀI: OO\' = R + r'; col = '#059669'; }
    if (mode === 'tangent-in') { x2 = x1 + (R - r); title = 'TIẾP XÚC TRONG: OO\' = R − r'; col = '#D97706'; }
    if (mode === 'inside') { x2 = x1 + 10; title = 'ĐỰNG NHAU: OO\' < R − r'; col = '#E11D48'; }
    return `
      <svg viewBox="0 0 360 225">
        <circle cx="${x1}" cy="${y1}" r="${R}" fill="#EEF2FF" fill-opacity="0.65" stroke="#4F46E5" stroke-width="3.2"/>
        <circle cx="${x2}" cy="${y1}" r="${r}" fill="#FEF3C7" fill-opacity="0.65" stroke="#D97706" stroke-width="3.2"/>
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y1}" stroke="#E11D48" stroke-width="3.5"/>
        <circle cx="${x1}" cy="${y1}" r="4" fill="#0F172A"/>
        <circle cx="${x2}" cy="${y1}" r="4" fill="#0F172A"/>
        <text x="${x1 - 14}" y="${y1 + 5}" font-size="14" font-weight="900">O</text>
        <text x="${x2 + 8}" y="${y1 + 5}" font-size="14" font-weight="900">O'</text>
        <text x="180" y="208" text-anchor="middle" font-size="13.5" font-weight="900" fill="${col}">${title}</text>
      </svg>
    `;
  },

  // ==================== ĐẠI SỐ: THẺ CÔNG THỨC, ĐỒ THỊ 2 ĐƯỜNG THẲNG & TRỤC SỐ ====================
  algebraBox({ title = 'Công thức Đại số', lines = [], accent = '#2563EB', badge = 'ĐẠI SỐ 9', foot = '' } = {}) {
    const lineHtml = lines.map((ln, idx) => {
      const y = 84 + idx * 34;
      const isHi = idx === 0;
      return `
        <rect x="24" y="${y - 22}" width="312" height="28" rx="8" fill="${isHi ? '#EFF6FF' : '#F8FAFC'}" stroke="${isHi ? accent : '#E2E8F0'}" stroke-width="${isHi ? 1.8 : 1}"/>
        <text x="180" y="${y - 3}" text-anchor="middle" font-size="${ln.length > 34 ? 11.5 : 13.5}" font-weight="${isHi ? 900 : 700}" fill="${isHi ? accent : '#1E293B'}">${ln}</text>
      `;
    }).join('');
    return `
      <svg viewBox="0 0 360 225">
        <rect x="10" y="10" width="340" height="205" rx="18" fill="#FFFFFF" stroke="${accent}" stroke-width="2.5"/>
        <rect x="10" y="10" width="340" height="40" rx="16" fill="${accent}"/>
        <rect x="10" y="34" width="340" height="16" fill="${accent}"/>
        <text x="26" y="35" font-size="13.5" font-weight="900" fill="#FFFFFF">${title}</text>
        <rect x="268" y="18" width="70" height="22" rx="11" fill="rgba(255,255,255,0.22)"/>
        <text x="303" y="33" text-anchor="middle" font-size="10.5" font-weight="900" fill="#FFFFFF">${badge}</text>
        ${lineHtml}
        ${foot ? `<text x="180" y="204" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">${foot}</text>` : ''}
      </svg>
    `;
  },

  coordLines(mode = 'intersect') {
    let linesSvg = '';
    let caption = 'Cắt nhau ⇒ 1 nghiệm duy nhất (x₀; y₀)';
    let col = '#2563EB';
    if (mode === 'intersect') {
      linesSvg = `
        <line x1="75" y1="168" x2="275" y2="52" stroke="#2563EB" stroke-width="3.2"/>
        <line x1="85" y1="54" x2="265" y2="165" stroke="#E11D48" stroke-width="3.2"/>
        <circle cx="176" cy="110" r="6" fill="#059669" stroke="#fff" stroke-width="2"/>
        <text x="190" y="106" font-size="12.5" font-weight="900" fill="#059669">M(x₀; y₀)</text>
      `;
    } else if (mode === 'parallel') {
      caption = 'Song song (a/a\' = b/b\' ≠ c/c\') ⇒ Vô nghiệm';
      col = '#E11D48';
      linesSvg = `
        <line x1="75" y1="150" x2="265" y2="52" stroke="#2563EB" stroke-width="3.2"/>
        <line x1="95" y1="172" x2="285" y2="74" stroke="#E11D48" stroke-width="3.2"/>
        <text x="235" y="128" font-size="12" font-weight="900" fill="#E11D48">d₁ // d₂</text>
      `;
    } else {
      caption = 'Trùng nhau (a/a\' = b/b\' = c/c\') ⇒ Vô số nghiệm';
      col = '#059669';
      linesSvg = `
        <line x1="75" y1="162" x2="280" y2="56" stroke="#2563EB" stroke-width="6" opacity="0.35"/>
        <line x1="75" y1="162" x2="280" y2="56" stroke="#059669" stroke-width="3" stroke-dasharray="8 5"/>
        <text x="230" y="96" font-size="12" font-weight="900" fill="#059669">d₁ ≡ d₂</text>
      `;
    }
    return `
      <svg viewBox="0 0 360 225">
        <rect x="12" y="10" width="336" height="205" rx="16" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
        <line x1="45" y1="115" x2="315" y2="115" stroke="#64748B" stroke-width="2"/>
        <line x1="180" y1="26" x2="180" y2="182" stroke="#64748B" stroke-width="2"/>
        <text x="318" y="119" font-size="12" font-weight="900" fill="#334155">x</text>
        <text x="186" y="34" font-size="12" font-weight="900" fill="#334155">y</text>
        <text x="166" y="130" font-size="11" font-weight="800" fill="#475569">O</text>
        ${linesSvg}
        <text x="180" y="204" text-anchor="middle" font-size="12.5" font-weight="900" fill="${col}">${caption}</text>
      </svg>
    `;
  },

  numberLine({ val = '3', dir = 'right', inclusive = false, label = 'x > 3' } = {}) {
    const isRight = dir === 'right';
    const cx = 180;
    const shadeX = isRight ? cx : 48;
    const shadeW = isRight ? (312 - cx) : (cx - 48);
    const bracket = inclusive ? (isRight ? '[' : ']') : (isRight ? '(' : ')');
    return `
      <svg viewBox="0 0 360 225">
        <rect x="12" y="14" width="336" height="196" rx="18" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/>
        <text x="180" y="50" text-anchor="middle" font-size="16" font-weight="900" fill="#1D4ED8">Biểu diễn tập nghiệm: ${label}</text>
        <rect x="${shadeX}" y="104" width="${shadeW}" height="16" rx="4" fill="#DBEAFE"/>
        <line x1="40" y1="112" x2="320" y2="112" stroke="#0F172A" stroke-width="3"/>
        <polygon points="322,112 310,105 310,119" fill="#0F172A"/>
        <line x1="${cx}" y1="100" x2="${cx}" y2="124" stroke="#E11D48" stroke-width="3"/>
        <text x="${cx}" y="94" text-anchor="middle" font-size="22" font-weight="900" fill="#E11D48">${bracket}</text>
        <text x="${cx}" y="146" text-anchor="middle" font-size="16" font-weight="900" fill="#0F172A">${val}</text>
        <text x="180" y="186" text-anchor="middle" font-size="12.5" font-weight="800" fill="#059669">${inclusive ? 'Ngoặc vuông [ hoặc ] : CÓ lấy dấu =' : 'Ngoặc tròn ( hoặc ) : KHÔNG lấy dấu ='}</text>
      </svg>
    `;
  }
});
