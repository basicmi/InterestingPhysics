(() => {
  const lab=document.querySelector('[data-case]');
  const key=lab.dataset.case;
  const params={
    now:[['每人的速率',0,3,.1,1,' m/s'],['距离',.1,3,.1,2.5,' 百万光年']],
    clock:[['钟的读数',0,7,1,0,'']],
    erase:[['热浴温度',50,600,5,300,' K'],['输入为 1 的概率',0,100,1,50,'%']],
    bridge:[['输入角度',0,360,5,60,'°']],
    alpha:[['精细结构常数比例',.8,1.2,.01,1,' 倍']],
    landscape:[['参数 λ',-1,1,.05,0,'']]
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
  const toggleNames={
    clock:['忽略钟','按钟读数分组'],
    bridge:['扣住消息','送达并纠正'],
    landscape:['隐藏观测','揭开第四次观测']
  }[key];
  let active=false, axis='Z', forecast=null;
  const axisButtons=[];
  if(key==='bridge'){
    const row=document.createElement('div');
    row.setAttribute('role','group');
    row.setAttribute('aria-label','测量基底');
    for(const name of ['Z','X']){
      const btn=document.createElement('button');
      btn.type='button';btn.textContent='沿 '+name+' 轴测';
      btn.onclick=()=>{axis=name;draw()};
      row.append(btn);axisButtons.push(btn);
    }
    const examples=document.createElement('div');
    for(const angle of [60,300]){
      const btn=document.createElement('button');
      btn.type='button';btn.textContent='输入 '+angle+'°';
      btn.onclick=()=>{sliders[0].value=angle;draw()};
      examples.append(btn);
    }
    inputs.append(examples,row);
  }
  const buttons=[];
  if(toggleNames){
    const row=document.createElement('div');
    toggleNames.forEach((name,i)=>{
      const btn=document.createElement('button');
      btn.textContent=name;
      btn.onclick=()=>{
        if(key==='landscape'&&i===1&&forecast===null)forecast=Number(sliders[0].value);
        active=!!i;draw();
      };
      row.append(btn);
      buttons.push(btn);
    });
    inputs.prepend(row);
  }
  function draw(){
    const [a,b]=sliders.map((e,i)=>{
      inputs.querySelectorAll('b')[i].textContent=e.value+params[i][5];
      return +e.value;
    });
    buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',!!i===active));
    let g='',msg='';
    if(key==='now'){
      const days=a*b*1e6*365.25/299792458;
      const d=days*6.4;
      g=line(270,12,270,178,white)+line(30,95,270,95,white,'3 5')
        +line(30,95,270,95-d,gold)+line(30,95,270,95+d,green)
        +dot(30,95,white)+dot(270,95-d)+dot(270,95+d,green)
        +label(14,24,'向前走　+'+days.toFixed(2)+' 天',gold)
        +label(14,179,'反向走　−'+days.toFixed(2)+' 天',green)
        +label(281,99,'远方');
      msg=`两人选中的远方事件相差 ${(2*days).toFixed(2)} 天。两人在相遇处的时钟读数之差仍为零。横轴按所选距离缩放。`;
    }else if(key==='clock'){
      const prob=j=>(1+Math.cos(Math.PI*j/4))/2;
      const p=active?prob(a):.5;
      for(let j=0;j<8;j++){
        const x=23+j*41, h=99*prob(j),c=active&&a===j?gold:green;
        g+=bar(x-9,143-h,18,c,h)+label(x-4,168,j,c);
      }
      if(active)g+=dot(23+41*a,143-99*prob(a));
      g+=label(14,25,'各组朝上概率　·　虚线为平均值')+line(10,93.5,330,93.5,white,'4 4');
      msg=(active?'只看读数为 '+a+' 的样本':'合并八组，改变所选读数不会改变总平均')+'，朝上概率为 '+(100*p).toFixed(1)+'%。';
    }else if(key==='erase'){
      const h=p=>p===0?0:-p*Math.log2(p);
      const H=p=>h(p)+h(1-p);
      const energy=a*1.380649e-23*Math.LN2*1e21;
      const y=p=>153-22*energy*H(p);
      g=label(15,24,'每次平均排热下限　/　zJ')
        +path(Array.from({length:101},(_,i)=>[22+i*2.96,y(i/100)]),green)
        +line(22,153,318,153,white)+dot(22+2.96*b,y(b/100))
        +label(15,178,'0%')+label(152,178,'50%')+label(286,178,'100%');
      const q=energy*H(b/100);
      msg=`每位减少 ${H(b/100).toFixed(3)} 比特的信息熵。每次平均至少排热 ${q.toFixed(3)} zJ，一万亿次共 ${q.toFixed(3)} 纳焦耳。`;
    }else if(key==='bridge'){
      axisButtons.forEach((btn,i)=>btn.setAttribute('aria-pressed',axis===(i?'X':'Z')));
      const first=axis==='Z'?'0':'＋',second=axis==='Z'?'1':'−';
      const initial=(1+Math.cos((a-(axis==='X'?90:0))*Math.PI/180))/2;
      const p=active?initial:.5;
      [initial,p].forEach((v,i)=>{
        const y=36+i*79;
        g+=label(18,y,(i?'乙接收':'甲输入')+'　'+first+' 占 '+(v*100).toFixed(1)+'%')
          +bar(18,y+14,304*v,gold)+bar(18+304*v,y+14,304*(1-v),green);
      });
      g+=label(18,175,'金色 · '+first,gold)+label(210,175,'绿色 · '+second,green);
      msg=active?'纠正后，乙沿 '+axis+' 轴测得「'+first+'」的概率为 '+(100*p).toFixed(1)+'%。'+
        (axis==='Z'?'切换 60° 和 300°，两次都是 75%。再沿 X 轴试试。':'60° 和 300° 的「＋」概率分别约为 93.3% 和 6.7%。换个方向就能看出差别。'):
        '消息未到。乙沿 '+axis+' 轴测，两种结果仍各占 50%。甲改变输入角度，乙的统计不会跟着改变。';
    }else if(key==='alpha'){
      [2,4].forEach((power,i)=>{
        const y=33+i*72,c=i?green:gold;
        g+=label(17,y,(i?'精细分裂':'结合能')+'　'+(a**power).toFixed(3)+' 倍',c)+bar(17,y+15,145*a**power,c);
      });
      g+=line(162,40,162,146,white,'4 3')+label(88,173,'虚线 · 现实基准');
      msg=`若 α 变为原来的 ${a} 倍，分裂与结合能之比变为原来的 ${(a*a).toFixed(3)} 倍。即使把能量单位换掉，比值也不变。`;
    }else{
      const next=16+6*a, Y=v=>155-5.6*v;
      g=label(13,23,'平方律',green)+label(124,23,'含 λ 的预言',gold);
      const pts=[1,2,3,4].map(n=>[80*n-43,Y(n*n)]);
      g+=path(pts,green)+line(197,Y(9),277,Y(next),gold,'5 4');
      pts.forEach(([x,y],i)=>{g+=dot(x,y,i===3?green:white)+label(x-4,177,i+1)});
      g+=dot(277,Y(next));
      if(active)g+=line(303,Y(18),303,Y(20),white)+dot(303,Y(19),gold)+label(249,23,'19 ± 1');
      if(forecast===null){
        msg='第四次预言为 '+next.toFixed(2)+'。揭晓时会保留这次选择，再调滑块也不会覆盖它。';
      }else{
        const saved=16+6*forecast;
        msg='首次预言　λ＝'+forecast+'，结果 '+saved.toFixed(2)+'。'+
          (active?'模拟观测为 19 ± 1，首次预言在区间'+(Math.abs(saved-19)<=1?'内':'外')+'。':'观测暂时隐藏。')+
          '当前试算为 '+next.toFixed(2)+'，用当前参数预言第五次是 '+(25+24*a).toFixed(2)+'。';
        g+=dot(277,Y(saved),white)+label(12,48,'白点 · 首次预言',white);
      }
    }
    graph.innerHTML=g;
    status.textContent=msg;
  }
  inputs.addEventListener('input',draw);
  lab.querySelector('.reset32').onclick=()=>{
    sliders.forEach((el,i)=>el.value=params[i][4]);active=false;axis="Z";forecast=null;draw();
  };
  draw();
})();
