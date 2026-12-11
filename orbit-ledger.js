(() => {
  const panel = document.querySelector('[data-orbit]');
  const form = panel.querySelector('form');
  const svg = panel.querySelector('svg');
  const status = panel.querySelector('[role=status]');
  const num = key => parseFloat(form.elements[key].value);
  const option = key => form.elements[key].selectedIndex;
  const tau = 2*Math.PI;
  const label = (x,y,msg,anchor='middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}">${msg}</text>`;
  const path = (pts,dashed=false) => `<polyline points="${pts.map(p=>p.join(',')).join(' ')}" stroke="${dashed?'#a65432':'#20695c'}" stroke-dasharray="${dashed?'5 3':'none'}" stroke-width="2" fill="none"/>`;
  const dot = (x,y) => `<circle cx="${x}" cy="${y}" r="4" fill="#8c452c"/>`;
  function chart(fn,end,lo,hi,mark,unit,horizontal,reference) {
    const X=t=>50+280*t/end, Y=y=>164-127*(y-lo)/(hi-lo);
    const points=Array.from({length:241},(_,i)=>[X(end*i/240),Y(fn(end*i/240))]);
    svg.innerHTML=label(10,18,unit,'start')+[lo,(lo+hi)/2,hi].map(y=>label(45,Y(y)+4,y,'end')+`<path d="M50 ${Y(y)}h280" stroke="#adbeb3"/>`).join('')+
      (reference===undefined?'':path([[50,Y(reference)],[330,Y(reference)]],true))+path(points)+dot(X(mark),Y(fn(mark)))+
      label(50,184,0)+label(330,184,end)+label(190,202,horizontal);
  }
  function mars(){
    const e=.0934;
    function angles(f){
      const M=tau*f; let E=M;
      for(let i=0;i<6;i++) E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
      return [Math.atan2(Math.sqrt(1-e*e)*Math.sin(E),Math.cos(E)-e),M+2*e*Math.sin(M),1-e*Math.cos(E)];
    }
    const f=num('day')/100;
    const delta=t=>{const [a,b]=angles(t);return Math.atan2(Math.sin(a-b),Math.cos(a-b))*21600/tau;};
    if(option('view'))chart(t=>delta(t/100),100,-48,48,100*f,'精确方向 − 近似方向 / 角分','经过一周的比例 / %',0);
    else {
      const point=(angle,r)=>[177+85*r*Math.cos(angle),103-85*r*Math.sin(angle)];
      const [a,b,r]=angles(f);
      svg.innerHTML=path(Array.from({length:121},(_,i)=>{const [v,,d]=angles(i/120);return point(v,d)}))+path([[177,103],point(a,r)])+path([[177,103],point(b,r*1.16)],true)+dot(...point(a,r))+label(177,118,'太阳')+label(179,202,'日心视角 · 比较两条方向线');
    }
    status.textContent=`已过 ${num('day')}% 周期 · 方向差 ${delta(f).toFixed(1)} 角分。`;
  }
  function clock(){
    const rate=[1,-1,0][option('motion')]*.02*499, t=num('epoch');
    const diff=i=>num('clock')+rate*i;
    chart(diff,20,-300,300,t,'到达时刻 − 预报 / 秒','木卫食序号');
    status.textContent=`第 ${t} 次：差值 ${diff(t).toFixed(1)} 秒；相邻记录的差值改变 ${rate.toFixed(2)} 秒。`;
  }
  function balance(){
    const eq=option('side')?-1:1,t=num('time'),w=tau/8;
    const angle=m=>eq*(1-2*Math.exp(-m/12)*(Math.cos(w*m)+Math.sin(w*m)/(12*w)));
    chart(angle,48,-3,3,t,'横杆偏角 / 毫弧度','换边后时间 / 分钟',eq);
    status.textContent=`第 ${t} 分钟：偏角 ${angle(t).toFixed(2)} mrad；新平衡角 ${eq.toFixed(2)} mrad。`;
  }
  function mercury(){
    const rate=[575,43,0][option('terms')],t=num('years');
    chart(y=>rate*y/100,200,0,1200,t,'累积剩余进动 / 角秒','经过的年数');
    status.textContent=`每世纪剩余 ${rate} 角秒；${t} 年累积 ${rate*t/100} 角秒。`;
  }
  const render={mars,'light-clock':clock,'earth-mass':balance,mercury}[panel.dataset.orbit];
  form.onchange=render;
  form.onreset=e=>{e.preventDefault();for(const s of form.querySelectorAll('select'))s.selectedIndex=0;render();};
  render();
})();
