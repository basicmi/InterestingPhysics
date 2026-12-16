(() => {
  const lab=document.querySelector('[data-case]');
  const key=lab.dataset.case;
  const params={
    orbit:[['初始径向速度',-15,15,1,6,'%'],['尝试转过的角度',0,720,5,360,'°']],
    light:[['电车速度',1,29,1,18,' m/s']],
    atom:[['电子质量',1,10,.1,10,' 倍']],
    wave:[['普朗克常数的倍数（10 的指数）',0,9,.1,9,''],['环境状态重叠度',0,100,1,100,'%']],
    star:[['引力常数的倍数（10 的指数）',0,6,.1,6,''],['表面温度',.5,2,.05,1,' 倍']],
    arrow:[]
  }[key];
  const gold='#ffd08b', green='#8adad0', white='#f7f6e7';
  const line=(x,y,u,v,c=green,d='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="2" stroke-dasharray="${d||'none'}"/>`;
  const dot=(x,y,c=gold)=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`;
  const label=(x,y,t,c=white)=>`<text x="${x}" y="${y}" fill="${c}">${t}</text>`;
  const inputs=lab.querySelector('.inputs31');
  inputs.innerHTML=params.map(([name,min,max,step,start])=>
    `<label>${name}　<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('');
  const sliders=[...inputs.querySelectorAll('input')];
  const graph=lab.querySelector('svg'), status=lab.querySelector('[role=status]');
  const path=(points,c)=>`<polyline points="${points.join(' ')}" stroke="${c}" stroke-width="2" fill="none"/>`;
  const bar=(x,y,w,c,h=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/>`;
  const modes={
    orbit:['三维空间','四维空间'],
    light:['光速 30 m/s','现实光速'],
    atom:['质子可动','固定原子核'],
    arrow:['记录本在环内','记录本在环外']
  };
  let alt=false,step=0,history=[0];
  const gates=[0,2,5,6,11];
  function beads(n){
    const state=Array(16).fill(0);
    for(let j=0;j<n%32;j++){
      gates.forEach(i=>state[i]^=1);
      state.unshift(state.pop());
    }
    return state;
  }
  const count=n=>beads(n).reduce((x,y)=>x+y,0);
  function controls(names,fn){
    const row=document.createElement('div');
    inputs.append(row);
    return names.map((name,i)=>{
      const el=document.createElement('button');
      el.textContent=name;el.onclick=()=>{fn(i);draw()};
      row.append(el);return el;
    });
  }
  function restart(){step=0;history=[0]}
  const modesUI=modes[key]?controls(modes[key],i=>{
    if(alt!==!!i)restart();
    alt=!!i;
  }):[];
  const log=document.createElement('div');
  let steps;
  if(key==='arrow'){
    steps=controls(['后退一步','前进一步','前进一圈','倒回起点'],i=>{
      if(i===0||i===3){
        step=i===0?step-1:0;
        if(alt)history.push('↶ '+count(step));else history.length=step+1;
      }else{
        for(let n=0;n<(i===1?1:16);n++)history.push(count(++step));
      }
    });
    log.className='entries44';status.after(log);
  }
  function draw(){
    modesUI.forEach((btn,i)=>btn.setAttribute('aria-pressed',alt===!!i));
    const [a,b]=sliders.map((e,i)=>{
      inputs.querySelectorAll('b')[i].textContent=e.value+params[i][5];
      return +e.value;
    });
    let g='',msg='';
    if(key==='orbit'){
      // Binet equation for u=1/r with unit angular momentum, u'(0)=-v_r.
      const pts=[];
      let r=1,x=216,y=95,angle=0;
      for(let j=0;j<=b*4;j++){
        angle=j*Math.PI/720;
        const u=1-a/100*(alt?angle:Math.sin(angle));
        if(u<=0){r=Infinity;break}
        r=1/u;
        x=170+46*r*Math.cos(angle);y=95-46*r*Math.sin(angle);
        pts.push([x,y]);
      }
      g='<circle cx="170" cy="95" r="46" stroke="#b6c8c7" stroke-dasharray="4 4" fill="none"/>'
        +dot(170,95,white)+path(pts,gold)+dot(216,95,green)+dot(x,y)
        +label(11,22,alt?'四维 · 1/r³':'三维 · 1/r²');
      msg=Number.isFinite(r)?'当前半径为起始值的 '+r.toFixed(3)+' 倍。'+
        ((x<0||x>340||y<0||y>190)?'行星已在画框外。':'')+
        (a===0?'没有扰动，仍是圆轨道。':alt?(a>0?'半径持续增大。':'半径持续减小，靠近中心。'):'轨道闭合，转满一圈会回到原位。'):
        '行星向外远离，极角趋近 '+(18000/Math.PI/a).toFixed(1)+'°，无法转到所选角度。';
    }else if(key==='light'){
      const c=alt?299792458:30;
      const ground=300/a,driver=ground*Math.sqrt(1-(a/c)**2),seen=ground+300/c;
      [ground,driver,seen].forEach((v,i)=>{
        const y=24+59*i;
        g+=label(14,y,['终点表','司机表','起点收到光'][i]+'　'+v.toFixed(5)+' s')
          +bar(14,y+11,310*v/seen,[green,gold,white][i]);
      });
      const beta=a/c;
      msg='电车速度为光速的 '+(100*beta).toPrecision(4)+'%。传光耗时 '+(alt?(300e6/c).toFixed(3)+' 微秒': '10 秒')+
        '。两表经过时间相差 '+(ground*beta**2/(1+Math.sqrt(1-beta**2))).toPrecision(4)+' 秒。';
    }else if(key==='atom'){
      const ratio=alt?a:a*1837.15/(1836.15+a);
      const size=1/ratio;
      [1,size].forEach((s,i)=>{
        const x=86+168*i,c=i?gold:green;
        g+='<circle cx="'+x+'" cy="84" r="'+65*s+'" fill="'+c+'" fill-opacity=".19" stroke="'+c+'"/>'+dot(x,84,c)+label(x-49,176,i?'半径 × '+size.toFixed(3):'原始原子');
      });
      msg='与同一近似中原来的氢相比，半径为 '+(100*size).toFixed(3)+'%，电离能为 '+ratio.toFixed(3)+' 倍。若所有间距同比缩小，体积会是原来的 '+(100*size**3).toFixed(4)+'%。';
    }else if(key==='wave'){
      const spacing=.000000662607015*10**a; // micrometres
      const phase=Math.PI*10/spacing;
      const contrast=b/100*Math.sin(phase)/phase;
      g+=label(16,26,'屏幕宽度 3 mm · 300 列');
      for(let j=0;j<300;j++){
        const brightness=(1+contrast*Math.cos(2*phase*(j-149.5)))/2;
        g+='<rect x="'+(20+j)+'" y="43" width="1" height="103" fill="'+gold+'" fill-opacity="'+brightness+'" shape-rendering="crispEdges"/>';
      }
      g+=label(16,174,'−1.5')+label(164,174,0)+label(258,174,'1.5 mm');
      msg='h 为现实值的 '+(10**a).toPrecision(3)+' 倍。条纹间距 '+spacing.toPrecision(4)+' 微米。'+(b===0?'路径可完全区分，干涉项为零。':spacing<20?'每周期不足两列，条纹可能消失或出现混叠。':'相邻亮纹相隔约 '+(spacing/10).toFixed(1)+' 列。');
    }else if(key==='star'){
      const r=10**(-a/2),m=r**3,L=r*r*b**4,t=1e10*m/L;
      [m,L,t/1e10].forEach((v,i)=>{
        const y=24+55*i;
        g+=label(15,y,['质量','光度','寿命'][i]+'　× '+v.toPrecision(3))
          +bar(17,y+9,24*(10+Math.log10(v)),i===2?gold:green);
      });
      g+=line(257,25,257,169,white,'3 4')+label(12,183,'对数刻度 · 虚线为太阳');
      msg='引力为原来的 '+(10**a).toPrecision(3)+' 倍，半径为 '+r.toPrecision(3)+' 倍。按这些假设，估算寿命约 '+(t>=1e8?(t/1e8).toPrecision(3)+' 亿年':Math.round(t/1e4)+' 万年')+'。';
    }else{
      const n=count(step);
      let possibilities=1;
      for(let j=1;j<=n;j++)possibilities*= (17-j)/j;
      const pos=(i,r)=>[95+r*Math.sin(i*Math.PI/8),95-r*Math.cos(i*Math.PI/8)];
      gates.forEach(i=>g+=line(...pos(i+.5,59),...pos(i+.5,83),gold));
      beads(step).forEach((v,i)=>{
        const [x,y]=pos(i,71);
        g+='<circle cx="'+x+'" cy="'+y+'" r="9" fill="'+(v?green:gold)+'"/>';
      });
      g+=label(61,100,'第 '+step+' 步')+label(191,48,'绿色　'+n+' / 16',green)
        +label(191,87,'相容排列')+label(191,111,Math.round(possibilities)+' 种',gold)
        +label(191,154,Math.log2(possibilities).toFixed(2)+' 比特');
      steps[0].disabled=steps[3].disabled=step===0;
      msg='第 '+step+' 步，绿色 '+n+' 颗，粗粒化熵 '+Math.log2(possibilities).toFixed(2)+' 比特。'+(alt?'环外记录保留，↶ 标出回退后的读数。':'环内记录随倒带回退。');
      log.textContent='记录本　'+history.join(' · ');
      log.scrollTop=log.scrollHeight;
    }
    const pretty=t=>t.replace(/(\d)e([+-]?\d+)/g,(_,v,e)=>v+'×10'+String(Number(e)).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹⁻'['0123456789-'.indexOf(c)]).join(''));
    graph.innerHTML=g;
    graph.querySelectorAll('text').forEach(el=>el.textContent=pretty(el.textContent));
    msg=pretty(msg);
    status.textContent=msg;
  }
  inputs.addEventListener('input',draw);
  lab.querySelector('.reset32').onclick=()=>{
    sliders.forEach((el,i)=>el.value=params[i][4]);alt=false;restart();draw();
  };
  draw();
})();
