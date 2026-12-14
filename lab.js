(() => {
 const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),c=canvas.getContext('2d');
 const key=document.body.dataset.lab,run=$('run'),start=run.textContent,readout=$('readout');
 const sliders=[...document.querySelectorAll('.tools input')],presets=[...document.querySelectorAll('.presets button')];
 const pi=Math.PI,rad=pi/180,{sin,cos,hypot,sqrt}=Math;
 const mint='#7ee2ca',gold='#f5c377',chalk='#fff9e9',pale='#9cbfba',grid='#254548';
 const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
 let active=false,frame,last=0,mode=0,drag=null,acc=0;
 const v=id=>+$(id).value;
 const set=(id,n)=>{$(id).value=n};
 function outputs(){
   sliders.forEach(el=>el.previousElementSibling.textContent=el.value+el.dataset.unit);
   presets.forEach((el,i)=>el.setAttribute('aria-pressed',i===mode));
 }
 function path(points,color,width=1,dash=[]){
   c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
   c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.stroke();c.setLineDash([]);
 }
 function dot(x,y,r,color){
   c.beginPath();c.arc(x,y,r,0,2*pi);c.fillStyle=color;c.fill();
 }
 function text(x,y,msg,color=chalk,size=15){
   c.fillStyle=color;c.font=size+'px system-ui';c.textAlign='center';c.fillText(msg,x,y);
 }
 function arrow(x,y,dx,dy,color,w=1.4){
   const a=Math.atan2(dy,dx),h=Math.min(8,hypot(dx,dy)*.36);
   path([[x,y],[x+dx,y+dy]],color,w);
   path([[x+dx-h*cos(a-.55),y+dy-h*sin(a-.55)],[x+dx,y+dy],[x+dx-h*cos(a+.55),y+dy-h*sin(a+.55)]],color,w);
 }
 function base(){
   c.setTransform(2,0,0,2,0,0);c.fillStyle='#112d30';c.fillRect(0,0,480,320);
   for(let x=0;x<480;x+=40)path([[x,0],[x,320]],grid,.6);
   for(let y=0;y<320;y+=40)path([[0,y],[480,y]],grid,.6);
 }
 // Two in-plane dipoles, arbitrary field units.
 let probe=[240,160],rotation=0;
 function magnets(){
   return [[240-v('gap')/2,160,0,1],[240+v('gap')/2,160,rotation*rad,v('power')/100]];
 }
 function field(x,y){
   let bx=0,by=0;
   for(const [u,w,a,m] of magnets()){
     if(!m)continue;
     const dx=x-u,dy=y-w,r=hypot(dx,dy);
     if(r<47)return null;
     const k=m*.5*(110/r)**3,projection=3*(cos(a)*dx+sin(a)*dy)/(r*r);
     bx+=k*(dx*projection-cos(a));by+=k*(dy*projection-sin(a));
   }
   return [bx,by];
 }
 function drawMagnet(){
   for(let x=12;x<480;x+=24)for(let y=16;y<320;y+=24){
     const b=field(x,y);if(!b)continue;
     const n=hypot(...b);if(n<1e-7)continue;
     const scale=(5+14*n/(1+n))/n;
     arrow(x-b[0]*scale/2,y-b[1]*scale/2,b[0]*scale,b[1]*scale,n>.6?mint:'#79a9a3');
   }
   for(const [x,y,a,m] of magnets()){
     if(!m)continue;
     c.save();c.translate(x,y);c.rotate(a);
     c.fillStyle='#367bb0';c.fillRect(-39,-14,39,28);
     c.fillStyle='#c6503d';c.fillRect(0,-14,39,28);
     text(-20,6,'S');text(20,6,'N');c.restore();
   }
   const [x,y]=probe,b=field(x,y),n=b?hypot(...b):0;
   dot(x,y,21,chalk);dot(x,y,19,'#193d3c');
   if(b&&n>1e-7)arrow(x-13*b[0]/n,y-13*b[1]/n,26*b[0]/n,26*b[1]/n,'#ff846c',3);
   else text(x,y+5,b?'0':'—');
   readout.textContent=!b?'探针移入磁体附近的模型盲区，请挪远一点。':n<1e-7?'合磁场为零，指南针没有优先方向。':`探针场强 ${n.toFixed(3)} · 方向 ${((Math.atan2(-b[1],b[0])/rad+360)%360).toFixed(1)}°（从右向逆时针量起）。`;
 }
 // Sample the far-field distribution by inverse CDF.
 let counts,cdf,curve,total,screen,ctx;
 function resetSlits(){
   $("mark").disabled=mode===2;
   counts=Array(400).fill(0);total=0;cdf=[];curve=[];
   screen=document.createElement('canvas');screen.width=800;screen.height=240;ctx=screen.getContext('2d');
   const visibility=mode===2?0:sqrt(1-(v('mark')/100)**2);
   let sum=0;
   for(let i=0;i<400;i++){
     const x=(i-199.5)/10,s=x/hypot(2000,x),p=pi*s*1000/v('wave'),u=p*v('width');
     const intensity=(sin(u)/u)**2*(1+visibility*cos(2*p*v('spacing')));
     curve.push(intensity);sum+=intensity;cdf.push(sum);
   }
   cdf=cdf.map(n=>n/sum);
 }
 function emit(n){
   ctx.fillStyle='hsl('+clamp((680-v('wave'))*.93,0,260)+' 88% 72%)';
   for(let j=0;j<n;j++){
     const r=Math.random();let l=0,h=399;
     while(l<h){const m=(l+h)>>1;if(cdf[m]<r)l=m+1;else h=m}
     counts[l]++;total++;ctx.fillRect(l*2,Math.random()*237,2.8,2.8);
   }
 }
 function drawSlits(){
   c.drawImage(screen,40,30,400,120);
   text(240,20,total.toLocaleString()+' 个光子 · 模拟屏幕');
   const sum=curve.reduce((a,b)=>a+b,0),norm=total?total/sum:1;
   const scale=100/Math.max(...counts,...curve.map(x=>x*norm));
   c.fillStyle='#559c93';counts.forEach((n,i)=>c.fillRect(40+i,280-n*scale,1,n*scale));
   path(curve.map((n,i)=>[40+i,280-n*norm*scale]),gold,1.8);
   for(let i=-20;i<=20;i+=10)text(240+i*10,305,i+'',pale);
   text(458,305,'mm',pale,12);
   readout.textContent=(mode===2?'单缝衍射':v('mark')===100?'两路可区分，干涉项为零':`近轴条纹间距 ${(2*v('wave')/v('spacing')).toFixed(2)} mm`)+` · 单缝中央包络宽约 ${(4*v('wave')/v('width')).toFixed(2)} mm。`;
 }
 // Velocity Verlet in normalized units, launch at (1,0).
 let orbit,trail,time,ended,mu,scale,energy;
 function resetOrbit(){
   mu=v('mass')/100;const speed=sqrt(mu)*v('speed')/100,a=v('tilt')*rad;
   orbit=[1,0,speed*sin(a),-speed*cos(a)];energy=speed*speed/2-mu;
   scale=93;time=0;trail=[[1,0]];ended='';acc=0;
 }
 function orbitStep(dt){
   const h=.001;
   acc+=dt;
   while(acc>=h&&!ended){
     let [x,y,u,w]=orbit;
     const k=mu*h/2/hypot(x,y)**3;
     u-=k*x;w-=k*y;x+=u*h;y+=w*h;
     const r=hypot(x,y),j=mu*h/2/r**3;
     orbit=[x,y,u-j*x,w-j*y];time+=h;acc-=h;
     scale=Math.min(scale,138/r);
     if(Math.round(time*1000)%8===0)trail.push([x,y]);
     if(trail.length>5000)trail.shift();
     if(r<=.12)ended='触及中心边界';
     if(r>=30)ended='达到显示距离上限';
     if(ended)pause();
   }
 }
 function drawOrbit(){
   const [x,y,u,w]=orbit,r=hypot(x,y);
   c.save();c.translate(240,160);
   c.beginPath();c.arc(0,0,scale,0,pi*2);c.setLineDash([4,5]);c.strokeStyle=pale;c.stroke();c.setLineDash([]);
   path(trail.map(([a,b])=>[scale*a,scale*b]),mint,2);
   dot(0,0,Math.max(3,.12*scale),gold);dot(x*scale,y*scale,6,chalk);
   const factor=65/sqrt(mu);
   arrow(x*scale,y*scale,u*factor,w*factor,gold,2.6);
   c.restore();
   text(70,24,'t = '+time.toFixed(2),pale);
   text(396,300,'距离 '+r.toFixed(2));
   readout.textContent=`${ended|| (energy<0?'引力束缚':'可逃逸能量')} · 初始比能量 ${energy.toFixed(4)} · 当前速度 ${hypot(u,w).toFixed(3)}。正角向外，负角向内。`;
 }
 // State = absolute angles from downward vertical, then angular velocities.
 let pair,tracks,cross,initialEnergy;
 function derivative([a,b,u,w]){
   const d=a-b,k=cos(d),s=sin(d);
   const f=-2*9.81*sin(a)-w*w*s,g=-9.81*sin(b)+u*u*s;
   return [u,w,(f-k*g)/(2-k*k),(2*g-k*f)/(2-k*k)];
 }
 function rk(y,h){
   const add=(k,t)=>y.map((v,i)=>v+t*k[i]);
   const a=derivative(y),b=derivative(add(a,h/2)),d=derivative(add(b,h/2)),e=derivative(add(d,h));
   return y.map((v,i)=>v+h*(a[i]+2*b[i]+2*d[i]+e[i])/6);
 }
 const E=([a,b,u,w])=>u*u+w*w/2+u*w*cos(a-b)-9.81*(2*cos(a)+cos(b));
 function points([a,b]){
   const x=240+66*sin(a),y=160+66*cos(a);
   return [[240,160],[x,y],[x+66*sin(b),y+66*cos(b)]];
 }
 function separation(){
   const [[x,y],[a,b]]=pair.map(s=>points(s)[2]);return hypot(x-a,y-b)/66;
 }
 function resetSwing(){
   pair=[0,v('delta')].map(d=>[(v('first')+d)*rad,v('second')*rad,0,0]);
   initialEnergy=E(pair[0]);time=0;tracks=[[],[]];cross=null;acc=0;
 }
 function swingStep(dt){
   acc+=dt;const h=1/240;
   while(acc>=h-1e-12){
     pair=pair.map(s=>rk(s,h));time+=h;acc-=h;
     if(Math.round(time*240)%4===0)pair.forEach((s,i)=>{
       tracks[i].push(points(s)[2]);if(tracks[i].length>240)tracks[i].shift();
     });
     if(cross===null&&separation()>.5)cross=time;
   }
 }
 function drawSwing(){
   for(const i of [1,0]){
     const color=i?gold:mint,pts=points(pair[i]);
     path(tracks[i],color+'85',1.4);path(pts,color,i?5:3,i?[5,3]:[]);
     for(const p of pts.slice(1))dot(...p,i?9:6,color);
   }
   dot(240,160,4,chalk);
   text(59,24,time.toFixed(2)+' 秒');text(397,24,'间距 '+separation().toFixed(3)+' m');
   text(240,311,'原摆能量漂移 '+Math.abs(E(pair[0])-initialEnergy).toExponential(1)+' J',pale,14);
   readout.textContent=cross===null?'下端间距还未超过 0.5 米。试试让两摆多走几秒。':`首次相距超过 0.5 米的时刻为 ${cross.toFixed(2)} 秒。轨迹显示最近 4 秒。`;
 }
 // The four experiments below share a seekable playhead. The scale-factor
 // experiment advances in cosmic time, not equal increments of scale factor.
 let cursor,scaleOnCanvas,cosmicTable=[],cosmicKey='';
 function clock(x,y,t,label,color){
   c.beginPath();c.arc(x,y,48,0,pi*2);c.fillStyle='#17373a';c.fill();c.strokeStyle=color;c.lineWidth=2;c.stroke();
   for(let j=0;j<12;j++)dot(x+41*sin(j*pi/6),y-41*cos(j*pi/6),1.8,pale);
   const a=t*2*pi;
   path([[x,y],[x+33*sin(a),y-33*cos(a)]],color,3);
   dot(x,y,4,color);text(x,y+73,label+' '+t.toFixed(2)+' 年',color,17);
 }
 function drawRelativity(){
   const d=v('distance'),b=v('beta')/100,t=2*d*cursor/b,tau=t*sqrt(1-b*b);
   const x=50+380*(1-Math.abs(1-2*cursor));
   path([[50,82],[430,82]],pale,2,[4,4]);
   dot(50,82,15,'#458ec5');dot(430,82,10,gold);
   text(50,116,'地球');text(427,116,'折返点');
   text(240,27,'单程 '+d+' 光年 · '+(cursor>=1?'重逢':cursor===.5?'折返':cursor<.5?'去程':'返程'));
   c.save();c.translate(x,57);c.scale(cursor<=.5?1:-1,1);
   c.fillStyle=mint;c.beginPath();c.moveTo(17,0);c.lineTo(-12,-9);c.lineTo(-6,0);c.lineTo(-12,9);c.fill();c.restore();
   path([[x,69],[x,92]],mint,2);
   clock(122,203,t,'地球钟',gold);clock(358,203,tau,'飞船钟',mint);
   text(240,307,'指针每转一圈为一年',pale,14);
   readout.textContent=`两钟相差 ${(t-tau).toFixed(2)} 年。抵达终点再返回，地球经过 ${(2*d/b).toFixed(2)} 年，飞船经过 ${(2*d/b*sqrt(1-b*b)).toFixed(2)} 年。`;
 }
 function drawHeat(){
   const n=[1.4,1,1.2][mode],r=1-(1-v('volume')/100)*cursor,T0=v('temp'),T=T0*r**(1-n);
   const work=n===1?-8.314*T0*Math.log(r):8.314*(T-T0)/(n-1);
   const delta=2.5*8.314*(T-T0),p=r**(-n),wall=35+400*r;
   text(240,28,`温度 ${T.toFixed(1)} K　 压力 ${p.toFixed(2)} 倍`,chalk,18);
   c.fillStyle='rgba(244,156,68,'+(.04+.22*cursor*(n-1)/.4)+')';c.fillRect(35,54,400*r,125);
   path([[444,54],[35,54],[35,179],[444,179]],pale,4);
   path([[wall,116],[461,116]],pale,9);path([[wall,56],[wall,177]],chalk,11);
   const bounce=x=>1-Math.abs((x%2)-1);
   for(let i=1;i<=65;i++){
     const f=cursor*8*sqrt(T/T0);
     dot(42+(400*r-22)*bounce(i*.618+f*(1+.3*sin(i))),61+110*bounce(i*.371+f*(1+.42*cos(i))),3.1,n===1?mint:gold);
   }
   const factor=246/4500;
   for(const [j,label,val,color] of [[0,'外界做功',work,chalk],[1,'内能增加',delta,gold],[2,'向外放热',work-delta,mint]]){
     const y=205+j*38;
     text(58,y+5,label,color);path([[110,y],[110+Math.max(0,val)*factor,y]],color,10);
     text(412,y+5,Math.round(val)+' J',color);
   }
   readout.textContent=`体积剩余 ${(100*r).toFixed(1)}% · 气温升高 ${(T-T0).toFixed(1)} K。外界做功 = 内能增加 + 向外放热（各项独立取整）。`;
 }
 function drawLens(){
   const u=v('phase'),f=v('focus'),h=v('height'),image=u===f?null:f*u/(u-f);
   const k=Math.min(193/Math.max(u,f),110/h,212/f,210/Math.min(Math.abs(image||1),42),120/Math.min(Math.abs((image||1)*h/u),20));
   scaleOnCanvas=k;
   const at=(x,y)=>[240+k*x,155-k*y];
   path([[12,155],[468,155]],pale);
   c.beginPath();c.ellipse(240,155,9,128,0,0,2*pi);c.fillStyle='#76cbd251';c.fill();c.strokeStyle=mint;c.stroke();
   for(const x of [-f,f]){dot(...at(x,0),3,chalk);text(at(x,0)[0],176,'F')}
   arrow(...at(-u,0),0,-k*h,gold,3);
   const far=238/k;
   c.save();c.beginPath();c.rect(0,18,480,265);c.clip();
   for(const [y,slope,color] of [[h,-h/f,gold],[0,-h/u,chalk]]){
     path([at(-u,h),at(0,y),at(far,y+slope*far)],color,1.8);
     if(image<0)path([at(0,y),at(image,y+slope*image)],color,1.6,[5,5]);
   }
   let desc='出射光平行，像在无穷远。';
   if(image!==null){
     const m=-image/u,inside=Math.abs(image*k)<225&&Math.abs(m*h*k)<125;
     if(inside)arrow(...at(image,0),0,-m*h*k,mint,3);
     desc=`${m>0?'正立虚像':'倒立实像'} · 像距 ${image.toFixed(1)} cm · 像高为物高的 ${Math.abs(m).toFixed(2)} 倍。${inside?'':'像超出当前视窗。'}`;
   }
   c.restore();
   text(240,304,`物距 ${u} cm　焦距 ${f} cm　${image===null?'平行出射':image>0?'实像':'虚像'}`,mint,17);
   readout.textContent=desc;
 }
 function fractions(){
   const m=v('matter')/100,r=v('radiation')/100;
   return [m,r,Math.max(0,1-m-r)];
 }
 function cosmos(){
   const [m,r,L]=fractions(),sig=[m,r].join('/');
   if(cosmicKey!==sig){
     cosmicKey=sig;cosmicTable=[0];
     for(let i=1;i<=1900;i++){
       const a=.1+(i-.5)/1000;
       cosmicTable.push(cosmicTable[i-1]+.01396846*a/sqrt(r+m*a+L*a**4));
     }
   }
 }
 function elapsed(a){
   const n=clamp((a-.1)*1000,0,1900),i=Math.floor(n);
   return cosmicTable[i]+(n-i)*((cosmicTable[i+1]??cosmicTable[i])-cosmicTable[i]);
 }
 function drawCosmos(){
   const [m,r,L]=fractions(),a=cursor,t=elapsed(a);
   const accel=L-m/(2*a**3)-r/a**4,H=70*sqrt(r/a**4+m/a**3+L);
   const x=t=>50+394*t/cosmicTable[1900],y=a=>283-64*a;
   for(let j=0;j<3;j++)for(let i=0;i<5;i++)dot(240+(i-2)*47*a,86+(j-1)*24*a,3,i===2&&j===1?gold:mint);
   text(240,25,`a = ${a.toFixed(2)}  ·  ${Math.abs(accel)<1e-8?'加速度为零':accel>0?'加速膨胀':'减速膨胀'}`,gold,18);
   path([[50,150],[50,283],[446,283]],pale);
   path([[50,y(1)],[445,y(1)]],pale,1,[5,5]);text(25,y(1)+5,'1');text(25,160,'2');
   path(cosmicTable.map((t,i)=>[x(t),y(.1+i/1000)]),mint,2);
   dot(x(t),y(a),6,gold);
   text(245,306,`经过 ${t.toFixed(2)} / ${cosmicTable[1900].toFixed(2)} 十亿年`,chalk);
   readout.textContent=`今日宇宙学常数占比 ${Math.round(100*L)}% · 所选时刻 H = ${H.toFixed(1)} km/s/Mpc。曲线纵轴为尺度因子，虚线标记今天。`;
 }
 function timeline(draw,settings,step){
   const lens=key==='lens',space=key==='cosmos',min=+sliders[0].min,max=+sliders[0].max;
   return {draw,settings,step:0,init(){
     if(space)cosmos();
     cursor=lens||space?v('phase'):v('phase')/100;
     ended=lens?cursor<=min:space?cursor>=max:cursor>=1;
   },advance(dt){
     if(ended){cursor=lens?max:space?min:0;ended=false}
     if(space){
       const target=elapsed(cursor)+dt*cosmicTable[1900]/12;
       let lo=.1,hi=2;
       for(let j=0;j<24;j++){const mid=(lo+hi)/2;if(elapsed(mid)<target)lo=mid;else hi=mid}
       cursor=dt===0?Math.min(2,cursor+step):target>=cosmicTable[1900]?2:hi;
     }else if(lens)cursor=Math.max(min,cursor-(dt?dt*3:step));
     else cursor=Math.min(1,cursor+(dt?dt/12:step));
     set('phase',lens||space?cursor:100*cursor);
     if(lens||space)mode=-1;
     ended=lens?cursor<=min:space?cursor>=max:cursor>=1;
     if(ended)pause();
   }};
 }
 const labs={
  relativity:timeline(drawRelativity,[[0,80,4],[0,99,4],[0,10,4]],.05),
  heat:timeline(drawHeat,[[0,50,300],[0,50,300],[0,50,300]],.05),
  lens:timeline(drawLens,[[24,10,2],[6,10,2],[10,10,2]],1),
  cosmos:timeline(drawCosmos,[[.1,30,0],[.1,100,0],[.1,0,100]],.05),
  magnet:{init:()=>{rotation=v('angle')},draw:drawMagnet,advance:dt=>{
   rotation=(rotation+dt*30)%360;set('angle',Math.round(rotation/5)*5);mode=-1;
  },step:5/30,settings:[[220,180,100],[220,0,100],[220,0,0]]},
  slits:{init:resetSlits,draw:drawSlits,advance:dt=>{acc+=dt*800;const n=Math.floor(acc);emit(n);acc-=n},step:1/800,settings:[[550,220,50,0],[550,220,50,100],[550,220,50,0]]},
  orbit:{init:resetOrbit,draw:drawOrbit,advance:orbitStep,step:.05,settings:[[100,0,100],[120,0,100],[150,0,100]]},
  pendulum:{init:resetSwing,draw:drawSwing,advance:swingStep,step:.05,settings:[[120,-30,.1],[20,10,.1],[120,-30,0]]}
 };
 const lab=labs[key];
 function render(){base();lab.draw();outputs()}
 function pause(){active=false;cancelAnimationFrame(frame);run.textContent=start}
 function tick(t){
   if(!active)return;
   const delta=Math.min(.05,(t-last)/1000)*v('rate');last=t;
   lab.advance(delta);render();
   if(active)frame=requestAnimationFrame(tick);
 }
 function refresh(){
   pause();acc=0;lab.init();render();
 }
 function preset(i){
   mode=i;probe=[240,160];

   sliders.forEach((s,j)=>s.value=lab.settings[i][j]);refresh();
 }
 run.onclick=()=>{
   if(active){pause();return}
   if(ended&&!$('phase'))refresh();
   active=true;last=performance.now();run.textContent='暂停';frame=requestAnimationFrame(tick);
 };
 $('step').onclick=()=>{pause();if(ended&&!$('phase'))refresh();lab.advance(lab.step);render()};
 $('reset').onclick=()=>{set('rate',1);preset(0)};
 presets.forEach((b,i)=>b.onclick=()=>{if(key==='heat'){mode=i;refresh()}else preset(i)});
 sliders.forEach(s=>s.oninput=()=>{
   if(key==='cosmos'){
     if(v('matter')+v('radiation')>100)set(s.id==='matter'?'radiation':'matter',100-v(s.id));
     if(s.id!=='phase')mode=-1;
   }else if(key==='heat'||s.id==='phase'){
     if(key==='lens')mode=-1;
   }else if(key==='slits'){
     if(s.id==='mark')mode=v('mark')===100?1:0;
   }else mode=-1;
   refresh();
 });
 function coords(e){
   const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*480/r.width,(e.clientY-r.top)*320/r.height];
 }
 function move(e){
   if(drag===null)return;
   if(key==='lens'){set('phase',(240-coords(e)[0])/drag.scale);mode=-1;refresh();return}
   const [x,y]=coords(e);
   if(key==='magnet'){
     if(drag==='probe')probe=[clamp(x,21,459),clamp(y,21,299)];
     else {set('gap',2*Math.abs(x-240));mode=-1}
   }
   if(key==='orbit'){
     set('speed',100*hypot(x-333,y-160)/65);
     set('tilt',Math.atan2(x-333,160-y)/rad);mode=-1;resetOrbit();
   }
   if(key==='pendulum'){
     const [a,b]=points(pair[0])[drag];
     set(drag?'second':'first',Math.atan2(x-a,y-b)/rad);mode=-1;resetSwing();
   }
   render();
 }
 canvas.onpointerdown=e=>{
   if(['slits','heat','relativity','cosmos'].includes(key)||!e.isPrimary)return;
   pause();canvas.setPointerCapture(e.pointerId);
   const [x,y]=coords(e),dist=([a,b])=>hypot(a-x,b-y);
   if(key==='magnet')drag=magnets().some(m=>m[3]&&dist(m)<43)?'magnet':'probe';
   if(key==='lens')drag={scale:scaleOnCanvas};
   if(key==='orbit')drag='launch';
   if(key==='pendulum'){
     const pts=points(pair[0]);
     drag=dist(pts[1])<dist(pts[2])?0:1;
     set('first',Math.atan2(sin(pair[0][0]),cos(pair[0][0]))/rad);set('second',Math.atan2(sin(pair[0][1]),cos(pair[0][1]))/rad);
     resetSwing();
   }
   move(e);
 };
 canvas.onpointermove=move;
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>drag=null;
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 preset(0);
})();
