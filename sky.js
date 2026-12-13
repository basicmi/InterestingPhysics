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
    'cosmic-rays'(i,second) {
      const height=['地面','至 200','200–500','500–1000','1000–2000','2000–3000','3000–4000','4000–5200'];
      const q=second?[11.8,11.1,10.4,10.3,12.1,13.5,16.5,27.2]:[16.3,15.4,15.5,15.6,15.9,17.3,19.8,34.4];
      const counts=second?[20,12,6,4,8,1,1,2]:[18,13,6,3,7,1,1,2];
      const y=v=>184-3.5*v;
      let svg=chart('电离率 · 从地面逐组升高',[],40);
      height.forEach((h,j)=>{
        const x=61+j*37;
        svg+=label(x,206,j===0?'地面':j);
        if(j<=i) svg+=box(x-12,y(q[j]),24,184-y(q[j]),j===i?copper:green)+label(x,y(q[j])-6,counts[j]);
      });
      svg+=path([[44,y(q[0])],[339,y(q[0])]],'#363c39',true);
      const level=i?height[i]+' 米':'地面';
      return [svg,level,`${level}，${counts[i]} 个样本的平均电离率为 ${q[i].toFixed(1)}，是地面值 ${q[0]} 的 ${(q[i]/q[0]).toFixed(2)} 倍。`];
    },
    redshift(delta,scale) {
      const x=w=>20+(w-380)*.75;
      const measured=[440,550,660];
      const predicted=[400,500,600].map(w=>scale?w*(1+delta/400):w+delta);
      let svg='';
      [measured,predicted].forEach((lines,j)=>{
        const y=35+91*j;
        svg+=label(15,y-12,j?'模型预测 · nm':'模拟观测 · nm','start')+box(15,y,330,36,j?'#e9ce96':'#9acac0');
        for(const w of lines) svg+=box(x(w)-2,y,4,36,'#163434')+label(x(w),y+54,+w.toFixed(2));
      });
      for(const w of measured) svg+=path([[x(w),94],[x(w),126]],green,true);
      const errors=predicted.map((v,i)=>+(v-measured[i]).toFixed(2));
      return [svg,delta+' nm',`预测减去观测（nm）为 ${errors.join('、')}。`+
        (errors.every(v=>v===0)?'三条线同时吻合，红移 z = 0.10。':errors[0]===0?'第一条对齐了，后两条还有偏差。':'先试着让第一条线落在 440 nm。')];
    },
    rotations(r,flat) {
      const speed=(d,m)=>200*(m?1:Math.sqrt(10/d));
      const xy=(d,m)=>[44+295*(d-10)/40,184-140*speed(d,m)/240];
      let svg=chart('公转速度（千米 / 秒）',[10,20,30,40,50],240);
      for(const m of [!flat,flat]) svg+=path(series(80,i=>xy(10+i/2,m)),m===flat?green:copper,m!==flat);
      svg+=dot(...xy(r,!flat),copper)+dot(...xy(r,flat));
      return [svg,r+' kpc',`实线速度 ${speed(r,flat).toFixed(1)} 千米 / 秒，虚线速度 ${speed(r,!flat).toFixed(1)} 千米 / 秒。实线模型的轨道内质量为起点的 ${(flat?r/10:1).toFixed(1)} 倍。`];
    },
    supernovae(z,dust) {
      // Flat FLRW: factors (1+z)c/H0 cancel in the distance ratio.
      function excess(t) {
        if(!t) return 0;
        const step=t/128;
        let integral=0;
        for(let i=0;i<128;i++) integral+=step/Math.sqrt(.3*(1+(i+.5)*step)**3+.7);
        return 5*Math.log10(integral/(2*(1-1/Math.sqrt(1+t))));
      }
      const slope=excess(.5)/.5;
      const dim=(t,m)=>m?slope*t:excess(t);
      const xy=(t,m)=>[44+295*t/1.5,184-140*dim(t,m)/1.4];
      let svg=chart('相对变暗量（星等） · 横轴为红移',[0,0.5,1,1.5],1.4);
      for(const m of [!dust,dust])svg+=path(series(90,i=>xy(i/60,m)),m===dust?green:copper,m!==dust);
      svg+=dot(...xy(z,!dust),copper)+dot(...xy(z,dust));
      return [svg,z.toFixed(2),`实线变暗 ${dim(z,dust).toFixed(3)} 星等，虚线变暗 ${dim(z,!dust).toFixed(3)} 星等。`+
        (z===.5?'此处两者恰好重合。':`按未舍入值计算，相差 ${Math.abs(dim(z,true)-dim(z,false)).toFixed(3)} 星等。`)];
    },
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
