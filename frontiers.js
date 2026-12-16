(() => {
  const lab=document.querySelector('[data-case]');
  const key=lab.dataset.case;
  const params={
    cone:[['闪光间隔',0,6,0.25,2,'μs'],['列车速度 / c',-0.9,0.9,0.05,0.75,'']],
    field:[['动量与校准动量之比',1,100,1,10,'倍']],
    holo:[['看到 00 的概率',0,100,1,50,'%']],
    sky:[['本地距离修正',-4,14,0.5,0,'%']],
    xenon:[['独立搜索窗口',1,200,1,10,'个']],
    mirror:[['粒子组记录效率',60,100,1,80,'%']],
    mass:[['最轻态质量',0,100,1,10,'meV']]
  }[key];
  const gold='#ffd08b', green='#8adad0', white='#f7f6e7';
  const line=(x,y,u,v,c=green,d='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="2" stroke-dasharray="${d||'none'}"/>`;
  const dot=(x,y,c=gold)=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`;
  const label=(x,y,t,c=white)=>`<text x="${x}" y="${y}" fill="${c}">${t}</text>`;
  const curve=(f,x)=> {
    const X=t=>28+t*280, Y=t=>151-112*f(t);
    const pts=Array.from({length:201},(_,i)=>X(i/200)+','+Y(i/200)).join(' ');
    return line(28,151,308,151,white)+`<polyline points="${pts}" stroke="${gold}" stroke-width="2" fill="none"/>`+dot(X(x),Y(x),green);
  };
  const inputs=lab.querySelector('.inputs31');
  inputs.innerHTML=params.map(([name,min,max,step,start])=>
    `<label>${name}　<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('');
  const sliders=[...inputs.querySelectorAll('input')];
  function draw(){
    const [a,b]=sliders.map((el,i)=>{
      inputs.querySelectorAll('b')[i].textContent=el.value+' '+params[i][5];
      return Number(el.value);
    });
    let g='',msg='';
    if(key==='cone'){
      const x=10/3, dt=(a-x*b)/Math.sqrt(1-b*b);
      for(let i=-6;i<=6;i++)g+=line(170+i*20,30,170+i*20,150,'#285052');
      for(let i=0;i<=6;i++)g+=line(50,30+i*20,290,30+i*20,'#285052');
      g+=line(170,150,50,30)+line(170,150,290,30)+line(b>0?170:50,150+120*Math.min(b,0),b<0?170:290,150-120*Math.max(b,0),gold,'4 4')
        +dot(170,150,white)+dot(170+20*x,150-20*a)+label(105,21,'时间 ↑　未来光锥')+label(15,181,'虚线 · 车上与第一闪同时的事件',gold);
      msg=`相隔 1 公里，光约需 3.33 μs（取 c≈300 m/μs）。${a<x?'锥外，信号赶不上。':'锥内，信号来得及。'}车上时间差 ${Math.abs(dt)<1e-7?'0':dt.toFixed(2)} μs，${Math.abs(dt)<1e-7?'两地同时闪光':dt<0?'右侧先闪':'原点先闪'}。`;
    }else if(key==='field'){
      const inv=137-2*Math.log(a)/(3*Math.PI);
      g=curve(t=>0.11+0.8*t,Math.log10(a)/2)+line(28,151-112*.11,308,151-112*.11,green,'5 4')
        +label(23,24,'耦合增强 ↑　横轴为对数刻度')+label(23,177,'1 倍')+label(150,177,'10 倍')+label(275,177,'100 倍');
      msg=`逆耦合 1/α ≈ 137 − 2 ln(Q/Q₀)/(3π) = ${inv.toFixed(3)}。有效耦合相对起点增加 ${(100*(137/inv-1)).toFixed(3)}%。图示逆耦合的下降量，取校准动量远高于该粒子质量的自然单位值。`;
    }else if(key==='holo'){
      const term=t=>t===0?0:-t*Math.log2(t);
      const entropy=t=>term(t)+term(1-t);
      g=curve(entropy,a/100)+label(24,26,'单侧熵　最高 1 比特')+label(22,176,'0%')+label(148,176,'50%')+label(274,176,'100%');
      msg=`单侧熵 ${entropy(a/100).toFixed(3)} 比特。${a===50?'两种结果等可能，此时纠缠最大。':a===0||a===100?'只剩一种结果，两边不再纠缠。':'单看一边仍有不确定性。试试把概率换成 '+(100-a)+'%。'}`;
    }else if(key==='sky'){
      const k=1+a/100, h=73.04/k;
      [[67.4,.5,green,'Planck + ΛCDM'],[h,1.04/k,gold,'本地距离阶梯']].forEach(([v,e,c,name],i)=>{
        const x=22+15*(v-60), y=52+65*i;
        g+=label(22,y-18,name+'　'+v.toFixed(2),c)+line(x-e*15,y,x+e*15,y,c)+dot(x,y,c);
      });
      g+=line(22,145,322,145,white);
      for(let i=0;i<=4;i++)g+=label(13+75*i,171,60+5*i);
      msg=`修正后两中心值相差 ${Math.abs(h-67.4).toFixed(2)} km/s/Mpc。滑块只检验统一缩放的影响，没有证据表明距离应当这样修正。`;
    }else if(key==='xenon'){
      const chance=n=>1-.99**n;
      g=curve(t=>chance(t*200),a/200)+label(22,25,'至少误报一次　'+(chance(a)*100).toFixed(1)+'%')+label(24,177,'0')+label(144,177,'100')+label(258,177,'200 个');
      msg=`全部不误报的概率是 0.99 的 ${a} 次方。用 1 减去它，至少误报一次的概率为 ${(chance(a)*100).toFixed(1)}%。`;
    }else{
      const vals=key==='mass'?[a,Math.hypot(a,Math.sqrt(74)),Math.hypot(a,Math.sqrt(2509))]:[a*100,9000];
      vals.forEach((v,i)=>{
        const y=42+58*i,c=i?green:gold;
        g+=label(22,y-12,key==='mass'?'m'+(i+1)+'　'+v.toFixed(2)+' meV':(i?'反粒子':'粒子')+'　'+v+' 次',c)
          +`<rect x="22" y="${y}" width="${294*v/(key==='mass'?115:10000)}" height="9" fill="${c}"/>`;
      });
      msg=key==='mass'?`最重与最轻相差 ${(vals[2]-a).toFixed(2)} meV，质量平方差始终为 2509 meV²。振荡无法单独确定最低一级。`:
        `原始差值除以总数为 ${(100*(a-90)/(a+90)).toFixed(2)}%。分别除以各自效率，两边恢复为一万次，不对称度归零。`;
    }
    lab.querySelector('svg').innerHTML=g;
    lab.querySelector('[role=status]').textContent=msg;
  }
  inputs.addEventListener('input',draw);
  lab.querySelector('.reset32').onclick=()=>{sliders.forEach((s,i)=>s.value=params[i][4]);draw();};
  draw();
})();
