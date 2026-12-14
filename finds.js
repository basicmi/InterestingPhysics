(()=>{
 const $=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>[...p.querySelectorAll(s)];
 const tabs=all('#cases a'),pages=all('main article');
 const key=i=>'physics.finds.v1.'+pages[i].dataset.caseid;
 const fresh=()=>({seen:[],last:-1,vote:-1});
 let persistent=true;
 const records=pages.map((page,i)=>{
  try{
   const r=JSON.parse(localStorage.getItem(key(i)));
   if(r&&Array.isArray(r.seen)&&r.seen.every(n=>[0,1,2].includes(n))&&new Set(r.seen).size===r.seen.length&&r.seen.includes(r.last)&&[-1,0,1].includes(r.vote))return r;
  }catch{persistent=false}
  return fresh();
 });
 const mint='#80dfcc',gold='#ffc77c',pale='#f3eed9',dim='#527175';
 const line=(x,y,u,v,c=dim,w=1)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'"/>';
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+c+'"/>';
 const label=(x,y,s,c=pale)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+c+'">'+s+'</text>';
 const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 function draw(i,r){
  const j=r.last;
  if(i===0){
   let g=label(47,26,'放电管')+rect(16,49,61,99,'#050f15')+rect(26,64,40,68,dim)+circle(46,98,11,gold);
   if(j>=0)for(let y=43;y<=154;y+=11)g+=line(55,98,j===2&&y>58&&y<140?174:285,j===2&&y>58&&y<140?98+(y-98)*119/230:y,'#508b80');
   if(j===1)g+=rect(156,45,42,105,pale)+rect(159,45,5,105,gold)+label(176,26,'厚书');
   if(j===2)g+=rect(174,77,10,42,'#afbbc6')+label(179,26,'铅片');
   g+=rect(285,38,19,122,j<0?dim:mint)+label(294,26,'荧光屏');
   if(j===2)g+=rect(285,59,19,80,'#264447');
   return [g+label(170,186,'截面示意 · 由左向右'),['黑纸挡光，屏仍亮','书后仍有荧光','局部出现暗影'][j]||'屏幕等待观察'];
  }
  if(i===1){
   let g=rect(26,35,121,122,'#293f44')+rect(32,41,109,110,'#132328')+label(87,25,'遮光盒')+label(251,25,'显影底片')+rect(190,35,121,122,j<0?dim:'#d0d6c5');
   for(let n=0;n<5;n++){
    const x=86+27*Math.cos(n*2.4),y=95+32*Math.sin(n*2.4);
    g+=rect(x-10,y-7,20,14,gold);
    if(j>=0)g+=rect(x+154,y-7,20,14,'#283739');
   }
   return [g+label(170,183,['阳光照射','阴天后存入抽屉','暗室布置 · 五小时后'][j]||'待显影'),j<0?'底片上会留下哪一部分的影子？':'晶体的位置与底片暗斑对应'];
  }
  if(i===2){
   const angle=j<0?0:j===0?-45:45;
   const wire=line(170,9,170,189,gold,5);
   let g=(j===2?wire:'')+circle(170,99,73,dim)+circle(170,99,70,'#123539');
   for(let a=0;a<360;a+=15)g+='<g transform="rotate('+a+' 170 99)">'+line(170,31,170,37,dim,2)+'</g>';
   g+='<g transform="rotate('+angle+' 170 99)"><path d="M170 40 L180 99 L160 99Z" fill="'+mint+'"/><path d="M170 158 L180 99 L160 99Z" fill="'+pale+'"/></g>';
   if(j>=0&&j!==2)g+=wire;
   g+=circle(170,99,6,pale)+label(194,17,'北')+label(77,104,'西')+label(264,104,'东')+label(44,35,j<0?'断电':j===1?'电流 ↓':'电流 ↑',gold)+label(286,175,j<0?'':j===2?'针下方':'针上方',gold);
   return [g,j<0?'断电时北端指北':'北端偏'+(angle<0?'西':'东')+' 45°（模型值）'];
  }
  if(i===3){
   let t=67,g=label(170,24,'原喉管 · 等效温度 / K')+rect(25,45,288,30,mint);
   [23,9,1].forEach((v,k)=>{
    if(!r.seen.includes(k))return;
    t-=v;g+=rect(25+288*t/67,45,288*v/67,30,[gold,'#c47c55','#f2eedc'][k]);
   });
   g+=label(31,95,'0')+label(299,95,'6.7')+label(170,124,'青色 · 尚未解释的部分',mint);
   g+=label(170,161,'6.7'+r.seen.map(k=>' − '+[2.3,0.9,0.1][k]).join('')+' = '+(t/10).toFixed(1)+' K');
   return [g,r.seen.length===3?'背景余额 3.4 ± 1 K（原表报告）':'余额 '+(t/10).toFixed(1)+' K，剩余 '+(3-r.seen.length)+' 项待扣除'];
  }
  let g='';
  if(j===2){
   for(let n=0;n<3;n++){
    const y=52+n*50,x=286-n*70;
    g+=label(39,y+5,'第 '+(n+1)+' 天')+line(84,y,313,y)+line(x,y-17,x,y+11,mint,3)+label(x-28,y-8,['12:00','11:56','11:52'][n],gold);
   }
   return [g+label(183,188,'当地钟表时间 →'), '每天提前约 4 分钟（时刻示例）'];
  }
  const spacing=j===1?68:4;
  let pts='';
  for(let x=16;x<=324;x++){
   const t=(x-36)/spacing;
   const pulse=j<0||j===0&&(x<134||x>170)?0:Math.exp(-(((t-Math.round(t))/.055)**2));
   pts+=x+','+(132-76*pulse+3*Math.sin(x*1.9)+2*Math.sin(x*3.1))+' ';
  }
  g+=label(170,25,'信号强度 · 纸带示意')+'<polyline points="'+pts+'" fill="none" stroke="'+mint+'" stroke-width="1.6"/>'+label(170,178,'记录时间 →');
  if(j===1)g+=line(104,45,172,45,gold,2)+label(138,38,'1.34 秒',gold);
  return [g,j<0?'等待调阅纸带':j===0?'局部出现一小段毛刺':'一串近乎等间隔的脉冲'];
 }
 pages.forEach(a=>{
  const badge=document.createElement('strong');badge.className='verdict';
  $('.feedback',a).prepend(badge);
 });
 function render(i){
  const a=pages[i],r=records[i],ready=r.seen.length===3;
  pages.forEach((p,k)=>{
   p.hidden=i!==k;
   $('i',tabs[k]).textContent=records[k].vote>=0?'已判断':records[k].seen.length+' / 3';
   if(k===i)tabs[k].setAttribute('aria-current','page');else tabs[k].removeAttribute('aria-current');
  });
  $('.memory').textContent=persistent?'检查进度保存在当前浏览器':'进度仅在本页有效';
  const [svg,msg]=draw(i,r);$('svg',a).innerHTML=svg;$('.caption',a).textContent=msg;
  all('.checks button',a).forEach((b,j)=>{b.classList.toggle('done',r.seen.includes(j));b.setAttribute('aria-pressed',r.last===j)});
  all('.evidence p',a).forEach((p,j)=>p.hidden=r.last+1!==j);
  $('.decision',a).hidden=!ready;
  all('.decision button',a).forEach((b,j)=>b.setAttribute('aria-pressed',r.vote===j));
  all('.feedback p',a).forEach((p,j)=>p.hidden=r.vote!==j);
  $('.verdict',a).textContent=r.vote<0?'':r.vote===Number($('.decision',a).dataset.correct)?'证据支持这个判断':'再核对一次证据';
  $('.story',a).hidden=r.vote<0;
 }
 function save(i){
  try{localStorage.setItem(key(i),JSON.stringify(records[i]))}catch{persistent=false}
  render(i);
 }
 pages.forEach((a,i)=>{
  all('.checks button',a).forEach((b,j)=>b.onclick=()=>{
   const r=records[i];r.last=j;if(!r.seen.includes(j))r.seen.push(j);save(i);
  });
  all('.decision button',a).forEach((b,j)=>b.onclick=()=>{
   records[i].vote=j;save(i);$('.feedback',a).scrollIntoView({block:'nearest'});
  });
  $('.again',a).onclick=()=>{records[i]=fresh();save(i);$('.bench',a).scrollIntoView()};
 });
 function sync(){
  $('.excerpt')?.remove();
  if(location.hash.startsWith('#find=')){
   let term;
   try{term=decodeURIComponent(location.hash.slice(6)).toLowerCase()}catch{return}
   const hit=all('main p,main h2,main h3,main h1,main small').find(e=>e.textContent.toLowerCase().includes(term));
   const a=hit?.closest('article');
   render(a?pages.indexOf(a):0);
   if(a&&hit.closest('[hidden]')){
    const copy=document.createElement('p');copy.className='excerpt';copy.textContent='搜索摘录 · '+hit.textContent;a.prepend(copy);
   }
   return;
  }
  const i=tabs.findIndex(a=>a.hash===location.hash);
  render(Math.max(i,0));
  if(i>=0)$('#cases').scrollIntoView();
 }
 window.addEventListener('hashchange',sync);sync();
})();
