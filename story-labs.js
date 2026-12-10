// Coordinates in this viewBox are independent of the displayed device width.
const svgNS = "http://www.w3.org/2000/svg";
function draw(element, name, attrs, label) {
  const child = document.createElementNS(svgNS, name);
  for (const [key, value] of Object.entries(attrs)) child.setAttribute(key, value);
  if (label) child.textContent = label;
  element.append(child);
}
function graph(svg, opts) {
  const {xmax, ymin, ymax, ticks, curves, selected, xlabel} = opts;
  const X = x => 48 + 444*x/xmax;
  const Y = y => 18 + 138*(ymax-y)/(ymax-ymin);
  svg.replaceChildren();
  for (const y of ticks) {
    draw(svg, "line", {x1:48,x2:492,y1:Y(y),y2:Y(y),stroke:"#506562"});
    draw(svg, "text", {x:38,y:Y(y)+4,"text-anchor":"end"},String(y));
  }
  draw(svg,"text",{x:48,y:180},"0");
  draw(svg,"text",{x:492,y:180,"text-anchor":"end"},xlabel);
  for (const [fn,color,dash] of curves) {
    const points = Array.from({length:181}, (_,i) => {
      const x = xmax*i/180;
      return X(x).toFixed(2)+","+Y(fn(x)).toFixed(2);
    }).join(" ");
    draw(svg,"polyline",{points,fill:"none",stroke:color,"stroke-width":2.5,"stroke-dasharray":dash || "none"});
  }
  if (selected !== undefined) {
    draw(svg,"line",{x1:X(selected),x2:X(selected),y1:18,y2:156,stroke:"#bed1ce","stroke-dasharray":"2 4"});
    for (const [fn,color] of curves) draw(svg,"circle",{cx:X(selected),cy:Y(fn(selected)),r:4,fill:color});
  }
}
const green="#d5efa0", copper="#ffba92";
function blackHole(lab, value) {
  const mass=2**value;
  graph(lab.querySelector("svg"),{xmax:4,ymin:-4,ymax:4,ticks:[-4,-2,0,2,4],selected:value,
    xlabel:"质量加倍次数（0–4）",curves:[[x=>x,green],[x=>-x,copper,"6 4"]]});
  return `质量 ${mass.toFixed(2)} 倍太阳质量 · 视界半径 ${(2.953*mass).toFixed(2)} km · 温度 ${(61.7/mass).toFixed(2)} nK`;
}
function bell(lab, angle) {
  // Settings a=0, a'=2θ, b=θ, b'=-θ; the spin-singlet correlation is -cos(φ).
  const singlet=t=>Math.abs(3*Math.cos(t*Math.PI/180)-Math.cos(3*t*Math.PI/180));
  // Local model: shared uniform planar direction; opposite sign outputs.
  const localE=d=>-1+2*d/180;
  const local=t=>Math.abs(3*localE(t)-localE(3*t));
  graph(lab.querySelector("svg"),{xmax:60,ymin:0,ymax:3,ticks:[0,1,2,3],selected:angle,
    xlabel:"设置角 θ（0–60°）",curves:[[singlet,green],[local,copper,"6 4"]]});
  return `θ = ${angle}° · 单态 |S| = ${singlet(angle).toFixed(3)} · 共享方向模型 |S| = ${local(angle).toFixed(3)}`;
}
function heat(lab,time) {
  const amplitude=Number(lab.querySelector("select").value);
  const shape=(x,t)=>Math.sin(x)*Math.exp(-t)+amplitude*Math.sin(3*x)*Math.exp(-9*t);
  graph(lab.querySelector("svg"),{xmax:2*Math.PI,ymin:-1.5,ymax:1.5,ticks:[-1,0,1],
    xlabel:"沿圆环走一周（0–2π）",curves:[[x=>shape(x,0),copper,"6 4"],[x=>shape(x,time),green]]});
  return `无量纲时间 τ = ${time.toFixed(2)} · 一次模式振幅 ${Math.exp(-time).toFixed(3)} · 三次模式振幅 ${(amplitude*Math.exp(-9*time)).toFixed(3)}`;
}
const renderers={unification:blackHole,reality:bell,"math-heat":heat};
for (const lab of document.querySelectorAll("[data-story-lab]")) {
  const slider=lab.querySelector("input");
  function update() {lab.querySelector("output").textContent=renderers[lab.dataset.storyLab](lab,Number(slider.value));}
  lab.addEventListener("input",update);
  lab.addEventListener("change",update);
  lab.querySelector("button").addEventListener("click",()=>{
    slider.value=slider.defaultValue;
    const select=lab.querySelector("select");
    if(select) select.selectedIndex=0;
    update();
  });
  update();
}
