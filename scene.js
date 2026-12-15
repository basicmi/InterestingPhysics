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
  ({air,prism,compass})[root.dataset.scene]();
})();
