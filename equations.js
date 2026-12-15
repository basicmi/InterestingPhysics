(()=>{
  const root=document.querySelector('[data-equation]'),panel=root.querySelector('.inputs31'),report=root.querySelector('.answer31');
  // contents.js runs next; register the in-panel menu after deferred scripts.
  document.addEventListener('DOMContentLoaded',()=>{
    const menu=document.getElementById('reader-open');
    if(!menu||!window.IntersectionObserver)return;
    const b=document.createElement('button');b.className='eq-menu';b.textContent='☰ 目录';
    b.setAttribute('aria-controls','reader-index');b.onclick=()=>menu.click();
    root.querySelector('.reset32').before(b);
    new IntersectionObserver(([e])=>document.body.classList.toggle('eq-visible',e.isIntersecting)).observe(root.querySelector('.lab31'));
  });
  const gold='#ffd38e',green='#90e5c8',gray='#507574',pi=Math.PI;
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const text=(x,y,t,c='white')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${t}</text>`;
  const line=(x,y,u,v,c=gray,w=1)=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const ring=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="2"/>`;
  const graph=(fn,c,dash='')=>'<polyline fill="none" stroke="'+c+'" stroke-width="2.3" stroke-dasharray="'+dash+'" points="'+seq(301,i=>fn(i/300).map(x=>x.toFixed(2)).join(',')).join(' ')+'"/>';
  const num=(x,n=2)=>Number(x.toFixed(n)).toString();
  let frame=0,play;
  const params=[],labels=[];
  function pause(){cancelAnimationFrame(frame);frame=0;if(play)play.textContent='播放'}
  function sliders(...defs){
    defs.forEach(([title,min,max,step,value,unit,format])=>{
      const label=document.createElement('label');
      label.innerHTML=title+'　<b></b><input type="range">';
      const s=label.lastChild;
      Object.assign(s,{min,max,step,defaultValue:value,value});
      s.oninput=()=>{pause();draw()};
      labels.push(()=>label.firstElementChild.textContent=format?format(+s.value):s.value+' '+unit);
      panel.append(label);params.push(s);
    });
  }
  function animate(){
    const s=params.at(-1);
    play=document.createElement('button');panel.append(play);play.textContent='播放';
    play.onclick=()=>{
      if(frame){pause();draw();return}
      if(+s.value>=+s.max)s.value=s.min;
      play.textContent='暂停';
      const start=performance.now(),v=+s.value;
      function tick(t){
        s.value=v+(s.max-s.min)*Math.max(0,t-start)/8000;
        if(+s.value>=+s.max)pause();else frame=requestAnimationFrame(tick);
        draw();
      }
      frame=requestAnimationFrame(tick);
    };
  }
  function draw(){
    const [g,msg]=model(...params.map(s=>+s.value));
    labels.forEach(fn=>fn());
    root.querySelector('.plot31').innerHTML='<svg viewBox="0 0 380 238" role="img" aria-label="'+root.querySelector('.lab31 h3').textContent+'">'+g+'</svg>';
    report.setAttribute('aria-live',frame?'off':'polite');
    if(report.textContent!==msg)report.textContent=msg;
  }
  let model;
  switch(root.dataset.equation){
    case 'force':
      sliders(['推力',1,10,1,6,'N'],['质量',2,10,1,4,'kg'],['经过时间',0,5,.01,0,'秒']);animate();
      model=(F,m,t)=>{
        const a=F/m,s=u=>u<=2?a*u*u/2:2*a*(u-1),v=a*Math.min(2,t),x=u=>25+8*s(u);
        let g=text(190,28,t<2?'持续推车':'已松手 · 忽略摩擦')+line(12,140,370,140);
        for(let i=0;i<=5;i++)if(i<=t)g+=dot(x(i),82,4,green);
        g+=line(x(t)-14,115,x(t)+14,115,gold,19)+dot(x(t)-9,132,6,green)+dot(x(t)+9,132,6,green);
        for(let i=0;i<=40;i+=10)g+=line(25+i*8,140,25+i*8,150)+text(25+i*8,169,i+' m');
        return [g+text(190,203,'速度 '+num(v)+' m/s　 ·　 位移 '+num(s(t))+' m',gold),'每秒留下一个绿点。前两秒加速度为 '+num(a)+' m/s²，松手后的速度保持在 '+num(2*a)+' m/s。'];
      };break;
    case 'gravity':
      sliders(['外圈半径',1,4,.1,2,'AU'],['经过时间',0,8,.01,0,'年']);animate();
      model=(r,t)=>{
        const T=r**1.5;
        let g=dot(190,117,6,gold);
        for(const R of [r,1]){
          const a=2*pi*t/R**1.5;
          g+=ring(190,117,22*R,gray)+dot(190+22*R*Math.cos(a),117-22*R*Math.sin(a),R===1?4:6,R===1?'white':green);
        }
        return [g+text(190,225,'外圈周期 '+num(T)+' 年　 ·　 '+num(360/T,1)+'° / 年',green),'只计太阳的引力，以地球公转周期为 1 年。外圈速度是内圈的 '+num(1/Math.sqrt(r),3)+' 倍。两者的半径相同时，轨道重合。'];
      };break;
    case 'heat':
      sliders(['细纹阶数',3,7,2,5,'阶'],['无量纲时间 αt/L²',0,.03,.0001,.003,'']);animate();
      model=(n,t)=>{
        const decay=k=>Math.exp(-pi*pi*k*k*t);
        const curve=u=>x=>[20+340*x,183-100*Math.sin(pi*x)*Math.exp(-pi*pi*u)-40*Math.sin(n*pi*x)*Math.exp(-pi*pi*n*n*u)];
        return [text(190,24,'相对端点的温差')+line(20,183,360,183)+graph(curve(0),gold,'5 4')+graph(curve(t),green)+text(190,217,'棒的左端　　　　　　　　　右端'),'主波保留 '+num(100*decay(1),1)+'%，细纹保留 '+num(100*decay(n),5)+'%。横轴是位置，纵轴是相对端点的温差。'];
      };break;
    case 'maxwell':
      sliders(['传播方向',0,1,1,1,'',v=>v?'向右 →':'← 向左'],['画面内的波长数',1,4,1,2,'个'],['时间',0,2,.005,0,'周期']);animate();
      model=(d,n,t)=>{
        const sign=d?1:-1,w=x=>Math.cos(2*pi*(n*x-sign*t));
        let g='';
        for(const [y,c,f,name] of [[68,gold,1,'电场 Eᵧ'],[179,green,sign,'磁场 cBz']]){
          g+=text(190,y-43,name,c)+line(15,y,365,y)+graph(x=>[15+x*350,y-f*33*w(x)],c)+dot(190,y-f*33*w(.5),4,'white');
        }
        return [g,'真空平面波沿 x 轴运动。电场沿 y 轴，磁场沿 z 轴。固定在时间零点翻转方向，E 不变，B 反向，能流 E × B 随之反向。图中时间以各自周期为单位。'];
      };break;
    case 'entropy':
      sliders(['粒子总数',8,40,2,20,'颗'],['左侧所占比例',0,100,1,50,'%']);
      model=(N,p)=>{
        const n=Math.round(N*p/100),c=[1];
        for(let i=1;i<=N;i++)c.push(Math.round(c[i-1]*(N+1-i)/i));
        const w=342/(N+1);
        let g=text(190,23,'左边 '+n+' 颗　 ·　 右边 '+(N-n)+' 颗');
        c.forEach((v,i)=>{const x=19+(i+.5)*w;g+=line(x,183,x,183-Math.max(1,138*v/c[N/2]),i===n?gold:green,w*.79)});
        g+=text(29,204,'0')+text(190,204,N/2)+text(350,204,N)+text(190,227,'左侧粒子数');
        return [g,'最接近该比例的是 '+n+' 颗。共 '+c[n].toLocaleString('zh-CN')+' 种分法，概率 '+(c[n]*100/2**N).toPrecision(4)+'%，S/kB = '+num(Math.log(c[n]),3)+'。柱高按峰值归一，极小值保留一像素。'];
      };break;
    case 'energy':
      sliders(['最初存入',1,100,1,10,'kWh'],['已逸出比例',0,100,1,20,'%']);
      model=(k,p)=>{
        const left=k*(1-p/100),mass=left*3.6e6/299792458**2*1e12;
        let g=text(190,32,'最初储能 '+k+' kWh')+'<rect x="27" y="65" width="326" height="74" rx="6" fill="none" stroke="#a7c9bd" stroke-width="2"/>';
        g+=line(36,102,36+308*(1-p/100),102,green,55)+text(190,175,'盒内还保留 '+num(left)+' kWh')+text(190,211,'质量增加 '+num(mass,3)+' 纳克',gold);
        return [g,'横条按最初存入的能量归一。盒内电池即使全放电，只要热没有逸出，整盒的静质量就不变。忽略物质交换和整体反冲。'];
      };break;
    case 'gravity-field':
      sliders(['透镜质量',.25,4,.25,1,'倍'],['光源偏角 β',-2,2,.05,1,'']);
      model=(m,b)=>{
        const d=Math.sqrt(b*b+4*m),a=(b+d)/2,z=(b-d)/2,X=v=>190+49*v;
        let g=text(190,23,'爱因斯坦角半径 '+num(Math.sqrt(m),3))+line(14,119,366,119)+dot(190,119,8,'#040d13')+ring(X(b),119,11,green);
        if(b===0)g+=ring(190,119,49*Math.sqrt(m),gold);
        else g+=dot(X(a),119,5,gold)+dot(X(z),119,5,gold);
        return [g+text(190,228,b===0?'完全对齐 · 爱因斯坦环':'两像位置 '+num(z,3)+' 和 '+num(a,3),gold),'距离固定，角度以基准质量的爱因斯坦角为单位。质量变为四倍，环半径变为两倍。点的大小仅作标记，不代表亮度。'];
      };break;
    case 'schrodinger':
      sliders(['盒宽 L',.5,2,.1,1,'nm'],['量子数 n',1,5,1,2,'']);
      model=(L,n)=>{
        const width=160*L,X=x=>190+width*(x-.5),wave=x=>Math.sin(n*pi*x);
        let g=line(X(0),16,X(0),207)+line(X(1),16,X(1),207)+line(X(0),69,X(1),69)+line(X(0),190,X(1),190);
        g+=graph(x=>[X(x),69-33*wave(x)],gold)+graph(x=>[X(x),190-50*wave(x)**2],green);
        return [g+text(190,24,'波函数 · 固定时刻',gold)+text(190,126,'概率密度',green)+text(190,228,'能量 '+num(.37603*(n/L)**2,4)+' eV'),'两幅图各按峰值缩放。盒内有 '+(n-1)+' 个节点。波函数可以为负，概率密度总是非负。基态的能量也不为零。'];
      };break;
    case 'dirac':
      sliders(['动量 p / (mc)',-3,3,.05,1,'']);
      model=x=>{
        const E=u=>Math.sqrt(1+u*u),X=u=>190+54*u,Y=e=>118-27*e;
        let g=line(18,118,362,118)+line(190,16,190,218);
        for(const [f,c,d] of [[E,gold,''],[p=>-E(p),green,''],[p=>1+p*p/2,'white','4 4']]){
          g+=graph(u=>[X(6*u-3),Y(f(6*u-3))],c,d);
          if(Y(f(x))>0)g+=dot(X(x),Y(f(x)),4,c);
        }
        return [g+text(190,232,'横轴 p / (mc)　 ·　纵轴 E / (mc²)'),'正能支 '+num(E(x),4)+'，负能支 −'+num(E(x),4)+'，经典近似 '+num(1+x*x/2,4)+'。虚线超出画框时仍可比较数值。'];
      };break;
    case 'standard':
      sliders(['选择粒子',0,2,1,1,'',i=>['电子','μ 子','τ 子'][i]],['真空值 v',123,492,1,246,'GeV']);
      model=(i,v)=>{
        const masses=[.510999,105.658,1776.86],names=['电子','μ 子','τ 子'];
        let g=text(190,26,'质量 / MeV　 ·　 对数刻度');
        for(let j=-1;j<=4;j++)g+=line(78+53*(j+1),46,78+53*(j+1),193)+text(78+53*(j+1),216,['0.1','1','10','100','10³','10⁴'][j+1]);
        masses.forEach((m,j)=>{
          const x=78+53*(1+Math.log10(m*v/246)),y=72+j*46,c=j===i?gold:green;
          g+=text(37,y+5,names[j],c)+line(78,y,x,y,c,4)+dot(x,y,6,c);
        });
        return [g,names[i]+'的 y ≈ '+(masses[i]*Math.sqrt(2)/246000).toExponential(3)+'，质量约 '+num(masses[i]*v/246,4)+' MeV。用已知质量反算 y，再作假想变化。三种质量之间的比值不变。'];
      };break;
  }
  root.querySelector('.reset32').onclick=()=>{pause();params.forEach(s=>s.value=s.defaultValue);draw()};
  document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();draw()}});
  window.addEventListener('pagehide',pause);
  draw();
})();
