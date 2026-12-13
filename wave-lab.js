(() => {
  const panel = document.querySelector('[data-wave]');
  const svg = panel.querySelector('svg');
  const form = panel.querySelector('form');
  const reading = panel.querySelector('[role=status]');
  const teal = '#216b64', orange = '#a04a24', ink = '#345452';
  const rad = Math.PI / 180;
  const checked = key => form.elements[key].checked;
  function value(key, unit, precision = 0) {
    const n = form.elements[key].valueAsNumber;
    panel.querySelector(`[data-read="${key}"]`).textContent = n.toFixed(precision) + unit;
    return n;
  }
  const label = (x,y,text,anchor='middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
  const line = (x,y,u,v,color=ink,dash='none') => `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${color}" stroke-width="1.6" stroke-dasharray="${dash}"/>`;
  const dot = (x,y,r=4,color=orange) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  function graph(left,top,maxX,maxY,axis,fn,reference) {
    const x = n => left + (336-left)*n/maxX;
    const y = a => 174 - (174-top)*a/maxY;
    function curve(f,color,dash) {
      const points = Array.from({length:401},(_,i)=>{
        const t = maxX*i/400;
        return [x(t),y(f(t))].join(',');
      });
      return `<polyline points="${points.join(' ')}" stroke="${color}" stroke-width="2" stroke-dasharray="${dash}" fill="none"/>`;
    }
    let drawing = line(left,top,left,174)+line(left,174,336,174)+label(left-5,top+4,maxY,'end')+
      label((left+336)/2,211,axis);
    for(const v of [0,maxX/2,maxX])drawing+=label(x(v),191,v);
    if(reference)drawing+=curve(reference,orange,'4 4');
    drawing+=curve(fn,teal,'none');
    const probe = v => line(x(v),top,x(v),174,orange,'3 3')+dot(x(v),y(fn(v)));
    return {x,y,drawing,probe};
  }
  function radio() {
    const d=value('position',' m',2), frequency=value('frequency',' MHz');
    const spacing=150/frequency;
    const amplitude=x=>Math.abs(Math.sin(Math.PI*x/spacing));
    const chart=graph(36,85,4,1,'离反射板的距离 / m',amplitude);
    const pos=chart.x(d);
    let scene=label(12,19,'反射板', 'start')+label(180,19,'移动接收环')+label(344,19,'发射端','end')+
      line(36,27,36,63)+line(336,27,336,63)+line(36,45,336,45,ink,'2 4')+
      `<circle cx="${pos}" cy="45" r="10" fill="#f5f4e8" stroke="${orange}" stroke-width="3"/>`+
      label(44,76,'相对振幅','start')+chart.drawing;
    if(checked('mark')){
      for(let i=0;i*spacing<=4;i++)scene+=dot(chart.x(i*spacing),174,3,ink);
    }
    svg.innerHTML=scene+chart.probe(d);
    reading.textContent=`振幅 ${amplitude(d).toFixed(3)}，${amplitude(d)<.15?'低于可见门槛':'可见信号'}。`+
      (checked('mark')?`相邻节点相距 ${spacing.toFixed(3)} m，波长 ${(2*spacing).toFixed(3)} m。`:'');
  }
  function ether() {
    const a=value('angle','°');
    const shift=angle=>.4*Math.sin(angle*rad)**2;
    const chart=graph(154,53,180,.4,'转角 / °',shift);
    let arms='';
    for(const v of [a,a+90]){
      const x=62+46*Math.cos(v*rad),y=109-46*Math.sin(v*rad);
      arms+=line(62,109,x,y,teal)+dot(x,y,4,ink);
    }
    const show=checked('bound');
    svg.innerHTML=label(8,20,'假定风向 →','start')+label(241,21,'预期位移 / 条纹')+
      line(9,109,115,109,ink,'3 4')+arms+dot(62,109)+label(62,181,'正交双臂')+
      chart.drawing+chart.probe(a)+(show?line(154,chart.y(.02),336,chart.y(.02),orange,'4 3'):'');
    reading.textContent=`相对 0°，模型预期移动 ${shift(a).toFixed(3)} 条纹。`+
      (show?'1887 年论文给出的位移小于 0.020 条纹，虚线标出这一上限。':'');
  }
  function blackbody() {
    const T=value('temperature',' K'), normalize=checked('normalize');
    const peak=t=>2897.77/t;
    // Planck spectral radiance per wavelength relative to its 3000 K peak.
    function spectrum(t) {
      const scale=normalize?(3000/t)**5:1;
      return w=>w===0?0:scale*(peak(3000)/w)**5*Math.expm1(4.965114)/Math.expm1(14387.77/(w*t));
    }
    const chart=graph(37,51,6,1,'波长 / μm',spectrum(T),spectrum(1500));
    svg.innerHTML='<path d="M48 20V9H7V38H48V26" fill="#393c35" stroke="#293731" stroke-width="3"/>'+
      dot(32,23,8,'hsl(28 85% '+(T/50)+'%)')+line(49,23,67,16,orange)+line(49,23,67,30,orange)+
      label(76,22,'单位波长的相对辐射强度','start')+
      label(344,38,normalize?'各自归一':'共同刻度','end')+chart.drawing+chart.probe(peak(T));
    reading.textContent=`峰位 ${peak(T).toFixed(3)} μm。相对 1500 K，实际峰高为 ${((T/1500)**5).toFixed(2)} 倍，全波段功率为 ${((T/1500)**4).toFixed(2)} 倍。`;
  }
  function diffraction() {
    const voltage=value('voltage',' V'), angle=value('detector','°');
    const wavelength=1226.43/Math.sqrt(voltage);
    const path=a=>215*Math.sin(a*rad);
    const peak=Math.asin(wavelength/215)/rad;
    function strength(a) {
      const phase=Math.PI*path(a)/wavelength;
      if(Math.abs(Math.sin(phase))<1e-9)return 1;
      return (Math.sin(10*phase)/(10*Math.sin(phase)))**2;
    }
    const chart=graph(163,55,80,1,'出射角 / °',strength);
    const dx=86*Math.sin(angle*rad),dy=86*Math.cos(angle*rad);
    let scene=label(8,22,'沿法线入射','start')+label(245,22,'相对强度')+
      line(40,44,40,151,ink,'4 3')+line(40,151,40+dx,151-dy,orange)+dot(40+dx,151-dy)+
      label(76,192,'镍表面');
    for(let i=0;i<6;i++)scene+=dot(18+i*22,157,5,teal);
    const show=checked('prediction');
    svg.innerHTML=scene+chart.drawing+chart.probe(angle)+(show?line(chart.x(peak),55,chart.x(peak),174,ink,'2 3'):'');
    reading.textContent=`电压尺 ${wavelength.toFixed(1)} pm，角度尺 ${path(angle).toFixed(1)} pm。探测器相对强度 ${strength(angle).toFixed(3)}。`+
      (show?`一级峰预报 ${peak.toFixed(1)}°。`:'');
  }
  const draw={radio,ether,blackbody,'matter-wave':diffraction}[panel.dataset.wave];
  form.addEventListener('input', draw);
  form.addEventListener('reset',()=>requestAnimationFrame(draw));
  draw();
})();
