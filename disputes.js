(() => {
  const $=s=>document.querySelector(s);
  const lab=$('#demo'), key=lab.dataset.case, storeKey='physics-dispute-1-'+key;
  const first=[...document.querySelectorAll('#first45 button')];
  const second=$('#second45'),later=$('#later45'),note=$('#note45'),result=$('#result45');
  let vote={},saved=true;
  try{
    const v=JSON.parse(localStorage.getItem(storeKey));
    if(v&&[v.first,v.second].every(x=>x===undefined||['0','1','2'].includes(x)))vote=v;
  }catch{saved=false}
  function renderVote(){
    const before=vote.first!==undefined, after=vote.second!==undefined;
    first.forEach((el,i)=>{
      el.setAttribute('aria-pressed',String(i)===vote.first);
      el.disabled=before||after;
    });
    second.value=vote.second??'';
    note.textContent=(before?'已留下初判。做完实验，展开下方证据，再回答一次。':after?'本次仅记录了复判。':'也可以先做实验，再留下判断。')+(saved?'':' 存储不可用，记录仅在本页有效。');
    result.textContent=(before?'初判 · '+first[vote.first].textContent+'。':'')+
      (after?'复判 · '+first[vote.second].textContent+'。'+(before?(vote.first===vote.second?'什么新证据会让你改变看法？':'哪条证据改变了你的看法？'):''):'');
  }
  function sync(){
    try{
      if(Object.keys(vote).length)localStorage.setItem(storeKey,JSON.stringify(vote));
      else localStorage.removeItem(storeKey);
      saved=true;
    }catch{saved=false}
    renderVote();
  }
  first.forEach((el,i)=>el.onclick=()=>{vote.first=String(i);sync()});
  second.onchange=()=>{if(second.value)vote.second=second.value;else delete vote.second;sync()};
  $('#clear45').onclick=()=>{vote={};sync();later.open=false;first[0].focus()};
  if(vote.second!==undefined)later.open=true;
  renderVote();

  const graph=lab.querySelector('svg'),panel=lab.querySelector('.inputs31'),out=lab.querySelector('.answer31');
  const gold='#ffcf86',jade='#8fe2cf',white='#fff9e9';
  const text=(x,y,t,c=white)=>`<text x="${x}" y="${y}" fill="${c}">${t}</text>`;
  const bar=(x,y,w,c,h=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="3"/>`;
  const params={
    space:[['中心平移',-1,1,.1,0,' 米'],['角速度',0,4,.1,1,' 弧度/秒']],
    box:[['称重历时',1,20,1,1,' 秒']],
    grain:[['每一层留下的比例',20,80,1,47,'%']],
    duration:[['每拍时长',200,800,50,400,' 毫秒']],
    horizon:[],mind:[]
  }[key];
  panel.innerHTML=params.map(([name,min,max,step,start])=>
    `<label>${name}　<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('');
  const sliders=[...panel.querySelectorAll('input')];
  const controls=document.createElement('div');
  let mode=0,ctx,playing=[],notice='';
  const notes=[[0,1,2,0],[0,2,1,0]],pitch=[261.63,329.63,392];
  function stop(){
    for(const osc of playing)osc.stop();
    playing=[];
  }
  async function play(i){
    stop();
    try{
      ctx??=new AudioContext();
      if(ctx.state!=='running')await ctx.resume();
      stop();
      const beat=Number(sliders[0].value)/1000;
      const start=ctx.currentTime+.03;
      notes[i].forEach((n,j)=>{
        const osc=ctx.createOscillator(),gain=ctx.createGain(),t=start+j*beat;
        osc.frequency.value=pitch[n];
        gain.gain.setValueAtTime(0,t);
        gain.gain.linearRampToValueAtTime(.12,t+.015);
        gain.gain.exponentialRampToValueAtTime(.0001,t+beat-.01);
        osc.connect(gain).connect(ctx.destination);osc.start(t);osc.stop(t+beat);
        playing.push(osc);
      });
    }catch{notice='声音暂不可用，可直接比较图中音序。';draw()}
  }
  const names={
    grain:['只看预报','叠加史料'],duration:['播放甲','播放乙','停止'],
    horizon:['单列计数','逐对比较'],mind:['查看名单','翻转对角线','追加第五行']
  }[key]||[];
  const buttons=names.map((name,i)=>{
    const el=document.createElement('button');el.textContent=name;
    el.onclick=()=>{
      mode=i;notice='';
      if(key==='duration'){if(i<2)play(i);else stop()}
      draw();
    };
    controls.append(el);return el;
  });
  if(names.length)panel.append(controls);
  function draw(){
    const [a,b]=sliders.map((e,i)=>{
      panel.querySelectorAll('b')[i].textContent=e.value+params[i][5];
      return +e.value;
    });
    if(key!=='duration')buttons.forEach((el,i)=>el.setAttribute('aria-pressed',i===mode));
    let g='',msg='';
    if(key==='space'){
      const x=170+66*a;
      g=text(14,24,'两球间距 2 米')+text(194,24,'张力 '+(b*b).toFixed(2)+' N',gold)
        +`<circle cx="${x}" cy="105" r="66" stroke="${jade}" fill="none" stroke-dasharray="5 5"/>`
        +bar(x-66,104,132,gold,2);
      for(const dx of [-66,0,66])g+=`<circle cx="${x+dx}" cy="105" r="${dx?10:3}" fill="${dx?gold:white}"/>`;
      msg='每个球到中心的距离为 1 米，张力 F＝mω²r＝'+(b*b).toFixed(2)+' 牛顿。平移只改变中心位置。';
    }else if(key==='box'){
      [1/a,a].forEach((v,i)=>{
        const y=30+76*i,c=i?jade:gold;
        g+=text(15,y,(i?'累计钟差':'能量尺度')+' × '+v.toFixed(3),c)+bar(17,y+10,150+Math.log10(v)*104,c);
      });
      g+=bar(166,39,2,104,white)+text(52,175,'对数刻度 · 白线为一秒基准');
      msg='能量尺度降至原来的 1/'+a+'，钟差尺度变成 '+a+' 倍。两者乘积的估计量级不变。';
    }else if(key==='grain'){
      const pred=[0,1,2,3].map(n=>100*(a/100)**n), obs=[100,47,22.6,12];
      pred.forEach((v,i)=>{
        const y=136-i*39;
        g+=text(12,y+10,'层 '+(i+1))+bar(60,y,2*v,gold,9)+text(267,y+9,v.toFixed(1),gold);
        if(mode||i<2)g+=bar(60,y+12,obs[i]*2,jade,9)+text(267,y+24,obs[i],jade);
      });
      g+=text(40,182,'金色 · 预报',gold)+text(189,182,'绿色 · 记录',jade);
      msg='后两层预报为 '+pred.slice(2).map(x=>x.toFixed(1)).join(' 和 ')+'。'+(mode?'实际记录为 22.6 和 12。':'先记下预报，再叠加史料。');
    }else if(key==='duration'){
      notes.forEach((row,i)=>{
        const y=71+i*85;
        g+=text(14,y-15,i?'乙':'甲');
        row.forEach((n,j)=>{
          const c=mode===i?gold:jade;
          g+=bar(48+j*72,y-15*n,62,c,6)+text(61+j*72,y-15*n-7,['Do','Mi','Sol'][n],c);
        });
      });
      msg=notice||'每段 '+(a*4/1000).toFixed(2)+' 秒。甲为 Do Mi Sol Do，乙为 Do Sol Mi Do。';
    }else if(key==='horizon'){
      const rows=['01011010','01011010','01011010','10100101'];
      rows.forEach((row,i)=>{
        const y=25+i*37;
        g+=text(10,y+5,['甲左','甲右','乙左','乙右'][i]);
        if(mode)Array.from(row).forEach((bit,j)=>g+=text(62+33*j,y+5,bit,bit==='1'?gold:jade));
        else g+=bar(65,y-6,116,gold)+bar(181,y-6,116,jade);
      });
      g+=text(35,177,mode?'同位比较 · 甲全同，乙全反':'金色 4 个 1　绿色 4 个 0');
      msg=mode?'按位置配对，相同的比例分别是 100% 和 0%。':'四列都有一半是 1。只凭比例分不出两封信。';
    }else{
      const rows=['0110','1100','1011','0110'];
      const extra=rows.map((r,i)=>1-Number(r[i])).join('');
      if(mode)rows.push(extra);
      rows.forEach((row,i)=>{
        const y=26+i*35;
        g+=text(14,y,i<4?'机器 '+(i+1):mode===1?'新串':'第五行',i<4?white:gold);
        Array.from(row).forEach((bit,j)=>{
          if(i===j)g+=bar(99+j*53,y-19,29,'#38615e',27);
          g+=text(109+j*53,y,bit,i===j||i===4?gold:white);
        });
      });
      msg=['依次看第一行第一位、第二行第二位，直到第四行第四位。','得到 '+extra+'，它与第 i 行在第 i 位上不同。','第五行就是 '+extra+'。原来的见证只排除了前四行。'][mode];
    }
    graph.innerHTML=g;out.textContent=msg;
  }
  panel.addEventListener('input',()=>{stop();draw()});
  lab.querySelector('.reset32').onclick=()=>{
    stop();mode=0;notice='';sliders.forEach((e,i)=>e.value=params[i][4]);draw();
  };
  draw();
})();
