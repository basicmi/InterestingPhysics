(() => {
  const lab=document.querySelector('#demo'),key=lab.dataset.case;
  const graph=lab.querySelector('svg'),panel=lab.querySelector('.inputs31'),out=lab.querySelector('.answer31');
  const params={
    noise:[['压缩量',0,9,.5,6,' dB'],['读出角度',0,90,1,0,'°'],['光路损耗',0,100,1,0,'%']],
    fluid:[['中间介质响应',1,12,.1,5,'']],
    lamb:[['微波频率',0,1800,1,1058,' MHz'],['半高全宽',40,500,10,150,' MHz']],
    unruh:[['加速度的十进制指数',0,22,.1,20,''],['能级间隔 ΔE/h',1,30,1,10,' GHz']],
    higgs:[['场的底值 v',180,300,1,246,' GeV'],['耦合 λ',.05,.25,.001,.129,'']],
    offset:[['真空项变化',-50,50,1,40,'']],
    bubble:[['半径 R',0,5,.001,2.5,''],['界面代价 σ',.5,1.5,.1,1,''],['体积收益 Δf',1,2,.1,1,'']]
  }[key];
  const gold='#ffd08b',green='#8adad0',white='#fff9ed';
  const text=(x,y,t,c=white)=>`<text x="${x}" y="${y}" fill="${c}">${t}</text>`;
  const line=(x,y,u,v,c=green,w=1.6)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}"/>`;
  const dot=(x,y,r,c=white)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(pts,c,w=2)=>`<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  panel.innerHTML=params.map(([name,min,max,step,start])=>
    `<label>${name}　<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('');
  const sliders=[...panel.querySelectorAll('input')];
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const labels={
    noise:['普通真空','压低噪声','转过 90°'],
    fluid:['单个频段','两个频段'],
    lamb:['开修正','关修正','找到中心'],
    unruh:['近地重力','约 1 K','更强加速'],
    higgs:['参考值','只改耦合','只改底值'],
    offset:['另一项固定','同步重定义'],
    bubble:['到达峰顶','两点之间','回到零点']
  }[key];
  let mode=0;
  const row=document.createElement('div');panel.append(row);
  const set=(...args)=>args.forEach((v,i)=>sliders[i].value=v);
  const buttons=labels.map((label,i)=>{
    const btn=document.createElement('button');btn.textContent=label;row.append(btn);
    btn.onclick=()=>{
      stop();
      if(key==='noise')set(...[[0,0,0],[6,0,0],[6,90,0]][i]);
      if(key==='fluid'||key==='offset'||(key==='lamb'&&i<2))mode=i;
      if(key==='lamb'&&i===2)set(mode?0:1058);
      if(key==='unruh')set([1,20.4,22][i]);
      if(key==='higgs')set(...[[246,.129],[246,.21],[290,.129]][i]);
      if(key==='bubble')set((2+i*.5)*sliders[1].value/sliders[2].value);
      draw();
    };
    return btn;
  });
  let timer,scan;
  function stop(){
    clearInterval(timer);timer=null;
    if(scan)scan.textContent='自动扫频';
  }
  if(key==='lamb'){
    scan=document.createElement('button');scan.textContent='自动扫频';row.append(scan);
    scan.onclick=()=>{
      if(timer){stop();draw();return}
      set(0);draw();scan.textContent='停止扫频';
      timer=setInterval(()=>{
        const next=+sliders[0].value+10;set(next);
        if(next>=1800)stop();
        draw();
      },40);
    };
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
    window.addEventListener('pagehide',stop);
  }
  const dash=(x,y,u,v)=>'<g stroke-dasharray="4 5">'+line(x,y,u,v,white,1)+'</g>';
  const plot=(fn,c=green)=>path(seq(301,i=>[20+i,fn(i/300)]),c);
  const num=(x,n=3)=>Number(x.toFixed(n));
  const exp=x=>Math.abs(x)>=.001&&Math.abs(x)<100?num(x,4):x.toExponential(2).replace('e+','e');
  const meter=(x,y,w,c)=>`<rect x="${x}" y="${y}" width="${w}" height="12" fill="${c}"/>`;
  function draw(){
    const [a,b,c]=sliders.map((s,i)=>{
      const v=key==='unruh'&&!i?'10^'+s.value+' m/s²':s.value+params[i][5];
      s.previousElementSibling.textContent=v;s.setAttribute('aria-valuetext',v);return +s.value;
    });
    if(['fluid','lamb','offset'].includes(key))buttons.slice(0,2).forEach((btn,i)=>btn.setAttribute('aria-pressed',mode===i));
    let g='',msg='';
    if(key==='noise'){
      const r=10**(a/10),loss=c/100;
      const X=Math.sqrt((1-loss)/r+loss),Y=Math.sqrt((1-loss)*r+loss);
      const x=Math.cos(b*Math.PI/180),y=-Math.sin(b*Math.PI/180),sd=Math.hypot(X*x,Y*y);
      const dx=32*sd*x,dy=32*sd*y;
      g='<circle cx="111" cy="108" r="32" fill="none" stroke="white" stroke-dasharray="4 4"/>'
        +`<ellipse cx="111" cy="108" rx="${32*X}" ry="${32*Y}" fill="#8adad033" stroke="${green}" stroke-width="2"/>`
        +line(111-dx,108-dy,111+dx,108+dy,gold,3)+dot(111+dx,108+dy,3,gold)+dot(111-dx,108-dy,3,gold)
        +text(216,59,'读出标准差')+text(216,88,num(sd)+' 倍',gold)+text(216,140,'两轴乘积')+text(216,167,num(X*Y),green);
      msg='水平标准差 '+num(X)+'，竖直标准差 '+num(Y)+'。'+(loss===1?'损耗完全抹去了压缩。':sd<1?'所选方向比普通真空安静。':sd>1?'所选方向的噪声更大。':'所选方向与普通真空一样。');
    }else if(key==='fluid'){
      // Nonretarded contrast factors, equal illustrative weights.
      const term=(l,m,r)=>(l-m)/(l+m)*(r-m)/(r+m);
      const p=term(2,a,8),q=mode?term(1.5,1+(a-1)*.25,4):0;
      const sum=p+q,dir=Math.abs(sum)<1e-9?0:Math.sign(sum);
      g=meter(24,91,66,green)+meter(250,91,66,green)+text(34,77,'左 2')+text(253,77,'右 8')
        +text(93,27,'第一频段 · 响应')+text(131,79,'中 '+a,gold);
      if(dir)for(const s of [-1,1]){
        const tail=170+s*(dir===1?68:20),tip=170+s*(dir===1?20:68);
        g+=line(tail,97,tip,97,gold,3)+line(tip,97,tip+8*s*dir,91,gold,2)+line(tip,97,tip+8*s*dir,103,gold,2);
      }
      g+=text(17,148,'频段一 '+num(p,4))+text(180,148,'频段二 '+(mode?num(q,4):'关'))
        +text(18,187,'总和 '+num(sum,4)+'　'+(dir>0?'吸引':dir<0?'排斥':'抵消'),gold);
      msg='每段计算 (左−中)/(左＋中) × (右−中)/(右＋中)。'+(mode?'第二段左右为 1.5、4，中间为 '+num(1+(a-1)*.25)+'，两段等权。':'正值吸引，负值排斥。');
    }else if(key==='lamb'){
      const center=mode?0:1058,D=f=>1-.75/(1+(2*(f-center)/b)**2),Y=f=>177-129*D(f),X=f=>20+f/6;
      g=text(16,24,'剩余亚稳态信号（归一化）')+line(20,177,320,177)+dash(X(center),40,X(center),177)
        +plot(t=>Y(t*1800))+dot(X(a),Y(a),5,gold)+text(14,201,'0')+text(143,201,'900')+text(240,201,'1800 MHz');
      msg='中心 '+center+' MHz，当前信号 '+num(D(a)*100,1)+'%。'+(mode?'零频率仅标出简并极限，不代表可用零频微波测量。':'谷底的深度是示意参数，不能读作实测原子数。');
    }else if(key==='unruh'){
      const T=10**a*1.054571817e-34/(2*Math.PI*299792458*1.380649e-23);
      const logRatio=-6.62607015e-34*b*1e9/(1.380649e-23*T*Math.LN10);
      const ratio=10**logRatio;
      g=text(18,28,'昂鲁温度　'+exp(T)+' K',gold)+text(18,71,'向下速率（设为 1）')+meter(18,84,300,green)
        +text(18,131,'向上速率')+meter(18,145,300*ratio,gold)+text(18,190,logRatio< -6?'小于百万分之一':exp(ratio),gold);
      msg='向上与向下速率比的常用对数为 '+exp(logRatio)+'。'+(logRatio< -6?'金条太短，图上无法分辨，理论值仍大于零。':'换能级间距可以改变速率比，温度由加速度决定。');
    }else if(key==='higgs'){
      const X=v=>20+300*v/360,Y=v=>165-122*b/.25*((v*v-a*a)/97200)**2;
      g=text(16,24,'势能（固定比例）')+line(20,165,320,165)+dash(X(246),37,X(246),174)
        +plot(t=>Y(t*360))+dot(X(a),165,5,gold)+text(17,194,'0')+text(144,194,'180')+text(246,194,'360 GeV');
      msg='W 质量 '+num(.653*a/2,2)+' GeV，希格斯质量 '+num(Math.sqrt(2*b)*a,2)+' GeV。谷底曲率 '+num(2*b*a*a,1)+' GeV²。';
    }else if(key==='offset'){
      const shift=a*.9,other=-999-(mode?a:0);
      for(const i of [0,1]){
        const x=27+164*i,y=130-i*shift;
        g+=text(x,23,i?'改动后':'原来')+line(x,y,x+110,y,green,3)+line(x,y-40,x+110,y-40,gold,3)
          +text(x+31,y-15,'差 4');
      }
      g+=text(19,206,'引力源　'+(1000+a)+' − '+(-other)+' = '+(1000+a+other),gold);
      msg='能级差仍为 4。'+(mode?'两项等量反向调整，合计仍为 1。':'只改真空项，合计变为 '+(1000+a+other)+'。');
    }else if(key==='bubble'){
      const peak=2*b/c,zero=3*b/c,unit=b**3/c**2;
      const F=r=>r*r*(b-c*r/3),X=r=>20+r*300/5;
      // Compress the negative tail to keep the barrier visible.
      const Y=r=>105-55*Math.asinh(F(r)/unit)/(1+Math.abs(Math.asinh(F(r)/unit)) * 0.55);
      g=text(15,22,'自由能（压缩刻度）')+dash(20,105,320,105)
        +plot(t=>Y(5*t))+dot(X(peak),Y(peak),4,white)+dot(X(zero),105,4,white)+dot(X(a),Y(a),5,gold)
        +text(15,209,'0')+text(139,209,'半径 R')+text(309,209,'5');
      msg='峰顶半径 '+num(peak)+'，零点半径 '+num(zero)+'。ΔF/(4π) = '+num(F(a),4)+'。'+(a===0?'尚未形成气泡。':Math.abs(a-peak)<.00051?'在临界半径附近。':a<peak?'缩小会降低自由能。':'长大会降低自由能。');
    }
    graph.innerHTML=g;
    out.setAttribute('aria-live',timer?'off':'polite');
    out.textContent=msg;
  }
  panel.addEventListener('input',()=>{stop();draw()});
  lab.querySelector('.reset32').onclick=()=>{stop();mode=0;set(...params.map(p=>p[4]));draw()};
  draw();
})();
