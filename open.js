(()=>{
 const $=s=>document.querySelector(s), caseId=document.body.dataset.mystery;
 const slider=$('.panel input'),svg=$('.panel svg');
 const gold='#ffc676',mint='#7fe4cf',white='#fff9e8',grid='#476664';
 function update(){
  const v=Number(slider.value);
  $('output').textContent=v+slider.dataset.unit;
  let scene='',reading='';
  function line(x,y,X,Y,color=grid,width=1,dash=''){
   scene+='<path d="M'+x+' '+y+' L'+X+' '+Y+'" stroke="'+color+'" stroke-width="'+width+'" stroke-dasharray="'+dash+'"/>';
  }
  function text(x,y,label,color=white){
   scene+='<text x="'+x+'" y="'+y+'" style="fill:'+color+'">'+label+'</text>';
  }
  function curve(fn,color){
   let points='';
   for(let i=0;i<=280;i++)points+=(i+38)+','+fn(i/280)+' ';
   scene+='<polyline points="'+points+'" stroke="'+color+'" stroke-width="2.4" fill="none"/>';
  }
  if(caseId!=='origin'){
   for(let i=0;i<=4;i++)line(38,40+i*36,318,40+i*36);
   line(38,40,38,184);
  }
  if(caseId==='dark'){
   text(12,21,'速度 km/s');text(114,21,'质量固定',gold);text(207,21,'质量随半径增长',mint);
   for(let i=0;i<=4;i++)text(9,188-36*i,i*50);
   for(let i=1;i<=8;i++)text(34+40*(i-1),204,i+'×');
   curve(t=>184-144/Math.sqrt(1+t*7),gold);
   curve(()=>40,mint);
   const x=38+(v-1)*40;
   line(x,33,x,184,white,1.5,'4 3');
   reading='半径为内圈的 '+v+' 倍。质量固定时速度为 '+(200/Math.sqrt(v)).toFixed(1)+' km/s，速度若保持 200 km/s，包围质量须为内圈的 '+v+' 倍。';
  }
  if(caseId==='time'){
   const p=[2**(-v)],w=280/(v+1);
   for(let k=1;k<=v;k++)p.push(p[k-1]*(v-k+1)/k);
   const peak=p[v/2];
   p.forEach((a,i)=>{
    const x=38+(i+.5)*w;
    line(x,184,x,184-144*a/peak,i===v/2?gold:mint,w*.8);
   });
   text(18,21,'左半箱的分子数');text(185,21,'最高柱 '+(100*peak).toFixed(2)+'%',gold);
   text(38,203,'0');text(171,203,v/2);text(302,203,v);
   reading='全在左边的概率为 '+(v<=16?String(p[0]):p[0].toExponential(3))+'。恰好平分的概率为 '+(100*peak).toFixed(2)+'%。';
  }
  if(caseId==='measure'){
   const c=Math.cos(v*Math.PI/180),phase=t=>Math.cos(2*Math.PI*t);
   text(25,22,'总强度',mint);text(120,22,'分组 A',gold);text(225,22,'分组 B');
   for(let i=0;i<3;i++){text(14,188-i*72,i);text(35+i*140,202,['0','π','2π'][i])}
   text(144,202,'相位');
   curve(t=>184-36*(1+c)*(1+phase(t)),gold);
   curve(t=>184-36*(1-c)*(1-phase(t)),white);
   curve(t=>184-72*(1+c*phase(t)),mint);
   reading='总条纹可见度 '+(100*c).toFixed(1)+'%。总强度从 '+(1-c).toFixed(2)+' 到 '+(1+c).toFixed(2)+(v===0?'，总曲线与 A 重合。':v===90?'，两组起伏恰好相消。':'。');
  }
  if(caseId==='origin'){
   text(21,24,'背景',mint);text(84,24,'尘埃',gold);text(190,24,'白线 · 高频目标 240');
   for(const [y,m,label] of [[75,1,'低频'],[145,3,'高频']]){
    text(12,y+4,label);
    const x=52+.85*(100-v);
    line(52,y,x,y,mint,28);line(x,y,x+.85*m*v,y,gold,28);
    text(52,y+34,100+(m-1)*v);
   }
   line(256,110,256,174,white,2);
   reading='高频预测 '+(100+2*v)+'，与目标相差 '+Math.abs(2*v-140)+'。低频背景剩下 '+(100-v)+' 个单位。';
  }
  if(caseId==='unity'){
   const extra=r=>10*(1+r/30)*Math.exp(-r/30);
   text(18,22,'额外力 / 牛顿力',gold);text(189,22,'虚线 · 1% 阈值');
   for(let i=0;i<=2;i++)text(5,188-72*i,i*5+'%');
   for(const r of [10,100,200,300])text(30+280*(r-10)/290,204,r);
   text(260,204,'μm');
   line(38,169.6,318,169.6,mint,1.5,'5 4');
   curve(t=>184-14.4*extra(10+290*t),gold);
   const x=38+280*(v-10)/290;
   line(x,40,x,184,white,1.5);
   reading='额外力为牛顿力的 '+extra(v).toFixed(3)+'%，'+(extra(v)>=1?'达到':'低于')+'假设的分辨阈值。';
  }
  svg.innerHTML=scene;
  $('#reading').textContent=reading;
 }
 slider.oninput=update;
 $('#reset').onclick=()=>{slider.value=slider.defaultValue;update()};
 const buttons=[...document.querySelectorAll('#guess button')],answers=document.querySelectorAll('#guess p');
 buttons.forEach((b,i)=>b.onclick=()=>buttons.forEach((el,j)=>{
  el.setAttribute('aria-pressed',i===j);answers[j].hidden=i!==j;
 }));
 $('.lab-shelf a[href="open-'+caseId+'.html"]').setAttribute('aria-current','page');
 update();
})();
