(()=>{
 const $=s=>document.querySelector(s), key=document.body.dataset.case;
 const svg=$('.panel svg'),input=$('.panel input'),notes=$('#notes'),story=$('article');
 const gold='#f9bd69',green='#82e2ce',white='#faf3de',dim='#527572';
 let total=0,back=0,guess='',record='',plot='';
 const line=(x,y,X,Y,c=dim,dash='')=>plot+='<path d="M'+x+' '+y+' L'+X+' '+Y+'" stroke="'+c+'" stroke-width="2" stroke-dasharray="'+dash+'"/>';
 const dot=(x,y,r=4,c=gold)=>plot+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const text=(x,y,t,c=white)=>plot+='<text x="'+x+'" y="'+y+'" fill="'+c+'">'+t+'</text>';
 const percent=x=>(100*x).toFixed(2)+'%';
 function draw(save=false){
  plot='';record='';
  const v=+input.value;
  $('output').textContent=v+' '+input.dataset.unit;
  if(key==='galileo'){
   line(26,44,310,168,green);
   for(let i=0;i<=4;i++){
    const x=26+284*i*i/16,y=44+124*i*i/16;
    line(x,y,x,y+11,white);
    if(i)text(x-7,y+29,i+' s');
   }
   dot(30+284*v*v/16,35+124*v*v/16,9);
   text(169,37,'从静止释放',green);
   record=v+' 秒 · 累计 '+(10*v*v)+' cm · 这一秒走了 '+(10*(2*v-1))+' cm';
  }
  if(key==='kepler'){
   const r=(e,t)=>1.524*(1-e*e)/(1+e*Math.cos(t));
   const point=(e,t)=>[125+56*r(e,t)*Math.cos(t),108-56*r(e,t)*Math.sin(t)];
   let err=0;
   for(let i=0;i<180;i++)line(...point(v,i*Math.PI/90),...point(v,(i+1)*Math.PI/90),green);
   for(let i=0;i<12;i++){
    const t=i*Math.PI/6;
    dot(...point(.0934,t),3.2);
    err+=(r(v,t)-r(.0934,t))**2;
   }
   dot(125,108,7);text(139,112,'太阳');
   text(230,64,'●  模拟位置',gold);text(230,91,'— 拟合轨道',green);
   text(230,145,'偏心率');text(230,168,v.toFixed(3),green);
   record='e = '+v.toFixed(3)+' · 均方根误差 '+Math.sqrt(err/12).toFixed(5)+' 天文单位';
  }
  if(key==='rutherford'){
   let count=0;
   if(save){
    for(let i=0;i<v;i++)if(Math.random()<.0001)count++;
    total+=v;back+=count;
   }
   text(149,27,'金属箔',gold);line(169,38,169,175,gold);
   for(let j=0;j<6;j++){
    const y=58+j*20;
    line(22,y,169,y,green);if(total)line(169,y,310,y+(j-3)*5,green);
   }
   if(back){line(169,98,62,184,gold);dot(62,184);text(12,204,'折返',gold)}
   text(18,39,'入射 →');text(236,196,'累计示意');
   record=(save?'本批 '+v+' 个，折返 '+count+' 个。':'')+'累计 '+total+' 个，折返 '+back+' 个。';
  }
  if(key==='einstein'){
   const ratio=Math.sqrt((1-v)/(1+v));
   for(const [y,label,s,c] of [[64,'共同时间',1-v,gold],[151,'洛伦兹变换',1,green]]){
    text(20,y-21,label);text(247,y-21,s.toFixed(2)+' c',c);
    line(20,y,316,y);line(20,y,20+296*s,y,c);dot(20+296*s,y,5,c);
   }
   text(20,190,'横线长度表示各自算出的光速');
   record='v = '+v+'c · 直接相减得 '+(1-v).toFixed(2)+'c。随车系光程 '+ratio.toFixed(3)+' 光秒，历时 '+ratio.toFixed(3)+' 秒，比值为 c。';
  }
  if(key==='bell'){
   let wins=0;
   for(let i=0;i<4;i++){
    const angle=(i===3?3:1)*v*Math.PI/180,p=i===3?Math.sin(angle)**2:Math.cos(angle)**2;
    let n=0;
    if(save)for(let j=0;j<1000;j++)if(Math.random()<p)n++;
    wins+=n;
    const y=39+i*38;
    text(10,y+4,['00','01','10','11'][i]);line(41,y,261,y);
    if(save){line(41,y,41+.22*n,y,green);dot(41+.22*n,y,4,green);text(271,y+4,n)}
   }
   line(206,21,206,174,gold,'4 4');text(10,199,'题号组合');text(169,199,'75% 界限',gold);text(263,199,'胜场');
   record=save?'θ = '+v+'° · 胜率 '+percent(wins/4000)+' · S = '+(wins/500-4).toFixed(3):'选好角度后抽样。每行表示一种题号组合的胜场。';
  }
  svg.innerHTML=plot;
  $('#reading').textContent=record;
  if(save){
   story.hidden=true;
   const li=document.createElement('li');li.textContent=record;notes.prepend(li);
   if(notes.children.length>5)notes.lastChild.remove();
   $('#open').hidden=false;
  }
 }
 const choices=[...document.querySelectorAll('#guess button')];
 function clear(){
  total=back=0;input.value=input.defaultValue;notes.replaceChildren();
  story.hidden=$('#open').hidden=true;
  choices.forEach(b=>b.setAttribute('aria-pressed','false'));
 }
 choices.forEach(b=>b.onclick=()=>{
  clear();b.setAttribute('aria-pressed','true');guess=b.textContent;
  $('#trial').hidden=false;draw();$('#trial').scrollIntoView();
 });
 input.oninput=()=>draw();
 $('#take').onclick=()=>draw(true);
 $('#reset').onclick=()=>{clear();$('#trial').hidden=true;choices[0].focus()};
 $('#open').onclick=()=>{
  $('#review').textContent='你的猜想是“'+guess+'”。最近一次记录为 '+notes.firstChild.textContent+'　'+({
   galileo:'把时间加倍，路程变成四倍。试着把每次的路程除以秒数的平方。',
   kepler:'对比圆与 e 接近 0.093 的记录。哪一个让误差更小？',
   rutherford:back?'一次折返就足以排除“绝无折返”。':'目前没有折返。零次记录能排除极低概率吗？试试更大的一批。',
   einstein:'两种算法给出不同预测，选择理论还需要独立证据。',
   bell:'逐一检查四种题号组合，看看为什么预填答案无法全对。'
  })[key];
  story.hidden=false;story.focus();story.scrollIntoView();
 };
})();
