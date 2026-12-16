(()=>{
 const $=s=>document.querySelector(s),id=$('[data-odd]').dataset.odd;
 const mint='#91e6cb',amber='#ffd18b',ink='#103538',light='#f7f5e9',grid='#547578',pi=Math.PI;
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const num=(v,n=2)=>Number(v.toFixed(n));
 const line=(x,y,u,v,c=grid,w=1,dash='')=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
 const text=(x,y,t,c=light,sz=15)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${sz}">${t}</text>`;
 const curve=(f,c,w=2.5)=>`<polyline points="${seq(181,i=>f(i/180).join(',')+' ')}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
 function arrow(x,y,u,v,c){
  const t=Math.atan2(v-y,u-x);
  if(Math.hypot(x-u,y-v)<2)return '';
  return line(x,y,u,v,c,2.5)+[-.5,.5].map(d=>line(u,v,u-7*Math.cos(t+d),v-7*Math.sin(t+d),c,2.5)).join('');
 }
 const settings={
  ice:[3,'秒',['液体密度',850,1100,1,1000,' kg/m³']],
  freeze:[20,'分钟',['冷杯成核温度',-15,0,1,0,' °C']],
  bike:[3,'秒',['车速',1,6,.5,5,' m/s'],['转向修正',0,1,1,1,n=>n?'开启':'关闭']],
  flight:[5,'秒',['几何迎角',-6,6,.5,0,'°'],['翼型方向',0,1,1,0,n=>n?'倒置':'正放']],
  rope:[.65,'秒',['张力',5,40,1,10,' N']],
  reverse:[8,'秒',['最大方向误差',0,30,1,0,'°']],
  vacuum:[6,'秒',['最终间距',100,800,10,400,' nm']],
  twins:[4,'演示秒',['到达时差',0,3,.1,0,' τ'],['自旋方向',0,1,1,0,n=>n?'正交':'相同']]
 };
 const [end,unit,...defs]=settings[id];
 // Precompute fixed-step trajectories so that scrubbing and playback give identical states.
 const models={
  ice(rho){
   let y=.125,v=0;
   const samples=Array.from({length:3001},()=>{
    const row=[y,v],fraction=Math.max(0,Math.min(1,y/.1));
    v+=.001*(9.81*(1-rho/917*fraction)-6*v);y+=v*.001;
    return row;
   });
   return t=>{
    const [depth,vel]=samples[Math.round(t*1000)],b=80+depth*650;
    const above=Math.max(0,Math.min(1,1-depth/.1));
    let g=text(190,27,'冰块密度 917 kg/m³')+rect(0,80,380,165,'#185466');
    g+=rect(93,b-65,65,65,'#d5f3ec',4)+line(97,b-61,150,b-61,'white',3)+rect(93,Math.max(80,b-65),65,Math.max(0,b-Math.max(80,b-65)),'#77cbd2',3);
    g+=line(0,80,380,80,mint,2)+text(275,115,'露出体积',mint)+text(275,145,num(above*100,1)+'%',light,21);
    if(b<245)g+=arrow(67,Math.min(220,b-32),67,Math.min(220,b-32)-vel*135,amber);
    else g+=text(124,220,'继续下沉 ↓',amber);
    return [g,rho>917?'平衡时约有 '+num((1-917/rho)*100,1)+'% 露出水面。金箭头表示速度方向和相对大小。':rho===917?'密度相同，完全浸没时浮力恰好抵消重力。':'浮力不足以托住冰块，它将沉出画面。'];
   };
  },
  freeze(th){
   const X=x=>45+x*15.5,Y=y=>175-1.9*y;
   const rows=[[70,0,amber],[20,th,mint]].map(([a,b,c])=>({c,zero:10*Math.log((a+20)/20),n:10*Math.log((a+20)/(20+b)),temp:t=>(a+20)*Math.exp(-t/10)-20}));
   return t=>{
    let g=text(110,20,'热杯 70°C',amber)+text(264,20,'冷杯 20°C',mint);
    for(const y of [-10,0,20,40,60])g+=line(45,Y(y),355,Y(y),y===0?light:grid)+text(23,Y(y)+5,y,light,13);
    for(const x of [0,5,10,15,20])g+=text(X(x),231,x+'′');
    g+=line(X(t),35,X(t),207,light,1,'3 4');
    for(const {n,temp,c} of rows){
     const z=Math.min(t,n),x=X(z),y=Y(temp(z));
     g+=curve(u=>[X(z*u),Y(temp(z*u))],c)+dot(x,y,4,c);
     if(t>=n)g+=seq(6,i=>line(x,y,x+10*Math.cos(i*pi/3),y+10*Math.sin(i*pi/3),c,2));
    }
    const show=n=>t>=n?num(n,2)+' 分':'等待中';
    return [g,rows.map(({zero,n},i)=>(i?'冷杯':'热杯')+'　过零 '+show(zero)+' · 冰晶 '+show(n)).join('\n')];
   };
  },
  bike(speed,on){
   let phi=4*pi/180,w=0;
   const points=[];
   for(let i=0;i<=3000;i++){
    const steer=on*(.8*phi+.18*w);
    points.push([phi,steer]);
    if(Math.abs(phi)>=pi/12)break;
    w+=.001*(9.81*phi-speed**2*steer);phi+=w*.001;
   }
   return t=>{
    const i=Math.min(points.length-1,Math.round(t*1000)),[p,s]=points[i];

    let g=text(115,23,'从车后看')+line(22,205,214,205)+line(116,40,116,205,light,1,'3 4')+line(116,205,116+154*Math.sin(pi/45),51,amber,2,'5 3');
    g+='<g transform="rotate('+p*180/pi+' 116 205)">'+rect(110,126,12,79,'#9ab4b1',6)+line(116,205,116,81,mint,4)+line(70,113,162,113,mint,5)+line(116,80,116,132,mint,13)+dot(116,64,13,mint)+'</g>';
    g+=text(287,65,'车身倾角')+text(287,90,num(p*180/pi,2)+'°',mint,19)+text(287,136,'前轮转角')+text(287,161,num(s*180/pi,2)+'°',amber,18)+text(190,232,'正值向右 · 负值向左');
    return [g,Math.abs(p)>=pi/12?'倾角在 '+num(i/1000)+' 秒达到 15°。超出模型范围，画面保持在此处。':on?'横向加速度约 '+num(speed**2*s)+' m/s²。比较不同车速下的修正效果。':'转向锁定，轮子继续转，车身却在倾倒。'];
   };
  },
  flight(angle,flip){
   const zero=flip?2:-2,cl=2*pi*(angle-zero)*pi/180;
   return t=>{
    const points=[];
    for(let j of [-1,1])for(let i=0;i<=100;i++){
     const a=j<0?i/100:1-i/100;
     points.push([75+a*230,126+(flip?1:-1)*9*Math.sin(pi*a)+j*19*Math.sqrt(a)*(1-a)]);
    }
    const speed=10+2*t,load=.5*1.2*speed**2*cl;
    let g=text(190,22,'水平来流 →　·　零升力角 '+zero+'°');
    for(const y of [52,76,174,198])g+=seq(10,i=>{const x=(i*42+8*(10*t+t*t))%420-25;return line(x,y,x+16,y,grid,2)});
    g+=line(46,126,335,126,light,1,'4 5')+'<g transform="rotate('+angle+' 190 126)"><polygon points="'+points.map(a=>a.join(',')).join(' ')+'" fill="'+mint+'"/>'+line(75,126,305,126,ink,1.5)+'</g>';
    g+=arrow(168,126,168,126-98*cl*(speed/20)**2,amber)+text(190,230,'升力系数 '+num(cl,3)+'　'+(cl===0?'零升力':cl>0?'向上 ↑':'向下 ↓'),amber);
    return [g,'来流 '+num(speed,1)+' m/s，单位面积升力 '+num(load,1)+' N/m²。金箭头表示升力，短线表示来流。'];
   };
  },
  rope(T){
   const v=Math.sqrt(T/.1);
   return t=>{
    const peak=1+v*t,Y=x=>141-70*Math.exp(-(((x-peak)/.7)**2));
    let g=text(190,26,'波速 '+num(v)+' m/s　·　标记固定在 5 m')+line(20,141,360,141)+line(190,57,190,178,amber,1,'4 4');
    g+=curve(u=>[20+340*u,Y(u*10)],mint,3)+seq(41,i=>dot(20+i*8.5,Y(i*.25),2,mint))+dot(190,Y(5),6,amber);
    for(const n of [0,2,5,8,10])g+=text(20+34*n,202,n+' m',light,14);
    return [g,'波峰到达标记需 '+num(4/v,3)+' 秒。'+(peak>10?'波峰已离开画面。':'当前波峰位置 '+num(peak)+' 米。')];
   };
  },
  reverse(error){
   function bounce(x,w){
    const k=((x%(2*w))+2*w)%(2*w);
    return k<=w?[k,1]:[2*w-k,-1];
   }
   const particles=Array.from({length:40},(_,i)=>{
    const x=12+i*71%134,y=10+i*101%136,a=i*2.4,s=90+(i*23%50);
    const u=s*Math.cos(a),v=s*Math.sin(a);
    const [X,sx]=bounce(x+4*u,340),[Y,sy]=bounce(y+4*v,156);
    const d=error*pi/180*Math.sin(17*i+.6);
    return t=>t<4?[bounce(x+t*u,340)[0],bounce(y+t*v,156)[0]]:[
     bounce(X-(t-4)*(sx*u*Math.cos(d)-sy*v*Math.sin(d)),340)[0],
     bounce(Y-(t-4)*(sx*u*Math.sin(d)+sy*v*Math.cos(d)),156)[0]];
   });
   return t=>{
    let left=0;
    let g=text(190,25,t<4?'自由运动　·　第 4 秒反向':'速度已反向　·　误差上限 '+error+'°')+rect(15,38,350,166,grid,4)+rect(17,40,346,162,ink)+line(190,41,190,200,grid,2,'4 5');
    particles.forEach((p,i)=>{
     const [x,y]=p(t),[a,b]=p(Math.max(0,t-.06));if(x<170)left++;
     g+=line(20+a,43+b,20+x,43+y,grid,2)+dot(x+20,y+43,3.5,i===0?amber:mint);
    });
    return [g+text(190,228,'左侧 '+left+' 颗　　　右侧 '+(40-left)+' 颗'),'左侧占比 '+num(left*2.5)+'%。金点标出同一颗粒子。第 8 秒对比初始画面。'];
   };
  },
  vacuum(endGap){
   return t=>{
    const d=1000+(endGap-1000)*t/6,P=pi**2*1.054571817e-34*299792458/(240*(d*1e-9)**4);
    const x=190-.13*d,y=190+.13*d,len=11+16*Math.log10(1+P*1000);
    let g=text(190,25,'板间距 '+num(d,1)+' nm')+line(x,54,y,54,light,1,'3 3');
    for(const b of [x-12,y])g+=rect(b,43,12,137,mint,2);
    for(const h of [83,116,149])g+=arrow(x-12-len,h,x-12,h,amber)+arrow(y+12+len,h,y+12,h,amber);
    return [g+text(190,217,'吸引压强 '+num(P*1000,3)+' mPa',amber),'当前压强是初始值的 '+num((1000/d)**4,1)+' 倍。两板由外部装置移动。'];
   };
  },
  twins(delay,spin){
   const overlap=spin?0:Math.exp(-(delay**2)),split=(1+overlap)/2;
   return t=>{
    let g=text(190,24,'两个输入端　·　时差 '+delay+' τ');
    for(const sign of [-1,1]){
     const start=sign===-1?0:delay*.25,c=sign===-1?mint:amber;
     g+=line(190+sign*164,91,190,91,grid,2);
     const f=Math.min(1,Math.max(0,(t-start)/1.6));
     if(f<1)g+=curve(u=>[190+sign*164*(1-u),91-34*Math.exp(-(((u-f)/.11)**2))],c);
    }
    g+=line(179,68,201,114,light,5)+text(190,134,'50 : 50 分束器');
    if(t<1.6+delay*.25)return [g+text(190,187,'等待两路到达…',mint),'每轮两路各输入一枚电子。到达后显示大量重复实验的理论概率。'];
    g+=rect(31,162,318,17,amber)+rect(31,162,318*split,17,mint)+text(104,209,'分开 '+num(100*split,1)+'%',mint)+text(277,209,'同侧 '+num(100*(1-split),1)+'%',amber);
    return [g,'总重叠平方 '+num(overlap,4)+'。同侧的两种情形等可能，每侧约 '+num(50*(1-split),2)+'%。'];
   };
  }
 };
 const controls=defs.map(([title,min,max,step,value,unit])=>{
  const l=document.createElement('label'),s=document.createElement('input'),b=document.createElement('b');
  Object.assign(s,{type:'range',min,max,step,defaultValue:value,value});
  l.append(title+'　',b,s);$('.inputs31').append(l);
  s.setAttribute('aria-label',title);
  s.oninput=()=>{pause();prepare();draw()};
  return {s,refresh(){
   const v=+s.value;b.textContent=typeof unit==='function'?unit(v):v+unit;s.setAttribute('aria-valuetext',b.textContent);
  }};
 });
 let pos=0,raf=0,last=0,simulate;
 const timeline=$('.timeline input'),btn=$('#play'),speed=$('#speed'),read=$('.answer31');
 function prepare(){controls.forEach(o=>o.refresh());simulate=models[id](...controls.map(o=>+o.s.value))}
 function draw(){
  const [g,answer]=simulate(pos*end);
  $('.scene').innerHTML='<svg viewBox="0 0 380 245" role="img" aria-label="'+$('#demo h3').textContent+'">'+g+'</svg>';
  const time=num(pos*end,3)+' / '+end+' '+unit;
  $('.timeline output').textContent=time;
  timeline.value=Math.round(pos*1000);timeline.setAttribute('aria-valuetext',time);
  if(read.textContent!==answer)read.textContent=answer;
  btn.textContent=raf?'暂停':pos>=1?'重播':'播放';
 }
 function pause(){cancelAnimationFrame(raf);raf=0;read.setAttribute('aria-live','polite');btn.textContent=pos>=1?'重播':'播放'}
 function tick(t){
  const dt=Math.max(0,Math.min(t-last,120));last=t;
  pos=Math.min(1,pos+dt*Number(speed.value)/8000);
  if(pos===1)pause();else raf=requestAnimationFrame(tick);
  draw();
 }
 btn.onclick=()=>{
  if(raf){pause();return}
  if(pos===1)pos=0;
  last=performance.now();read.setAttribute('aria-live','off');raf=requestAnimationFrame(tick);draw();
 };
 $('#step').onclick=()=>{pause();pos=Math.min(1,pos+1/240);draw()};
 timeline.oninput=()=>{pause();pos=+timeline.value/1000;draw()};
 $('#reset').onclick=()=>{pause();pos=0;speed.value='1';controls.forEach(o=>o.s.value=o.s.defaultValue);prepare();draw()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 window.addEventListener('pagehide',pause);
 document.addEventListener('DOMContentLoaded',()=>{
  const tab=$('#reader-open');if(!tab||!window.IntersectionObserver)return;
  const b=document.createElement('button');b.className='eq-menu';b.textContent='☰ 目录';
  b.setAttribute('aria-controls','reader-index');b.onclick=()=>tab.click();$('.transport').append(b);
  new IntersectionObserver(([e])=>document.body.classList.toggle('eq-visible',e.isIntersecting)).observe($('#demo'));
 });
 prepare();draw();
})();
