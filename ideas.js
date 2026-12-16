(() => {
  const lab=document.querySelector('#demo'),key=lab.dataset.case;
  const graph=lab.querySelector('svg'),panel=lab.querySelector('.inputs31'),out=lab.querySelector('.answer31');
  const params={
    symmetry:[['切换相位（从右端起算）',0,360,5,0,'°'],['新劲度系数',1,4,.1,4,' N/m']],
    action:[['入水点距左端',0,8,.01,4,' 米'],['水中速度',1,4,.25,2,' 米/秒']],
    traffic:[['车数',4,39,1,20,' 辆'],['时间',0,80,1,6,' 步']],
    critical:[['距临界点的相对温差',.01,1,.01,.25,'%']],
    zoom:[['初始耦合 K',.1,4,.1,1,''],['隔点消去',0,5,1,2,' 轮']],
    entropy:[['误报率',0,100,1,20,'%'],['报告侧的最终体积分数',0,100,1,50,'%']],
    effective:[['累计圈数',1,500,1,415,' 圈'],['允许角差',.01,60,.01,1,' 角秒']]
  }[key];
  const gold='#ffd08b',green='#8adad0',white='#fff9ed',bg='#123538';
  const text=(x,y,t,c=white)=>`<text x="${x}" y="${y}" fill="${c}">${t}</text>`;
  const line=(x,y,u,v,c=green,w=1.6)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(pts,c,w=2)=>`<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const bar=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  panel.innerHTML=params.map(([name,min,max,step,start])=>
    `<label>${name}　<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('');
  const sliders=[...panel.querySelectorAll('input')];
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const buttons=[];
  let mode=0,scaled=false,timer=null;
  function controls(names,fn,select){
    const row=document.createElement('div');
    panel.append(row);
    return names.map((name,i)=>{
      const el=document.createElement('button');el.textContent=name;
      el.onclick=()=>{fn(i);draw()};
      row.append(el);
      if(select)buttons.push(()=>el.setAttribute('aria-pressed',select()===i));
      return el;
    });
  }
  const options={traffic:['无扰动','首车多等一步'],critical:['三维磁体','二维磁体'],effective:['水星绕日','地球绕日','月球绕地']};
  if(options[key])controls(options[key],i=>mode=i,()=>mode);
  if(key==='critical')controls(['不同振幅','归一化'],i=>scaled=!!i,()=>+scaled);
  if(key==='action')controls(['走直线','寻找最快路线'],i=>{
    const speed=Number(sliders[1].value);
    let lo=0,hi=8;
    for(let j=0;j<45;j++){
      const x=(lo+hi)/2;
      if(x/(4*Math.hypot(3,x))<(8-x)/(speed*Math.hypot(4,8-x)))lo=x;
      else hi=x;
    }
    sliders[0].value=i?lo:24/7;
  });
  if(key==='entropy')controls(['采用最佳策略','隔板留在中间'],i=>sliders[1].value=i?50:100-sliders[0].value);
  function stop(){clearInterval(timer);timer=null}
  if(key==='traffic'){
    const [play]=controls(['播放','前进一步','回到开头'],i=>{
      if(i===0&&!timer){
        if(+sliders[1].value===80)sliders[1].value=0;
        timer=setInterval(()=>{
          sliders[1].stepUp();
          if(+sliders[1].value>=80)stop();
          draw();
        },320);
      }else{
        stop();
        if(i===1)sliders[1].stepUp();
        if(i===2)sliders[1].value=0;
      }
    });
    buttons.push(()=>play.textContent=timer?'暂停':'播放');
    window.addEventListener('pagehide',stop);
  }
  function draw(){
    const [a,b]=sliders.map((el,i)=>{
      panel.querySelectorAll('b')[i].textContent=el.value+params[i][5];
      return +el.value;
    });
    buttons.forEach(update=>update());
    let g='',msg='';
    if(key==='symmetry'){
      const x=Math.cos(a*Math.PI/180),cart=170+101*x,k=1-x*x;
      g=line(18,30,18,75,white,4)+line(15,79,325,79,white)+line(170,17,170,79,green,1)
        +path(seq(21,i=>[19+(cart-38)*i/20,50+(i===0||i===20?0:i%2?9:-9)]),white)
        +bar(cart-19,34,38,32,gold)+dot(cart-12,72,6,green)+dot(cart+12,72,6,green);
      [1,b/2].forEach((scale,i)=>{
        const p=scale*x*x,y=110+55*i;
        g+=text(18,y,(i?'切换后':'切换前')+'　'+(k+p).toFixed(3)+' J')+bar(18,y+9,150*p,13,gold)+bar(18+150*p,y+9,150*k,13,green);
      });
      msg='位移 '+(Math.abs(x)<1e-8?0:x).toFixed(2)+' 米。外界做功 '+(Math.abs(x)<1e-8?0:(b-2)*x*x/2).toFixed(3)+' 焦耳。试试 90° 和 180°。';
    }else if(key==='action'){
      const x=70+25*a,t1=Math.hypot(3,a)/4,t2=Math.hypot(4,8-a)/b;
      g=bar(0,0,340,93,'#664f35')+line(0,93,340,93,green)
        +line(70,18,270,193,'#9aafa7',1)+line(70,18,x,93,gold,3)+line(x,93,270,193,green,3)
        +dot(70,18,6,white)+dot(x,93,6,white)+dot(270,193,6,gold)
        +text(186,23,'跑 '+t1.toFixed(3)+' 秒',gold)+text(12,190,'游 '+t2.toFixed(3)+' 秒',green);
      msg='全程 '+(t1+t2).toFixed(4)+' 秒。入水点 '+a.toFixed(2)+' 米。灰线是直达路线。';
    }else if(key==='traffic'){
      let pos=seq(a,i=>Math.floor(40*i/a));
      for(let j=0;j<b;j++){
        const occupied=new Set(pos);
        pos=pos.map((x,i)=>occupied.has((x+1)%40)||(mode&&j===0&&i===0)?x:(x+1)%40);
      }
      const point=i=>[106+90*Math.sin(i*Math.PI/20),108-90*Math.cos(i*Math.PI/20)];
      let blocked=0;
      g=seq(40,i=>dot(...point(i),2,'#6f9794')).join('');
      pos.forEach((x,i)=>{
        const [u,v]=point(x);
        if(pos.includes((x+1)%40)){
          blocked++;
          g+=`<circle cx="${u}" cy="${v}" r="6.2" fill="none" stroke="#ff9686" stroke-width="1.7"/>`;
        }
        g+=dot(u,v,i?4:5,i?green:gold);
      });
      g+=text(70,103,'顺时针 ↻')+text(72,128,'第 '+b+' 步')+text(212,62,'金色 · 首车',gold)+text(212,104,'前方被占','#ff9686')+text(212,134,blocked+' 辆',white);
      msg='第 '+b+' 步，前方被占 '+blocked+' 辆。'+(a===20?'试着切换扰动，逐步比较红圈和金车的方向。':'调整车数会从均匀分布重新推演。');
    }else if(key==='critical'){
      const A=scaled?1:.54,exponent=mode ? .125 : .326;
      g=text(16,24,'金 · 流体',gold)+text(188,24,'绿 · 磁体',green)
        +line(22,176,318,176,white,1)+line(22,176,22,42,white,1);
      [[1,.326],[A,exponent]].forEach(([amp,p],i)=>{
        const y=t=>176-130*amp*t**p;
        const pts=seq(121,j=>(j/120)**3);
        if(!i)g+=path(pts.map(t=>[22+296*t,y(t)]),gold,3);
        else g+=seq(23,j=>dot(22+296*(j/22)**2,y((j/22)**2),3,green)).join('');
      });
      g+=line(22+296*a,38,22+296*a,176,white,1)+text(17,201,'0')+text(94,201,'相对温差 →')+text(290,201,'1%');
      msg=(scaled?'以温差 1% 时各自的值为 1。':'取两组任意纵轴单位。')+'流体 '+(a**.326).toFixed(3)+'，磁体 '+(A*a**exponent).toFixed(3)+'。磁体 β＝'+exponent+'。';
    }else if(key==='zoom'){
      const d=2**b,cor=Math.tanh(a)**d;
      g=text(16,27,'原链　·　32 个间距')+text(16,116,'保留位置　·　每隔 '+d+' 格');
      for(let j=0;j<=32;j++){
        const x=18+j*9.5;
        g+=dot(x,54,3,green);
        if(j%d===0)g+=dot(x,146,4,gold)+line(x,62,x,81,green,1);
      }
      g+=line(18,146,18+9.5*d,146,gold,2)+text(16,194,'同向概率　'+(50*(1+cor)).toFixed(3)+'%',gold);
      msg='等效耦合 K′＝'+Math.atanh(cor).toPrecision(4)+'。相隔 '+d+' 个原始间距的两针同向概率为 '+(50*(1+cor)).toFixed(3)+'%。50% 意味着两端不再相关。';
    }else if(key==='entropy'){
      const p=a/100,q=b/100,kT=1.380649e-23*300*1e21;
      const term=(w,x)=>w?w*Math.log(2*x):0;
      const work=term(1-p,q)+term(p,1-q),best=term(1-p,1-p)+term(p,p);
      g=text(18,29,'报告侧',gold)+text(235,29,'另一侧',green)
        +bar(20,50,q*300,58,gold)+bar(20+300*q,50,(1-q)*300,58,green)+line(20+300*q,43,20+300*q,115,white,4)
        +text(18,150,'互信息　'+(best/Math.LN2).toFixed(3)+' 比特')
        +text(18,189,'最佳平均功　'+(best*kT).toFixed(3)+' zJ');
      msg=Number.isFinite(work)?'当前平均提取功 '+(work*kT).toFixed(3)+' zJ（1 zJ＝10⁻²¹ 焦耳）。达到上限时报告侧占 '+(100-a)+'%。':'仍有可能容纳分子的一侧被压到零体积，理想模型所需输入功发散。请给它留一点空间。';
    }else{
      const [gm,axis,e]=[[1.3271244e20,57.909e9,.20563],[1.3271244e20,149.598e9,.01671],[3.9860044e14,384.4e6,.0549]][mode];
      const per=6*Math.PI*gm/(axis*(1-e*e)*299792458**2)*206264.806;
      const X=v=>22+292*(Math.log10(v)+5)/7;
      g=text(14,24,'角秒 · 对数刻度')+line(22,128,314,128,white);
      for(let j=-5;j<=2;j++)g+=line(X(10**j),123,X(10**j),133,white);
      g+=text(8,153,'0.00001')+text(125,153,'0.01')+text(223,153,'1')+text(287,153,'100')
        +bar(22,72,X(a*per)-22,20,gold)+line(X(b),45,X(b),129,green,3)
        +text(16,193,'累计 '+(a*per).toPrecision(4),gold)+text(192,193,'容许 '+b,green);
      msg='每圈约 '+per.toPrecision(4)+' 角秒。'+(a*per>b?'超过容许值，应计入这项修正。':'这项修正仍在预算内，其他误差另算。');
    }
    graph.innerHTML=g;
    out.setAttribute('aria-live',timer?'off':'polite');
    out.textContent=msg;
  }
  panel.addEventListener('input',()=>{stop();draw()});
  lab.querySelector('.reset32').onclick=()=>{
    stop();mode=0;scaled=false;sliders.forEach((el,i)=>el.value=params[i][4]);draw();
  };
  draw();
})();
