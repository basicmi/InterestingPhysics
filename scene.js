(()=>{
  const root=document.querySelector('#scene'),stage=root.querySelector('.stage25');
  stage.innerHTML='<svg viewBox="0 0 416 266" role="img"></svg><div class="controls25"></div><div class="reading25" role="status"></div>';
  // Keep the floating chapter control clear of sliders and readings on phones.
  const tab=document.getElementById('reader-open');
  if(tab&&window.IntersectionObserver){
    const local=document.createElement('button');
    local.type='button';local.className='scene-menu';local.textContent='☰ 目录';
    local.setAttribute('aria-controls','reader-index');
    local.onclick=()=>tab.click();
    root.querySelector('.stamp').append(local);
    new IntersectionObserver(([entry])=>{
      document.body.classList.toggle('scene-active',entry.isIntersecting);
    }).observe(root);
  }
  const svg=stage.firstChild,controls=svg.nextSibling,report=stage.lastChild;
  const amber='#ffd08c',mint='#89dec4',muted='#527477';
  const line=(x,y,u,v,c=muted,w=1)=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const label=(x,y,t,v=false)=>`<text x="${x}" y="${y}" text-anchor="middle" class="${v?'value':''}">${t}</text>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  function buttons(names,action){
    const row=document.createElement('div');row.className='buttons25';controls.append(row);
    return names.map((name,i)=>{
      const b=document.createElement('button');b.textContent=name;b.type='button';
      b.onclick=()=>action(i);row.append(b);return b;
    });
  }
  function select(group,i){group.forEach((b,k)=>b.setAttribute('aria-pressed',k===i))}
  function range(title,max,change){
    const el=document.createElement('label');el.innerHTML=title+'<input type="range" min="0" max="'+max+'" value="0">';
    controls.append(el);const input=el.lastChild;input.oninput=()=>change(+input.value);return input;
  }
  function air(){
    svg.setAttribute('aria-label','多姆山往返路线与两根按比例绘制的水银柱');
    const names=['花园出发','登顶','下山途中','回到花园'],h=[315.5,278,300,315.5];
    let station=0,open=false,weather=0;
    const route=buttons(names,i=>{station=i;draw()});
    const [key]=buttons(['查看留守记录'],()=>{open=!open;weather=0;draw()});
    const slider=range('假设天气使两地同时下降 0–12 线',12,v=>{weather=v;draw()});
    function draw(){
      select(route,station);key.textContent=open?'收起留守记录':'查看留守记录';
      slider.parentNode.hidden=!open||!station;
      slider.parentNode.style.display=open&&station?'block':'none';
      const w=station?weather:0;slider.value=w;
      const unit=x=>Math.floor(x/12)+' 寸 '+x%12+' 线';
      const pts=[[32,189],[151,58],[94,119],[32,189]];
      let g='<path d="M0 198L42 176 69 135 92 120 150 49 177 89 209 145V211H0Z" fill="#245053"/>';
      g+=line(32,189,151,58,mint,2)+label(70,40,'多姆山')+label(60,233,'花园');
      pts.slice(0,3).forEach(([x,y])=>{g+=dot(x,y,5,mint)});
      g+=dot(...pts[station],10,amber)+dot(...pts[station],4,'#19343b');
      [h[station]-w,h[0]-w].forEach((v,i)=>{
        const x=238+i*113,c=i?mint:amber;
        g+=label(x,29,i?'留守管':'随行管')+line(x,55,x,213,'#799797',21)+line(x,56,x,213,'#102529',17);
        for(let j=0;j<=30;j++)g+=line(x-11,213-j*5.1,x-(j%5?15:21),213-j*5.1);
        if(!i||open)g+=line(x,213-v*.425,x,213,c,13)+line(x-19,213,x+19,213,c,7);
        else g+=label(x,136,'？');
        g+=label(x,249,i&&!open?'未拆封':unit(v));
      });
      svg.innerHTML=g;
      report.textContent=(w?'假设天气变化 · 两地同降 '+w+' 线。':'史料读数 · ')+names[station]+'，随行管读到 '+unit(h[station]-w)+'。'+
        (!open?(station?'若只有这一根管，你能分清天气与高度的影响吗？':'先到山顶，再打开留守记录。'):
        '留守管为 '+unit(h[0]-w)+'。'+['两管起点一致，先排除仪器间的固定偏差。','两地相差 37.5 线。拖动天气滑块，观察差值。共同变化会抵消，两处不同的天气仍可能造成误差。','差距缩至 15.5 线。沿途再量一次，给“随高度而变”多了一次检验。','差值回到零。历史记录中留守管全天未变，两管重聚时仍然一致。'][station]);
    }
    draw();
  }
  function prism(){
    svg.setAttribute('aria-label','棱镜分光、透镜会聚及移动光屏上的红绿蓝光斑');
    let block=0,t=100;
    const stops=buttons(['全部通过','遮红','遮绿','遮蓝'],i=>{block=i;draw()});
    const slide=range('移动光屏 · 透镜 → 焦点 → 焦点后',145,v=>{t=v;draw()});slide.value=t;
    buttons(['看焦点','移到焦点后'],i=>{slide.value=t=i?145:100;draw()});
    function draw(){
      select(stops,block);
      const x=172+145*t/100;
      let g=label(68,28,'棱镜')+label(170,28,'透镜')+label(315,28,'会聚点')+
        line(9,139,67,89,'white',4)+'<path d="M40 124L67 48 99 124Z" fill="#81cdbb44" stroke="#bde8e1"/><path d="M172 39Q148 89 172 139Q196 89 172 39" fill="#8bc6d177" stroke="#bde8e1"/>'+
        line(317,37,317,142)+line(x,40,x,143,amber,3)+label(Math.min(x,385),163,'光屏')+
        '<rect x="12" y="180" width="392" height="74" rx="8" fill="#020504"/>'+label(62,222,'屏上光斑');
      const colors=['#ff4343','#4cfa85','#598aff'];
      for(let i=0;i<3;i++){
        const y=89+37*(i-1),c=colors[i];
        g+=line(67,89,162,y,c,2);
        if(block===i+1){g+=line(160,y-10,160,y+10,amber,7);continue}
        g+=line(162,y,172,y,c,2)+line(172,y,x,89+(y-89)*(1-t/100),c,2);
      }
      g+='<g style="isolation:isolate">';
      for(let i=0;i<3;i++)if(block!==i+1)g+='<g style="mix-blend-mode:screen">'+dot(245+(i-1)*103*(1-t/100),217,22,['red','lime','blue'][i])+'</g>';
      svg.innerHTML=g+'</g>';
      report.textContent=t===100?['三束重合为白。挡掉一束，白色会怎样改变？','剩下绿和蓝，合成青色。','剩下红和蓝，合成品红色。','剩下红和绿，合成黄色。'][block]+' 把屏移过焦点，看看颜色有没有消失。':
        (t<100?'光束还在靠拢。':'光束已经交叉，排列顺序倒过来了。')+'屏上把光斑横向展开显示。光斑重叠时的颜色来自眼睛对不同光的综合响应。';
    }
    draw();
  }
  function compass(){
    svg.setAttribute('aria-label','磁铁进出线圈，表针与感应电动势曲线同步变化');
    let time=0,speed=1,sign=1,frame=0;
    const [play,flip,reset]=buttons(['播放','翻转磁极','复位'],i=>{
      if(i===0){
        if(frame){stop();return}
        if(time>=100)time=0;
        let last=performance.now();play.textContent='暂停';
        function tick(now){
          time=Math.min(100,time+Math.min(80,now-last)*speed/95);last=now;draw();
          if(time<100)frame=requestAnimationFrame(tick);else stop();
        }
        frame=requestAnimationFrame(tick);
      }else if(i===1){sign*=-1;draw()}
      else{stop();time=0;speed=sign=1;draw()}
    });
    const rates=buttons(['慢速','快速'],i=>{speed=1+i;draw()});
    const cursor=range('逐帧查看 · 推进 / 停住 / 抽出',100,v=>{stop();time=v;draw()});
    function stop(){cancelAnimationFrame(frame);frame=0;play.textContent=time>=100?'重播':'播放'}
    function model(t){
      const u=Math.min(1,Math.min(t,100-t)/40);
      const x=(1-Math.cos(Math.PI*u))/2;
      // Normalized flux Φ = sign · exp(−4(1−x)²); voltage proportional to −dΦ/dt.
      const emf=-sign*speed*(t<50?1:-1)*8*(1-x)*Math.exp(-4*(1-x)**2)*Math.sin(Math.PI*u)/2;
      return [x,emf];
    }
    function draw(){
      const [x,e]=model(time),pos=14+137*x;
      cursor.value=Math.round(time);select(rates,speed-1);flip.setAttribute('aria-pressed',sign<0);
      let g=label(66,27,'条形磁铁')+label(204,27,'线圈')+label(341,27,'相对电动势')+
        '<path d="M156 51V37H276V107H316M254 119V135H364V108" fill="none" stroke="#92afa6" stroke-width="2"/>';
      for(let i=0;i<11;i++)g+='<ellipse cx="'+(156+i*9.8)+'" cy="84" rx="11" ry="35" fill="#224248" stroke="#bc814e" stroke-width="3"/>';
      [0,1].forEach(i=>{
        const n=i===(sign>0?1:0),a=pos+52*i;
        g+=line(a,84,a+52,84,n?'#be513b':'#286696',36)+label(a+26,90,n?'N':'S');
      });
      for(let i=0;i<11;i++)g+='<path d="M'+(156+i*9.8)+' 49q22 35 0 70" stroke="#f6bc7f" stroke-width="4" fill="none"/>';
      for(let i=-5;i<=5;i++)g+=line(341+45*Math.sin(i*.24),101-45*Math.cos(i*.24),341+51*Math.sin(i*.24),101-51*Math.cos(i*.24),mint,2);
      g+=label(289,109,'−')+label(393,109,'+')+line(341,101,341+42*Math.sin(e*.65),101-42*Math.cos(e*.65),amber,3)+dot(341,101,4,amber)+label(340,125,(Math.abs(e)<.005?0:e).toFixed(2),true);
      g+=line(18,189,398,189)+line(170,143,170,236)+line(246,143,246,236);
      let d='';
      for(let j=0;j<=time;j++)d+=(j?'L':'M')+(18+j*3.8)+' '+(189-model(j)[1]*25);
      svg.innerHTML=g+'<path d="'+d+'" stroke="'+mint+'" stroke-width="2.8" fill="none"/>'+dot(18+3.8*time,189-e*25,5,amber)+label(94,254,'推进')+label(208,254,'停住')+label(322,254,'抽出');
      if(!frame)play.textContent=time>=100?'重播':'播放';
      const message=time===0?'先猜一猜，磁铁停在线圈中心时指针会指向哪里？按播放，或拖动滑块逐帧检查。':time<40?'磁铁进入，穿过线圈的磁通量正在变化。翻转磁极，比较偏转方向。':time<=60?'磁铁就在圈内，磁通量很大，却保持不变。指针回到零。':time<100?'磁铁向外，磁通变化方向反转，指针偏向另一边。':'两次脉冲方向相反。切换快慢看峰值。快进快出时峰值加倍，实际用时减半。横轴按整个行程的百分比绘制。';
      if(report.textContent!==message)report.textContent=message;
    }
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
    draw();
  }
  const pi=Math.PI;
  const trace=(points,c,dash='')=>'<polyline points="'+points.join(' ')+'" stroke="'+c+'" stroke-width="2" stroke-dasharray="'+dash+'" fill="none"/>';
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  function balance(){
    svg.setAttribute('aria-label','扭秤俯视图及固定计时窗口内的自由振动曲线');
    let wire=1,side=1,cal=false;
    const wires=buttons(['软丝','标准丝','硬丝'],i=>{wire=i;draw()});
    const [swap,key]=buttons(['大球换边','用周期校准'],i=>{if(i)cal=!cal;else side*=-1;draw()});
    function draw(){
      select(wires,wire);key.setAttribute('aria-pressed',cal);
      const T=[600,400,200][wire],G=6.6743e-11,r=.15,L=.5,M=50;
      const angle=G*M*T*T/(4*pi*pi*L*r*r),a=angle*115*side;
      const estimate=4*pi*pi*L*r*r*angle/(M*(cal?T:400)**2);
      const rho=3*9.81/(4*pi*6371000*estimate)/1000;
      let g=label(94,26,'平衡位置 · 俯视')+label(296,26,'自由振动 · 600 秒');
      g+=line(16,116,175,116)+line(189,52,189,182);
      for(let s of [-1,1]){
        const x=94+61*s*Math.cos(a),y=116+61*s*Math.sin(a);
        g+=line(94,116,x,y,mint,5)+dot(x,y,8,mint)+dot(x,116+side*s*49,19,amber);
      }
      g+=dot(94,116,6,'#eee8c9')+dot(94,116,3,'#16393a');
      for(let i=0;i<=3;i++)g+=line(203+i*65,56,203+i*65,176);
      g+=line(203,116,398,116)+trace(seq(151,i=>[203+i*1.3,116-50*Math.cos(2*pi*i*4/T)]),mint);
      g+=label(97,209,'单侧偏转')+label(300,209,'往返一次')+label(97,240,(side*angle*1000).toFixed(3)+' mrad',true)+label(300,240,T+' s',true);
      svg.innerHTML=g;
      report.textContent=(cal?'用实测周期校准':'假定始终是 400 秒')+'，推算地球平均密度为 '+rho.toFixed(2)+' g/cm³。'+(cal?'换丝再试。G 与偏角绝对值成正比，与周期的平方成反比。软丝让偏角变大，也让周期变长，两者恰好抵消。':'试试另两根丝。地球没变，为什么数字变了？');
    }
    draw();
  }
  function ether(){
    svg.setAttribute('aria-label','转动的干涉仪及一整圈的条纹位移记录，橙色虚线为旧模型预测');
    let drift=30,clean=false,signal=0,angle=0;
    const modes=buttons(['微弱信号','旧模型信号'],i=>{signal=i;draw()});
    const [key]=buttons(['扣除线性漂移'],()=>{clean=!clean;draw()});
    range('转动石台 · 0° 到 360°',16,v=>{angle=v;draw()});
    const slider=range('一圈内的仪器漂移 · 0 至 0.40 条纹',40,v=>{drift=v;draw()});slider.value=drift;
    const noise=[0,.002,-.001,.001,-.002,.001,0,-.001,.002,-.001,0,.002,-.001,.001,0,-.002,0];
    function draw(){
      select(modes,signal);key.setAttribute('aria-pressed',clean);key.textContent=clean?'恢复原始记录':'扣除线性漂移';
      const t=angle*pi/8,ideal=i=>.2*(1-Math.cos(i*pi/4));
      const data=seq(17,i=>ideal(i)*(signal?1:.03)+noise[i]+(clean?0:drift*i/1600));
      const X=i=>170+i*14,Y=v=>182-v*170;
      let g=label(79,30,'分光与反射')+label(283,27,'一圈的条纹位移');
      g+=dot(78,118,68,'#23474a')+'<g transform="rotate('+angle*22.5+' 78 118)">'+line(28,118,129,118,amber,3)+line(78,68,78,169,mint,3)+line(67,129,89,107,'white',4)+line(64,68,92,68,'white',4)+line(129,104,129,132,'white',4)+dot(28,118,6,amber)+line(68,169,88,169,mint,6)+'</g>';
      for(let i=0;i<3;i++)g+=line(170,Y(i*.4),394,Y(i*.4))+label(155,Y(i*.4)+4,String(.4*i));
      g+=trace(seq(81,i=>[X(i/5),Y(ideal(i/5))]),amber,'4 4')+trace(data.map((d,i)=>[X(i),Y(d)]),mint);
      g+=line(X(angle),44,X(angle),192)+dot(X(angle),Y(data[angle]),5,'white')+label(177,210,'0°')+label(282,210,'180°')+label(388,210,'360°');
      g+=label(79,219,(t*180/pi).toFixed(1)+'°',true)+label(278,244,data[angle].toFixed(3)+' fringe',true);
      svg.innerHTML=g;
      const span=Math.max(...data)-Math.min(...data);
      report.textContent='首尾差 '+(data[16]-data[0]).toFixed(3)+' 条纹，峰谷差 '+span.toFixed(3)+' 条纹。'+(clean?
        (signal?'两次起伏都回来了。若旧模型预言的信号真的存在，减去斜线仍能把它留下。':'微弱起伏贴近零线。切到旧模型信号，检验这套校正会不会顺手抹去预期效应。')+' 这里只校正了线性漂移，周期性干扰还要另查。':
        '把指针移到 360°。首尾朝向相同，用这两点连成的直线估计漂移，再从每个读数里扣掉它。');
    }
    draw();
  }
  function foil(){
    svg.setAttribute('aria-label','单个正点电荷附近的排斥散射轨迹及入射瞄准距离');
    let b=1,compare=false;
    const presets=buttons(['远掠','直角转弯','折返'],i=>{b=[4,1,.32][i];slider.value=Math.round(b*100);draw()});
    const slider=range('瞄准距离 b · 以直角散射的距离 a 为单位',500,v=>{b=v/100;draw()});slider.value=100;
    const [key]=buttons(['叠加三条轨迹'],()=>{compare=!compare;draw()});
    const [launch]=buttons(['沿轨迹回放'],()=>{
      const path=svg.querySelector('polyline:last-child');
      const particle=document.createElementNS(svg.namespaceURI,'circle');
      particle.setAttribute('fill',amber);particle.setAttribute('r',5);
      svg.querySelector('g').append(particle);
      const length=path.getTotalLength();
      let start=0,end=length;
      const inside=d=>{const p=path.getPointAtLength(d);return p.x>=12&&p.x<=404&&p.y>=42&&p.y<=195};
      while(start<length&&!inside(start))start++;
      end=start;while(end<length&&inside(end))end++;
      launch.disabled=true;
      const begin=performance.now();
      function step(t){
        if(!particle.isConnected)return;
        const f=Math.min(1,Math.max(0,(t-begin)/2200)),p=path.getPointAtLength(start+f*(end-start));
        particle.setAttribute('cx',p.x);particle.setAttribute('cy',p.y);
        if(f<1)requestAnimationFrame(step);else{particle.remove();launch.disabled=false}
      }
      requestAnimationFrame(step);
    });
    function draw(){
      launch.disabled=false;
      key.setAttribute('aria-pressed',compare);select(presets,[4,1,.32].indexOf(b));
      const X=223,Y=157,S=20;
      // Repulsive Kepler orbit in units of a. Parameter q = (r+x)/b², y=b(1+q).
      function track(k,c){
        const pts=seq(402,i=>{
          const q=Math.exp(-4+i*.021);
          return [X+S*((k*k-1)*q/2-1-1/(2*q)),Y-S*k*(1+q)];
        });
        return trace(pts,c);
      }
      let g='<defs><clipPath id="orbit26"><rect x="12" y="42" width="392" height="153"/></clipPath></defs>';
      g+=label(87,26,'入射方向 →')+label(309,26,'金核附近 · 放大');
      g+=line(12,Y,404,Y)+line(X,42,X,195)+dot(X,Y,16,'#674d31')+dot(X,Y,9,amber)+line(X-5,Y,X+5,Y,'#573922',2)+line(X,Y-5,X,Y+5,'#573922',2);
      g+='<g clip-path="url(#orbit26)">'+trace([[12,Y-S*b],[X,Y-S*b]],muted,'4 3');
      if(compare)for(const v of [.32,1,4])g+=track(v,'#668a90');
      g+=track(b,mint)+'</g>';
      const theta=2*Math.atan2(1,b)*180/pi;
      g+=label(103,218,'瞄准距离')+label(309,218,'散射角')+label(103,246,b.toFixed(2)+' a',true)+label(309,246,theta.toFixed(1)+'°',true);
      svg.innerHTML=g;
      report.textContent=(b===0?'正面入射时，粒子在中心前方停下并沿原路返回。':b<1?'粒子折回入射侧。':b===1?'恰好偏转 90°。':'粒子仍朝前方飞去。')+' 对同一种粒子和入射能量，tan(θ/2) = a/b（b > 0）。能折返的入射点只占半径 a 以内的小圆。若入射束均匀，半径缩小一半，命中面积就只剩四分之一。';
    }
    draw();
  }
  function interference(){
    svg.setAttribute('aria-label','电子源、狭缝和探测屏，附每个位置的累计落点直方图');
    const canvas=document.createElement('canvas');canvas.width=768;canvas.height=176;
    canvas.setAttribute('aria-label','电子落点记录，横向位置与下方计数图对应');
    const ctx=canvas.getContext('2d');
    let n=0,mode=0,timer=0,show=false,counts=new Uint32Array(96);
    const modes=buttons(['双缝','只开左缝','只开右缝','交替开缝','标记路径'],i=>{if(mode!==i){mode=i;clear()}});
    const [one,hundred,many,play,reset]=buttons(['发射 1 颗','加 100 颗','加 3000 颗','连续发射','清屏'],i=>{
      if(i<3)add([1,100,3000][i]);
      else if(i===4)clear();
      else if(timer)stop();
      else{timer=setInterval(()=>add(12),80);play.textContent='暂停'}
    });
    const [key]=buttons(['显示理论分布'],()=>{show=!show;draw()});
    function stop(){clearInterval(timer);timer=0;play.textContent='连续发射'}
    function clear(){stop();n=0;counts.fill(0);ctx.clearRect(0,0,768,176);draw()}
    function density(u){
      const a=pi*u/5;
      return (a===0?1:Math.sin(a)/a)**2*(mode===0?Math.cos(pi*u)**2:1);
    }
    function add(k){
      ctx.fillStyle='#ffdf94';
      for(let j=0;j<k;j++){
        let x;
        do{x=Math.random()}while(Math.random()>density(10*x-5));
        counts[Math.floor(x*96)]++;n++;
        ctx.fillRect(Math.floor(766*x),Math.floor(174*Math.random()),2,2);
      }
      draw();
    }
    function draw(){
      select(modes,mode);key.setAttribute('aria-pressed',show);
      let g=label(63,30,'电子源')+dot(63,55,6,amber)+line(73,55,116,55,amber,2)+label(147,30,'狭缝')+label(313,28,'累计落点')+label(313,62,n.toLocaleString('en-US'),true);
      g+=line(147,36,147,43,mint,5)+line(147,50,147,60,mint,5)+line(147,67,147,74,mint,5);
      if(mode===1||mode===2||mode===3)g+=dot(147,mode===1||(mode===3&&n%2===0)?64:46,5,amber);
      if(mode===4)g+=dot(161,46,4,amber)+dot(161,64,4,mint);
      g+=line(210,35,210,75,'white',4);
      const theory=seq(96,i=>density((i+.5)*10/96-5));
      const norm=n/theory.reduce((s,v)=>s+v,0),scale=67/Math.max(1,...counts,norm);
      for(let i=0;i<96;i++)g+=line(18+i*4,251,18+i*4,251-counts[i]*scale,mint,3);
      if(show)g+=trace(theory.map((v,i)=>[18+i*4,251-v*norm*scale]),amber);
      svg.innerHTML=g;
      const message=['两缝同时开放，且无法区分路径。','只保留左缝的衍射包络。','对称的远场近似下，右缝单独开放也有相同包络。','每颗电子只遇到一条开放的缝。两组概率相加，暗纹被填平。','两条缝都开着，但路径留下完全可区分的标记。即使没人查看标记，合计分布也没有干涉项。'][mode]+
        (n<100?' 先积累一些落点，观察下方的分箱计数。':' 试着比较相同计数下的双缝与交替开缝。')+
        ' 切换条件会清屏。'+(show?' 橙线按当前总数归一化。':'');
      if(report.textContent!==message)report.textContent=message;
    }
    const wrap=document.createElement('div');wrap.className='screen26';svg.before(wrap);wrap.append(svg,canvas);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
    window.addEventListener('pagehide',stop);
    draw();
  }
  function clock(){
    svg.setAttribute('aria-label','车厢内的竖直光路与站台测得的斜向光路');
    let v=.8,t=1,frame=0;
    const preset=buttons(['停靠','0.60 c','0.80 c','0.90 c'],i=>{speed.value=[0,60,80,90][i];speed.oninput()});
    const speed=range('车速 · 以光速为单位',90,x=>{v=x/100;draw()});speed.value=80;
    const [play]=buttons(['播放一拍','到达上镜','回到下镜'],i=>{
      if(i){stop();t=i/2;draw();return}
      if(frame){stop();return}
      if(t===1)t=0;
      play.textContent='暂停';
      let last=performance.now();
      function tick(now){
        t=Math.min(1,t+Math.max(0,now-last)/4500);last=now;draw();
        if(t<1)frame=requestAnimationFrame(tick);else stop();
      }
      frame=requestAnimationFrame(tick);
    });
    const cursor=range('逐帧观察光脉冲',100,x=>{stop();t=x/100;draw()});
    function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放一拍'}
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
    function draw(){
      select(preset,[0,.6,.8,.9].indexOf(v));cursor.value=Math.round(t*100);
      const gamma=1/Math.sqrt(1-v*v),d=100*gamma*v,y=134-100*Math.min(t,1-t);
      let g=label(70,32,'车厢参考系')+label(268,32,'站台参考系')+line(135,12,135,207);
      for(const [x,len] of [[70,0],[166,d]]){
        const u=x+t*len;
        g+=trace([[x,134],[x+len/2,84],[x+len,134]],muted,'4 4');
        if(t>.5)g+=line(x,134,x+len/2,84,amber,2);
        g+=line(t>.5?x+len/2:x,t>.5?84:134,u,y,amber,2);
        for(const b of [80,138])g+=line(u-18,b,u+18,b,mint,5);
        g+=dot(u,y,5,amber)+label(x===70?70:268,186,(t*(x===70?1:gamma)).toFixed(3)+' s',true);
      }
      svg.innerHTML=g+label(208,237,'车速 '+v.toFixed(2)+' c　 ·　 时间倍率 '+gamma.toFixed(3));
      const msg='车内一拍用 1 秒，站台计时 '+gamma.toFixed(3)+' 秒。'+(v?'站台测得的斜边更长，光速仍是 c。将半程光路画成直角三角形，就得到 Δt = Δτ / √(1 − v²/c²)。':'两套钟相对静止，光路长度相同。');
      if(report.textContent!==msg)report.textContent=msg;
    }
    draw();
  }
  function bell(){
    svg.setAttribute('aria-label','四组偏振相关值，前三项相加再减去第四项');
    let angle=22.5,quantum=true,sample=0,values=[];
    const modes=buttons(['预设答卷','纠缠光子'],i=>{quantum=!!i;measure()});
    const presets=buttons(['0°','22.5°','45°'],i=>{slider.value=45*i;slider.oninput()});
    const slider=range('右侧两种设置的偏角 θ · 0° 到 45°',90,v=>{angle=v/2;measure()});slider.value=45;
    const trials=buttons(['理论值','每组 50 对','每组 5000 对'],i=>{sample=[0,50,5000][i];measure()});
    function measure(){
      const expected=[angle,-angle,45-angle,45+angle].map(a=>quantum?Math.cos(a*pi/90):1);
      values=expected.map(e=>{
        if(!sample)return e;
        let same=0;for(let j=0;j<sample;j++)if(Math.random()<(1+e)/2)same++;
        return 2*same/sample-1;
      });
      const score=a=>Math.abs(a[0]+a[1]+a[2]-a[3]);
      select(modes,+quantum);select(presets,[0,22.5,45].indexOf(angle));select(trials,[0,50,5000].indexOf(sample));
      let g=label(70,28,'左 / 右')+label(228,28,'−1　　 0　　 +1')+label(362,28,'相关值')+line(228,40,228,182);
      values.forEach((e,i)=>{
        const y=59+i*35;
        g+=label(72,y+5,(i<2?'0':'45')+'° / '+(i%2?'−':'+')+angle+'°')+line(148,y,308,y)+line(228,y,228+80*e,y,e>=0?mint:amber,10)+label(362,y+5,e.toFixed(3),true);
      });
      svg.innerHTML=g+line(20,192,396,192)+label(208,218,'|S| = '+score(values).toFixed(3),true)+label(208,247,'局域上限 2　 ·　 量子上限 2√2');
      report.textContent='相关值 =（同号次数 − 异号次数）÷ 总次数。按行算 |E₁ + E₂ + E₃ − E₄|。'+
        (sample?'理论期望为 '+score(expected).toFixed(3)+'。再点同一组数可重抽。上限约束期望值，单批波动不能代替统计检验。':
        quantum?'试试 22.5°。第四行变成负数，减去它反而让总数超过 2。单看任意一侧仍是随机的。':'任取预写的四个 ±1 答案，A₀(B₀+B₁)+A₁(B₀−B₁) 中总有一项为零，另一项只能是 ±2。混合不同答卷也越不过 2。');
    }
    measure();
  }
  function redshift(){
    svg.setAttribute('aria-label','1929 年星系距离和径向速度散点图，橙线经过原点');
    const data=[[.032,170],[.034,290],[.214,-130],[.263,-70],[.275,-185],[.275,-220],[.45,200],[.5,290],[.5,270],[.63,200],[.8,300],[.9,-30],[.9,650],[.9,150],[.9,500],[1,920],[1.1,450],[1.1,500],[1.4,500],[1.7,960],[2,500],[2,850],[2,800],[2,1090]];
    let n=10,k=1,h=250;
    const sets=buttons(['最近 10 个','全部 24 个'],i=>{n=i?24:10;draw()});
    const scale=buttons(['原表距离','假设距离翻倍'],i=>{k=i+1;draw()});
    const slope=range('调节斜率 · km/s/Mpc',800,v=>{h=v;draw()});
    buttons(['最小二乘拟合','水平线'],i=>{h=i?0:fit();draw()});
    const sum=f=>data.slice(0,n).reduce((a,[d,v])=>a+f(k*d,v),0);
    const fit=()=>sum((d,v)=>d*v)/sum(d=>d*d);
    function draw(){
      slope.value=Math.round(h);select(sets,n===24?1:0);select(scale,k-1);
      const X=d=>55+d*164/k,Y=v=>178-v*.126;
      let g=label(107,22,'速度 · km/s')+label(306,22,'H = '+h.toFixed(1),true)+line(55,32,55,214);
      for(const v of [-200,0,500,1000])g+=label(28,Y(v)+5,v)+line(55,Y(v),393,Y(v));
      for(const d of [0,.5,1,1.5,2])g+=label(X(d*k),233,d*k);
      const end=Math.min(2*k,1150/Math.max(h,1));
      g+=line(55,Y(0),X(end),Y(end*h),amber,2);
      for(const [d,v] of data.slice(0,n))g+=dot(X(k*d),Y(v),4,mint);
      svg.innerHTML=g+label(222,258,'距离 · Mpc');
      report.textContent='共 '+n+' 个目标，速度的均方根残差为 '+Math.sqrt(sum((d,v)=>(h*d-v)**2)/n).toFixed(1)+' km/s。'+
        (n===10?'近邻的自身运动很显眼。先拟合，再加上远处星系，看看原来的线还能不能用。':k===1?'点离直线有远有近。先找残差最小的斜率，再把所有距离翻倍，重新拟合。':'同样的速度若对应两倍距离，最佳斜率就减半。图的横轴也重新标了刻度。');
    }
    draw();
  }
  function chirp(){
    svg.setAttribute('aria-label','台站合成记录与可移动的候选波形，横轴为时间');
    let speed=0,delay=0,noise=true,ctx,source,seed=1729;
    const N=1600,duration=.32;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296-.5);
    const background=seq(N,()=>random()*.52);
    function pulse(t,rate){
      const x=t/.22;
      if(x<=0)return 0;
      const u=Math.min(1,x),f=35+rate;
      const phase=.22*(35*u+rate*u**4/4+f*Math.max(0,x-1));
      return Math.sin(2*pi*phase)*Math.min(1,12*x)*(.16+.84*u**3)*Math.exp(-22*Math.max(0,x-1));
    }
    const signal=seq(N,i=>pulse(i*duration/N-.052,130));
    const modes=buttons(['缓慢升频','中等升频','快速升频'],i=>{speed=i;draw()});
    const move=range('平移模板 · −25 至 +25 毫秒',50,v=>{delay=v-25;draw()});
    const [best,toggle]=buttons(['寻找最佳对齐','去掉噪声'],i=>{
      if(i)noise=!noise;
      else{
        let high=-Infinity;
        for(let d=-25;d<=25;d++){
          const score=match(record(),template(d));
          if(score>high){high=score;delay=d}
        }
      }
      draw();
    });
    const audio=buttons(['听合成记录','听当前模板','停止声音'],i=>{
      stop();if(i===2)return;
      try{
        ctx=ctx||new AudioContext();ctx.resume().catch(()=>{report.textContent='声音播放受限，仍可对照波形。'});
        const values=i?template(delay):record();
        const buffer=ctx.createBuffer(1,2500*3,5000);
        const out=buffer.getChannelData(0);
        for(let j=0;j<3;j++)values.forEach((v,k)=>{out[2500*j+k]=.38*v*Math.min(1,k/50,(N-1-k)/50)});
        source=ctx.createBufferSource();source.buffer=buffer;source.connect(ctx.destination);source.onended=()=>{if(source?.buffer===buffer)select(audio,-1)};source.start();select(audio,i);
      }catch{report.textContent='当前浏览器无法播放声音，仍可比较曲线。'}
    });
    function stop(){if(source){source.stop();source.disconnect();source=null}select(audio,-1)}
    window.addEventListener('pagehide',stop);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
    const record=()=>signal.map((v,i)=>v+(noise?background[i]:0));
    const template=d=>seq(N,i=>pulse(i*duration/N-.04-d/1000,[78,130,185][speed]));
    const power=a=>a.reduce((s,x)=>s+x*x,0);
    const match=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)/Math.sqrt(power(a)*power(b));
    function draw(){
      stop();select(modes,speed);move.value=delay+25;toggle.textContent=noise?'去掉噪声':'恢复噪声';
      const a=record(),b=template(delay),score=match(a,b);
      let g=label(85,25,'合成记录')+label(289,25,'匹配度 '+score.toFixed(3))+label(85,142,'候选模板')+label(305,142,'偏移 '+delay+' ms');
      for(const [y,arr,c] of [[78,a,mint],[193,b,amber]]){
        g+=line(12,y,404,y)+trace(seq(N/2,j=>[12+j*784/N,y-38*arr[2*j]]),c);
      }
      svg.innerHTML=g+label(23,252,'0')+label(208,252,'时间 / 毫秒')+label(385,252,'320');
      report.textContent=(score>.75?'很多周期同时对齐了。切换升频速度，再找最佳偏移，看看只对上末尾够不够。':'先为每种升频速度找最佳对齐，再比较得分。去掉噪声，看看分数还能升高多少。')+' +1 表示波形完全同相且成比例，负分表示相消占优。声音连续播放三遍。';
    }
    draw();
  }
  function entropy(){
    svg.setAttribute('aria-label','气体左右粒子计数和随时间改变的宏观状态熵');
    let time=0,mode=1,frame=0,seed=1876;
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const gas=seq(80,()=>[random()*.46,random(),random()*4-2,random()*5-2.5]);
    const fold=x=>1-Math.abs(((x%2)+2)%2-1);
    function state(t){
      const dots=gas.map(([x,y,u,v],i)=>{
        const z=t>1&&i<mode*40?2-t:t;
        return [fold(x+z*u),fold(y+z*v)];
      });
      const n=dots.filter(([x])=>x<.5).length;
      let s=0;
      for(let j=1;j<=Math.min(n,80-n);j++)s+=Math.log((81-j)/j);
      return {dots,n,s};
    }
    const options=buttons(['不反转','反转一半','全部反转'],i=>{stop();mode=i;time=1;draw()});
    const [play]=buttons(['播放','散开后','看结局','重置'],i=>{
      if(i){stop();time=[0,1,2,0][i];draw();return}
      if(frame){stop();return}
      if(time>=2)time=0;
      play.textContent='暂停';
      let last=performance.now();
      function tick(now){
        time=Math.min(2,time+Math.max(0,now-last)/4000);last=now;draw();
        if(time<2)frame=requestAnimationFrame(tick);else stop();
      }
      frame=requestAnimationFrame(tick);
    });
    function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='播放'}
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
    const scrub=range('时间 · 在中点按所选方案改变速度方向',200,v=>{stop();time=v/100;draw()});
    function draw(){
      select(options,mode);scrub.value=Math.round(100*time);
      const {dots,n,s}=state(time);
      let g=label(105,26,'左侧 '+n)+label(310,26,'右侧 '+(80-n))+
        '<rect x="15" y="38" width="386" height="112" rx="5" fill="none" stroke="#729496"/>'+line(208,38,208,150);
      dots.forEach(([x,y],i)=>g+=dot(19+378*x,42+104*y,3.3,i<mode*40?amber:mint));
      g+=label(84,174,'S / kᵦ = '+s.toFixed(1))+label(313,174,'金色 · 反转组');
      g+=line(18,234,398,234)+line(208,183,208,235)+label(45,255,'初态')+label(208,255,'中点')+label(368,255,'终态');
      g+=trace(seq(1+Math.floor(time*50),i=>[18+i*3.8,234-.91*state(i/50).s]),mint)+dot(18+190*time,234-.91*s,4,amber);
      svg.innerHTML=g;
      const msg=time<1?'观察粒子如何散开。下方曲线偶尔下降，因为只用左右数量计算的熵会涨落。':time<2?'按“看结局”或继续播放。金色粒子会逐一重走来路，绿色粒子继续原有运动。':mode===2?'80 颗粒子全部回到初始位置，计数熵回到零。保持同一初态，只反转一半再试。':'左侧现在有 '+n+' 颗。只让部分粒子沿来路返回，恢复不了整个初态。换成全部反转，再看结局。';
      if(report.textContent!==msg)report.textContent=msg;
    }
    draw();
  }
  function tunnel(){
    svg.setAttribute('aria-label','探针和样品间的真空间隙，以及透射率随距离的对数曲线');
    let gap=.4,height=5;
    const preset=buttons(['靠近 0.1 nm','远离 0.1 nm','回到 0.4 nm'],i=>{gap=i===2?.4:Math.max(.1,Math.min(1,gap+(i?1:-1)*.1));draw()});
    const widths=range('真空间隙 · 0.10 至 1.00 nm',90,v=>{gap=(10+v)/100;draw()});
    const heights=range('势垒高度 · 3 至 7 eV',40,v=>{height=3+v/10;draw()});
    function T(d){
      const k=5.12317*Math.sqrt(height-2);
      return 1/(1+height**2*Math.sinh(k*d)**2/(8*(height-2)));
    }
    function draw(){
      widths.value=Math.round(100*gap)-10;heights.value=10*height-30;
      preset[0].disabled=gap<=.10001;preset[1].disabled=gap>=.99999;
      const x=d=>226+165*(d-.1)/.9,y=d=>48-16*Math.log10(T(d)),tip=188-gap*124;
      let g=label(91,27,'针尖与样品')+label(303,27,'透射率 · 对数刻度');
      g+='<path d="M41 41H141L91 '+tip+'Z" fill="#d19a60"/>'+dot(91,tip,5,amber);
      for(let i=0;i<9;i++)g+=dot(23+i*17,202,8,mint);
      g+=line(91,tip+6,91,193)+label(131,(tip+196)/2+5,gap.toFixed(2)+' nm');
      for(let i=0;i<=9;i+=3)g+=line(226,48+16*i,391,48+16*i)+label(199,53+16*i,i?'1e−'+i:'1');
      g+=trace(seq(91,i=>[x(.1+i/100),y(.1+i/100)]),mint)+dot(x(gap),y(gap),5,amber)+label(233,220,'0.1')+label(375,220,'1 nm');
      svg.innerHTML=g+label(208,249,'势垒 '+height.toFixed(1)+' eV　 ·　 透射率 '+(100*T(gap)).toPrecision(3)+'%');
      report.textContent='间隙再增加 0.10 nm，透射率将降到当前的 '+(100*T(gap+.1)/T(gap)).toFixed(1)+'%。把势垒调高，再比较相同的距离变化。经典粒子在这几种设置下都无法越过势垒。';
    }
    draw();
  }
  // Schwarzschild null orbit, u=m/r. At past infinity u=0, u'=m/b.
  function photon(){
    svg.setAttribute('aria-label','史瓦西黑洞附近的光路，内圈为视界，虚线圈为光子球');
    let m=10,b=65;
    const presets=buttons(['掠过','绕行','落入'],i=>{m=10;b=[80,52,46][i];draw()});
    const mass=range('质量参数 m · 5 至 15',100,v=>{m=5+v/10;draw()});
    const distance=range('入射距离 b · 30 至 90',600,v=>{b=30+v/10;draw()});
    function draw(){
      mass.value=Math.round(m*10-50);distance.value=Math.round(b*10-300);
      select(presets,m===10?[80,52,46].indexOf(b):-1);
      const h=.002,force=u=>3*u*u-u,pts=[];
      let u=0,v=m/b,phi=0;
      for(let i=0;i<16000;i++){
        const a=force(u),v2=v+h*a/2,a2=force(u+h*v/2);
        const v3=v+h*a2/2,a3=force(u+h*v2/2),v4=v+h*a3,a4=force(u+h*v3);
        u+=h*(v+2*v2+2*v3+v4)/6;v+=h*(a+2*a2+2*a3+a4)/6;phi+=h;
        if(u<=0||u>=.5)break;
        if(m/u<420)pts.push([(208-m*Math.cos(phi)/u).toFixed(2),(138-m*Math.sin(phi)/u).toFixed(2)]);
      }
      const captured=u>=.5,critical=3*Math.sqrt(3)*m;
      let g=label(208,23,'光从左侧入射 →　 ·　 m = '+m.toFixed(1)+'　 b = '+b.toFixed(1));
      g+='<defs><clipPath id="ray28"><rect x="8" y="33" width="400" height="198"/></clipPath></defs>';
      g+=line(12,138-b,400,138-b)+dot(208,138,2*m,'#03090a')+
        '<circle cx="208" cy="138" r="'+(3*m)+'" fill="none" stroke="#8ed9cd" stroke-dasharray="3 3"/>';
      g+='<g clip-path="url(#ray28)">'+trace(pts,amber)+'</g>';
      svg.innerHTML=g+label(208,253,'临界距离 '+critical.toFixed(2)+'　 ·　 '+(captured?'落入视界':'向远方逃逸'));
      report.textContent=(captured?'光线穿过黑色圆盘的边界，无法再向外传出信号。':'光线最终逃逸，方向累计偏折约 '+Math.round((phi-pi)*180/pi)+'°。')+' 固定 b，慢慢增大质量。靠近临界值时，微小改变就能让光线多绕很远。虚线圈表示光子球。';
    }
    draw();
  }
  function compact(){
    svg.setAttribute('aria-label','圆周上的周期波及前五个动量模式对应的静能');
    let R=1,n=2,limit=3;
    const modes=buttons(['n = 1','n = 2','n = 3','n = 4','n = 5'],i=>{n=i+1;draw()});
    const radius=range('卷曲半径 R · 0.25 至 2',35,v=>{R=.25+v*.05;draw()});
    const energy=range('实验可用能量 · 1 至 8',14,v=>{limit=1+v/2;draw()});
    function draw(){
      select(modes,n-1);radius.value=Math.round((R-.25)*20);energy.value=2*limit-2;
      const r=16+R*29,X=i=>225+38*i,Y=e=>209-8.3*e;
      let g=label(99,26,'绕圆一周')+label(301,26,'模式静能');
      g+='<circle cx="98" cy="127" r="'+r+'" stroke="#638886" fill="none"/>';
      g+=trace(seq(241,i=>{
        const t=i*pi/120,d=r+8*Math.sin(n*t);
        return [98+d*Math.cos(t),127+d*Math.sin(t)];
      }),amber)+dot(98+r,127,4,mint);
      for(let j=0;j<5;j++){
        const e=(j+1)/R;
        g+=line(X(j),209,X(j),Y(e),j===n-1?amber:muted,9)+label(X(j),228,j+1);
      }
      g+=trace([[201,Y(limit)],[398,Y(limit)]],mint,'5 3')+label(98,226,'R = '+R.toFixed(2));
      svg.innerHTML=g+label(208,254,'可用能量 '+limit.toFixed(1)+'　 ·　 所选静能 '+(n/R).toFixed(2));
      report.textContent='假设模型 · 第 '+n+' 阶波恰好绕完 '+n+' 个周期。静能按 n/R 增长，'+(n/R<=limit?'没有超过绿色虚线。':'超过绿色虚线，现有能量不够。')+' 试着缩小半径。看不到新粒子，可能只是能量还不够，单凭这一点不能断定有额外维度。';
    }
    draw();
  }
  ({demon:entropy,'matter-wave':tunnel,mercury:photon,unification:compact,'light-clock':clock,bell,redshift,chirp,air,prism,compass,'earth-mass':balance,ether,foil,interference})[root.dataset.scene]();
})();
