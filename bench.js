// The chapter text and captions remain readable without JavaScript.
(() => {
  const lab = document.querySelector('[data-bench]');
  if (!lab) return;
  const svg = lab.querySelector('svg');
  const form = lab.querySelector('form');
  const reading = lab.querySelector('[role=status]');
  const ink = '#324e48', water = '#39877a', copper = '#aa5934';
  const radians = Math.PI / 180;
  const line = (x1, y1, x2, y2, color = ink, width = 1.4, dash = '') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}"/>`;
  const label = (x, y, value, align = 'start') =>
    `<text x="${x}" y="${y}" text-anchor="${align}">${value}</text>`;
  const val = name => Number(form.elements[name].value);
  const display = (key, value) => { lab.querySelector(`[data-value="${key}"]`).textContent = value; };
  const signed = n => n > 0 ? '+' + n : String(n);

  function air() {
    const degrees = val('angle'), angle = degrees * radians;
    const height = 96, length = height / Math.sin(angle);
    const x = 98, y = 160;
    const tube = (distance, color, width) => line(x, y, x + distance * Math.cos(angle),
      y - distance * Math.sin(angle), color, width);
    const topX = x + length * Math.cos(angle);
    svg.innerHTML = label(218, 28, '水银气压计 · 剖面') +
      line(50, y - height, topX + 12, y - height, ink, 1, '3 3') +
      line(50, y, 225, y, ink, 1, '3 3') + line(53, y, 53, y - height) +
      tube(146, ink, 13) + tube(144, '#f9faf2', 9) + tube(length, water, 9) +
      '<path d="M72 151v28h62v-28" fill="none" stroke="#324e48" stroke-width="2"/>' +
      '<rect x="73" y="160" width="60" height="18" fill="#39877a"/>' +
      label(12, 117, '高度') + label(219, 121, '沿管长度') +
      label(219, 139, Math.round(760 / Math.sin(angle)) + ' mm') + label(219, 176, '水银槽液面');
    display('angle', degrees + '°');
    reading.textContent = `垂直高度 760 mm · 沿管长度 ${Math.round(760 / Math.sin(angle))} mm。`;
  }

  const bands = {red: ['红', 650, 1.514, '#ae3b36'], green: ['绿', 550, 1.519, '#257f53'],
    blue: ['蓝', 450, 1.526, '#385ea4']};
  function prism() {
    const [name, wavelength, n, color] = bands[form.elements.band.value];
    const angle = Math.asin(n * Math.sin(30 * radians)) / radians - 30;
    const y = 96, edge = 209 + (y - 47) * Math.tan(30 * radians);
    const endY = y + (337 - edge) * Math.tan(angle * radians);
    let rays = '';
    for (const [key, offset] of [['red',-1], ['green',0], ['blue',1]]) {
      const selected = {red:-1, green:0, blue:1}[form.elements.band.value];
      rays += line(69, y, 120, y + (offset - selected) * 16, bands[key][3], 2);
    }
    svg.innerHTML = label(11, 23, '选出一束光') + label(202, 23, '固定入射方向') +
      '<path d="M42 120L62 65l32 55z M209 47v104h60z" fill="#bcd9d3" stroke="#536f67"/>' +
      line(8, y + 8, 56, y + 2, '#817557', 4) + rays +
      [120,168].map(x => line(x,56,x,y-3,ink,4) + line(x,y+3,x,137,ink,4)).join('') +
      line(69,y,edge,y,color,2.6) + line(edge,y,337,endY,color,2.6) +
      line(edge,y,338,y,ink,1,'3 3') + line(338,69,338,153) +
      `<circle cx="337" cy="${endY}" r="3" fill="${color}"/>` +
      label(13,166,'白光') + label(102,166,'两个固定小孔') + label(209,166,'第二块棱镜') +
      label(329,166,'屏') + label(10,192,'偏折角放大尺') + line(110,187,329,187) +
      [19,19.5,20].map(deg => line(110+(deg-19)*219,183,110+(deg-19)*219,191)).join('') +
      label(110,179,'19°','middle') + label(329,179,'20°','middle') +
      `<circle cx="${110+(angle-19)*219}" cy="187" r="4.5" fill="${color}"/>`;
    reading.textContent = `${name}光 ${wavelength} nm · 示例折射率 ${n.toFixed(3)} · 偏折角 ${angle.toFixed(2)}° · 出射仍为同一窄波段。`;
  }

  function interference() {
    const gap = val('gap'), probe = val('probe'), both = val('slits') === 2;
    const spacing = .5 / gap;
    const intensity = mm => both ? 4 * Math.cos(Math.PI * mm / spacing) ** 2 : 1;
    const left = 33, width = 300;
    const screenX = mm => left + (mm + 5) * width / 10;
    let screen = '', curve = '';
    for (let i = 0; i <= width; i++) {
      const mm = 10 * i / width - 5, strength = intensity(mm);
      screen += `<rect x="${left+i}" y="39" width="1.1" height="26" fill="rgb(${22+strength*41},${40+strength*43},${38+strength*34})"/>`;
      curve += `${left+i},${147-strength*15} `;
    }
    const x = screenX(probe);
    svg.innerHTML = label(12,23,'屏上亮度') + screen + label(8,94,'4') + label(8,151,'0') +
      line(left,87,left,148) + line(left,148,333,148) +
      `<polyline fill="none" stroke="${water}" stroke-width="2" points="${curve}"/>` +
      line(x,35,x,148,copper,1.8,'4 2') + `<circle cx="${x}" cy="${147-intensity(probe)*15}" r="4" fill="${copper}"/>` +
      [-5,0,5].map(mm => label(screenX(mm),165,mm+'','middle')).join('') + label(181,189,'屏上位置 / mm','middle');
    display('gap',gap.toFixed(2)+' mm'); display('probe',probe.toFixed(1)+' mm');
    reading.textContent = `探针相对强度 ${intensity(probe).toFixed(2)} · ${both ? '相邻明纹间距 '+spacing.toFixed(2)+' mm' : '单路照明，中央近似均匀'}。`;
  }

  let current = 0, pulse = 0, beat = 0;
  function compass() {
    const angle = -45 * current;
    const direction = current === 0 ? '正北' : current > 0 ? '西北' : '东北';
    const dial = (cx, rotation, tip) =>
      `<circle cx="${cx}" cy="93" r="46" fill="#f6f5e9" stroke="${ink}"/>
      <path transform="rotate(${rotation} ${cx} 93)" d="M${cx-4} 96 L${cx} 55 L${cx+4} 96 L${cx} 115 Z" fill="${tip}"/>
      <circle cx="${cx}" cy="93" r="3" fill="${ink}"/>`;
    svg.innerHTML = label(89,24,'原边 · 指南针','middle') + label(266,24,'副边 · 检流计','middle') +
      dial(89,angle,water) + dial(266,pulse*30,copper) + label(89,44,'北','middle') +
      label(210,98,'−','middle') + label(266,44,'0','middle') + label(322,98,'+','middle') +
      label(89,164,direction,'middle') + label(266,164,signed(pulse)+' 相对单位','middle') +
      label(180,190,'同一开关过程 · 两只仪表分别读数','middle');
    reading.textContent = `第 ${beat} 拍 · 原边${current===0?'断开':current>0?'电流向北':'电流向南'} · 指南针指向${direction} · 副边感应读数 ${signed(pulse)}。`;
  }
  const render = {air, prism, interference, compass}[lab.dataset.bench];
  form.addEventListener('input',render);
  form.addEventListener('click',event => {
    const step = event.target.closest('[data-step]');
    if (!step) return;
    const next = step.dataset.step === 'hold' ? current : Number(step.dataset.step);
    pulse = current - next;
    current = next;
    beat++;
    render();
  });
  form.addEventListener('reset',event => {
    event.preventDefault();
    for (const input of form.querySelectorAll('input')) {
      if (input.type === 'radio') input.checked = input.defaultChecked;
      else input.value = input.defaultValue;
    }
    current = pulse = beat = 0;
    render();
  });
  render();
})();
