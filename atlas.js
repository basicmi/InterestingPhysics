(()=>{
 const board=document.querySelector('#board'),network=document.querySelector('#network');
 const pins=[...network.querySelectorAll('.pin')],notes=document.querySelector('#notes');
 const panels=[...notes.querySelectorAll('article')],svg=network.querySelector('svg');
 let active=12;
 function draw(){
  const rect=network.getBoundingClientRect();
  const points=pins.map(a=>{
   const r=a.getBoundingClientRect();
   return [r.left+r.width/2-rect.left,r.top-rect.top,r.bottom-rect.top];
  });
  const lines=[];
  function join(x,y,X,Y,c,lit){
   const mid=(y+Y)/2;
   lines.push('<path d="M'+x+' '+y+' C'+x+' '+mid+' '+X+' '+mid+' '+X+' '+Y+'" fill="none" stroke="'+c+'" stroke-width="'+(lit?2.5:1.5)+'" opacity="'+(lit?1:.35)+'"/>');
  }
  for(let i=0;i<12;i++){
   const [x,y,end]=points[i],next=points[i<9?i+3:12];
   const color=getComputedStyle(pins[i]).getPropertyValue('--track');
   const lit=active>=12||i%3===active%3;
   if(i<3)join(x,0,x,y,color,lit);
   join(x,end,next[0]+(i>=9?(i-10)*42:0),next[1],color,lit);
  }
  for(const i of [13,14])join(points[12][0],points[12][2],points[i][0],points[i][1],'#ffe3aa',active<13||active===i);
  svg.innerHTML=lines.join('');
 }
 function show(i,scroll){
  active=i;
  panels.forEach((p,j)=>p.hidden=i!==j);
  pins.forEach((a,j)=>{
   if(i===j)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');
   a.classList.toggle('faint',i<12&&j<12&&i%3!==j%3);
  });
  draw();
  if(scroll){
   const target=notes.offsetTop>board.offsetTop+100?notes:board;
   target.scrollIntoView({block:'start'});
   notes.tabIndex=-1;notes.focus({preventScroll:true});
  }
 }
 function sync(){
  const hash=location.hash;
  if(hash==='#board'){show(active,false);board.scrollIntoView();return}
  if(hash.startsWith('#find=')){
   let term;
   try{term=decodeURIComponent(hash.slice(6)).toLowerCase()}catch{return}
   const match=panels.findIndex(p=>p.textContent.toLowerCase().includes(term));
   show(match<0?12:match,false);return;
  }
  const id=pins.findIndex(a=>a.hash===hash);
  show(id<0?12:id,id>=0);
 }
 board.parentElement.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(a&&a.hash===location.hash){e.preventDefault();sync()}
 });
 window.addEventListener('hashchange',sync);
 window.addEventListener('load',()=>{if(location.hash&&!location.hash.startsWith('#find='))sync()});
 new ResizeObserver(draw).observe(network);
 sync();
})();
