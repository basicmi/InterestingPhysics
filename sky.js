(() => {
  const root = document.querySelector('[data-sky]');
  if (!root) return;
  const form = root.querySelector('form'), key = root.dataset.sky;
  const green='#18645e', copper='#a04729', gray='#bbc9c2';
  const label=(x,y,t,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
  const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const dot=(x,y,c=green)=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}" stroke="white"/>`;
  const path=(points,c,dashed=false)=>`<polyline points="${points.join(' ')}" fill="none" stroke="${c}" stroke-width="2.4" ${dashed?'stroke-dasharray="5 4"':''}/>`;
  const series=(n,f)=>Array.from({length:n+1},(_,i)=>f(i));
  function chart(title,ticks,max) {
    let svg=label(180,22,title);
    for(const r of [0,.5,1]) {
      const y=184-140*r;
      svg+=box(44,y,295,1,gray)+label(38,y+5,+(max*r).toFixed(2),'end');
    }
    ticks.forEach((t,i)=>svg+=label(44+295*i/(ticks.length-1),207,t));
    return svg;
  }
  const labs={
    'solar-lines'(width,absorb) {
      const lines=[588.995,589.592];
      const x=w=>20+320*(w-588.4)/1.8;
      const curve=series(320,i=>lines.reduce((s,w)=>s+Math.exp(-4*Math.LN2*((i+20-x(w))*1.8/(320*width))**2),0));
      const max=Math.max(...curve);
      let svg=label(180,22,absorb?'连续光中的暗线':'暗背景上的亮线');
      curve.forEach((v,i)=>svg+=box(i+20,34,1.1,38,`hsl(43 85% ${absorb?80-73*v/max:8+65*v/max}%)`));
      for(const w of lines) svg+=path([x(w)+',79',x(w)+',181'],copper,true)+label(x(w),202,w);
      svg+=path(curve.map((v,i)=>[20+i,absorb?85+90*v/max:175-90*v/max]),green);
      const double=curve[160]<max*.999;
      return [svg,width.toFixed(2)+' nm',`双线相距 0.597 nm。当前${double?'可以分辨两处极值':'只见一处明显极值'}。上图为光谱示意，下图为相对亮度。`];
    },
    starlight(temp,dense) {
      // Hydrogen LTE, n_e in cm^-3 and energy in eV.
      const population=t=>{
        const kT=8.617333e-5*t;
        const ratio=2.414e15*t**1.5*Math.exp(-13.6/kT)/(dense?1e14:1e13);
        return 4e6*Math.exp(-10.2/kT)/(1+ratio);
      };
      const values=series(160,i=>population(4000+100*i));
      const peak=Math.max(...values), top=Math.ceil(peak);
      const x=i=>44+295*i/160, y=v=>184-140*v/top;
      const n=population(temp);
      const svg=chart('第二能级原子数 / 百万个氢核',['4000','8000','12000','16000','20000'],top)
        +path(values.map((v,i)=>[x(i),y(v)]),green)+dot(x((temp-4000)/100),y(n),copper);
      return [svg,temp+' K',`每百万个氢核中约有 ${n.toPrecision(3)} 个处于目标状态。按 100 K 步长扫描，峰值在 ${4000+100*values.indexOf(peak)} K 附近。`];
    },
    'white-dwarf'(percent,fast) {
      const f=100/percent, need=f**4, support=f**(fast?4:5);
      let svg=label(180,24,'压缩前后 · 浅色圆为原始大小')
        +`<circle cx="180" cy="76" r="41" fill="${gray}"/><circle cx="180" cy="76" r="${41/f}" fill="${green}"/>`;
      [[need,'引力所需',copper],[support,'电子提供',green]].forEach(([n,t,c],i)=>{
        const y=139+39*i;
        svg+=label(12,y+14,t,'start')+box(82,y,195,18,gray)+box(82,y,195*n/32,18,c)+label(350,y+14,n.toFixed(2)+' 倍','end');
      });
      return [svg,percent+'%',`密度升至原来的 ${(f**3).toFixed(2)} 倍。支撑与需求之比变为初始比值的 ${(support/need).toFixed(2)} 倍。`];
    },
    'pulsar-discovery'(night,track) {
      const x=s=>285+s/7.5;
      let svg=label(180,20,'● 天区过境　■ 定时干扰');
      for(let i=0;i<=night;i++) {
        const y=40+i*20, center=x(track?-236*i:0);
        svg+=label(8,y+5,i?'+'+i+' 晚':'首晚','start')+box(center-40,y-8,80,16,'#d6c69c')
          +box(x(0)-4,y-7,8,8,copper)+dot(x(-236*i),y+3);
      }
      for(const m of [-30,-20,-10,0])svg+=label(x(60*m),210,m?'21:'+ (60+m):'22:00');
      const seconds=79200-night*236;
      const clock=[3600,60,1].map((d,i)=>String(Math.floor(seconds/d)%(i?60:24)).padStart(2,'0')).join(':');
      return [svg,night+' 晚',`天区过境 ${clock}。窗口内${night<2?'两个信号都在':track?'只剩天区信号':'只剩定时干扰'}。`];
    },
    'binary-clock'(year,decay) {
      const orbits=365.25*24/7.75;
      const early=(t,changing)=>orbits*t*(changing?38*t:380)*1e-6;
      const xy=(t,m)=>[44+295*t/30,184-140*early(t,m)/40];
      let svg=chart('累计提前（秒） · 横轴为年',[0,10,20,30],40);
      for(const m of [!decay,decay]) svg+=path(series(60,i=>xy(i/2,m)),m===decay?green:copper,m!==decay);
      svg+=dot(...xy(year,!decay),copper)+dot(...xy(year,decay));
      return [svg,year+' 年',`所选模型（实线）提前 ${early(year,decay).toFixed(2)} 秒，对照（虚线）提前 ${early(year,!decay).toFixed(2)} 秒。`];
    }
  };
  function draw() {
    const [svg,value,reading]=labs[key](Number(form.elements.amount.value),form.elements.mode.value==='1');
    root.querySelector('svg').innerHTML=svg;
    form.querySelector('span').textContent=value;
    root.querySelector('[role=status]').textContent=reading;
  }
  form.addEventListener('input',draw);
  form.addEventListener('reset',()=>setTimeout(draw,0));
  draw();
})();
