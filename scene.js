(()=>{
  const root=document.querySelector('#scene'),stage=root.querySelector('.stage25');
  stage.innerHTML='<svg viewBox="0 0 416 266" role="img"></svg><div class="controls25"></div><div class="reading25" role="status"></div>';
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
  ({air,prism,compass,'earth-mass':balance,ether,foil,interference})[root.dataset.scene]();
})();
