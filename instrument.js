(()=>{
 const $=s=>document.querySelector(s),id=$('[data-instrument]').dataset.instrument,key='physics.instruments.1.'+id;
 const green='#86e1c7',gold='#ffd18b',white='#fbf5e4',gray='#537678',blue='#88c6ff',pi=Math.PI,rad=pi/180;
 const num=(x,n=2)=>Number(x.toFixed(n));
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const text=(x,y,t,c=white,s=15)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${s}">${t}</text>`;
 const line=(x,y,u,v,c=gray,w=1,d='')=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 const curve=(f,c,w=2,n=240)=>`<polyline points="${seq(n+1,i=>f(i/n,i).join(',')+' ')}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
 const light=['红光','蓝光'],sides=['甲','乙'],fields=['向内','向外'];
 const config={
 scope:[['时刻 h','分辨限 R','木卫一 x/R'],['距起点',0,90,.5,0,' h'],['遮光半径',1,4,.5,1.5,' R']],
 prism:[['入射角 °','颜色','偏向角 °'],['入射角',40,65,.5,45,'°'],['入射光',0,1,1,0,light]],
 balance:[['球距 cm','位置','角度 μrad'],['球心距',10,25,1,10,' cm'],['大球位置',0,1,1,0,sides]],
 fringe:[['镜移 nm','波长 nm','亮度 %','周期'],['镜面位移',0,1200,5,0,' nm'],['波长',400,700,10,600,' nm']],
 cloud:[['剩余 %','磁场','下段 cm','上段 cm'],['剩余动量',30,95,5,50,'%'],['磁场方向',0,1,1,0,fields]],
 mass:[['电压 kV','σ mm','20 峰 mm','22 峰 mm'],['加速电压',1,4,.5,1,' kV'],['谱线宽度 σ',.3,3,.1,3,' mm']],
 radio:[['日期','平均次数','峰时 min'],['观测日期',0,30,1,0,' 天'],['平均次数',0,4,1,0,['1','4','16','64','256']]],
 strain:[['平移 ms','噪声幅度','相关系数'],['乙站提前',0,12,1,0,' ms'],['噪声幅度',0,1,.05,.25,'']]
 };
 const [heads,...defs]=config[id];
 const unit=(j,v)=>Array.isArray(defs[j][5])?defs[j][5][v]:v+defs[j][5];
 const models={
  scope(t,h){
   const periods=[42.46,85.23,171.71,400.54],radius=[5.9,9.4,15,26.3];
   const xs=radius.map((r,i)=>r*Math.cos(2*pi*t/periods[i]+[0,2.5,1.25,5.6][i]));
   let g=text(190,25,'模拟目镜 · 右为东　/　木卫一为金色')+rect(190-h*6,60,h*12,97,'#254448');
   g+=line(20,162,360,162)+dot(190,110,6,'#eebd80')+line(184,109,196,109,'#ad7650',2);
   for(const n of [-25,-15,-5,5,15,25])g+=line(190+n*6,159,190+n*6,168,white)+text(190+n*6,187,n);
   xs.forEach((x,i)=>{if(Math.abs(x)>=h)g+=dot(190+6*x,110,i?3:4,i?white:gold)});
   const x=Math.abs(xs[0])<h?null:num(xs[0]);
   return [g+text(190,222,'横坐标 · 木星半径 R',green),x===null?'木卫一进入遮光区。漏测不等于它的位置是零。':'木卫一横坐标 '+x+' R。读数为负时在木星西侧。',[x]];
  },
  prism(i,k){
   const n=[1.514,1.524][k],r=Math.asin(Math.sin(i*rad)/n),e=Math.asin(n*Math.sin(pi/3-r)),d=num(i+e/rad-60,3);
   const a=pi/6-r,c=k?blue:'#ff9d80',x=142,y=50+48*Math.sqrt(3);
   const u=x+96/(1-Math.tan(a)/Math.sqrt(3)),v=y+(u-x)*Math.tan(a);
   let g=text(190,24,'入射角 '+i+'°　·　顶角 60°')+'<path d="M190 50L102 202H278Z" fill="#26565c" stroke="#91d6ca" stroke-width="2"/>';
   g+=line(30,y-112*Math.tan(pi/6-i*rad),x,y,c,3)+line(x,y,u,v,c,3)+line(u,v,342,v+(342-u)*Math.tan(e-pi/6),c,3);
   g+=line(92,y-50/Math.sqrt(3),192,y+50/Math.sqrt(3),white,1,'5 4')+line(u-45,v+45/Math.sqrt(3),u+45,v-45/Math.sqrt(3),white,1,'5 4');
   return [g+text(190,230,'虚线为界面法线',green),'总偏向角 '+d+'°。在掉头位置两侧各留一笔。',[d]];
  },
  balance(r,k,noise){
   const v=num(2*6.6743e-11*10*.02*.1/(1e-6*(r/100)**2)*1e6*(k?-1:1)+31+3*noise,1);
   const y=29+r*1.4,dy=v*.065;
   let g=text(190,23,'俯视 · 横杆偏角已放大')+line(37,104,343,104,gray,1,'5 5');
   g+=dot(84,104+(k?-1:1)*y,18,gold)+dot(296,104+(k?1:-1)*y,18,gold);
   g+=line(84,104+dy,296,104-dy,green,4)+dot(84,104+dy,8,green)+dot(296,104-dy,8,green)+dot(190,104,5,white);
   g+=line(40,200,340,200);
   for(let n=-300;n<=300;n+=100)g+=line(190+.46*n,196,190+.46*n,205,white)+text(190+.46*n,224,n,white,13);
   g+=dot(190+.46*v,200,5,gold);
   return [g,'平衡读数 '+v+' μrad。含固定零偏和小幅读数噪声。',[v]];
  },
  fringe(d,w){
   const turns=2*d/w,I=num(50*(1+Math.cos(2*pi*turns)),1);
   let g=text(190,25,'连续扫描 · 中央参考点');
   g+=seq(340,i=>{const b=(1+Math.cos(2*pi*((i-170)/54-turns)))/2;return rect(20+i,44,1.2,139,'rgb('+[30+97*b,60+160*b,67+130*b].map(Math.round)+')')});
   g+=line(190,93,190,135,gold,2)+line(174,114,206,114,gold,2)+text(190,220,'光程增加 '+2*d+' nm　·　'+num(turns,3)+' 个周期');
   return [g,'中心相对亮度 '+I+'%。连续扫描经过 '+Math.floor(turns)+' 个完整周期。',[I,num(turns,3)]];
  },
  cloud(p,b){
   const s=b?1:-1,top=24*p/100;
   let g=text(190,23,'磁场垂直纸面'+fields[b]+'　·　中央为铅板')+rect(20,119,340,14,'#7b898c');
   g+=seq(134,i=>{
    const z=(i-67)/67*88,R=z<0?top*14:336;
    return dot(190+s*(R-Math.sqrt(R*R-z*z))+1.5*Math.sin(i*4.4),126+z,1.1+(i%4)*.36,i%5?white:green);
   });
   g+=text(b?79:296,70,'上段 '+num(top,1)+' cm',green)+text(b?79:296,185,'下段 24 cm',gold)+text(190,236,'曲率半径 · 不标运动方向',white,14);
   return [g,'上段半径为下段的 '+p+'%。把磁场反向，比较同一条轨迹的弯曲方向。',[24,num(top,1)]];
  },
  mass(V,s){
   const [a,b]=[20,22].map(m=>2000*Math.sqrt(2*m*1.66054e-27*V*1000/1.60218e-19)/.5);
   const f=x=>Math.exp(-.5*((x-a)/s)**2)+Math.exp(-.5*((x-b)/s)**2)/9;
   const X=x=>190+15*(x-(a+b)/2);
   let g=text(190,24,'探测器局部谱线 · 纵轴为相对强度')+line(25,184,355,184);
   g+=curve(t=>{const x=(a+b)/2+(t-.5)*22;return [X(x),184-131*f(x)]},green);
   for(let n=Math.ceil(((a+b)/2-10)/5)*5;n<=(a+b)/2+10;n+=5)g+=text(X(n),207,n);
   g+=text(190,233,'落点 / mm　·　视窗跟随双峰中心',gold,14);
   return [g,'理论中心间距 '+num(b-a)+' mm。记录本列出两种离子的理论落点，合成曲线未必有两个可见峰。',[num(a),num(b)]];
  },
  radio(day,k,noise,rand){
   const data=Array.from({length:101},(_,i)=>.8*Math.exp(-.5*((2*i-160+3.93*day)/14)**2)+.34*rand()/2**k);
   const peak=data.indexOf(Math.max(...data))*2-160;
   let g=text(190,24,'相对正午 / 分钟　·　向上为信号增强');
   g+=line(30,176,350,176)+curve((t,i)=>[30+320*t,159-95*data[i]],green,2,100);
   for(let x=-160;x<=40;x+=40)g+=text(30+(x+160)*1.6,207,x);
   g+=dot(30+1.6*(peak+160),159-95*Math.max(...data),5,gold);
   return [g,'最强采样点在正午'+(peak===0?'时刻':(peak<0?'前 ':'后 ')+Math.abs(peak)+' 分钟')+'。先记录，再用同一天的新一轮噪声复测。',[peak]];
  },
  strain(shift,noise,unused,rand){
   const wave=i=>Math.exp(-(((i-140)/36)**2))*Math.sin(2*pi*(.034*i+.0002*i*i));
   const a=[],b=[];
   for(let i=0;i<255;i++){a.push(wave(i)+noise*rand());b.push(wave(i-7)+noise*rand())}
   const A=a.slice(40,240),B=b.slice(40+shift,240+shift);
   const mean=x=>x.reduce((s,n)=>s+n,0)/x.length;
   const cov=(x,y)=>mean(x.map((v,i)=>v*y[i]))-mean(x)*mean(y);
   const r=num(cov(A,B)/Math.sqrt(cov(A,A)*cov(B,B)),3);
   let g=text(96,24,'甲站',gold)+text(267,24,'乙站 · 已平移',green);
   for(let i=0;i<5;i++)g+=line(30+80*i,44,30+80*i,194)+text(30+80*i,219,50*i);
   for(const [xs,c] of [[A,gold],[B,green]])g+=curve((t,i)=>[30+1.6*i,119-36*xs[i]],c,1.8,199);
   return [g+text(190,239,'时间 / ms',white,13),'波形相关系数 '+r+'。在同一份噪声记录上平移扫描，避免把换样本当成对齐。',[r]];
  }
 };
 const sliders=defs.map(([name,min,max,step,value])=>{
  const label=document.createElement('label'),s=document.createElement('input'),b=document.createElement('b');
  Object.assign(s,{type:'range',min,max,step,defaultValue:value,value});
  s.setAttribute('aria-label',name);label.append(name+'　',b,s);$('.inputs31').append(label);
  s.oninput=draw;return s;
 });
 let log=[],counter=0,row,storage=true;
 const valid=r=>Array.isArray(r)&&r.length===heads.length&&r.every((x,i)=>i<2?Number.isFinite(x)&&x>=defs[i][1]&&x<=defs[i][2]&&Math.abs((x-defs[i][1])/defs[i][3]-Math.round((x-defs[i][1])/defs[i][3]))<1e-6:Number.isFinite(x)||(id==='scope'&&x===null));
 try{
  const d=JSON.parse(localStorage.getItem(key));
  if(Array.isArray(d?.log)&&d.log.every(valid))log=d.log;
  if(Number.isSafeInteger(d?.counter)&&d.counter>=0)counter=d.counter;
  if(valid(d?.current))sliders.forEach((s,i)=>s.value=d.current[i]);
 }catch{storage=false}
 function save(){
  try{localStorage.setItem(key,JSON.stringify({counter,log,current:row}));storage=true}catch{storage=false}
  $('#count').textContent=log.length+' 笔 · '+(storage?'本机保存':'仅本页有效');
 }
 function draw(){
  const values=sliders.map((s,j)=>{
   const v=+s.value,t=unit(j,v);s.previousElementSibling.textContent=t;s.setAttribute('aria-valuetext',t);return v;
  });
  // Keep the same simulated acquisition while controls change. Two instruments resample after capture.
  let seed=7301+(['radio','balance'].includes(id)?counter*137:0);
  const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/2147483648-1};
  const [g,answer,data]=models[id](...values,rand(),rand);
  row=values.concat(data);
  $('.screen').innerHTML='<svg viewBox="0 0 380 248" role="img" aria-label="'+$('#demo h3').textContent+'">'+g+'</svg>';
  $('.answer31').textContent=answer;save();
 }
 function explain(){
  const last=log.at(-1),prev=f=>log.slice(0,-1).reverse().find(f);
  if(!last)return '采集后可切换设置，复位只恢复仪器参数。';
  const [a,b,c,d]=last;
  if(id==='scope'){
   if(c===null)return '漏测已保留。降低遮光半径或换一个时刻再试。';
   const r=prev(x=>x[2]>=5.85&&Math.abs(x[0]-a)>30);
   if(r&&c>=5.85)return '两个右侧极值候选相隔 '+num(Math.abs(a-r[0]))+' 小时。检查中间是否多绕了一圈。';
   return '记录两次接近 +5.9 R 的位置，中间找一次负极值。';
  }
  if(id==='prism'){
   return light.map((color,i)=>{
    const set=log.filter(r=>r[1]===i);if(!set.length)return color+'未测';
    const m=Math.min(...set.map(r=>r[2]));
    return color+'最低已测 '+m+'°，估计 n≈'+num(2*Math.sin((60+m)*rad/2),4);
   }).join('。')+'。先确认两侧的偏角都更大。';
  }
  if(id==='balance'){
   const r=prev(x=>x[0]===a&&x[1]!==b);if(!r)return '保持球距不变，换到另一侧再采一笔。';
   const angle=Math.abs(c-r[2])/2,G=angle*1e-12*(a/100)**2/.04;
   const M=9.81*6371000**2/G;
   return '半差 '+num(angle)+' μrad，零偏约 '+num((c+r[2])/2)+' μrad。由此估算地球质量约 '+num(M/1e24)+' × 10²⁴ kg。';
  }
  if(id==='fringe'){
   const r=prev(x=>x[1]===b&&x[0]!==a);if(!r)return '保持波长，移动镜面再读一次。';
   return '与上一笔同波长的不同位置相差 '+num(Math.abs(a-r[0])*2/b,3)+' 个周期。亮度相差 '+num(Math.abs(c-r[2]),1)+' 个百分点。';
  }
  if(id==='cloud')return '下段半径是上段的 '+num(c/d)+' 倍。若穿板损失动量，粒子由下向上。结合磁场方向与弯曲方向，电荷为正。';
  if(id==='mass')return '由落点平方之比得到质荷比之比 '+num((d/c)**2,3)+'。中心间距相当于 '+num((d-c)/b)+' 个标准差，间距太小时要警惕合峰。';
  if(id==='radio'){
   const r=prev(x=>x[0]!==a&&x[1]===b);if(!r)return '保持平均次数不变，再采另一天的读数。';
   return '按最近两个不同日期、相同平均次数的读数估计，每天提前 '+num((r[2]-c)/(a-r[0]))+' 分钟。负值表示推迟。';
  }
  const best=log.filter(x=>x[1]===b).reduce((x,y)=>x[2]>y[2]?x:y);
  return '同噪声幅度下，已测最高相关 '+best[2]+'，对应提前 '+best[0]+' ms。检查它左右两侧的读数。';
 }
 const labels=r=>r.map((v,i)=>i<2&&Array.isArray(defs[i][5])?unit(i,v):v===null?'漏测':v);
 function records(){
  const el=$('#records');
  el.innerHTML=log.length?'<table><thead><tr>'+heads.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+log.slice().reverse().map(r=>'<tr>'+labels(r).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'';
  el.scrollTop=0;$('#compare').textContent=explain();
  $('#undo').disabled=$('#export').disabled=!log.length;
 }
 $('#sample').onclick=()=>{log.push(row);counter++;draw();records()};
 $('#undo').onclick=()=>{log.pop();records();save()};
 $('#reset').onclick=()=>{sliders.forEach(s=>s.value=s.defaultValue);draw()};
 $('#export').onclick=()=>{
  const csv=[['模拟实验',...heads],...log.map(r=>[id,...labels(r)])].map(r=>r.join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='instrument-'+id+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
 };
 document.addEventListener('DOMContentLoaded',()=>{
  const tab=$('#reader-open');if(!tab||!window.IntersectionObserver)return;
  const b=document.createElement('button');b.className='eq-menu';b.textContent='☰ 目录';
  b.setAttribute('aria-controls','reader-index');b.onclick=()=>tab.click();$('.buttons40').append(b);
  new IntersectionObserver(([e])=>document.body.classList.toggle('eq-visible',e.isIntersecting)).observe($('#demo'));
 });
 draw();records();
})();
