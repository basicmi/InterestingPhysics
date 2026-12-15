(()=>{
const $=s=>document.querySelector(s),chapter=$('[data-scale]').dataset.scale;
const mint='#87e3cb',gold='#ffd18b',muted='#527477',white='#fff8e8',pi=Math.PI;
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const line=(x,y,u,v,c=muted,w=1)=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}"/>`;
const text=(x,y,s,c=white,size=15,align='middle')=>`<text x="${x}" y="${y}" text-anchor="${align}" fill="${c}" font-size="${size}">${s}</text>`;
const circle=(x,y,r,c,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}"/>`;
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const svg=(h,g,label)=>`<svg viewBox="0 0 380 ${h}" role="img" aria-label="${label}">${g}</svg>`;
const sup=n=>String(n).split('').map(s=>'⁰¹²³⁴⁵⁶⁷⁸⁹⁻'['0123456789-'.indexOf(s)]).join('');
function fmt(n){
 if(n===0)return '0';
 const v=+n.toPrecision(3),e=Math.floor(Math.log10(Math.abs(v)));
 return e>=4||e< -2?+(v/10**e).toPrecision(3)+' × 10'+sup(e):String(v);
}
const ly=9.46073e15;
const stops=[
 ['普朗克长度',1.616e-35,'planck','grid'],['质子尺度',1.7e-15,'atom','atom'],['原子尺度',1e-10,'atom','atom'],
 ['可见光波长',5.5e-7,'atom','wave'],['红细胞直径',8e-6,'heat','blood'],['发丝直径',7e-5,'fall','hair'],
 ['小虫体长',.005,'fall','insect'],['苹果直径',.08,'atom','apple'],['方块边长',.1,'heat','cube'],['一米',1,'heat','rule'],
 ['山峰高度',8849,'peak','peak'],['中子星直径',24000,'dense','dense'],['月球直径',3.475e6,'round','moon'],
 ['地球直径',1.2742e7,'round','earth'],['地月平均距',3.844e8,'signal','pair'],['太阳直径',1.392e9,'sun','sun'],
 ['日地平均距',1.496e11,'signal','pair'],['一光年',ly,'signal','wave'],['银河系直径',1e5*ly,'horizon','spiral'],
 ['可观测宇宙直径',9.2e10*ly,'horizon','sky']
];
const home={planck:0,atom:2,fall:6,heat:8,peak:10,dense:11,round:13,signal:14,sun:15,horizon:19};
const zoom=$('#zoom'),target=$('#target'),base=$('#base'),key='physics.scale.pin.1';
const names=Object.fromEntries([...$('#chapters').options].map(o=>[o.value,o.textContent.slice(3)]));
const log=Math.log10;
let ref=.08,point=home[chapter];
try{const v=Number(localStorage.getItem(key));if(v>=1e-35&&v<=1e27)ref=v}catch{}
target.add(new Option('自由刻度','free'));
base.add(new Option('自定长度','free'));base.options[0].disabled=true;
stops.forEach(([name],i)=>{target.add(new Option(name,i));base.add(new Option(name,i))});
function drawIcon(type){
 const disk=c=>circle(0,0,40,c);
 switch(type){
 case 'grid':return seq(7,i=>line(-36+i*12,-36,-36+i*12,36,muted)+line(-36,-36+i*12,36,-36+i*12,muted))+text(0,14,'?',gold,42);
 case 'atom':return seq(175,i=>{const a=i*2.4,r=42*(i/175)**1.15;return circle(r*Math.cos(a),r*Math.sin(a),i%4===0?1.5:.9,mint)})+circle(0,0,4,gold);
 case 'apple':return path('M0 -23 C-35 -46 -54 -4 -26 31 Q-18 43 0 36 Q20 44 29 26 C54 -16 28 -42 0 -23','#e88b66')+path('M0 -22 Q4 -45 25 -42 Q18 -24 0 -22',mint)+line(0,-22,-5,-37,gold,3)+path('M-24 -14 Q-15 -23 -10 -18 Q-20 -15 -24 1',white);
 case 'insect':return seq(3,i=>[-1,1].map(s=>line(0,i*12-10,27*s,i*23-17,gold,2)+line(27*s,i*23-17,34*s,i*30-24,gold,2)).join(''))+circle(0,-24,11,mint)+'<ellipse cy="7" rx="19" ry="28" fill="#65c9ae"/>'+line(0,-21,0,35,'#12474a',2)+line(0,-21,18,-42,mint)+line(0,-21,-18,-42,mint);
 case 'cube':return path('M0 -42L39 -22L0 0L-39 -22Z',mint)+path('M-39 -22L0 0V43L-39 21Z','#458c86')+path('M39 -22L0 0V43L39 21Z','#63b6a6');
 case 'peak':return path('M-54 32L-18 -10L-10 -5L8 -37L48 32Z',mint)+path('M8 -37L0 32H48Z','#458c86')+path('M8 -37L23 -11L8 -18L-7 -10Z',white);
 case 'pair':return line(-36,0,42,0,gold,2)+circle(-36,0,19,mint)+circle(42,0,8,white);
 case 'sun':return seq(30,i=>line(30*Math.cos(i*pi/15),30*Math.sin(i*pi/15),46*Math.cos(i*pi/15),46*Math.sin(i*pi/15),gold,1.5))+disk('#efa861')+circle(-3,-3,35,gold);
 case 'earth':return disk('#529ccc')+path('M-37 -15L-17 -35L-4 -31L-12 -11L2 -7L-6 7L-29 -1Z M-5 9L15 13L5 27L-5 36L-12 15Z M23 -27L36 -9L30 3L20 -2L14 -16Z',mint);
 case 'moon':return disk('#e0d9c3')+circle(15,11,14,'#b1ab9b')+circle(-17,-9,10,'#b1ab9b')+circle(8,-19,5,'#b1ab9b');
 case 'dense':return line(-38,-43,38,43,gold,5)+circle(0,0,24,white)+circle(0,0,31,'none',mint)+'<ellipse rx="48" ry="11" transform="rotate(-26)" fill="none" stroke="#87e3cb"/>';
 case 'blood':return disk('#d57455')+circle(0,0,24,'#a24543')+circle(0,0,17,'#c26252');
 case 'hair':return seq(12,i=>line(-39+i*4,-41,0+i*4,41,gold,2));
 case 'rule':return line(-50,10,50,10,mint,2)+seq(21,i=>line(-50+5*i,10,-50+5*i,i%5?-2:-15,mint));
 case 'wave':return seq(100,i=>line(i-50,21*Math.sin(i*pi/25),i-49,21*Math.sin((i+1)*pi/25),mint,2));
 default:return seq(240,i=>{const a=type==='spiral'?i*.048+(i%3)*2*pi/3:i*2.4,r=45*Math.sqrt(i/240);return circle(r*Math.cos(a),r*Math.sin(a),.55+i%4*.28,i%3?mint:gold)})+circle(0,0,4,white);
 }
}
const icons=stops.map(s=>drawIcon(s[3]));
let timer=0,frame=0,playing=false;
function stop(){
 clearTimeout(timer);cancelAnimationFrame(frame);playing=false;
 $('#play38').textContent='自动漫游';$('#ratio').setAttribute('aria-live','polite');
}
function stepTo(direction){
 const z=+zoom.value;
 for(let i=direction>0?0:stops.length-1;i>=0&&i<stops.length;i+=direction)
  if(direction*(log(stops[i][1])-z)>1e-7)return i;
 return -1;
}
function tour(){
 const i=stepTo(1);
 if(i<0){stop();return}
 const start=+zoom.value,end=log(stops[i][1]),t0=performance.now();
 const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1500,400+150*(end-start));
 function tick(t){
  if(!playing)return;
  const f=Math.min(1,Math.max(0,(t-t0)/duration));
  zoom.value=start+(end-start)*f*f*(3-2*f);render();
  if(f<1)frame=requestAnimationFrame(tick);
  else if(i===stops.length-1)stop();
  else timer=setTimeout(tour,1800);
 }
 frame=requestAnimationFrame(tick);
}
$('#play38').onclick=()=>{
 if(playing){stop();return}
 if(stepTo(1)<0)jump(0);
 playing=true;$('#play38').textContent='暂停漫游';$('#ratio').setAttribute('aria-live','off');tour();
};
for(const [id,d] of [['prev38',-1],['next38',1]])$('#'+id).onclick=()=>{stop();const i=stepTo(d);if(i>=0)jump(i)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.addEventListener('pagehide',stop);
function render(){
 const z=+zoom.value,len=10**z;
 point=stops.reduce((a,b,i)=>Math.abs(log(b[1])-z)<Math.abs(log(stops[a][1])-z)?i:a,0);
 const [name,size,slug,type]=stops[point],exact=Math.abs(log(size)-z)<1e-7;
 target.value=exact?String(point):'free';
 base.value=String(stops.findIndex(s=>s[1]===ref));if(base.selectedIndex<0)base.value='free';
 $('#prev38').disabled=stepTo(-1)<0;$('#next38').disabled=stepTo(1)<0;
 const label=fmt(len)+' 米';
 zoom.setAttribute('aria-valuetext',label);
 let g=seq(75,i=>circle(5+(i*173%370),6+i*67%125,i%3?.55:1,muted));
 g+='<g transform="translate(72 72)">'+icons[point]+'</g>';
 g+=text(144,38,exact?'当前尺度':'当前长度',mint,14,'start')+text(144,73,label,white,23,'start')+text(144,104,(exact?'示意 · ':'最近参照 · ')+name,gold,15,'start');
 const first=Math.floor(z)-3;
 for(let i=0;i<=60;i++){
  const v=first+i*.1,x=190+(v-z)*91;
  if(x<0||x>380)continue;
  g+=line(x,170,x,i%10?i%5?161:154:144,i%10?muted:mint,1.4);
  if(i%10===0&&x>26&&x<354)g+=text(x,195,'10'+sup(Math.round(v)));
 }
 g+=line(0,170,380,170)+path('M183 135H197L190 147Z',gold)+line(190,144,190,171,gold,2);
 for(const [,size] of stops){
  const x=190+(log(size)-z)*91;
  if(x>=4&&x<=376)g+=circle(x,170,3.5,mint);
 }
 $('#sky').innerHTML=svg(210,g,label+'，参照图为'+name);
 const ratio=len/ref,tag=base.value==='free'?fmt(ref)+' 米':stops[+base.value][0];
 $('#ratio').textContent=Math.abs(log(ratio))<1e-7?'当前长度与参照相同。':(ratio>=1?'当前长度约为'+tag+'的 '+fmt(ratio)+' 倍。':tag+'约为当前长度的 '+fmt(1/ratio)+' 倍。')+'相差 '+fmt(Math.abs(log(ratio)))+' 个数量级。';
 const file='scale-'+slug+'.html';
 $('#related').href=slug===chapter?'#demo':file;
 $('#related').textContent=slug===chapter?'做本篇实验 ↓':'读「'+names[file]+'」→';
}
function jump(i){stop();zoom.value=log(stops[i][1]);render()}
function pin(n){stop();ref=n;try{localStorage.setItem(key,ref)}catch{}render()}
target.options[0].disabled=true;
target.onchange=()=>jump(+target.value);
base.onchange=()=>pin(stops[+base.value][1]);
$('#pin').onclick=()=>pin(target.value==='free'?10**zoom.value:stops[point][1]);
$('#home38').onclick=()=>jump(home[chapter]);
$('#chapters').onchange=e=>location.href=e.target.value+'#atlas';
zoom.oninput=()=>{stop();render()};
function advance(d){stop();zoom.value=+zoom.value+d;render()}
zoom.onkeydown=e=>{if(['ArrowRight','ArrowUp','ArrowLeft','ArrowDown'].includes(e.key)){e.preventDefault();advance((['ArrowRight','ArrowUp'].includes(e.key)?1:-1)*(e.shiftKey?1:.1))}};
$('#larger').onclick=()=>advance(1);
$('#smaller').onclick=()=>advance(-1);
jump(point);
const slider=$('.inputs31 input');
const defs={
 planck:['能量指数',-2,2,.1,-1,v=>fmt(10**v)+' 倍普朗克能量'],
 atom:['原子直径',.05,.5,.01,.1,v=>v+' nm'],
 fall:['模型长度',.5,100,.5,5,v=>v+' mm'],
 heat:['每边等份',1,8,1,2,v=>v+' 份'],
 peak:['高度',1,100,1,10,v=>v+' km'],
 dense:['半径',8,20,.5,12,v=>v+' km'],
 round:['天体半径',50,1500,10,100,v=>v+' km'],
 signal:['单程距离',0,7,'any',log(384400),v=>Math.round(10**v).toLocaleString('zh-CN')+' km'],
 sun:['质量',10,120,1,75,v=>v+' 个木星质量'],
 horizon:['发光时的宇宙年龄',.1,99,.1,10,v=>'今天的 '+v+'%']
};
const [title,min,max,step,value,format]=defs[chapter];
Object.assign(slider,{min,max,step,defaultValue:value,value});
$('.inputs31 span').textContent=title;
function draw(){
 const v=+slider.value;
 $('.inputs31 b').textContent=format(v);
 slider.setAttribute('aria-valuetext',format(v));
 let g='',msg='';
 const bars=(heading,rows,limit,unit)=>{
  g=text(190,25,heading);
  rows.forEach(([name,n],i)=>{
   const y=83+78*i,col=i?mint:gold;
   g+=text(22,y-16,name,col,16,'start')+text(358,y-16,fmt(n)+' '+unit,col,16,'end')+line(22,y,358,y,muted,14)+line(22,y,22+336*n/limit,y,col,14);
  });
 };
 switch(chapter){
 case 'planck':{
  const x=10**v,X=n=>190+72*n,Y=n=>108-33*n;
  g=text(190,21,'量子分辨长度（金）与引力长度（绿）');
  for(const n of [-2,-1,0,1,2])g+=text(X(n),197,'10'+sup(n))+line(X(n),42,X(n),174);
  for(const n of [-2,0,2])g+=text(21,Y(n)+5,'10'+sup(n))+line(46,Y(n),334,Y(n));
  for(const k of [-1,1]){const c=k<0?gold:mint;g+=line(46,Y(-2*k),334,Y(2*k),c,2)+circle(X(v),Y(k*v),5,c)}
  msg='量子分辨长度约为 '+fmt(1/x)+' 倍普朗克长度，引力长度约为 '+fmt(x)+' 倍。横轴为能量比，纵轴为长度比，均用对数刻度。';break}
 case 'atom':{
  const d=v*1e-9*12742000/.08*100;
  g=text(190,24,'放大后的直径 / 厘米')+circle(190,100,7.5*d,mint)+line(190-7.5*d,100,190+7.5*d,100,'#194548',2);
  for(let i=0;i<=10;i++)g+=line(40+30*i,169,40+30*i,177,gold)+text(40+30*i,197,i*2);
  g+=line(40,169,340,169,gold);
  msg='原子放大后直径约 '+fmt(d)+' 厘米。沿原苹果直径可排约 '+fmt(.08/(v*1e-9))+' 个这样的原子。';break}
 case 'fall':{
  const vt=2*Math.sqrt(v/5),vf=vt*Math.sqrt(-Math.expm1(-19.62/vt**2));
  bars('同一模型 · 不同下落条件',[['终端速度',vt],['落下 1 米',vf]],9,'m/s');
  msg='一米落差内达到了终端速度的 '+fmt(vf/vt*100)+'%。真空中从同样高度下落，速度约 4.43 m/s。';break}
 case 'heat':{
  const temp=n=>20+20*Math.exp(-n/2);
  g=text(190,24,'同样的材料 · 分开摆放');
  const cell=116/v;
  for(let i=0;i<v;i++)for(let j=0;j<v;j++)g+='<rect x="'+(31+i*cell)+'" y="'+(49+j*cell)+'" width="'+(cell-3)+'" height="'+(cell-3)+'" fill="'+mint+'"/>';
  g+=text(89,191,'一层的切面')+text(260,74,v**3+' 块',mint,20)+text(260,112,'总表面积 × '+v)+text(260,153,'时间常数 '+fmt(20/v)+' 分钟',gold);
  msg='十分钟后，整块约 '+fmt(temp(1))+' °C，切开的小块约 '+fmt(temp(v))+' °C。';break}
 case 'peak':{
  const E=v*2.7*9.81,M=v*2.7*1.62;
  bars('底部压力 · 竖线为 250 MPa',[['地球',E],['月球',M]],2700,'MPa');
  g+=line(22+336*250/2700,72,22+336*250/2700,177,white,2);
  msg='同一高度下，地球上的底部压力约为月球的 '+fmt(E/M)+' 倍。'+(E>=250?'地球一侧已越过参考线。':'地球一侧仍低于参考线。');break}
 case 'dense':{
  const rho=1.4*1.9885e30/(4*pi/3*(v*1000)**3);
  g=circle(100,104,80,'none',muted)+circle(100,104,v*4,mint)+line(100,104,100+4*v,104,'#144642',2)+text(100,109,v+' km','#153b3e')+text(275,57,'平均密度 kg/m³')+text(275,85,fmt(rho),gold,20)+text(275,130,'5 毫升的质量')+text(275,160,fmt(rho*5e-9)+' 吨',mint,18);
  msg='若半径从 '+v+' 千米减半，体积缩为原来的八分之一，密度增至八倍。外圈标示 20 千米。';break}
 case 'round':{
  const a=4*pi*6.6743e-11*3000*v*1000/3,s=3000*a*.1*v/1000;
  g=text(190,25,'半径 0 至 1500 km · 分别归一化');
  for(const [n,c] of [[1,gold],[2,mint]]){
   const pt=t=>[35+310*t,176-146*t**n];
   g+='<polyline stroke="'+c+'" stroke-width="2.4" fill="none" points="'+seq(101,i=>pt(i/100).join(',')+' ')+'"/>'+circle(...pt(v/1500),5,c);
  }
  g+=text(190,201,'表面重力 × '+fmt(v/100)+'　　应力 × '+fmt((v/100)**2));
  msg='表面重力 '+fmt(a)+' m/s²，支撑凸起所需应力约 '+fmt(s)+' MPa。两线分别按各自最大值归一，金线为重力，绿线为应力。';break}
 case 'signal':{
  const t=10**v/299792.458;
  g=text(190,25,'真空传播 · 秒（对数刻度）');
  const X=t=>35+38*(log(t)+6);
  for(let i=-6;i<=2;i+=2)g+=line(X(10**i),45,X(10**i),166)+text(X(10**i),194,'10'+sup(i));
  for(const [i,d] of [t,2*t].entries()){
   const y=83+65*i,c=i?mint:gold;
   g+=line(35,y,X(d),y,c,9)+circle(X(d),y,6,c)+text(190,y-18,(i?'往返 ':'单程 ')+fmt(d)+' 秒',c);
  }
  msg='往返耗时 '+fmt(2*t)+' 秒。若限时一秒，单程距离不能超过约 149,896 千米。';break}
 case 'sun':{
  const energy=x=>6.6743e-11*1.898e27*x/7e7/1e9;
  g=text(190,24,'单位质量引力能 / GJ·kg⁻¹')+'<rect x="215" y="40" width="25" height="130" fill="#916c44"/>'+line(40,170,340,40,mint,3)+circle(40+v*2.5,170-130*v/120,6,gold);
  for(const n of [0,30,60,90,120])g+=text(40+n*2.5,195,n);
  g+=text(117,61,'约 '+fmt(energy(v))+' GJ/kg',gold);
  msg='横轴为木星质量倍数。棕色带标示持续氢聚变的大致门槛。'+(v<70?'低于此区间仍可因冷却而发光。':v>80?'高于区间也需具体的恒星结构计算。':'这里的成分差异尤其重要。');break}
 case 'horizon':{
  const x=v/100,t=138*(1-x),d=414*(1-Math.cbrt(x));
  bars('物质宇宙模型 · 今天年龄 138 亿年',[['光行时间 × c',t],['今天的距离',d]],414,'亿光年');
  msg='今天的距离约为光行距离的 '+fmt(d/t)+' 倍。这个模型的极限是 414 亿光年。';break}
 }
 $('.plot31').innerHTML=svg(214,g,$('.lab31 h3').textContent);
 $('.answer31').textContent=msg;
}
if(chapter==='signal'){
 const choices=document.createElement('div');
 for(const [label,d] of [['地面 100 km',100],['一秒往返',299792.458/2],['地月平均距',384400]]){
  const b=document.createElement('button');b.textContent=label;b.onclick=()=>{slider.value=log(d);draw()};choices.append(b);
 }
 $('.inputs31').append(choices);
}
slider.oninput=draw;
$('.reset32').onclick=()=>{slider.value=value;draw()};
draw();
document.addEventListener('DOMContentLoaded',()=>{
 const tab=$('#reader-open');if(!tab||!window.IntersectionObserver)return;
 const seen=new Set();
 const watcher=new IntersectionObserver(entries=>{
  entries.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));
  document.body.classList.toggle('eq-visible',seen.size>0);
 });
 for(const panel of [$('#atlas'),$('#demo')]){
  const menu=document.createElement('button');
  menu.className='eq-menu';menu.textContent='☰ 目录';menu.setAttribute('aria-controls','reader-index');
  menu.onclick=()=>tab.click();panel.querySelector('details').before(menu);watcher.observe(panel);
 }
});
})();
