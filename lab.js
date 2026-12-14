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
 const labs={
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
   if(ended)refresh();
   active=true;last=performance.now();run.textContent='暂停';frame=requestAnimationFrame(tick);
 };
 $('step').onclick=()=>{pause();if(ended)refresh();lab.advance(lab.step);render()};
 $('reset').onclick=()=>{set('rate',1);preset(0)};
 presets.forEach((b,i)=>b.onclick=()=>preset(i));
 sliders.forEach(s=>s.oninput=()=>{
   if(key==='slits'){
     if(s.id==='mark')mode=v('mark')===100?1:0;
   }else mode=-1;
   refresh();
 });
 function coords(e){
   const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*480/r.width,(e.clientY-r.top)*320/r.height];
 }
 function move(e){
   if(drag===null)return;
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
   if(key==='slits'||!e.isPrimary)return;
   pause();canvas.setPointerCapture(e.pointerId);
   const [x,y]=coords(e),dist=([a,b])=>hypot(a-x,b-y);
   if(key==='magnet')drag=magnets().some(m=>m[3]&&dist(m)<43)?'magnet':'probe';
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
