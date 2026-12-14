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
  $('svg').innerHTML=g;$('#read').textContent=read;$('output').textContent=value;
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
