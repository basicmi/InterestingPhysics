const lime = "#d5efa0", orange = "#ffba92", blue = "#9fd8ef";
const ns = "http://www.w3.org/2000/svg";
function mark(parent, tag, attrs, content) {
  const el = document.createElementNS(ns, tag);
  for (const [name,val] of Object.entries(attrs)) el.setAttribute(name,val);
  if (content !== undefined) el.textContent = content;
  parent.append(el);
  return el;
}
function line(svg,x,y,X,Y,color,width=2) {
  mark(svg,"line",{x1:x,y1:y,x2:X,y2:Y,stroke:color,"stroke-width":width});
}
function label(svg,x,y,s,color,anchor="start") {
  mark(svg,"text",{x,y,fill:color,"text-anchor":anchor},s);
}
function initScale(box) {
  const slider=box.querySelector("input"), svg=box.querySelector("svg");
  function render() {
    const m=2**Number(slider.value); // in units of Planck mass / sqrt(2)
    const size=2.286e-35;
    const x=v=>250+81*Math.log2(v);
    svg.replaceChildren();
    for(let i=-2;i<=2;i++){
      line(svg,x(2**i),30,x(2**i),150,"#425855",1);
      label(svg,x(2**i),174,["¼","½","1","2","4"][i+2],"#d0dcd1","middle");
    }
    for(const [v,y,c,name] of [[1/m,66,blue,"量子"],[m,118,orange,"引力"]]){
      label(svg,7,y+5,name,c);
      line(svg,62,y,x(v),y,c,4);
      mark(svg,"circle",{cx:x(v),cy:y,r:7,fill:c});
    }
    box.querySelector("output").textContent=`质量 ${(15.39*m).toFixed(2)} 微克　·　约化康普顿波长 ${(size/m/1e-35).toFixed(2)} × 10⁻³⁵ m　·　引力半径 ${(size*m/1e-35).toFixed(2)} × 10⁻³⁵ m`;
    box.querySelector("[data-verdict]").textContent=m===1?"两把尺相遇。两套近似指向同一量级，交点本身无法挑出正确的量子引力理论。":m<1?"量子尺更长。向右增加质量，注意两枚标记朝相反方向走。":"引力尺更长。若这份能量分散在很大体积内，仅凭质量不能断言它已形成黑洞。";
  }
  slider.addEventListener("input",render);
  box.querySelector("button").addEventListener("click",()=>{slider.value=0;render()});
  render();
}
function initBell(box){
  const model=box.querySelector("select"), svg=box.querySelector("svg"), out=box.querySelector("output");
  let bins,last;
  function render(){
    svg.replaceChildren();
    const enough=bins.every(b=>b.n>0);
    let s=0;
    bins.forEach((b,i)=>{
      const y=26+42*i, e=b.n?b.total/b.n:0;
      label(svg,6,y+5,["AB","AB′","A′B","A′B′"][i],blue);
      line(svg,85,y,375,y,"#425855",2);
      line(svg,230,y-10,230,y+10,"#82918c",1);
      if(b.n){line(svg,230,y,230+145*e,y,i===3?orange:lime,7);s+=(i===3?-1:1)*e;}
      label(svg,495,y+5,b.n?e.toFixed(2)+" / "+b.n:"— / 0","#eee","end");
    });
    const n=bins.reduce((a,b)=>a+b.n,0);
    out.textContent=n?`共 ${n} 对　·　样本 |S| = ${enough?Math.abs(s).toFixed(3):"等待四组均有样本"}　·　理论期望 ${model.value==="local"?"2.000":"2.828"}`:"尚未采样。先选模型，再发射粒子对。";
    box.querySelector("[data-verdict]").textContent=last||"横线中心为零，左端 −1，右端 +1。每行末尾依次显示样本相关和该组计数。";
  }
  function reset(){bins=Array.from({length:4},()=>({total:0,n:0}));last="";render()}
  function sample(count){
    for(let i=0;i<count;i++){
      const setting=Math.floor(Math.random()*4);
      const a=[0,0,Math.PI/2,Math.PI/2][setting],b=[Math.PI/4,-Math.PI/4,Math.PI/4,-Math.PI/4][setting];
      let left,right;
      if(model.value==="local"){
        const lambda=Math.random()*2*Math.PI;
        left=Math.cos(lambda-a)>=0?1:-1;
        right=Math.cos(lambda-b)>=0?-1:1;
      }else{
        left=Math.random()<0.5?1:-1;
        right=Math.random()<(1-Math.cos(a-b))/2?left:-left;
      }
      bins[setting].n++;bins[setting].total+=left*right;
      if(i===count-1)last=`最近一对：左灯 ${left===1?"+":"−"}，右灯 ${right===1?"+":"−"}。同号记 +1，异号记 −1。两人比对记录后才能计算相关。`;
    }
    render();
  }
  for(const btn of box.querySelectorAll("[data-pairs]"))btn.addEventListener("click",()=>sample(Number(btn.dataset.pairs)));
  model.addEventListener("change",reset);
  box.querySelector("[data-clear]").addEventListener("click",reset);
  reset();
}
function initInverse(box){
  const svg=box.querySelector("svg"), slider=box.querySelector("input");
  const noise=box.querySelector("select");
  function render(){
    const t=Number(slider.value), delta=Number(noise.value);
    const measured=0.5*Math.exp(-9*t)+delta;
    const restored=measured*Math.exp(9*t);
    const bound=Math.max(1.7,1+Math.abs(restored));
    svg.replaceChildren();
    for(const [i,v] of [[0,bound],[1,0],[2,-bound]]){
      const y=15+i*68;line(svg,55,y,486,y,"#425855",1);label(svg,47,y+4,v.toFixed(1),"#ccc","end");
    }
    function path(amp1,amp3,color,dash){
      const pts=Array.from({length:201},(_,i)=>{
        const x=2*Math.PI*i/200;
        return (55+431*i/200)+","+(83-68*(amp1*Math.sin(x)+amp3*Math.sin(3*x))/bound);
      }).join(" ");
      mark(svg,"polyline",{points:pts,fill:"none",stroke:color,"stroke-width":2.5,"stroke-dasharray":dash||"none"});
    }
    path(1,0.5,blue,"2 5");path(Math.exp(-t),measured,orange);path(1,restored,lime,"8 4");
    label(svg,55,178,"0","#ddd");label(svg,486,178,"沿环位置 2π","#ddd","end");
    box.querySelector("output").textContent=`τ = ${t.toFixed(2)}　·　三次模式测量值 ${measured.toFixed(4)}　·　反推初始振幅 ${restored.toFixed(3)}（真实值 0.500）`;
    box.querySelector("[data-verdict]").textContent=`此时第三模式的读数误差放大 ${Math.exp(9*t).toFixed(1)} 倍。纵轴上限随重建幅度调整，三条曲线共用同一把尺。`;
  }
  slider.addEventListener("input",render);noise.addEventListener("change",render);
  box.querySelector("button").addEventListener("click",()=>{slider.value=0;noise.value="0";render()});render();
}
for(const box of document.querySelectorAll("[data-workbench]")){
  ({scale:initScale,bell:initBell,inverse:initInverse})[box.dataset.workbench](box);
}
