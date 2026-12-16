(() => {
  const lab=document.querySelector('#demo'),key=lab.dataset.case;
  const graph=lab.querySelector('svg'),panel=lab.querySelector('.inputs31'),out=lab.querySelector('.answer31');
  const params={
    echo:[['演化时间',0,30,.1,12,' ms'],['后半程频率漂移幅度',0,60,1,0,' Hz']],
    heat:[['每边振子数',1,40,1,2,''],['左边的能量份数',0,20,1,10,'']],
    record:[['旧位为 1 的概率',0,100,1,0,'%']],
    dawn:[['初始密度起伏',1,10,1,5,' ‰'],['尺度因子倍数',1,10,.1,3,' 倍']],
    train:[['车速 / 光速',-.95,.95,.05,0,''],['站台系 B 比 A 晚',-3,3,.1,1,' μs']],
    pendulum:[['摆锤位置（振幅为 1）',-.95,.95,.05,0,''],['拍摄轮数',1,3,1,2,'']],
    pair:[['钟的相位',0,360,1,0,'°']]
  }[key];
  const gold='#ffd08b',green='#8adad0',white='#fff9ed',bg='#123538';
  const text=(x,y,t,c=white)=>`<text x="${x}" y="${y}" fill="${c}">${t}</text>`;
  const line=(x,y,u,v,c=green,w=1.6)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}"/>`;
  const dot=(x,y,r,c=white)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(pts,c,w=2)=>`<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const bar=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  panel.innerHTML=params.map(([name,min,max,step,start])=>
    `<label>${name}　<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('');
  const sliders=[...panel.querySelectorAll('input')];
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const choices={
    echo:[['第 10 ms 翻转','不翻转']],
    dawn:[['引力增长','固定起伏']],
    pendulum:[['不分方向','只看向右','只看向左']],
    pair:[['相干叠加','经典混合'],['能量刻度','叠加刻度'],['筛选 0','筛选 1']]
  }[key]||[];
  const state=choices.map(()=>0),tau=2*Math.PI;
  const groups=choices.map((names,j)=>{
    const row=document.createElement('div');panel.append(row);
    return names.map((name,i)=>{
      const b=document.createElement('button');b.textContent=name;
      b.onclick=()=>{state[j]=i;draw()};row.append(b);return b;
    });
  });
  const dash=(x,y,u,v)=>'<g stroke-dasharray="4 5">'+line(x,y,u,v,white,1)+'</g>';
  const pct=x=>(x>0&&x<.0001?(100*x).toExponential(2):(100*x).toFixed(2))+'%';
  const curve=(fn,col=green)=>path(seq(241,i=>[20+300*i/240,fn(i/240)]),col);
  function draw(){
    const [a,b]=sliders.map((s,i)=>{
      s.previousElementSibling.textContent=s.value+params[i][5];return +s.value;
    });
    const [mode,basis,filter]=state;
    groups.forEach((row,j)=>row.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===state[j])));
    let g='',msg='';
    if(key==='echo'){
      // Equally spaced static offsets; reproducible extra offsets after the pulse.
      const angles=t=>seq(41,i=>tau/1000*((i-20)*5*(t>=10&&!mode?t-20:t)+b*Math.sin(13.7*i)*Math.max(0,t-10)));
      const signal=t=>Math.hypot(...[Math.cos,Math.sin].map(f=>angles(t).reduce((s,x)=>s+f(x),0)/41));
      g='<circle cx="64" cy="52" r="36" fill="none" stroke="#6d9995"/>';
      angles(a).forEach(x=>g+=dot(64+36*Math.cos(x),52-36*Math.sin(x),3,gold));
      const y=t=>180-73*signal(t);
      g+=text(124,44,'相对信号强度')+text(124,73,pct(signal(a)),gold)+line(20,180,320,180)
        +dash(120,100,120,180)+curve(t=>y(30*t))+dot(20+a*10,y(a),5,gold);
      [0,10,20,30].forEach(t=>g+=text(16+9.05*t,202,t+(t===30?' ms':'')));
      msg='第 20 毫秒的信号为初始值的 '+pct(signal(20))+'。41 组静态频偏从 −100 到 100 Hz，漂移在第 10 毫秒起按组加入。';
    }else if(key==='heat'){
      function ways(q){let n=1;for(let j=1;j<=q;j++)n=n*(a+j-1)/j;return n}
      const w=seq(21,i=>ways(i)*ways(20-i)),sum=w.reduce((x,y)=>x+y);
      const prob=w[b]/sum;
      g=text(16,30,'左 '+b+' 份　右 '+(20-b)+' 份')+text(217,30,pct(prob),gold);
      w.forEach((n,i)=>{const h=132*n/w[10];g+=bar(15+15*i,180-h,11,h,b===i?gold:green)});
      g+=dot(20+15*b,180-132*prob*sum/w[10],3,gold);
      g+=text(16,203,'0')+text(155,203,'10')+text(299,203,'20');
      msg='该分配的平衡概率 '+(prob<.0001?prob.toExponential(3):pct(prob))+'，熵 S/kᵦ = '+Math.log(w[b]).toFixed(3)+'。平分的权重是左侧独占的 '+(w[10]/w[0]).toPrecision(4)+' 倍。';
    }else if(key==='record'){
      const p=a/100,h=x=>x?-x*Math.log2(x):0;
      g=text(83,32,'读到 0',green)+text(223,32,'读到 1',gold);
      [1-p,p].forEach((q,i)=>{
        const y=59+80*i;
        g+=text(14,y+17,i?'灯亮':'灯灭')+bar(72,y,246*q,22,green)+bar(72+246*q,y,246*(1-q),22,gold)
          +text(73,y+47,pct(q))+text(233,y+47,pct(1-q));
      });
      msg='互信息 '+(1-h(p)-h(1-p)).toFixed(3)+' 比特。'+(a===50?'两行相同，读卡无法推断灯的状态。':(a>50?'反过来读':'照原样读')+'，猜对概率为 '+pct(Math.max(p,1-p))+'。');
    }else if(key==='dawn'){
      const amp=a*(mode?1:b);
      g=text(17,25,'相对平均密度的偏差')+text(238,25,'±'+(amp/10).toFixed(2)+'%',gold)
        +dash(20,112,320,112)+curve(t=>112-.78*a*Math.cos(t*tau*2),white)
        +curve(t=>112-.78*amp*Math.cos(t*tau*2),gold)+text(18,207,'白线　初始',white)+text(183,207,'金线　当前',gold);
      msg='峰顶密度是同期平均值的 '+(1+amp/1000).toFixed(4)+' 倍。同期平均密度只剩初始的 '+pct(1/b**3)+'。相对起伏变大时，绝对密度仍可下降。';
    }else if(key==='train'){
      const dt=(b-2*a)/Math.sqrt(1-a*a),Y=t=>108-27*t;
      g=line(22,108,312,108,white,1)+line(96,10,96,203,white,1)+dash(42,162,188,16)+dash(42,54,188,200)
        +line(28,Y(-68/27*a),200,Y(104/27*a),gold,2)+dot(96,108,5)+text(74,131,'A')
        +dot(150,Y(b),5)+text(160,Y(b)+4,'B')+text(215,50,'车上时差')+text(215,76,dt.toFixed(2)+' μs',gold)
        +text(215,148,'虚线　光路')+text(215,176,'金线　同时',gold);
      msg=(Math.abs(dt)<1e-8?'车上同时':dt<0?'车上 B 先发生':'车上 A 先发生')+'。'+(Math.abs(b)<2?'两事件类空，换参考系可以交换顺序。':Math.abs(b)===2?'两事件恰能由光连接，先后固定。':'两事件类时，先后固定。');
    }else if(key==='pendulum'){
      const pos=[],Y=x=>100-58*x;
      g=text(16,24,'摆锤位置与车头里程')+curve(t=>Y(-Math.cos(tau*t*b)))+dash(20,Y(a),320,Y(a));
      const f=Math.acos(-a)/tau;
      for(let i=0;i<b;i++)[f,1-f].forEach((t,j)=>{
        if(mode&&mode!==j+1)return;
        pos.push(((i+t)*12).toFixed(2));g+=dot(20+300*(i+t)/b,Y(a),4,gold);
      });
      for(let i=0;i<=b;i++)g+=text(16+278*i/b,191,i*12+'');
      g+=text(314,191,'㎝');
      msg='符合读数的照片有 '+pos.length+' 张。车头里程为 '+pos.join('、')+' 厘米。';
    }else if(key==='pair'){
      groups[2].forEach((el,i)=>el.textContent='筛选 '+(basis?['＋','−']:['0','1'])[i]);
      sliders[0].disabled=!basis;
      const prob=t=>basis ? .5+(mode ? 0 : (filter ? -.5 : .5)*Math.cos(tau*t)) : 1-filter;
      const Y=t=>170-110*prob(t);
      g=text(16,29,'另一边读到 '+(basis?'＋':'1')+' 的概率')+text(232,29,pct(prob(a/360)),gold)
        +dash(20,115,320,115)+curve(Y,gold)+dot(20+300*a/360,Y(a/360),5)
        +(basis ? text(16,198,'0°')+text(151,198,'180°')+text(286,198,'360°') : text(16,198,'能量刻度下，相位不起作用'));
      msg='筛选后 '+pct(prob(a/360))+'，不看钟时 50%。'+(!basis?'两种制备的能量都完全反相关。':mode?'混合态没有相位干涉。':'换到另一组读数，波峰和波谷互换。');
    }
    graph.innerHTML=g;out.textContent=msg;
  }
  panel.addEventListener('input',draw);
  lab.querySelector('.reset32').onclick=()=>{
    state.fill(0);sliders.forEach((s,i)=>s.value=params[i][4]);draw();
  };
  draw();
})();
