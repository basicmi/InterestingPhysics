(()=>{
 const $=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>[...p.querySelectorAll(s)];
 const topics=all('article'),tabs=all('#tabs a'),status=$('#save');
 const empty=()=>({step:0,first:[],now:[]});
 const key=i=>'physics.forum.v1.'+topics[i].dataset.topic;
 let persistent=true;
 const records=topics.map((a,i)=>{
  try{
   const r=JSON.parse(localStorage.getItem(key(i)));
   if(r&&[0,1,2,3].includes(r.step)&&[r.first,r.now].every(v=>Array.isArray(v)&&v.length<=3&&v.length>=r.step&&v.every(n=>n===0||n===1)))return r;
  }catch{persistent=false}
  return empty();
 });
 function save(i){
  try{localStorage.setItem(key(i),JSON.stringify(records[i]))}catch{persistent=false}
 }
 function focus(el){
  el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
 }
 function render(i,step){
  const a=topics[i],r=records[i],rounds=all('.round',a),summary=$('.summary',a);
  topics.forEach((t,j)=>{
   t.hidden=j!==i;
   $('span',tabs[j]).textContent=records[j].now.length+' / 3 轮';
   if(i===j)tabs[j].setAttribute('aria-current','page');else tabs[j].removeAttribute('aria-current');
  });
  status.textContent=persistent?'判断自动保存在此浏览器':'浏览器存储不可用，判断仅在本页保留';
  summary.hidden=step!==3;
  const list=$('ol',summary);list.replaceChildren();
  all('.steps button',a).forEach((b,j)=>{
   b.disabled=j>r.now.length;
   if(j===step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
  });
  rounds.forEach((round,j)=>{
   round.hidden=j!==step;
   const btn=all('.answers button',round),v=r.now[j],prior=r.first[j],result=$('.result',round);
   btn.forEach((b,k)=>b.setAttribute('aria-pressed',String(v===k)));
   result.hidden=v===undefined;
   if(result.hidden)return;
   all('.reply p',round).forEach((p,k)=>p.hidden=k!==v);
   const change=prior===v?'保留初判':'已改选';
   $('.review',round).textContent='初判 '+('AB'[prior])+'　当前 '+('AB'[v])+' · '+change+'，可点上方选项调整';
   const li=document.createElement('li'),s=document.createElement('span');
   li.textContent=$('h3',round).textContent+' · '+change;
   s.textContent='初判为「'+btn[prior].textContent+'」'+(v===prior?'':'，改为「'+btn[v].textContent+'」')+'。证据支持 '+('AB'[round.dataset.answer])+'。';
   li.append(s);list.append(li);
  });
 }
 function go(i,step){
  records[i].step=step;save(i);render(i,step);
  focus(step===3?$('.summary',topics[i]):$('.steps',topics[i]));
 }
 topics.forEach((a,i)=>{
  all('.steps button',a).forEach((b,j)=>b.onclick=()=>go(i,j));
  all('.round',a).forEach((round,j)=>{
   all('.answers button',round).forEach((b,k)=>b.onclick=()=>{
    const r=records[i],first=r.first[j]===undefined;
    if(first)r.first[j]=k;
    r.now[j]=k;r.step=j;save(i);render(i,j);
    if(first)focus($('.result',round));
   });
   $('.advance',round).onclick=()=>go(i,j+1);
  });
  $('.restart',a).onclick=()=>{
   if(records[i].now.length&&!confirm('清除本场的初判和改选记录？其他场次会保留。'))return;
   records[i]=empty();go(i,0);
  };
 });
 function sync(){
  document.querySelector('.excerpt')?.remove();
  const hash=location.hash;
  if(hash.startsWith('#find=')){
   let term;
   try{term=decodeURIComponent(hash.slice(6)).toLowerCase()}catch{return}
   const block=all('main p,main h2,main h3,main li,main figcaption,main summary,main label,main h1').find(el=>el.textContent.toLowerCase().includes(term));
   const a=block?.closest('article');
   if(a){
    const i=topics.indexOf(a),round=block.closest('.round');
    render(i,records[i].step);
    if(block.closest('[hidden]')){
     const excerpt=document.createElement('div');
     excerpt.className='excerpt';
     const title=document.createElement('small');
     title.textContent='搜索摘录 · '+(round?$('h3',round).textContent:'本场回顾')+'（不计入推演）';
     const copy=document.createElement('p');copy.textContent=block.textContent;
     excerpt.append(title,copy);a.prepend(excerpt);
    }
   }
   return;
  }
  const i=Math.max(0,tabs.findIndex(b=>b.hash===hash));
  render(i,records[i].step);
  if(hash&&hash!=='#resume')$('#tabs').scrollIntoView();
 }
 function figure(i,j,label,min,max,start,step,draw){
  const el=document.createElement('div');el.className='figure';
  el.innerHTML='<svg viewBox="0 0 320 155" aria-hidden="true"></svg><label>'+label+'<output></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+start+'"></label><div role="status"></div>';
  const slider=$('input',el);
  slider.oninput=()=>{
   const [graphic,value,readout]=draw(+slider.value);
   $('svg',el).innerHTML=graphic;$('output',el).value=value;$('[role=status]',el).textContent=readout;
  };
  slider.oninput();$('.result>p',all('.round',topics[i])[j]).after(el);
 }
 const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+t+'</text>';
 const line=(x,y,u,v,c,w=2)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'"/>';
 const teal='#16675d',rust='#ac5226';
 if(document.body.hasAttribute('data-sky')){
  window.cosmicFigures({figure,text,line,teal,rust});
 }else{
 figure(0,1,'屏上探测点偏移',-40,40,0,1,y=>{
  const a=Math.hypot(160,40+y),b=Math.hypot(160,40-y);
  let g=text(48,20,'点光源')+text(110,20,'圆盘')+text(269,20,'屏');
  for(const [h,c] of [[40,teal],[120,rust]])g+=line(24,80,110,h,c)+line(110,h,270,80+y,c);
  g+=line(110,40,110,120,'#1d3933',7)+line(270,30,270,132,'#6c7973')+'<circle cx="270" cy="'+(80+y)+'" r="5" fill="'+rust+'"/>';
  return [g,y+' 格','两条示意路径相差 '+Math.abs(a-b).toFixed(2)+' 格。'+(y?'这里只比较两个边缘点，不能据此算出完整亮度。':'轴线上整圈边缘都等程。')];
 });
 figure(1,2,'每升高 30 微米的留存率',30,70,47,1,p=>{
  const real=[100,47,22.6,12];let g=text(82,15,'青色 · 实测')+text(231,15,'棕色 · 模型');
  real.forEach((n,k)=>{
   const x=40+80*k;
   g+=line(x-8,130,x-8,130-n,teal,13)+line(x+8,130,x+8,130-100*(p/100)**k,rust,13)+text(x,148,(5+k*30)+' μm');
  });
  return [g,p+'%','后两层预测为 '+(p*p/100).toFixed(2)+' 和 '+(p**3/10000).toFixed(2)+'，实测为 22.6 和 12。'];
 });
 figure(2,1,'切换预填答卷',0,15,0,1,n=>{
  const v=[3,2,1,0].map(j=>(n>>j)&1?1:-1),[a,b,c,d]=v;
  let g='';
  v.forEach((x,i)=>{const pos=40+80*i;g+=text(pos,26,['A₀','A₁','B₀','B₁'][i])+'<circle cx="'+pos+'" cy="63" r="22" fill="'+(x>0?teal:rust)+'"/><text x="'+pos+'" y="68" style="fill:white" text-anchor="middle">'+(x>0?'+1':'−1')+'</text>'});
  g+=text(80,119,'B₀ + B₁ = '+(c+d))+text(238,119,'B₀ − B₁ = '+(c-d));
  return [g,(n+1)+' / 16','第一项为 '+a*(c+d)+'，第二项为 '+b*(c-d)+'，总和为 '+(a*(c+d)+b*(c-d))+'。'];
 });
 }
 window.addEventListener('hashchange',sync);
 sync();
})();
