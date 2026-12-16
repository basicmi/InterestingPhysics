(() => {
  const lab=document.querySelector('#demo'),key=lab.dataset.case;
  const graph=lab.querySelector('svg'),panel=lab.querySelector('.inputs31'),out=lab.querySelector('.answer31');
  const params={
    zeno:[['标线编号',1,30,1,5,'']],
    planck:[['ℏ 的指数',-2,2,.5,0,''],['G 的指数',-2,2,.5,0,''],['c 的指数',-3,2,.5,0,''],['系数',1,5,1,1,'']],
    boost:[['列车速度 / 光速',-.9,.9,.05,.6,'']],
    chain:[['内部事件数',1,48,1,18,'']],
    spin:[1,2,3].map(i=>['边 '+i+' 的自旋',0,3,.5,i===1?1:0,'']),
    surface:[['半径倍数',1,8,.1,2,''],['起始装填',10,100,5,50,'%']],
    arcs:[['间隔 d',.05,1.5,.001,.25,'']],
    burst:[['假设源头等待占比',0,100,1,0,'%']]
  }[key];
  const gold='#ffd08b',green='#8adad0',white='#fff9ed';
  const text=(x,y,t,c=white)=>`<text x="${x}" y="${y}" fill="${c}">${t}</text>`;
  const line=(x,y,u,v,c=green,w=1.6)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}"/>`;
  const dot=(x,y,r,c=white)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  panel.innerHTML=params.map(([name,min,max,step,start])=>
    `<label>${name}　<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('');
  const sliders=[...panel.querySelectorAll('input')];
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const labels={
    zeno:['直接走过','每道闸停 1 秒'],
    planck:['检查标准组合','清空指数'],
    boost:['显示点阵','只看一对'],
    chain:['时空坐标','只看顺序','换一批点'],
    spin:['一条 j＝1','两条 j＝½','三条边'],
    surface:['半径翻倍','扩大五倍'],
    arcs:['自动选短','各自成弧','内外配对','临界附近'],
    burst:['最早低能光','主爆发','超 100 MeV','超 1 GeV']
  }[key];
  const row=document.createElement('div');panel.append(row);
  let mode=0,sample=0;
  const set=(...vs)=>vs.forEach((v,i)=>sliders[i].value=v);
  const toggles={zeno:2,boost:2,chain:2,arcs:3,burst:4}[key]||0;
  const buttons=labels.map((s,i)=>{
    const btn=document.createElement('button');row.append(btn);btn.textContent=s;
    btn.onclick=()=>{
      if(i<toggles)mode=i;
      else if(key==='planck')set(...(i?[0,0,0]:[.5,.5,-1.5]));
      else if(key==='chain')sample++;
      else if(key==='spin')set(...[[1,0,0],[.5,.5,0],[.5,.5,1]][i]);
      else if(key==='surface')set(i?5:2);
      else if(key==='arcs'){mode=0;set(.414)}
      draw();
    };
    return btn;
  });
  const num=(x,n=3)=>+x.toFixed(n);
  const dash=(x,y,u,v)=>'<g stroke-dasharray="4 4">'+line(x,y,u,v,white,1)+'</g>';
  const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/>`;
  function chain(n){
    // Uniform light-cone coordinates on a fixed causal interval.
    let seed=1987+sample;
    const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)+.5)/4294967296;
    const points=[[0,0],...seq(n,()=>[rnd(),rnd()]),[1,1]].sort((p,q)=>p[0]-q[0]);
    const pred=points.map(([u,v],i)=>seq(i,j=>j).filter(j=>points[j][0]<u&&points[j][1]<v));
    const heights=[0],prev=[-1],links=[];
    for(let i=1;i<n+2;i++){
      const j=pred[i].reduce((x,y)=>heights[x]>=heights[y]?x:y);
      prev.push(j);heights.push(1+heights[j]);
      for(const k of pred[i])if(!pred[i].some(m=>pred[m].includes(k)))links.push([k,i]);
    }
    const length=heights.at(-1),counts=seq(length+1,()=>0),rank=heights.map(h=>++counts[h]);
    const xy=points.map(([u,v],i)=>mode?[12+244*rank[i]/(1+counts[heights[i]]),198-180*heights[i]/length]:[134+119*(u-v),198-90*(u+v)]);
    let g=links.map(([i,j])=>line(...xy[i],...xy[j],'#417272',.9)).join('');
    const best=new Set();
    for(let i=n+1;i>=0;i=prev[i]){
      best.add(i);if(i)g+=line(...xy[i],...xy[prev[i]],gold,2.5);
    }
    xy.forEach((p,i)=>g+=dot(...p,best.has(i)?4:2.6,best.has(i)?gold:green));
    g+=text(251,66,'总点数')+text(251,91,n+2,green)+text(251,131,'最长链')+text(251,156,length+' 步',gold);
    return [g,'样本 '+(sample+1)+'，最长链含 '+(length+1)+' 个事件，共 '+length+' 步。上下端点也计入。细线只连没有中间事件的相邻前后关系，由下向上读。'];
  }
  function draw(){
    const [a,b,c,d]=sliders.map((el,i)=>{
      el.previousElementSibling.textContent=el.value+params[i][5];el.setAttribute('aria-valuetext',el.previousElementSibling.textContent);return +el.value;
    });
    buttons.slice(0,toggles).forEach((el,i)=>el.setAttribute('aria-pressed',i===mode));
    let g='',msg='';
    if(key==='zeno'){
      const left=100/2**a,t=100-left,x=n=>19+n*2.3;
      g=dash(x(100),16,x(100),176)+text(257,30,'100 秒');
      [t,t+mode*a].forEach((v,i)=>{
        const y=74+i*76,col=i?gold:green;
        g+=text(17,y-27,(i?'含停留 ':'纯行走 ')+num(v,8)+' 秒',col)+line(19,y,x(130),y,'#567675')+line(19,y,x(v),y,col,5);
        for(let j=1;j<=a;j++)g+=dot(x(100-100/2**j+i*mode*j),y,3,col);
      });
      g+=text(15,199,'0')+text(257,199,'130 秒');
      msg='离门还差 '+(left<.001?left.toExponential(3):num(left,6))+' 米。累计停留 '+a*mode+' 秒。'+(mode?'停留没有上限。':'行走时间趋近 100 秒。');
    }else if(key==='planck'){
      const dims=[a-b,2*a+3*b+c,-a-2*b-c],ok=dims.every((v,i)=>v===[0,1,0][i]);
      g=text(12,28,'单位')+text(125,28,'当前指数')+text(238,28,'目标指数');
      dims.forEach((v,i)=>{
        const y=76+51*i;
        g+=line(14,y-30,323,y-30,'#497574',1)+text(15,y,['千克','米','秒'][i])+text(148,y,v,v===[0,1,0][i]?green:gold)+text(263,y,[0,1,0][i]);
      });
      msg=ok?'量纲为长度。结果约 '+num(d*1.616255,6)+' × 10⁻³⁵ 米。'+(d===1?'这是标准普朗克长度。':'乘上常数仍然符合量纲。'):'尚未得到长度。金色表示仍需调整的单位指数。';
    }else if(key==='boost'){
      const gamma=1/Math.sqrt(1-a*a),P=(x,t)=>[142+36*gamma*(x-a*t),95-36*gamma*(t-a*x)];
      g=dash(52,185,232,5)+dash(52,5,232,185)+line(12,95,309,95,'#476a6b')+line(142,4,142,188,'#476a6b');
      if(!mode)for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
        const [x,y]=P(i,j);if(x>10&&x<317&&y>6&&y<180)g+=dot(x,y,2.2,green);
      }
      const p=P(0,0),q=P(1,0);
      g+=line(...p,...q,gold,2)+dot(...p,4,gold)+dot(...q,4,gold)+text(121,92,'A',gold)+text(q[0]+7,q[1]+5,'B',gold)+text(14,206,'横轴 x′　纵轴 ct′　虚线为光路');
      msg='Δx′ = '+num(gamma,4)+'，cΔt′ = '+num(-a*gamma,4)+'。两者平方之差 = '+num(gamma**2-(a*gamma)**2,5)+'。';
    }else if(key==='chain'){
      [g,msg]=chain(a);
    }else if(key==='spin'){
      const q=[a,b,c].map(j=>Math.sqrt(j*(j+1)));
      g='<polygon points="17,113 70,77 318,77 265,113" fill="#427272"/>';
      q.forEach((v,i)=>{
        const x=75+i*91;
        if(v)g+=line(x,44,x,146,green,v+1)+dot(x,95,5,gold);
        g+=text(x-25,28,'j='+[a,b,c][i])+text(x-28,173,num(v),gold);
      });
      g+=text(13,203,'下排　各穿刺点的面积贡献');
      msg='总面积 = '+num(q.reduce((x,y)=>x+y),5)+' × 8πγℓₚ²。自旋标签总和为 '+(a+b+c)+'。';
    }else if(key==='surface'){
      const area=a*a,vol=a**3,need=vol*b/100,scale=289/Math.max(area,need);
      g=text(16,24,'半径 × '+a+'　体积 × '+num(vol));
      [area,need].forEach((v,i)=>{
        const y=65+i*73,col=i?gold:green;
        g+=text(16,y,(i?'固定密度需求 ':'黑洞熵标尺 ')+num(v,4),col)+rect(16,y+10,scale*v,15,col);
      });
      g+=text(16,202,'单位　基准黑洞的熵');
      msg='需求占标尺的 '+num(a*b)+'%。半径达到初始的 '+num(100/b)+' 倍时相等。当前黑洞熵约 '+(Math.PI*area/(1.616255e-35**2*Math.LN2)).toExponential(3)+' 比特。';
    }else if(key==='arcs'){
      const gap=Math.log(a*(2+a)),connected=mode===2||(!mode&&gap<0),w=280/(2+a);
      const arc=(x,y)=>`<path d="M ${x} 40 A ${(y-x)/2} ${(y-x)/2} 0 0 0 ${y} 40" stroke="${green}" stroke-width="2" fill="none"/>`;
      g=text(14,22,connected?'内外配对':'各自成弧')+text(207,22,'d = '+a,gold)
        +line(15,40,325,40,'#819697')+line(30,40,30+w,40,gold,5)+line(310-w,40,310,40,gold,5)
        +(connected?arc(30,310)+arc(30+w,310-w):arc(30,30+w)+arc(310-w,310))
        +text(16,205,'内外减分开　'+num(gap,4)+'　'+(connected===(gap<0)?'较短':'较长'));
      msg='主导互信息（略去共同系数）= '+num(Math.max(0,-gap),5)+'。'+(Math.abs(gap)<.002?'接近换线点，两种长度几乎相同。':gap<0?'内外配对更短。':'各自成弧更短。');
    }else if(key==='burst'){
      const starts=[-30,530,648,730],limits=['1.19','3.42','5.63','10.0'];
      const budget=829-starts[mode],wait=budget*a/100,X=t=>22+296*(t+30)/859;
      g=text(14,23,'触发前 30 ms')+text(206,23,'＋829 ms',gold)+dash(X(0),34,X(0),179);
      starts.forEach((v,i)=>{
        const y=53+36*i,col=mode===i?gold:green;
        g+=line(X(v),y,318,y,col,i===mode?4:1.5)+dot(X(v),y,3,col)+dot(318,y,4,gold)
          +text(v<0?44:52,y-5,(v>0?'+':'')+v+' ms',col);
      });
      if(wait>0)g+=line(X(starts[mode]),53+36*mode,X(starts[mode]+wait),53+36*mode,white,4);
      g+=text(12,202,'论文下限　抑制能标 > '+limits[mode]+' 倍普朗克能标',gold);
      msg='间隔 '+budget+' ms。白段为假设的源头等待 '+num(wait,2)+' ms，金段为传播预算，至多 '+num(budget-wait,2)+' ms。对应论文表 2（'+'abcd'[mode]+'）。';
    }
    graph.innerHTML=g;out.textContent=msg;
  }
  panel.oninput=draw;
  lab.querySelector('.reset32').onclick=()=>{mode=sample=0;set(...params.map(p=>p[4]));draw()};
  draw();
})();
