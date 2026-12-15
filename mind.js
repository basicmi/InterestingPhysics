(()=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const k=document.body.dataset.mind,input=$('#model input'),choices=all('#predict button'),modes=all('#modes button'),review=all('#rethink button');
 const key='physics.mind.v1.'+k;
 let prior=-1,after=-1,mode=0;
 try{
  const r=JSON.parse(localStorage.getItem(key));
  if(r&&[0,1].includes(r.prior)){prior=r.prior;after=r.after;if(r.value!=null)input.value=r.value;if(modes[r.mode])mode=r.mode}
 }catch{}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify({prior,after,mode,value:input.value}))}catch{}};
 const mint='#7ee1c9',gold='#ffd08b',white='#fcf4de',dim='#537778';
 function draw(){
  const v=+input.value;
  let g='',read='',value=v;
  const text=(x,y,t,c=white)=>g+='<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+c+'">'+t+'</text>';
  const line=(x,y,X,Y,c=dim,w=1)=>g+='<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+w+'"/>';
  const dot=(x,y,r,c)=>g+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const curve=(f,c)=>{let pts='';for(let i=0;i<=260;i++)pts+=(40+i)+','+f(i/260)+' ';g+='<polyline points="'+pts+'" fill="none" stroke="'+c+'" stroke-width="2.5"/>'};
  if(k==='fall'){
   const x=n=>30+17.5*n;
   text(170,22,'组合速度 · 假想单位');
   text(170,52,'慢石拖住快石 → 介于两者之间',mint);
   line(x(v),75,x(8),75,mint,6);
   for(const n of [v,8]){dot(x(n),75,5,mint);dot(x(n),75,3,'#102f32')}
   line(x(8),62,x(8),165,dim);
   text(170,113,'总重量增加 → 比 8 更快',gold);
   dot(x(8+v),135,6,gold);line(30,165,310,165);
   for(const n of [0,4,8,12,16])text(x(n),186,n);
   read='若轻石拖慢重石，速度应在 '+v+' 和 8 之间。按总重量计算却是 '+(8+v)+'。两种预言没有交集。';
  }
  if(k==='bucket'){
   const water=mode>=2?v:0,bucket=mode===1||mode===2?v:0;
   const dh=(water*Math.PI/30)**2*.15**2/(2*9.81)*100;
   let path='M65 167 ';
   for(let n=-105;n<=105;n++)path+='L'+(170+n)+' '+(100+7*dh*(.5-(n/105)**2))+' ';
   g+='<path fill="#267b78" d="'+path+'L275 167Z"/>';
   for(const x of [65,275])line(x,39,x,167,white,3);
   line(65,167,275,167,white,3);
   text(170,23,'桶壁 '+bucket+' 转/分',gold);text(170,147,'水 '+water+' 转/分');
   text(170,192,'边缘与中心高差 '+dh.toFixed(2)+' cm',mint);
   read='水与桶的相对转速大小为 '+Math.abs(water-bucket)+' 转/分。'+['两者都静止，水面平。调节滑块可预设启动转速。','桶先转起来，水还来不及跟上。','两者同步旋转，水面仍然中央低、边缘高。','刹停瞬间水仍旋转，水面来不及变平。'][mode];
  }
  if(k==='demon'){
   const H=p=>p<=0||p>=1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);
   const bits=1000*H(v/100);
   text(170,22,'1000 次独立记录 · 信息熵（比特）');
   line(40,165,300,165);line(40,45,40,165);
   text(19,50,'1000');text(23,168,0);
   curve(p=>165-120*H(p),mint);
   dot(40+2.6*v,165-.12*bits,5,gold);
   for(const n of [0,25,50,75,100])text(40+n*2.6,188,n+'%');
   read='记录的信息熵约 '+bits.toFixed(1)+' 比特。理想复位平均至少放热 '+(bits*1.380649e-23*300*Math.LN2*1e18).toFixed(3)+' 阿焦（1 阿焦 = 10⁻¹⁸ 焦耳）。';
  }
  if(k==='lift'){
   const shift=9.81*v/(2*6371000)*1e6;
   text(170,24,'相对舱内的位置 · 横向变化放大');
   for(const x of [47,293])line(x,40,x,174,dim);
   for(const sign of [-1,1]){
    const x=sign*96+170,y=x-sign*shift*.65;
    dot(x,72,9,white);line(x,85,y,143,mint,2);dot(y,155,9,mint);
   }
   text(170,76,'松手时');text(170,159,'1 秒后');text(170,193,'向地心方向 ↓',gold);
   read='平直时空中间距不变。近地自由落体中，两球约靠近 '+shift.toFixed(2)+' 微米。图中上下两排是两个时刻，起始间距按图宽归一化。';
  }
  if(k==='cat'||k==='friend'){
   const cat=k==='cat',p=cat?(mode?(1+Math.cos(v*Math.PI/180))/2:.5):(1+v/100)/2;
   const pct=n=>(100*n).toFixed(1)+'%';
   text(170,23,cat&&!mode?'亮牌概率':'整体干涉 · 正端口概率');
   [p,.5].forEach((n,i)=>{
    const y=73+i*69,c=i?gold:mint;
    text(100,y-19,cat?['相干叠加','随机混合'][i]:['当前外部记录','完全可区分记录'][i],c);
    line(40,y,300,y,dim,15);line(40,y,40+260*n,y,c,15);text(270,y-19,pct(n));
   });
   text(39,181,'0%');text(170,181,'50%');text(300,181,'100%');
   read=cat?(!mode?'两种准备都给出一半亮牌。改变相位，直接读数的概率不变。':'相干叠加给出 '+pct(p)+'，混合始终为 50%。试着比较 0° 和 180°。'):'正端口概率为 '+pct(p)+'。'+(v===100?'同一条消息没有透露具体结果。':v===0?'外界保留了完整的结果副本。':'外界带走了部分可区分的信息。');
  }
  if(k==='page'){
   const y=n=>168-6.3*n;
   text(88,20,'独立热比特',gold);text(247,20,'整体纯态上界',mint);
   for(const n of [0,10,20]){line(40,y(n),300,y(n));text(22,y(n)+4,n);text(40+13*n,189,n)}
   curve(t=>y(20*t),gold);curve(t=>y(Math.min(t,1-t)*20),mint);
   const x=40+13*v,m=Math.min(v,20-v);
   line(x,33,x,168,white);dot(x,y(v),6,gold);dot(x,y(m),4,mint);
   text(170,206,'已辐射比特数');
   read='辐射熵（比特）随辐射量变化。独立热比特模型给出 '+v+'，整体纯态的上界为 '+m+'。'+(v<=10?'此处两线重合。':'剩余系统只有 '+(20-v)+' 个比特。');
  }
  if(k==='bucket'&&v===0)read='预设转速为零，水和桶都静止。把转速调高再比较各阶段。';
  $('#model svg').innerHTML=g;$('#read').textContent=read;$('#model output').textContent=value;
  modes.forEach((b,i)=>b.setAttribute('aria-pressed',i===mode));
 }
 const reasons={
  fall:'两种判断来自不同的隐含前提。先检查前提能否共存，再问哪条定律符合实测。',
  bucket:'零相对转速对应两种水面。真正关键的是水相对于惯性系的旋转。',
  demon:'把存储器也放进系统边界，才算完一个循环。',
  lift:'一点附近可以消除均匀引力的效果，跨越有限距离仍能测到潮汐差异。',
  cat:'同一组读牌频率可以来自两种准备。区分它们需要另一种测量。',
  friend:'相干性取决于外界能否区分分支，不能只数消息的条数。',
  page:'局部随机与整体纯态可以同时成立。熵界限本身还没有给出解码的方法。'
 };
 function render(){
  choices.forEach((b,i)=>b.setAttribute('aria-pressed',prior===i));
  review.forEach((b,i)=>b.setAttribute('aria-pressed',after===i));
  $('#model').hidden=prior<0&&!location.hash.startsWith('#find=');
  $('#prior').textContent=prior<0?'还没有初判，可以先回到开头做一次选择。':'你的初判是“'+choices[prior].textContent+'”。';
  review.forEach(b=>b.hidden=prior<0);
  $('#feedback').textContent=after<0?'':(after?'你选择了修正。':'你保留了原判断。')+reasons[k];
  draw();
 }
 choices.forEach((b,i)=>b.onclick=()=>{prior=i;after=-1;render();save();$('#model').scrollIntoView({block:'nearest'})});
 review.forEach((b,i)=>b.onclick=()=>{after=i;render();save()});
 modes.forEach((b,i)=>b.onclick=()=>{mode=i;draw();save()});
 input.oninput=()=>{draw();save()};
 $('#reset').onclick=()=>{mode=0;input.value=input.defaultValue;draw();save()};
 $('.mind-links a[href="mind-'+k+'.html"]').setAttribute('aria-current','page');
 window.addEventListener('hashchange',render);
 render();
})();

// Independent comparison notebook. Each saved run keeps only its two parameter values.
(()=>{
 const root=document.querySelector('#compare');
 if(!root)return;
 const k=document.body.dataset.mind,$=s=>root.querySelector(s);
 const groups=[1,2,5,10,20,50,100,200,500,1000];
 const config={
  fall:[['第二张面积',5,200,5,200,' cm²'],['空气密度',0,1.2,.1,1.2,' kg/m³']],
  bucket:[['水相对房间',-60,60,5,40,' 转/分'],['房间相对惯性系',-60,60,5,0,' 转/分']],
  demon:[['每组格数',0,9,1,0,i=>groups[i]+' 格'],['热浴温度',10,600,10,300,' K']],
  lift:[['第二只钟高度差',-99,99,1,33,' cm'],['比较时间',1,100,1,1,' 天']],
  cat:[['环境记录',0,50,1,0,' 份'],['单份重叠度',0,100,1,90,'%']],
  friend:[['外部副本',0,1,1,1,i=>['没有','留存一份'][i]],['逆转范围',0,2,1,0,i=>['不逆转','仅室内','内外全部'][i]]],
  page:[['封面',0,1,1,0,i=>['红 · 偶数','蓝 · 奇数'][i]],['已收纸片',1,3,1,2,' 片']]
 }[k];
 const key='physics.compare.v1.'+k;
 const controls=config.map(([name,min,max,step,value])=>{
  const l=document.createElement('label'),s=document.createElement('input');
  l.append(name,document.createElement('output'),s);
  Object.assign(s,{type:'range',min,max,step,defaultValue:value,value});
  s.setAttribute('aria-label',name);s.oninput=render;
  $('#controls35').append(l);return s;
 });
 const current=()=>controls.map(s=>+s.value);
 const set=values=>controls.forEach((s,i)=>s.value=values[i]);
 const fmt=(i,v)=>typeof config[i][5]==='function'?config[i][5](v):v+config[i][5];
 const valid=a=>Array.isArray(a)&&a.length===2&&a.every((v,i)=>Number.isFinite(v)&&v>=config[i][1]&&v<=config[i][2]&&Math.abs((v-config[i][1])/config[i][3]-Math.round((v-config[i][1])/config[i][3]))<1e-6);
 let saved=null;
 try{
  const data=JSON.parse(localStorage.getItem(key));
  if(valid(data?.saved))saved=data.saved;
  if(valid(data?.now))set(data.now);
 }catch{}
 const green='#92e5c7',gold='#ffd08b',white='#fff8eb',dim='#517675';
 function simulate([a,b]){
  let svg='',msg='';
  const txt=(x,y,t,c=white)=>svg+='<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'">'+t+'</text>';
  const line=(x,y,u,v,c=dim,w=1)=>svg+='<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+c+'" stroke-width="'+w+'"/>';
  const plot=(fn,c)=>{const pts=Array.from({length:201},(_,i)=>fn(i/200).join(',')).join(' ');svg+='<polyline points="'+pts+'" stroke="'+c+'" stroke-width="2.5" fill="none"/>'};
  const bars=(title,labels,values,max,format)=>{
   txt(170,26,title);
   values.forEach((v,i)=>{
    const y=71+i*66,c=i?green:gold;
    txt(55,y-13,labels[i],c);txt(256,y-13,format(v),c);
    line(25,y,315,y,dim,13);line(25,y,25+290*v/max,y,c,13);
   });
  };
  if(k==='fall'){
   // Invert z=ln(cosh(t sqrt(g d)))/d, d=rho A/(2m).
   const time=A=>{const d=b*A*.0001/.01;return d?Math.acosh(Math.exp(2*d))/Math.sqrt(9.81*d):Math.sqrt(4/9.81)};
   const t=time(200),u=time(a);
   bars('从 2 米高处落地所需时间',['第一张','第二张'],[t,u],1.2,v=>v.toFixed(3)+' 秒');
   msg='落地时间分别为 '+t.toFixed(3)+' 和 '+u.toFixed(3)+' 秒。'+(t===u?(b?'两张纸的迎风面积相同，用时相同。':'真空中，两张纸都只受重力，形状不影响用时。'):'第二张早到 '+Math.round((t-u)*1000)+' 毫秒。重量相同，差别来自空气阻力。');
  }
  if(k==='bucket'){
   const r=a+b,h=(r*Math.PI/30)**2*.01/19.62*1000;
   txt(170,24,'水相对惯性系　'+r+' 转/分',green);
   for(const x of [45,295])line(x,44,x,150,white,3);
   line(45,150,295,150,white,3);
   plot(t=>[45+250*t,96+.8*h*(1/3-(2*t-1)**2)],green);
   txt(170,177,'边缘高出中心 '+h.toFixed(2)+' mm',gold);
   msg='高度差 '+h.toFixed(2)+' mm。'+(r?'转速相加为 '+r+' 转/分。把两个转速同时反号，高度差保持不变。':'水相对惯性系静止，水面变平。'+(a?'房间仍在旋转。':''));
  }
  if(k==='demon'){
   const n=1000/groups[a],q=1.380649e-23*b*Math.LN2*1e21;
   bars('平均放热下界 / 10⁻²¹ J',['逐格盲擦','可逆去重后'],[1000*q,n*q],1000*q,v=>v.toFixed(2));
   msg='复位下界 '+(n*q).toFixed(2)+' × 10⁻²¹ J。独立信息量 '+n+' 比特。去重后的理想下界为逐格复位的 '+(n/10)+'%。两条横线按当前温度下的逐格代价归一。';
  }
  if(k==='lift'){
   const f=9.81*a*.01/299792458**2,d=f*b*86400*1e12;
   txt(170,24,'第二只钟相对基准钟 / 皮秒');
   line(46,97,307,97);line(46,44,46,150);
   const max=Math.max(1,Math.ceil(Math.abs(d)));
   txt(24,50,max);txt(24,151,-max);txt(48,176,'0 天');txt(292,176,b+' 天');
   line(46,97,307,97-52*d/max,green,3);
   txt(246,d>=0?125:76,d.toFixed(3)+' ps',gold);
   msg='相对频率差 '+(f*1e18).toFixed(2)+' × 10⁻¹⁸。'+(a?'第二只钟累计'+(a>0?'快':'慢')+'了 '+Math.abs(d).toFixed(3)+' 皮秒。':'同一高度没有引力钟差。')+' 纵轴自动缩放。';
  }
  if(k==='cat'){
   const V=(b/100)**a;
   txt(170,23,'正端口概率　·　相位扫描');
   [0,.5,1].forEach(p=>{line(59,146-100*p,310,146-100*p);txt(29,151-100*p,p*100+'%')});
   [0,180,360].forEach(p=>txt(59+p/360*251,174,p+'°'));
   plot(t=>[59+t*251,96-50*V*Math.cos(2*Math.PI*t)],green);
   msg='条纹可见度 '+(V*100).toFixed(2)+'%。'+(!a?'没有环境记录，干涉完整。':b===100?'每份记录都相同，无法辨别路径。':b===0?'一份记录已能完全区分路径。':'每多一份独立记录，可见度再乘 '+b/100+'。');
  }
  if(k==='friend'){
   const marks=[1,+(b===0),+(a===1&&b<2)],visible=marks[1]+marks[2]===0;
   ['粒子','室内记忆','门外副本'].forEach((t,j)=>{
    const x=90+j*95;txt(x,32,t);
    for(let i=0;i<2;i++)txt(x,78+39*i,j===2&&!a?'—':i*marks[j],marks[j]?gold:green);
   });
   txt(25,78,'甲');txt(25,117,'乙');line(18,48,322,48);
   txt(170,163,'粒子正端口　'+(visible?'100%':'50%'),green);
   msg='正端口概率 '+(visible?'100%':'50%')+'。'+(visible?'两条分支的记录完全相同，粒子恢复全部干涉。':marks[1]?'朋友的记录仍能区分分支，单测粒子看不见干涉。':'室内记忆已复原，门外仍留有答案。');
  }
  if(k==='page'){
   txt(170,23,'抛掷结果　　　　收到的纸片');
   for(let i=0;i<4;i++){
    const x=i>>1,y=i%2,Y=54+i*30;
    txt(88,Y,'第 '+(i+1)+' 种',white);
    [x,y,a^x^y].forEach((v,j)=>txt(192+j*39,Y,j<b?v:'?',j<b?green:gold));
   }
   txt(170,179,'最佳猜中率　'+(b===3?'100%':'50%'),gold);
   msg=b===3?'猜中率 100%。每行中 1 的数量都是'+(a?'奇数，对应蓝书。':'偶数，对应红书。'):'两种封面给出的可见纸条分布完全相同，猜中率只有一半。';
  }
  return {svg,msg};
 }
 function render(){
  const now=current(),r=simulate(now);
  controls.forEach((s,i)=>{const value=fmt(i,now[i]);s.previousElementSibling.textContent=value;s.setAttribute('aria-valuetext',value)});
  $('svg').innerHTML=r.svg;
  $('#result35').textContent=r.msg;
  $('#saved35').hidden=!saved;
  if(saved)$('#saved35 p').textContent=saved.map((v,i)=>config[i][0]+' '+fmt(i,v)).join(' · ')+'。'+simulate(saved).msg;
  try{localStorage.setItem(key,JSON.stringify({now,saved}))}catch{}
 }
 $('#pin35').onclick=()=>{saved=current();render()};
 $('#reset35').onclick=()=>{set(config.map(c=>c[4]));render()};
 $('#clear35').onclick=()=>{saved=null;render();$('#pin35').focus()};
 $('#swap35').onclick=()=>{const now=current();set(saved);saved=now;render()};
 render();
})();

document.addEventListener('DOMContentLoaded',()=>{
 const tab=document.getElementById('reader-open');
 if(!tab||!window.IntersectionObserver)return;
 const visible=new Set();
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries)e.isIntersecting?visible.add(e.target):visible.delete(e.target);
  document.body.classList.toggle('in-mind-lab',visible.size>0);
 });
 for(const panel of document.querySelectorAll('#model,#compare')){
  const menu=document.createElement('button');
  menu.textContent='☰ 目录';menu.className='mind-menu';
  menu.setAttribute('aria-controls','reader-index');
  menu.onclick=()=>tab.click();
  panel.querySelector('#reset,.actions35 button:last-child').after(menu);
  observer.observe(panel);
 }
});
