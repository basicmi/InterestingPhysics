const get=id=>document.getElementById(id);
const slider=get('angle'), clock=get('clock'), play=get('play');
const svg=document.querySelector('svg');
const rad=a=>a*Math.PI/180;
function hd(a){
  const x=(1-Math.cos(rad(a)))/2;
  return x===0?.5:.5+1.5*x*Math.log(x)-x/4;
}
const X=a=>36+a*1.58,Y=r=>208-r*100;
const line=(x,y,u,v,c='#bacbc0')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}"/>`;
const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const curve=Array.from({length:181},(_,a)=>[X(a),Y(hd(a))]).join(' ');
svg.innerHTML=[0,.5,1].map(r=>text(17,Y(r)+4,r)+line(36,Y(r),321,Y(r))).join('')
 +[0,45,90,135,180].map(a=>text(X(a),244,a+'°')).join('')
 +`<polyline points="${curve}" stroke="#12665e" fill="none" stroke-width="2.4"/>
 <path id="reference" d="M36 108H321" stroke="#ae4f23" stroke-width="2" stroke-dasharray="5 3"/>
 <g id="moving"></g>`;
function render(){
 const a=Number(slider.value),h=hd(a),u=92+68*Math.cos(rad(a)),v=82-68*Math.sin(rad(a));
 get('moving').innerHTML=line(92,82,160,82,'#18564f')+line(92,82,u,v,'#a14c29')
 +circle(92,82,6,'#1c5a88')+circle(160,82,6,'#18564f')+circle(u,v,4,'#a14c29')
 +text(248,31,'星对夹角 '+a+'°')+text(248,55,'理论相关 '+h.toFixed(3))+text(248,79,'蓝点 · 地球')
 +line(X(a),108,X(a),231,'#809e93')+circle(X(a),Y(h),4,'#18564f');
 get('reference').style.display=clock.checked?'':'none';
 document.querySelector('output').value=a+'°';
 get('reading').textContent='引力波背景预言 '+h.toFixed(3)+'，'+(Math.abs(h)<.01?'相关接近零。':h>0?'平均倾向同向变化。':'平均倾向反向变化。')+(clock.checked?'单一共同钟差的相关始终为 +1。':'');
}
let timer;
function stop(){clearInterval(timer);timer=null;play.textContent='播放扫描'}
play.onclick=()=>{
 if(timer){stop();return}
 if(+slider.value===180)slider.value=0;
 play.textContent='暂停';
 timer=setInterval(()=>{slider.value=+slider.value+1;render();if(+slider.value===180)stop()},65);
};
get('step').onclick=()=>{stop();slider.value=+slider.value===180?0:Math.min(180,+slider.value+15);render()};
get('reset').onclick=()=>{stop();slider.value=0;clock.checked=false;render()};
slider.oninput=()=>{stop();render()};
clock.onchange=render;
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
const links=[...document.querySelectorAll('nav a')];
function mark(){
 const current=links.filter(a=>get(a.hash.slice(1)).getBoundingClientRect().top<=115).pop();
 links.forEach(a=>a.classList.toggle('active',a===current));
}
window.addEventListener('scroll',mark,{passive:true});
mark();render();
