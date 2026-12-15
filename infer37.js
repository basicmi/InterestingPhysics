(()=>{
 const $=s=>document.querySelector(s),id=$('[data-obs]').dataset.obs,key='physics.observe.1.'+id;
 const slider=$('.inputs31 input'),show=$('#show37'),result=$('.check37');
 const gold='#ffd38e',green='#90e5c8',gray='#507574',pi=Math.PI;
 const text=(x,y,t,c='white')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${t}</text>`;
 const line=(x,y,u,v,c=gray,w=1)=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}"/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const graph=(fn,c)=>'<polyline fill="none" stroke="'+c+'" stroke-width="2.4" points="'+Array.from({length:241},(_,i)=>fn(i/240).join(',')).join(' ')+'"/>';
 const fmt=(x,n=2)=>Number(x.toFixed(n));
 const cases={
  grain:{param:['每层保留比例',20,80,1,65,'%'],axes:['高度 μm','浓度'],x:[5,35,65,95],y:[100,47,22.6,12],ticks:[0,25,50,75,100],model:(x,p)=>100*(p/100)**((x-5)/30),target:'最高层相对浓度',hint:'试比较相邻层之比。小样本会有涨落，不必强求曲线穿过每一个点。'},
  beam:{param:['荷质比',1,2.6,.01,1.3,'×10¹¹ C/kg'],axes:['磁场 mT','半径 cm'],x:[1,1.5,2,3],y:[5.69,3.81,2.83,1.91],ticks:[0,2,4,6,8,10],model:(x,p)=>10/(x*p),target:'3 mT 时的半径',unit:' cm',hint:'模拟读数按荷质比约 1.76 × 10¹¹ C/kg 生成。仅凭弯曲半径还拆不开电荷和质量。'},
  foil:{param:['幂次 p',2,6,.1,2.5,''],axes:['偏转角 °','闪烁数'],x:[45,60,75,105,120,135,150],y:[1435,477,211,69.5,51.9,43,33.1],ticks:[5,20,100,500,2500],log:true,model:(x,p)=>477*(.5/Math.sin(x*pi/360))**p,target:'150° 闪烁数',hint:'卢瑟福公式给出四次方。即便取 4，实测也会与单点定标的预测有偏差。'},
  halo:{param:['质量增长指数 p',0,1.5,.01,0,''],axes:['半径 kpc','速度 km/s'],x:[5,10,15,20],y:[200,198,203,199],ticks:[80,130,180,230,290],model:(x,p)=>200*(x/5)**((p-1)/2),target:'20 kpc 处速度',unit:' km/s',hint:'这组模拟外盘接近平坦。p 接近 1 时，包围质量随半径近似同比例增长。'},
  sirius:{param:['伴星质量',.1,2,.001,.5,'个太阳'],target:'伴星质量',unit:' 个太阳质量',actual:1.018,hint:'论文值为 1.018 ± 0.011 个太阳质量。这里只复核同一批轨道资料的换算。'},
  s2:{param:['中心质量',1,7,.1,2,'百万太阳质量'],target:'近心速度',unit:' 万千米/小时',actual:2500,hint:'ESO 报告的是超过 2500 万千米/小时。高于下限只表示通过这项检验，仍要核对周期。'}
 };
 const cfg=cases[id],[label,min,max,step,value,unit]=cfg.param;
 Object.assign(slider,{min,max,step,value,defaultValue:value});
 $('.inputs31 span').textContent=label;
 const valid=n=>Number.isFinite(n)&&n>=min&&n<=max;
 let saved=null;
 try{
  const d=JSON.parse(localStorage.getItem(key));
  if(valid(d?.now))slider.value=d.now;
  if(valid(d?.saved))saved=d.saved;
 }catch{}
 function fit(p){
  const {x,y,model,ticks,log,axes}=cfg,lo=x[0],hi=x.at(-1);
  const scale=log?Math.log10:x=>x;
  const X=v=>62+284*(v-lo)/(hi-lo),Y=v=>179-132*(scale(v)-scale(ticks[0]))/(scale(ticks.at(-1))-scale(ticks[0]));
  let g=text(105,24,'● 已知读数',gold)+text(264,24,'━ 你的模型',green);
  for(const t of ticks)g+=line(62,Y(t),346,Y(t))+text(31,Y(t)+5,t);
  g+=graph(t=>{const a=lo+t*(hi-lo);return [X(a),Y(model(a,p))]},green);
  let rows='';
  x.forEach((a,i)=>{
   const last=i===x.length-1,hidden=last&&saved===null;
   g+=text(X(a),201,a);
   if(!hidden)g+=dot(X(a),Y(y[i]),5,last?'#fff':gold);
   else g+=text(X(a),38,'?',gold);
   rows+='<tr><th scope="row">'+a+'</th><td>'+(hidden?'待揭晓':y[i])+'</td><td>'+fmt(model(a,p))+'</td></tr>';
  });
  g+=text(190,227,axes[0]+'　/　'+axes[1]+(log?'（对数）':''));
  return {g,html:'<table><thead><tr><th>'+axes[0]+'</th><th>'+axes[1]+'</th><th>模型</th></tr></thead><tbody>'+rows+'</tbody></table>',prediction:model(hi,p)};
 }
 function orbit(p){
  if(id==='sirius'){
   const total=(7.4957/.3789)**3/50.1284**2,angle=7.4957*p/total,x=a=>38+304*a/7.4957;
   let g=text(190,26,'相对轨道半长轴　7.4957″')+line(38,98,342,98,gray,3);
   g+=dot(38,98,13,gold)+dot(342,98,6,'white')+text(38,141,'主星')+text(342,141,'伴星');
   g+=line(x(2.4761),57,x(2.4761),142,gold,2)+text(x(2.4761),51,'观测 2.4761″',gold);
   g+=line(38,166,x(angle),166,green,4)+line(x(angle),86,x(angle),172,green,2)+dot(x(angle),98,5,green);
   g+=text(190,204,'主星到质心的角半长轴 '+angle.toFixed(4)+'″',green);
   return {g,html:'与观测相差 '+Math.abs(angle-2.4761).toFixed(4)+' 角秒。',prediction:p};
  }
  const e=.88,a=145,b=a*Math.sqrt(1-e*e),pt=u=>[190+a*Math.cos(u),119-b*Math.sin(u)];
  let g=text(190,24,'轨道平面 · 每个点间隔 1/24 周期')+graph(t=>pt(t*2*pi),gray);
  for(let i=0;i<24;i++){
   const M=i*pi/12;
   let E=pi;
   for(let j=0;j<14;j++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
   g+=dot(...pt(E),i===0?5:3.5,green);
  }
  g+=dot(190+a*e,119,6,gold)+text(260,125,'焦点 →',gold);
  const period=Math.sqrt(1000/p);
  g+=text(190,224,'周期 '+fmt(period)+' 年　·　观测约 16 年');
  return {g,html:'模型周期与 16 年相差 '+fmt(Math.abs(period-16))+' 年。',prediction:29.785*Math.sqrt(p*1e6*(2/120-1/1000))*.36};
 }
 const run=cfg.model?fit:orbit;
 function draw(){
  const now=+slider.value,{g,html,prediction}=run(now),digits=id==='sirius'?3:2;
  const format=x=>(id==='s2'?Math.round(x/10)*10:fmt(x,digits))+(cfg.unit||'');
  $('.inputs31 b').textContent=now+' '+unit;
  slider.setAttribute('aria-valuetext',now+' '+unit);
  $('.plot31').innerHTML='<svg viewBox="0 0 380 238" role="img" aria-label="'+$('.lab31 h3').textContent+'">'+g+'</svg>'+html;
  $('.answer31').textContent='当前预测 · '+cfg.target+'约为 '+format(prediction);
  result.hidden=saved===null;
  show.hidden=saved!==null;
  if(saved!==null){
   const prior=run(saved).prediction,actual=cfg.actual??cfg.y.at(-1);
   const diff=id==='s2'?(prior>actual?'超过报道下限':'未超过报道下限'):'绝对偏差 '+format(Math.abs(prior-actual));
   result.textContent='首次预测　'+format(prior)+'\n'+(id==='s2'?'报道下限':id==='sirius'?'论文结果':'揭晓读数')+'　'+format(actual)+'\n'+diff+'\n'+cfg.hint;
  }
  try{localStorage.setItem(key,JSON.stringify({now,saved}))}catch{}
 }
 slider.oninput=draw;
 if(id==='sirius'){
  $('#less37').onclick=()=>{slider.stepDown();draw()};
  $('#more37').onclick=()=>{slider.stepUp();draw()};
 }
 show.onclick=()=>{saved=+slider.value;draw();result.tabIndex=-1;result.focus({preventScroll:true});result.scrollIntoView({block:'nearest'})};
 $('.reset32').onclick=()=>{saved=null;slider.value=value;draw();slider.focus({preventScroll:true})};
 document.addEventListener('DOMContentLoaded',()=>{
  const tab=$('#reader-open');if(!tab||!window.IntersectionObserver)return;
  const menu=document.createElement('button');menu.className='eq-menu';menu.textContent='☰ 目录';
  menu.setAttribute('aria-controls','reader-index');menu.onclick=()=>tab.click();$('.tools37').append(menu);
  new IntersectionObserver(([e])=>document.body.classList.toggle('eq-visible',e.isIntersecting)).observe($('.lab31'));
 });
 draw();
})();
