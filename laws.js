(() => {
  const lab=document.querySelector('#demo'),key=lab.dataset.case;
  const graph=lab.querySelector('svg'),panel=lab.querySelector('.inputs31'),out=lab.querySelector('.answer31');
  const params={
    dimensions:[['空间维度',2,5,1,4,' 维'],['每单位路程透过率',10,100,1,100,'%']],
    mirror:[['核取向程度',0,100,1,80,'%'],['上方探测效率',10,100,1,70,'%']],
    speed:[['第一艘船 u',0,.99,.01,.8,' c'],['第二艘船 v',0,.99,.01,.8,' c']],
    alpha:[['误差棒倍数',1,6,.1,1,' σ']],
    gravity:[['半径',.2,5,.1,1,' μm'],['电场强度',1000,30000,500,10000,' V/m']],
    lab:[['电磁耦合 α',.5,2,.01,1,' 倍'],['电子与质子质量比',.25,2,.00001,1,' 倍'],['引力耦合',.25,4,.05,1,' 倍'],['初始密度起伏',.25,4,.05,1,' 倍']],
    measure:[['窗口下限',.01,.99,.01,.5,''],['窗口上限',1,10,.1,2,''],['抽取次数',1,100,1,1,' 次']],
    rules:[['额外系数 k',-1,1,.05,.5,''],['待测半长轴',1,3,.05,2.5,'']]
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
    dimensions:['透明四维','有雾三维','透明三维'],
    mirror:['自旋向上','自旋向下','没有取向'],
    speed:['两船迎面','换成光'],
    alpha:['原论文误差','刚过重叠点'],
    gravity:['半径 1 μm','半径 2 μm'],
    lab:['保存对照','恢复对照','清除对照','参考世界','同尺寸氢原子','强引力与大起伏'],
    measure:['抽一次','抽一百次'],
    rules:['公开观测','隐藏观测']
  }[key];
  let mode=0,saved=null;
  const set=(...values)=>values.forEach((v,i)=>sliders[i].value=v);
  const values=()=>sliders.map(s=>+s.value);
  const num=(x,n=3)=>Number(x.toFixed(n));
  const pct=x=>num(x*100,2)+'%';
  const bar=(x,y,w,c)=>`<rect x="${x}" y="${y}" width="${w}" height="12" rx="3" fill="${c}"/>`;
  const row=document.createElement('div');panel.append(row);
  const buttons=labels.map((s,i)=>{
    const btn=document.createElement('button');btn.textContent=s;row.append(btn);
    btn.onclick=()=>{
      if(key==='dimensions')set(...[[4,100],[3,50],[3,100]][i]);
      if(key==='mirror'||key==='speed')mode=i;
      if(key==='alpha')set(i?4.3:1);
      if(key==='gravity')set(i+1);
      if(key==='lab'){
        if(i===0)saved=values();
        if(i===1&&saved)set(...saved);
        if(i===2)saved=null;
        if(i===3)set(1,1,1,1);
        if(i===4)set(2,1/(2+1/1836),1,1);
        if(i===5)set(1,1,4,2);
      }
      if(key==='measure')sliders[2].value=i?100:1;
      if(key==='rules')mode=i===0?1:0;
      draw();
    };
    return btn;
  });
  function universe([A,B,G,Q]){
    const mu=B*(1836+1)/(1836+B);
    return [1/(mu*A),mu*A*A,G**(-1.5),1/Q];
  }
  function draw(){
    const [a,b,c,d]=values();
    sliders.forEach((el,i)=>{
      el.disabled=(key==='speed'&&i===1&&mode===1)||(key==='mirror'&&i===0&&mode===2);
      el.previousElementSibling.textContent=el.disabled?(key==='speed'?'光速 c':'0%'):el.value+params[i][5];
      el.setAttribute('aria-valuetext',el.previousElementSibling.textContent);
    });
    if(['speed','mirror'].includes(key))buttons.forEach((el,i)=>el.setAttribute('aria-pressed',i===mode));
    let g='',msg='';
    if(key==='dimensions'){
      for(let r=1;r<=3;r++){
        const y=31+(r-1)*66,I=(b/100)**(r-1)/r**(a-1);
        g+=text(16,y,'距离 '+r)+text(202,y,num(I*100,4)+'%',gold)
          +bar(16,y+10,300,'#376363')+bar(16,y+10,300*I,green);
      }
      msg='第三处的相对照度为 '+num((b/100)**2/3**(a-1),6)+'。每个距离 r 的读数等于透过率的 r−1 次方，再除以 r 的 '+(a-1)+' 次方。';
    }else if(key==='mirror'){
      const bias=[1,-1,0][mode]*.5*a/100;
      const up=5000*(1-bias)*b/100,down=5000*(1+bias);
      g=text(17,28,labels[mode],gold);
      [up,down].forEach((v,i)=>{
        const y=66+i*76;
        g+=text(16,y,(i?'下方':'上方')+'　'+num(v,1)+' 次')+bar(16,y+13,v/25,i?gold:green);
      });
      msg='观测不对称度 (上−下)/(上＋下) = '+pct((up-down)/(up+down))+'。按效率校正后为 '+pct(-bias)+'。每轮设 1 万次衰变，示意偏好系数取 0.5。';
    }else if(key==='speed'){
      const v=mode?1:b,r=(a+v)/(1+a*v);
      [a+v,r].forEach((s,i)=>{
        const y=40+i*85;
        g+=text(16,y,(i?'船上相对速率':'调度室接近率')+'　'+num(s,6)+' c')+bar(16,y+14,s*150,i?gold:green);
      });
      g+=line(166,49,166,168,white,1)+text(156,192,'1 c');
      msg=mode?'船上测光速仍为 c。地图上的距离可以比每秒一光秒缩短得更快。':'两船之间的相对速率距光速还差 '+num(100*(1-r),5)+'%。两船各自都有静止参考系。';
    }else if(key==='alpha'){
      const X=v=>20+(v+125)*.7;
      [[46,27],[206,11]].forEach(([val,e],i)=>{
        const y=65+i*87,col=i?green:gold,lo=X(val-e*a),hi=X(val+e*a);
        g+=text(16,y-26,(i?'铷 · 2020':'铯 · 2018')+'　'+val+' ± '+num(e*a),col)+line(lo,y,hi,y,col,2)+dot(X(val),y,5,col);
        for(const x of [lo,hi])g+=line(x,y-7,x,y+7,col);
      });
      for(const n of [0,100,200])g+=text(X(n)-9,198,n);
      msg='中心相差 160 个末位单位，约 '+num(160/Math.hypot(27,11),2)+' 个合并标准差。当前误差棒'+(38*a>=160?'有重叠。':'尚未重叠。')+'图示倍数不改变原始精度。';
    }else if(key==='gravity'){
      const mg=4*Math.PI/3*(a*1e-6)**3*2000*9.81,n=mg/(1.602176634e-19*b);
      const r=7+a*8;
      g=dot(101,108,r,gold)+text(174,80,'所需电子数')+text(174,115,Math.ceil(n)+' 个',gold)
        +text(174,150,'取整前 '+num(n,2));
      for(const sign of [-1,1]){
        const y=108+sign*80,col=sign<0?green:white;
        g+=line(101,108+sign*r,101,y,col,2)+line(101,y,96,y-8*sign,col)+line(101,y,106,y-8*sign,col)+text(20,y+4,sign<0?'电力':'重力',col);
      }
      msg='重力约 '+mg.toExponential(3)+' N。连续平衡条件为 NeE＝mg，最少需要 '+Math.ceil(n)+' 个额外电子。箭头只示方向。';
    }else if(key==='lab'){
      buttons[1].disabled=buttons[2].disabled=!saved;
      const X=v=>176+Math.log2(v)*31,results=universe([a,b,c,d]),compare=saved&&universe(saved);
      g=line(176,9,176,180,'#799490',1);
      results.forEach((v,i)=>{
        const y=24+44*i;
        g+=text(7,y,['半径','电离能','恒星质量','增长期'][i])+line(83,y-5,269,y-5,'#427575')+dot(X(v),y-5,4.5,gold)
          +text(274,y,num(v,3)+'×',gold);
        if(compare)g+=line(X(compare[i]),y-13,X(compare[i]),y+3,white,2);
      });
      g+=text(73,201,'⅛')+text(169,201,'1')+text(266,201,'8');
      msg='按参考值归一。恒星质量尺度为 '+num(results[2],4)+' 倍。增长期所需尺度因子比为 '+num(100/d,2)+'（参考值 100）。'+(compare?'对照组四行自上而下为 '+compare.map(v=>num(v,4)).join('、')+' 倍。':'保存后可用白线对照。');
    }else if(key==='measure'){
      const probs=[(b-a)/99.99,Math.log(b/a)/Math.log(10000)];
      probs.forEach((p,i)=>{
        const y=29+94*i,q=-Math.expm1(c*Math.log1p(-p));
        g+=text(12,y,(i?'对数均匀':'数值均匀')+'　单次 '+pct(p))+bar(14,y+8,p*304,green)+bar(14,y+27,q*304,gold)+text(14,y+60,'至少一次 '+pct(q),gold);
      });
      msg='独立抽取 '+c+' 次。单次概率为 p 时，至少命中一次的概率是 1−(1−p)ⁿ。图中百分数经过四舍五入。';
    }else if(key==='rules'){
      const X=t=>22+148*(t-1),Y=v=>178-v*5,model=t=>t**3+a*(t-1)*(t-2);
      for(const [fn,col] of [[t=>t**3,green],[model,gold]]){
        const points=seq(121,i=>[X(1+i/60),Y(fn(1+i/60))]);
        g+='<polyline fill="none" stroke="'+col+'" stroke-width="2.4" points="'+points.join(' ')+'"/>';
      }
      g+=text(10,24,'周期平方 T²')+line(20,178,320,178)+line(X(b),32,X(b),178,white,1)+dot(X(b),Y(model(b)),5,gold);
      for(let t=1;t<=3;t++)g+=text(X(t)-5,200,t);
      for(const t of [1,2])g+=dot(X(t),Y(t**3),4);
      if(mode)g+=dot(X(b),Y(b**3),4,green);
      msg='备选预言 '+num(model(b),5)+'。'+(mode?'模拟观测 '+num(b**3,5)+'，绝对偏差 '+num(Math.abs(model(b)-b**3),6)+'。':'先选好位置，再公开观测。')+'横轴为半长轴，两条曲线都已画出。';
    }
    graph.innerHTML=g;out.textContent=msg;
  }
  panel.oninput=()=>{if(key==='rules')mode=0;draw()};
  lab.querySelector('.reset32').onclick=()=>{saved=null;mode=0;set(...params.map(p=>p[4]));draw()};
  draw();
})();
