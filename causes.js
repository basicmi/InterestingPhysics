(() => {
  const lab=document.querySelector('#demo'),key=lab.dataset.case;
  const graph=lab.querySelector('svg'),panel=lab.querySelector('.inputs31'),out=lab.querySelector('.answer31');
  const params={
    halt:[['最多观察',0,120,1,20,' 步']],
    digits:[['翻转第几位',1,16,1,12,''],['已经拉伸',0,16,1,10,' 轮']],
    guess:[['接收器角度',0,90,1,0,'°']],
    missing:[['猜题纸条占比',0,100,1,100,'%']],
    late:[['伙伴的分析角',0,45,1,45,'°']],
    switch:[['第二道门的角度',0,90,1,90,'°']],
    agency:[['平均次数',1,256,1,64,' 次']]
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
    halt:[['从 27 出发','从 32 出发','2 与 3 循环']],
    guess:[['水平与竖直','两者旋转 45°']],
    missing:[['只计双响','沉默也答 0']],
    late:[['全部落点','只看 ＋','只看 −','合并着色']],
    switch:[['相干控制','随机选路']],
    agency:[['起点对齐','首次越线对齐']]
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

  // Retain trials with a full 40-step window before the first crossing.
  function trials(){
    let seed=1729;
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const rows=[];
    for(let n=0;n<10000&&rows.length<256;n++){
      const row=[0];
      while(row.length<=1000&&row.at(-1)<4)row.push(.94*row.at(-1)+random()*2-1);
      if(row.length>41&&row.at(-1)>=4)rows.push(row);
    }
    return rows;
  }
  const traces=key==='agency'?trials():[];
  const meter=(y,name,x,color)=>text(17,y,name)+text(237,y,pct(x),color)
    +bar(17,y+10,303,14,'#35575a')+bar(17,y+10,303*x,14,color);
  const rad=x=>tau*x/360;
  const cos2=x=>Math.abs(x)===90?0:Math.cos(rad(x))**2;
  function draw(){
    const [a,b]=sliders.map((s,i)=>{
      s.previousElementSibling.textContent=s.value+params[i][5];return +s.value;
    });
    const [mode]=state;
    groups.forEach((row,j)=>row.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===state[j])));
    let g='',msg='';
    if(key==='halt'){
      let x=[27,32,2][mode];
      const values=[x];
      let repeated=false;
      while(values.length<=a && x!==1 && !repeated){
        x=mode===2?5-x:x%2?3*x+1:x/2;
        repeated=values.includes(x);values.push(x);
      }
      const pts=values.map((v,i)=>[20+i*2.5,172-9*Math.log2(v)]);
      g=text(15,25,'第 '+(values.length-1)+' 步')+text(170,25,'当前值 '+x,gold)
        +line(20,172,320,172)+path(pts,green,1.5)+dot(...pts.at(-1),4,gold)
        +text(16,198,'0')+text(159,198,'60')+text(282,198,'120');
      msg=repeated?'状态 2 再次出现。规则固定，之后只会重复 2、3，永远到不了 1。':x===1?'已停机，用了 '+(values.length-1)+' 步。':'观察期限已到，尚未停机。没有找到重复状态，仍不能断言它会永远运行。';
    }else if(key==='digits'){
      const start=0b1011010011001011;
      const pair=[start,start^(1<<(16-a))].map(v=>(v<<b)&65535);
      pair.forEach((v,i)=>{
        const y=48+i*86,col=i?green:gold;
        g+=text(15,y-21,i?'乙':'甲',col)+line(20,y,320,y,col)+dot(20+300*v/65536,y,5,col);
        g+=text(53,y-21,v<32768?'左半边':'右半边')+text(150,y-21,'0.'+v.toString(2).padStart(16,'0'));
      });
      g+=dash(170,36,170,65)+dash(170,119,170,150)+text(15,190,'0')+text(158,190,'½')+text(309,190,'1');
      msg='当前间距 '+(Math.abs(pair[0]-pair[1])/65536).toFixed(6)+'。'+(b<a-1?'报告相同，下一次拉伸将放大差异。':b===a-1?'第 '+a+' 次报告不同！再拉伸一次，这一位就丢失了。':'两者重合。第 '+a+' 位已被移走。');
    }else if(key==='guess'){
      const p=cos2(a-mode*45),win=Math.max(p,1-p);
      g=meter(28,'全部光子走 0',.5,green)+meter(97,'第一种光子走 0',p,gold)+meter(166,'有账本的最佳胜率',win,gold);
      msg='没有账本时胜率 50%。有账本时胜率 '+pct(win)+'。'+(Math.abs(p-.5)<1e-8?'标签没有帮助。':p>.5?'第一种猜 0，第二种猜 1。':'第一种猜 1，第二种猜 0。');
    }else if(key==='missing'){
      const lost=4*a,n=mode?800:800-lost,w=mode?600:600-2*a;
      g=meter(28,'计入的轮次 / 800',n/800,green)+meter(97,'得分率',w/n,gold)
        +dash(17+303*.75,99,17+303*.75,136)+text(18,161,'胜 '+w+'　负 '+(n-w)+'　排除 '+(800-n))
        +text(18,194,'虚线　全收卷局域上限 75%');
      msg='左盒沉默 '+lost+' 轮。'+(mode?'全部计入后，纸条带来的优势消失。':lost?'只看双响留下的 '+n+' 轮，改变了样本。':'每轮都交卷，没有筛选效应。');
    }else if(key==='late'){
      const v=Math.sin(rad(2*a));
      g=text(15,27,['全部落点','＋ 名单','− 名单','合并着色'][mode])+text(197,27,'每列上限 100');
      seq(50,i=>{
        const x=20+6*i,p=(1+v*Math.cos(3*tau*i/50))/2;
        g+=bar(x,51,5,120,'#35575a');
        if(!mode)g+=bar(x,51,5,120,white);
        if(mode===2||mode===3)g+=bar(x,mode===2?51+120*p:51,5,120*(1-p),green);
        if(mode===1||mode===3)g+=bar(x,171-120*p,5,120*p,gold);
      });
      if(mode)g+=text(18,199,'金色 ＋',gold)+text(131,199,'青色 −',green)+text(250,199,'位置 →');
      msg='总计 5000，两个名单各 2500。'+(mode===3?'合并后每列仍为 100。':mode?'这组条纹可见度 '+pct(v)+'。另一组恰好补足每一列。':'每列合计始终为 100。颜色需要拿到伙伴名单才能标出。');
    }else if(key==='switch'){
      const p=mode ? .5 : cos2(a);
      g=text(15,29,'X → B',green)+text(15,62,'B → X',gold)+line(83,24,144,44,green)+line(83,57,144,44,gold)
        +text(153,50,mode?'失去相干':'相干合束')+meter(104,'＋ 出口',p,green)+meter(166,'− 出口',1-p,gold);
      msg=mode?'保留各一半的选路概率，却丢失了相对相位。':a===90?'两门反交换，＋ 出口完全变暗。':a===0?'两门相同，− 出口完全变暗。':'两种次序的振幅在出口相加或相减。';
    }else if(key==='agency'){
      const rows=traces.slice(0,a).map(r=>mode?r.slice(-41):r.slice(0,41));
      const mean=seq(41,i=>rows.reduce((sum,r)=>sum+r[i],0)/rows.length);
      const range=Math.max(6,...traces.slice(0,8).flat().map(Math.abs));
      const Y=v=>107-72*v/range;
      const plot=(r,c,w)=>path(r.map((v,i)=>[20+7.5*i,Y(v)]),c,w);
      g=text(15,24,'虚线　阈值 4')+text(193,24,'平均 '+a+' 次',gold)
        +dash(20,Y(4),320,Y(4))+line(20,107,320,107,'#658686',1)
        +rows.slice(0,8).map(r=>plot(r,'#528985',1)).join('')+plot(mean,gold,2.6)
        +text(16,202,mode?'−40 步':'起点')+text(252,202,mode?'越线时':'40 步');
      msg='末端均值 '+mean.at(-1).toFixed(2)+'。'+(mode?'每条轨迹都在末端首次达到 4。':'这里只看每次开始后的 40 步。')+'仅选越线前至少有 40 步的试验，最多展示 8 条单线。';
    }
    graph.innerHTML=g;out.textContent=msg;
  }
  panel.addEventListener('input',draw);
  lab.querySelector('.reset32').onclick=()=>{
    state.fill(0);sliders.forEach((s,i)=>s.value=params[i][4]);draw();
  };
  draw();
})();
