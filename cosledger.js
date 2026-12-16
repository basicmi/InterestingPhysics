(() => {
  const lab=document.querySelector('#demo'),key=lab.dataset.case;
  const graph=lab.querySelector('svg'),panel=lab.querySelector('.inputs31'),out=lab.querySelector('.answer31');
  const params={
    mirror:[['镜速 / 光速',-.5,.5,.001,.333,'']],
    tower:[['塔高',0,100,.5,22.5,' 米']],
    pulse:[['红移 z',0,1.2,.01,1,'']],
    thermometer:[['温度指数 α',0,1.2,.01,1,'']],
    pressure:[['体积倍数',1,8,.1,8,''],['压强比 w',-3,1,1,0,'']],
    curve:[['径向距离 χ',.3,1.5,.001,.8,'']],
    fate:[['从今天起的时间',0,2.2,.01,1,' 个哈勃时间']]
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
  const controls={
    mirror:['迎面驶来','停住','向远处走'],
    tower:['哈佛塔','高度加倍'],
    pulse:['膨胀','只损失能量','DES 拟合'],
    thermometer:['一氧化碳','水分子'],
    pressure:['冷物质','辐射','真空'],
    curve:['正曲率','平直','负曲率','匹配原视角'],
    fate:['今天','转向时刻','继续到收缩期']
  }[key];
  const turn=Math.atan(Math.sqrt(2))/(1.5*Math.sqrt(.5));
  let mode=0;
  const row=document.createElement('div');
  panel.append(row);
  const buttons=controls.map((s,i)=>{
    const btn=document.createElement('button');btn.textContent=s;row.append(btn);
    btn.onclick=()=>{
      stop();
      if(key==='curve'&&i===3)sliders[0].value=[Math.asin(.8),.8,Math.asinh(.8)][mode];
      else if(key==='pressure')sliders[1].value=[0,1,-3][i];
      else if(['mirror','tower','fate'].includes(key))sliders[0].value=({mirror:[-.333,0,.333],tower:[22.5,45],fate:[0,turn,2.2]})[key][i];
      else mode=i;
      draw();
    };
    return btn;
  });
  let timer,play;
  function stop(){
    clearInterval(timer);timer=null;
    if(play)play.textContent='播放演化';
  }
  if(key==='fate'){
    play=document.createElement('button');
    play.textContent='播放演化';row.prepend(play);
    play.onclick=()=>{
      if(timer){stop();return}
      if(+sliders[0].value>=2.2)sliders[0].value=0;
      play.textContent='暂停';
      timer=setInterval(()=>{
        sliders[0].stepUp();
        draw();
        if(+sliders[0].value>=2.2)stop();
      },55);
    };
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
    window.addEventListener('pagehide',stop);
  }
  const dash=(x,y,u,v)=>'<g stroke-dasharray="4 5">'+line(x,y,u,v,white,1)+'</g>';
  const plot=(fn,c=green)=>path(seq(301,i=>[24+i,fn(i/300)]),c);
  const f=(v,n=2)=>Number(v.toFixed(n));
  function draw(){
    const a=+sliders[0].value;
    const w=key==='pressure'?+sliders[1].value/3:0;
    sliders.forEach((s,i)=>s.previousElementSibling.textContent=(i?(w===1/3?'1/3':w===-1/3?'−1/3':w):s.value)+params[i][5]);
    for(const s of sliders)s.setAttribute('aria-valuetext',s.previousElementSibling.textContent);
    buttons.forEach((btn,i)=>{
      if(['pulse','thermometer','curve'].includes(key)&&i<3)btn.setAttribute('aria-pressed',mode===i);
      if(key==='pressure')btn.setAttribute('aria-pressed',[0,1/3,-1][i]===w);
    });
    let g='',msg='';
    if(key==='mirror'){
      const r=(1-a)/(1+a);
      [1,r].forEach((k,i)=>{
        const y=65+i*94,c=i?gold:green;
        g+=text(17,y-36,i?'← 反射波':'入射波 →',c)+text(203,y-36,f(500/k,1)+' nm',c)
          +line(24,y,324,y,'#507575')+plot(t=>y-22*Math.sin(t*10*Math.PI*k),c);
      });
      msg='反射能量为入射的 '+f(r*100)+'%。每入射 1 J，'+(a===0?'静止镜面获得冲量，机械功为零。':a>0?'镜面一侧得到 '+f(1-r,4)+' J。':'运动装置为光额外提供 '+f(r-1,4)+' J。');
    }else if(key==='tower'){
      const d=9.81*a/(299792458**2)*1e15,y=56+10*d;
      g=text(14,25,'相对频差　× 10⁻¹⁵')+dash(30,56,312,56)
        +path([[36,56],[166,y],[302,56]],gold)+dot(36,56,4)+dot(166,y,5,gold)+dot(302,56,4)
        +text(143,y+20,f(-d,3),gold)+text(18,207,'发射')+text(142,207,'塔顶')+text(276,207,'返回');
      msg='塔顶频率相对变化 '+f(-d,3)+' × 10⁻¹⁵。补偿所需的一阶多普勒速度大小约 '+f(9.81*a/299792458*1e6,3)+' 微米/秒。回到原处，净频移为零。';
    }else if(key==='pulse'){
      const b=[1,0,1.003][mode],r=(1+a)**b;
      const light=(t,k)=>165-115*Math.exp(-1*((t*100-35)/k)**2/(t<.35?150:450));
      g=text(18,25,'近处 20 天',green)+text(144,25,'远处 '+f(20*r,3)+' 天',gold)
        +line(24,165,324,165)+plot(t=>light(t,1))+plot(t=>light(t,r),gold)
        +dash(129,44,129,165)+dash(129+60*r,44,129+60*r,165)
        +text(20,192,'−35 天')+text(118,192,'峰值')+text(259,192,'＋65 天');
      msg='b = '+b+'，时间拉伸 '+f(r,4)+' 倍。'+['波长和到达间隔一起拉长。','波长变化，两个标记的间隔不变。','使用论文的中心拟合值。'][mode];
    }else if(key==='thermometer'){
      const T=z=>2.725*(1+z)**a,Y=v=>177-v*4.15,X=z=>24+300*z/7;
      const obs=[[2.41837,8.43,9.87],[6.34,16.4,30.2]];
      g=text(12,21,'温度 K')+text(146,21,'模型',green)+text(219,21,'观测范围',gold)
        +line(24,177,324,177)+line(24,32,24,177)+plot(t=>Y(T(t*7)));
      for(const v of [10,20,30])g+=text(2,Y(v)+5,v);
      obs.forEach(([z,l,u],i)=>{
        const x=X(z),c=i===mode?gold:white;
        g+=line(x,Y(l),x,Y(u),c,3)+line(x-7,Y(l),x+7,Y(l),c)+line(x-7,Y(u),x+7,Y(u),c)
          +dot(x,Y(T(z)),3,green)+text(x-34,201,'z='+f(z,3),c);
      });
      const [z,l,u]=obs[mode],v=T(z);
      msg='T = 2.725 × (1＋z)ᵅ。'+controls[mode]+'测得 '+l+' 至 '+u+' K，模型为 '+f(v,3)+' K，'+'落在'+'该范围'+(v>=l&&v<=u?'内。':'外。');
    }else if(key==='pressure'){
      const E=v=>v**(-w),Y=v=>98-23*Math.log2(v),X=24+(a-1)*300/7;
      g=text(16,20,'能量 E',gold)+text(167,20,'密度 ρ',green)+dash(24,98,324,98)
        +text(4,103,'1')+plot(t=>Y(E(1+7*t)/(1+7*t)))+plot(t=>Y(E(1+7*t)),gold)
        +dot(X,Y(E(a)),4,gold)+dot(X,Y(E(a)/a),4,green)+text(18,207,'体积 1')+text(267,207,'体积 8');
      msg='能量变为 '+f(E(a),4)+' 倍，密度变为 '+f(E(a)/a,4)+' 倍。'+(w===-1?'真空密度保持不变。':w===0?'冷物质能量保持不变。':w>0?'正压，膨胀时能量减少。':'负压，膨胀时能量增加。');
    }else if(key==='curve'){
      const S=[Math.sin,x=>x,Math.sinh][mode],d=S(a),angle=x=>.1/x*180/Math.PI;
      g=text(13,23,'小尺张角　度')+text(209,23,controls[mode],gold);
      [.8,d].forEach((v,i)=>{
        const y=64+88*i,x=24+136*v,c=i?gold:green;
        g+=line(24,y,x,y-6.8,c)+line(24,y,x,y+6.8,c)+line(x,y-6.8,x,y+6.8,c,4)+dot(24,y,3,c)
          +text(16,y+32,(i?'当前 ':'基准 ')+'D = '+f(v,3)+'　角度 '+f(angle(v),2)+'°',c);
      });
      msg='横向共动距离 D = '+['sin χ','χ','sinh χ'][mode]+'。'+(Math.abs(d-.8)<.001?'与基准视角匹配（滑块精度内）。':'改变径向距离也能改变视角。')+'图中把 D 画成直线便于比较。';
    }else if(key==='fate'){
      // Solve Friedmann with matter and Lambda, using H0 times elapsed time.
      const L=[.7,0,-.5],colors=[gold,green,white],u=t=>1.5*Math.sqrt(.5)*t;
      const scale=(t,k)=>k===0?(Math.cosh(1.5*Math.sqrt(.7)*t)+Math.sinh(1.5*Math.sqrt(.7)*t)/Math.sqrt(.7))**(2/3)
        :k===1?(1+1.5*t)**(2/3):(Math.cos(u(t))+Math.sin(u(t))/Math.sqrt(.5))**(2/3);
      const X=t=>24+300*t/2.2,Y=v=>178-v*20;
      g=dash(24,Y(1),324,Y(1))+dash(X(a),40,X(a),178)+text(10,201,'今天')+text(215,201,'2.2 哈勃时间');
      L.forEach((l,k)=>{
        g+=text(12+108*k,24,'ΩΛ '+(l>0?'+':'')+l,colors[k])+plot(t=>Y(scale(t*2.2,k)),colors[k])+dot(X(a),Y(scale(a,k)),4,colors[k]);
      });
      msg='约 '+f(a*139.7,1)+' 亿年后，尺度因子（正、零、负）为 '+L.map((_,k)=>f(scale(a,k),3)).join('、')+'。负常数模型'+(Math.abs(a-turn)<.005?'在转向点附近。':a<turn?'仍在膨胀。':'已经收缩。')+'图例为 ΩΛ，时间换算假设 H₀＝70 km/s/Mpc。';
    }
    graph.innerHTML=g;
    out.setAttribute('aria-live',timer?'off':'polite');
    out.textContent=msg;
  }
  panel.addEventListener('input',()=>{stop();draw()});
  lab.querySelector('.reset32').onclick=()=>{
    stop();mode=0;sliders.forEach((s,i)=>s.value=params[i][4]);draw();
  };
  draw();
})();
