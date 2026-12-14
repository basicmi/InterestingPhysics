(()=>{
 const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
 const k=document.body.dataset.math, slider=$('#model input'), presets=all('#modes button'),choices=all('#predict button');
 const key='physics.math.v1.'+k, pi=Math.PI;
 const targets={higgs:[0,90,180],singularity:[1,.2]}[k];
 let mode=0,guess=-1;
 try{
  const data=JSON.parse(localStorage.getItem(key));
  if(data&&presets[data.mode]&&Number.isFinite(data.v)){
   mode=data.mode;slider.value=data.v;
   if(choices[data.guess])guess=data.guess;
  }
 }catch{}
 const reply={
  maxwell:'在真空中，频率翻倍时波长减半。图中的电场和磁场同时达到峰值。',
  dirac:'给一条弯曲的轨迹反向标上箭头，推断出的电荷符号就会反转。先用铅板两侧的弯曲程度判断方向。',
  riemann:'赤道和两条经线各成一个直角，再把北极的夹角算进去，角度和就超过了 180°。',
  noether:'无外力矩时，收手使转动惯量减小，角速度上升，角动量保持不变。',
  higgs:'总能量固定时，夹角决定总动量。只有在两束等能光背向飞出时，总动量才为零。',
  singularity:'坐标可以出问题。要判断几何本身是否异常，还需看换坐标也不变的量。'
 };
 function draw(){
  const v=+slider.value,teal='#87e1ca',gold='#ffd08d',white='#fff4df',grid='#4d7574';
  let g='',read='';
  function txt(x,y,s,c=white){g+='<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+c+'">'+s+'</text>'}
  function dot(x,y,r,c){g+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
  function line(x,y,u,w,c=grid,t=1){g+='<path d="M'+x+' '+y+' L'+u+' '+w+'" stroke="'+c+'" stroke-width="'+t+'"/>'}
  function curve(fn,c,w=2,n=180){
   let s='';for(let j=0;j<=n;j++)s+=fn(j/n).join(',')+' ';
   g+='<polyline points="'+s+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
  }
  const rad=a=>a*pi/180;
  if(k==='maxwell'){
   const wavelength=299.792458/v;
   txt(170,20,'真空中的平面波　传播方向 →');
   [69,152].forEach((y,i)=>{
    const c=i?gold:teal;
    txt(20,y+5,i?'磁':'电',c);line(39,y,315,y);
    curve(t=>[39+276*t,y-30*Math.sin(2*pi*(6*t/wavelength-mode/4))],c);
   });
   for(let j=0;j<=6;j++){line(39+j*46,190,39+j*46,194);txt(39+j*46,209,j+' m')}
   read='波长 '+wavelength.toFixed(3)+' 米，周期 '+(1000/v).toFixed(2)+' 纳秒。频率与波长相乘，波速始终约为每秒 30 万千米。';
  }
  if(k==='dirac'){
   const sign=mode?-1:1,r=v/.299792458/10;
   txt(170,18,'磁场 ⊙ 向外　·　粒子自下而上');
   for(let x=26;x<=320;x+=48)for(let y=38;y<206;y+=34)dot(x,y,1.5,grid);
   line(20,111,320,111,grid,8);txt(46,101,'铅板');
   for(const i of [0,1]){
    const R=(i?1:2)*v*1.8;
    curve(t=>{const d=t*Math.min(79,R*1.32)/R;return [170+sign*R*(1-Math.cos(d)),111+(i?-1:1)*R*Math.sin(d)]},i?gold:teal,3);
   }
   txt(60,67,'出射',gold);txt(60,177,'入射',teal);
   txt(170,211,'等比例圆弧 · 忽略散射');
   read=(mode?'电子向左':'正电子向右')+'弯。入射半径 '+r.toFixed(2)+' 厘米，出射半径 '+(r/2).toFixed(2)+' 厘米。';
  }
  if(k==='riemann'){
   const a=rad(v)/2;
   txt(170,19,mode?'平面上的直线三角形':'球面上的大圆三角形');
   if(!mode){
    dot(170,120,84,'#1c4949');
    const point=(l,b)=>[170+84*Math.sin(l)*Math.cos(b),120-84*(.94*Math.sin(b)-Math.sqrt(1-.94**2)*Math.cos(l)*Math.cos(b))];
    for(let j=-4;j<=4;j++)curve(t=>point(j*pi/8,pi*(t-.5)),grid,1);
    for(let j=-2;j<=2;j++)curve(t=>point(pi*(t-.5),j*pi/6),grid,1);
    for(const s of [-1,1])curve(t=>point(s*a,t*pi/2),teal,3);
    curve(t=>point(a*(2*t-1),0),gold,3);txt(170,36,'北极');txt(170,186,'赤道',gold);
   }else{
    const h=Math.min(135,129/Math.tan(a)),w=h*Math.tan(a);
    for(const s of [-1,1])line(170,51,170+w*s,51+h,teal,2);
    line(170-w,51+h,170+w,51+h,gold,3);txt(170,43,v+'°');
    txt(170,209,'底角各 '+(180-v)/2+'°');
   }
   read=mode?'保持顶角 '+v+'°，平面三角形的角度和仍是 180°。':'90° + 90° + '+v+'° = '+(180+v)+'°。球面角盈为 '+v+'°，三角形占全球面积的 '+(v/720*100).toFixed(2)+'%。';
  }
  if(k==='noether'){
   const I=2+2*(v/100)**2,L=6.56*(mode ? .75 : 1),omega=L/I;
   txt(170,20,'俯视 · 同一段 0.5 秒内转过的角度');
   dot(170,119,78,'#204749');
   const x=t=>170+81*Math.cos(t),y=t=>119-81*Math.sin(t);
   line(88,119,252,119,grid);
   curve(t=>[x(t*omega/2),y(t*omega/2)],gold,3);
   const a=omega/2,d=v*.85;
   for(const s of [-1,1]){
    const u=170+s*d*Math.cos(a),w=119-s*d*Math.sin(a);
    line(170,119,u,w,teal,4);dot(u,w,8,teal);
   }
   dot(170,119,8,white);txt(170,214,'重物间距随收手缩小');
   read='I = '+I.toFixed(2)+' kg·m²，角速度 '+omega.toFixed(2)+' rad/s。角动量 '+L.toFixed(2)+' kg·m²/s，转动动能 '+(L*omega/2).toFixed(2)+' J。';
  }
  if(k==='higgs'){
   const a=rad(v)/2,m=125*Math.sin(a);
   txt(170,21,'每束光 62.5 GeV　·　开角 '+v+'°');
   const y=131-83*Math.cos(a);
   for(const s of [-1,1]){
    const x=170+s*83*Math.sin(a);
    line(170,131,x,y,s===1?teal:gold,3);dot(x,y,5,s===1?teal:gold);
   }
   dot(170,131,4,white);curve(t=>[170+24*Math.sin((2*t-1)*a),131-24*Math.cos((2*t-1)*a)],white);
   line(32,165,308,165,grid,9);line(32,165,32+276*m/125,165,teal,9);
   txt(170,199,'重建质量 '+m.toFixed(2)+' GeV/c²',teal);
   read='总能量 125 GeV，总动量大小 '+(125*Math.cos(a)).toFixed(2)+' GeV/c。'+(v===0?'两束光方向相同，图中的线完全重合。':'试着在直角和背向之间来回切换。');
  }
  if(k==='singularity'){
   const X=x=>46+96*(x-.2),Y=y=>143-21*Math.log10(y);
   txt(93,20,'径向分量 ∣gᵣᵣ∣',gold);txt(246,20,'曲率比 K / Kₛ',teal);
   for(const [pow,s] of [[4,'10⁴'],[2,'10²'],[0,'1'],[-2,'10⁻²']]){const y=Y(10**pow);line(45,y,316,y);txt(21,y+4,s)}
   const mag=x=>Math.abs(x/(x-1));
   for(const [l,r] of [[.2,.99999],[1.00001,3]])curve(t=>{const x=l+(r-l)*t;return [X(x),Y(mag(x))]},gold);
   curve(t=>[X(.2+2.8*t),Y((.2+2.8*t)**-6)],teal);
   line(X(v),31,X(v),194,white);
   if(v!==1)dot(X(v),Y(mag(v)),4,gold);
   dot(X(v),Y(v**-6),4,teal);
   for(const x of [.2,1,2,3])txt(X(x),211,x===1?'视界 1':x);
   read='x = '+v.toFixed(2)+'，'+(v===1?'径向分量在这里发散':'径向分量绝对值为 '+mag(v).toFixed(3))+'，曲率比为 '+Number((v**-6).toPrecision(4))+'。';
  }
  $('svg').innerHTML=g;$('#read').textContent=read;$('output').textContent=v;
  presets.forEach((b,i)=>b.setAttribute('aria-pressed',targets?v===targets[i]:mode===i));
  choices.forEach((b,i)=>b.setAttribute('aria-pressed',guess===i));
  $('#reply').textContent=guess===-1?'':(guess===Number($('#predict').dataset.correct)?'符合模型。':'再检查这个假设。')+reply[k];
  try{localStorage.setItem(key,JSON.stringify({mode,v,guess}))}catch{}
 }
 presets.forEach((b,i)=>b.onclick=()=>{if(targets)slider.value=targets[i];else mode=i;draw()});
 choices.forEach((b,i)=>b.onclick=()=>{guess=i;draw()});
 slider.oninput=draw;
 $('#reset').onclick=()=>{slider.value=slider.defaultValue;mode=0;guess=-1;draw()};
 $('.math-list a[href="math-'+k+'.html"]').setAttribute('aria-current','page');
 draw();
})();
