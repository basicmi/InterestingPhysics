(() => {
  const panel = document.querySelector('[data-thermal]');
  const form = panel.querySelector('form');
  const svg = panel.querySelector('svg');
  const status = panel.querySelector('[role=status]');
  const num = key => parseFloat(form.elements[key].value);
  const index = key => form.elements[key].selectedIndex;
  const label = (x,y,t) => `<text x="${x}" y="${y}">${t}</text>`;
  const rect = (x,y,w,h,color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"/>`;
  const line = (x,y,X,Y) => `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="#315b52" stroke-width="2"/>`;
  function gas(){
    const h=num('head'),p=760+h,v=60*760/p,reading=index('scale')?h:p;
    const left=34+1.6*v,right=left-h*.025;
    svg.innerHTML=label(10,20,'封闭空气')+label(136,20,'敞口')+
      rect(50,34,24,left-34,'#ded4b8')+rect(50,left,24,188-left,'#65978b')+
      rect(74,170,72,18,'#65978b')+rect(146,right,24,188-right,'#65978b')+
      '<path d="M74 170V34H50v154h120V27 M146 27v143H74" fill="none" stroke="#375c53" stroke-width="2"/>'+
      label(194,70,'气体体积 '+v.toFixed(1)+' mL')+label(194,105,'液面高差 '+h+' mm')+label(194,140,'压强读数 '+reading+' mmHg');
    status.textContent=`所选压强 × 体积 = ${(reading*v).toFixed(0)} mmHg·mL；气体实际承受 ${p} mmHg。`;
  }
  function carnot(){
    const w=num('eff'),step=index('step');
    const rows=[[-100,100-w,w],[2*w,-w,-w],[2*w-100,100-2*w,0]][step];
    svg.innerHTML=label(12,22,'每轮能量变化 / J')+line(180,37,180,173)+
      rows.map((n,i)=>{const y=52+i*50;return rect(180+Math.min(n,0),y,Math.abs(n),15,n<0?'#aa683f':'#538376')+label(8,y+13,['热库','冷库','外界功'][i])+label(310,y+13,(n>0?'+':'')+n);}).join('')+label(80,198,'付出 ←')+label(203,198,'→ 得到');
    status.textContent=`热库 ${rows[0]} J，冷库 ${rows[1]} J，外界净得功 ${rows[2]} J。`+(step===2&&w>50?'冷库的热净流向热库，且无外功输入；该效率假设与第二定律冲突。':'');
  }
  function joule(){
    const n=num('drops'),c=num('vessel'),work=98*n,dt=work/(2092+c),water=2092*dt,vessel=c*dt;
    svg.innerHTML=label(15,33,'砝码输入的机械功')+rect(16,48,328,24,'#a46d42')+label(16,99,'达到同温后，能量分到哪里？')+
      rect(16,114,328*water/work,24,'#538376')+rect(16+328*water/work,114,328*vessel/work,24,'#afa286')+label(16,170,'水 '+water.toFixed(1)+' J')+label(190,170,'容器 '+vessel.toFixed(1)+' J');
    status.textContent=`下降 ${n} 次，输入 ${work} J；水与容器共同升温 ${dt.toFixed(3)} K。`;
  }
  function demon(){
    const erase=index('op')===1,T=num('temp'),heat=erase?1.380649e-2*T*Math.log(2):0;
    svg.innerHTML=label(22,23,'初态 · 各占一半')+label(240,23,'操作后的坑位')+
      line(99,68,243,erase?68:150)+line(99,150,243,68)+label(45,73,'左坑')+label(45,156,'右坑')+
      label(250,73,erase?'左坑 100%':'左坑 50%')+label(250,156,erase?'右坑 0%':'右坑 50%')+label(16,196,erase?'同一末态对应两种历史':'每个末态只对应一种历史');
    status.textContent=`记忆熵减少 ${erase?1:0} bit；${T} K 热浴中，理想平均放热下限为 ${heat.toFixed(2)} zJ。`;
  }
  const draw={gas,carnot,joule,demon}[panel.dataset.thermal];
  form.onchange=draw;
  form.onreset=e=>{e.preventDefault();for(const s of form.querySelectorAll('select'))s.selectedIndex=0;draw();};
  draw();
})();
