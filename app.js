const gravityNotes = [
  {
    id: "orbit", mark: "◌", time: "09:10 · 第 6 章", title: "月亮为何落不到地上？", intro: "把抛石子的弧线延长，一直延长到地球另一边。",
    scene: "想象在无空气的星球上，从高处水平抛出石子。第一秒内，石子偏离水平直线；与此同时，球形地面也偏离这条直线。哪一个弯得更快？",
    model: "在圆轨道半径 r 处，引力提供向心加速度，GM/r² = v²/r，所以圆轨道速度 v圆 = √(GM/r)。轨道上的卫星每一刻都在改变速度方向，即使它与地心的距离保持不变。月球的真实轨道接近椭圆。",
    try: "使用本课的轨道实验台。先猜测，再把速度依次调到 0.55、1.00 和 1.42 倍圆轨道速度。哪一条轨迹碰到表面，哪一条能一直远去？",
    answer: "在图示发射高度，0.55 倍的轨迹与地面相交；1.00 倍形成圆轨道；达到 √2 倍时，总机械能达到逃逸阈值。虚线表示发射半径处的参考圆。模型只含球对称天体的引力，忽略大气、自转和其他天体。"
  }, {
    id: "lift", mark: "↧", time: "19:36 · 第 11 章", title: "电梯里的秤在测什么？", intro: "关上门，能凭脚底的感觉区分火箭和地面吗？",
    scene: "在地球上站上秤，秤面发生微小形变。换到深空中的火箭，让发动机提供向上的加速度 g。松开手里的硬币，从舱里看它往哪边走？",
    model: "在深空惯性系看来，松手瞬间硬币保留原速度，地板加速迎上来。舱内的人却看到硬币向地板加速。在足够小的区域和足够短的时间内，这两种情形的局域实验结果相同，这就是等效原理的一个表述。",
    try: "改让地球附近的电梯整体自由下落，忽略空气阻力。你、秤和硬币一同下落，秤会显示多少？",
    answer: "理想情况下读数为零。秤测量你和秤面之间的支持力。自由落体时，你们有相同的局部引力加速度，维持相对位置无需秤面施力。若电梯足够大，不同位置的引力差仍可测量。"
  }, {
    id: "geometry", mark: "△", time: "21:04 · 第 12 章", title: "蚂蚁怎样发现世界是弯的？", intro: "只带一把量角器，在橘子皮上走一个三角形。",
    scene: "从北极沿一条经线走到赤道，向东沿赤道走四分之一圈，再沿另一条经线回到北极。这三段都是球面上的大圆弧，也就是球面上局部最直的路线。",
    model: "两条经线都垂直于赤道，它们在北极也成直角。三角形内角和为 270°。几何的弯曲可以用表面内部的测量发现，无需站到球外观察。广义相对论用类似思想描述四维时空，但球面只是一种二维空间类比。",
    try: "若沿赤道只走八分之一圈，两处赤道夹角会变吗？北极的夹角和三角形内角和各是多少？",
    answer: "两处赤道夹角仍各为 90°，北极夹角变为 45°，内角和为 225°。球面三角形面积越小，内角和就越接近 180°。这解释了为什么在一张桌子上很难察觉地球的曲率。"
  }, {
    id: "tide", mark: "↔", time: "31:02 · 第 17 章", title: "在失重中还能测到引力吗？", intro: "释放两颗小球，观察它们之间的距离。",
    scene: "一个足够宽的自由落体舱里，两颗小球在同一高度并排释放，初始相对速度为零。每颗球都自由下落。若能测到极小的变化，它们之间的横向距离会怎样？",
    model: "两个小球所处位置的引力方向都指向地心。并排的球沿略微会聚的方向落下；若把球上下排开，下方的小球反而落得更快。自由落体能消去一点处的重力感，却留下这种相对加速度，称为潮汐效应。",
    try: "在球对称天体外，两球沿径向相隔很短距离 L，离地心约 r。若整套实验移到 2r，径向相对加速度约变成多少？",
    answer: "对 GM/r² 做一阶展开，径向加速度差的大小约为 2GML/r³。距离加倍后变为八分之一。单颗球的引力加速度则变为四分之一。"
  }, {
    id: "wave", mark: "∿", time: "04:16 · 第 3 章", title: "怎样听见时空的振动？", intro: "用两束光比较两条垂直路径的往返时间。",
    scene: "把一束激光分成两束，送往互相垂直的两条臂，再让光返回并干涉。想象一列合适偏振的引力波垂直穿过仪器，一臂的有效长度增加，另一臂缩短。",
    model: "两束光积累的相位差发生变化，干涉信号随之改变。真实测量还要排除地面振动等噪声。LIGO 在 2015 年记录到双黑洞并合信号 GW150914，两座相距很远的探测器记录到了相符的波形。",
    try: "设差分应变 h = ΔL差/L 为 10⁻²¹，臂长为 4 千米。两臂长度变化之差约为多少米？",
    answer: "4 × 10³ 米乘以 10⁻²¹，得到 4 × 10⁻¹⁸ 米。这里取理想入射方向和偏振，ΔL差指两臂变化之差。观测中还要结合探测器响应和波形模型解释信号。"
  }, {
    id: "quantum", mark: "⋯", time: "41:47 · 第 22 章", title: "时空也有最小的格子吗？", intro: "当两种理论同时重要，我们还能相信哪一步推导？",
    scene: "海面远看光滑，近看能辨出分子。能否沿用这个直觉，推断时空在足够小的尺度下也由一格一格的单元组成？",
    model: "用引力常数 G、约化普朗克常数 ℏ 和光速 c 可以组合出一个长度 √(ℏG/c³)，约为 1.6 × 10⁻³⁵ 米。这个组合提示我们思考量子效应与引力同时重要的尺度；量纲分析本身不能推导出时空的微观结构。",
    try: "设有两种模型，在已测尺度上给出相同预言，其中一种设定了离散结构。仅凭它们都能算出普朗克长度，能判定哪一种正确吗？",
    answer: "不能。需要找到两种模型给出不同数值或不同现象的可观测量，再用实验约束它们。时空是否离散仍是开放问题。读到一个生动的比喻时，可以追问：它让我们能够额外预测什么？"
  }
];
const $ = selector => document.querySelector(selector);
const groups = [
  ["手上与脚下", everydayNotes.slice(0, 3)],
  ["从苹果到夜空", everydayNotes.slice(3)],
  ["从抛石子到时空", gravityNotes]
];
const notes = [...everydayNotes, ...gravityNotes];
function card(n) {
  return `<a class="card" href="#${n.id}"><span class="glyph" aria-hidden="true">${n.mark}</span><strong>${n.title}</strong><p>${n.intro}</p><span class="time">${n.time}　↗</span></a>`;
}
$("#cards").innerHTML = groups.map(([name, lessons]) => `<section class="shelf"><h3>${name}</h3><div class="card-grid">${lessons.map(card).join("")}</div></section>`).join("");
function route() {
  const i = notes.findIndex(n => "#" + n.id === location.hash);
  const panel = $("#lesson");
  panel.hidden = i < 0;
  $("#orbit-lab").hidden = notes[i]?.id !== "orbit";
  if (i < 0) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
    return;
  }
  const n = notes[i], next = notes[i + 1];
  panel.innerHTML = `<div class="reading"><div class="body"><p class="kicker">问题手记　/　讲稿 ${n.time}</p><h2 tabindex="-1">${n.title}</h2><p>${n.scene}</p><h3>物理解释</h3><p>${n.model}</p><h3>先做个预测</h3><p>${n.try}</p>${n.id === "orbit" ? '<button id="to-orbit" type="button">使用轨道实验台 ↓</button>' : n.id === "magnets" ? '<a class="next" href="#magnet-lab">试试双磁铁实验台 ↓</a>' : ''}<details><summary>查看推演</summary><p>${n.answer}</p></details>${n.deeper ? `<h3>再追问一层</h3><p>${n.deeper}</p>` : ""}${n.research ? `<h3>怎样研究它？</h3><p>${n.research}</p>` : ""}${n.ref ? `<p><a class="next" href="${n.ref[0]}">${n.ref[1]} ↗</a></p>` : ""}<a class="next" href="${next ? '#' + next.id : '#questions'}">${next ? '下一问 · ' + next.title : '返回问题手记'} →</a></div></div>`;
  $("#to-orbit")?.addEventListener("click", () => { $("#orbit-lab").scrollIntoView(); $("#speed").focus({preventScroll:true}); });
  panel.scrollIntoView();
  panel.querySelector("h2").focus({preventScroll:true});
}
window.addEventListener("hashchange", route);
route();
function drawOrbit() {
  const k = Number($("#speed").value) / 100;
  const points = [];
  let hit = false;
  // Polar conic with initial radius 90 and purely tangential velocity.
  for (let i = 0; i <= 1500; i++) {
    const theta = i * 2 * Math.PI / 1500;
    const denominator = 1 + (k*k - 1) * Math.cos(theta);
    if (denominator <= 0) break;
    let r = 90 * k*k / denominator;
    if (r < 37) {r = 37; hit = true;}
    points.push((i ? "L" : "M") + (235 + r*Math.cos(theta)).toFixed(2) + " " + (147 - r*Math.sin(theta)).toFixed(2));
    if (hit) break;
  }
  $("#track").setAttribute("d", points.join(" "));
  $("#ratio").textContent = k.toFixed(2) + " × 圆轨道速度";
  $("#state").textContent = hit ? "轨迹与地表相交，卫星将落到地面。" : k >= Math.SQRT2 ? "开放轨道：卫星飞出画面后将继续远去。" : k === 1 ? "圆轨道：卫星持续下落，与地心的距离保持不变。" : "椭圆轨道：卫星与地心的距离周期性变化。";
}
$("#speed").addEventListener("input", drawOrbit);
drawOrbit();

let opposite = false;
function updateMagnets() {
  const r = Number($("#distance").value) / 100;
  $("#separation").textContent = r.toFixed(2) + " × 初始中心距";
  const poles = $("#right-magnet").children;
  poles[0].textContent = opposite ? "S" : "N";
  poles[1].textContent = opposite ? "N" : "S";
  for (const pole of poles) pole.className = pole.textContent === "N" ? "north" : "south";
  $(".pair").style.width = (43 * r) + "%";
  $("#forces").textContent = opposite ? "→　相吸　←" : "←　相斥　→";
  $("#reading").textContent = (opposite ? "吸力" : "斥力") + "　" + (r ** -4).toFixed(4);
}
$("#distance").addEventListener("input", updateMagnets);
$("#flip").addEventListener("click", () => {
  opposite = !opposite;
  updateMagnets();
});
updateMagnets();

const currentButtons = document.querySelectorAll("[data-current]");
for (const button of currentButtons) {
  button.addEventListener("click", () => {
    const current = Number(button.dataset.current);
    $("#needle").style.transform = "rotate(" + (-45 * current) + "deg)";
    $("#compass-result").textContent = current === 0
      ? "电路断开，针的北端指向地磁北方。"
      : current > 0 ? "电流向北，针的北端偏向西北。" : "电流向南，针的北端偏向东北。";
    for (const option of currentButtons) {
      option.setAttribute("aria-pressed", String(option === button));
    }
  });
}
