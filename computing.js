(() => {
  const lab=document.querySelector('#demo'),key=lab.dataset.case;
  const graph=lab.querySelector('svg'),panel=lab.querySelector('.inputs31'),out=lab.querySelector('.answer31');
  const params={
    universe:[['演化时间',0,24,1,16,' 拍']],
    speed:[['能级差',.1,5,.1,1,' eV'],['高能级概率',0,100,1,50,'%'],['相位周期进度',0,100,1,50,'%']],
    laptop:[['质量',.1,10,.1,1,' kg'],['体积',-3,2,.1,0,' L'],['可用静能份额',-18,0,1,0,''],['电源功率',1,2000,1,100,' W'],['外壳温度',250,1000,5,300,' K'],['环境温度',3,400,1,293,' K'],['表面发射率',0,1,.01,.9,'']],
    reverse:[['输入 a',0,1,1,1,''],['输入 b',0,1,1,1,''],['步骤',0,3,1,0,'']],
    grover:[['候选数',2,6,1,4,' 项'],['已完成轮数',0,12,1,0,' 轮']],
    hyper:[['第几步',1,160,1,100,''],['可用能量',-24,12,1,0,' J']],
    self:[]
  }[key];
  const gold='#ffd08b',green='#8adad0',white='#fff9ed',bg='#123538';
  const text=(x,y,t,c=white)=>`<text x="${x}" y="${y}" fill="${c}">${t}</text>`;
  const line=(x,y,u,v,c=green,w=1.6)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(pts,c,w=2)=>`<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const bar=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  panel.innerHTML=params.map(([name,min,max,step,start])=>
    `<label>${name}　<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${start}"></label>`).join('');
  const sliders=[...panel.querySelectorAll('input')];
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const h=6.62607015e-34,c=299792458,k=1.380649e-23;
  const sci=n=>n===0?'0':n.toPrecision(3).replace(/e([+-]?\d+)/,(_,p)=>'×10'+String(+p).split('').map(ch=>'⁰¹²³⁴⁵⁶⁷⁸⁹⁻'['0123456789-'.indexOf(ch)]).join(''));
  const pct=n=>(n*100).toFixed(2)+'%';
  const buttons=[];
  let mode=0,other=0,snapshot=null,held=null;
  const sheet=document.createElement('div');
  function controls(names,fn,sel){
    const row=document.createElement('div');
    panel.append(row);
    return names.map((name,i)=>{
      const el=document.createElement('button');el.textContent=name;
      el.onclick=()=>{fn(i);draw()};row.append(el);
      if(sel)buttons.push(()=>el.setAttribute('aria-pressed',sel()===i));
      return el;
    });
  }
  const options={
    universe:['异或','至少一边亮'],reverse:['复制结果','跳过复制'],
    grover:['整轮结束','再标记一次'],self:['照着按','反着按','总按左']
  };
  if(options[key])controls(options[key],i=>mode=i,()=>mode);
  if(key==='universe')controls(['一点亮','相邻两点亮'],i=>other=i,()=>other);
  if(key==='self')controls(['预报左','预报右'],i=>other=i,()=>other);
  if(key==='reverse')controls(['上一步','下一步'],i=>i?sliders[2].stepUp():sliders[2].stepDown());
  if(key==='grover'){
    const [next]=controls(['做完下一轮','首个概率峰值'],i=>{
      if(i)sliders[1].value=Math.round(Math.PI/(4*Math.asin(2**(-sliders[0].value/2)))-.5);
      else sliders[1].stepUp();
      mode=0;
    });
    buttons.push(()=>next.disabled=sliders[1].value===sliders[1].max);
  }
  if(key==='laptop'){
    sheet.className='sheet48';out.after(sheet);
    const actions=controls(['保存对照','恢复对照','清除对照'],i=>{
      if(i===0){snapshot=readings();held=sliders.map(s=>s.value)}
      if(i===1&&held)sliders.forEach((s,j)=>s.value=held[j]);
      if(i===2)snapshot=held=null;
    });
    buttons.push(()=>actions[1].disabled=actions[2].disabled=!held);
    controls(['一公斤一升','缩到一毫升','面向冷空'],i=>{
      if(i===0)sliders.forEach((el,j)=>el.value=params[j][4]);
      else if(i===1)sliders[1].value=-3;
      else sliders[5].value=3;
    });
  }
  function readings(){
    const [m,v,f,P,T,T0,eps]=sliders.map(el=>+el.value);
    const energy=m*c*c,r=Math.cbrt((10**v)*.001*3/(4*Math.PI)),area=4*Math.PI*r*r;
    const net=eps*5.670374419e-8*area*(T**4-T0**4);
    const usable=Math.min(P,Math.max(0,net));
    return {P,net,usable,rows:[
      ['能量与演化',''],
      ['可用超额能量',energy*10**f,'J'],
      ['正交化速率上界',4*energy*10**f/h,'次/秒'],
      ['空间与通信',''],
      ['外接球直径',2*r*100,'cm'],
      ['光穿越直径',2*r/c*1e9,'ns'],
      ['信息量上界',4*Math.PI**2*energy*r/(h*c*Math.LN2),'比特'],
      ['稳态热预算',''],
      ['外壳面积',area,'m²'],['净辐射功率',net,'W'],['可持续耗散功率',usable,'W'],
      ['每位擦除下限',k*T*Math.LN2,'J'],['理想擦除上限',usable/(k*T*Math.LN2),'位/秒']
    ]};
  }
  function draw(){
    const [a,b,d]=sliders.map((el,i)=>{
      const val=+el.value;
      let shown=val;
      if((key==='laptop'&&(i===1||i===2))||(key==='hyper'&&i===1))shown=sci(10**val);
      if(key==='grover'&&i===0)shown=2**val;
      el.setAttribute('aria-valuetext',shown+params[i][5]);
      panel.querySelectorAll('b')[i].textContent=shown+params[i][5];
      return val;
    });
    buttons.forEach(update=>update());
    let g='',msg='';
    if(key==='universe'){
      let bits=seq(61,i=>+(i===30||(other&&i===31)));
      g=text(15,23,'第 0 拍 ↓　　'+(mode?'至少一边亮':'左右不同才亮'));
      for(let j=0;j<=a;j++){
        if(j)bits=bits.map((v,i)=>mode?bits[(i+60)%61]|bits[(i+1)%61]:bits[(i+60)%61]^bits[(i+1)%61]);
        bits.forEach((v,i)=>{if(v)g+=bar(18+5*i,34+6*j,4,5,j===a?gold:green)});
      }
      g+=text(16,202,'第 '+a+' 拍　'+bits.filter(Boolean).length+' 盏亮灯',gold);
      msg='61 盏灯，最后一行有 '+bits.filter(Boolean).length+' 盏亮。'+(mode?'两股亮点相遇时仍会点亮下一格。':'试试第 15、16、17 拍，看看抵消在哪一拍最明显。');
    }else if(key==='speed'){
      const p=b/100,period=h/(a*1.602176634e-19)*1e15;
      const prob=t=>1-4*p*(1-p)*Math.sin(Math.PI*t)**2;
      const X=t=>20+300*t,Y=y=>154-106*y;
      g=text(15,24,'投影回初态的概率　'+pct(prob(d/100)))+line(20,154,320,154,white,1)
        +path(seq(161,i=>[X(i/160),Y(prob(i/160))]),green)
        +line(X(d/100),43,X(d/100),155,gold,1)+dot(X(d/100),Y(prob(d/100)),5,gold)
        +text(16,182,'0 fs')+text(136,182,(period/2).toFixed(2))+text(248,182,period.toFixed(2)+' fs');
      msg='当前 '+(period*d/100).toFixed(3)+' 飞秒，最低返回概率 '+pct(prob(.5))+'。'+(p===0?'处于基态，无法正交化。':'时间下界 '+sci(period/(4*p))+' 飞秒。'+(b===50?'半周期时达到下界。':'这组占比无法到达正交态。'));
    }else if(key==='laptop'){
      const {P,net,usable,rows}=readings(),scale=Math.max(P,Math.abs(net));
      [P,net,usable].forEach((val,i)=>{
        const y=27+62*i,col=i===1?gold:green;
        g+=text(16,y,['电源预算','净辐射','稳态可耗散'][i]+'　'+sci(val)+' W',col)
          +bar(16,y+12,306,13,'#38585a')+bar(16,y+12,306*Math.abs(val)/scale,13,val<0?'#ffa594':col);
      });
      g+=text(16,206,net<0?'红色 · 环境正在加热外壳':'同一比例尺　·　条长表示功率');
      msg=(net<0?'环境净加热，维持设定温度需要额外冷却。':net===0?'没有净排热，无法持续耗散。':net<P?'仅靠外壳辐射，散热先到上限。':net>P?'供电先到上限，排热能力有余量。':'供电和排热预算相等。')+(snapshot?' 下列棕色数字是保存的对照值。':' 可保存一组对照，刷新页面后清除。');
      sheet.innerHTML=rows.map(([name,v,unit],i)=>unit?
        '<span>'+name+'</span><span>'+sci(v)+' '+unit+(snapshot?'<em>原 '+sci(snapshot.rows[i][1])+' '+unit+'</em>':'')+'</span>':
        '<strong>'+name+'</strong>').join('');
    }else if(key==='reverse'){
      const w=a&b,st=[[a,b,0,0],[a,b,w,0],[a,b,w,mode?0:w],[a,b,0,mode?0:w]];
      g=text(16,22,'步骤')+text(117,22,'a')+text(165,22,'b')+text(204,22,'工作')+text(267,22,'输出');
      st.forEach((r,i)=>{
        const y=58+44*i;
        if(i===d)g+=bar(9,y-22,322,35,'#34585a');
        g+=text(16,y,['起点','计算',mode?'不复制':'复制','反算'][i],i<=d?white:'#8eaaa9');
        r.forEach((v,j)=>g+=text([117,165,213,276][j],y,i<=d?v:'·',v?gold:green));
      });
      msg='工作位 '+st[d][2]+'，输出位 '+st[d][3]+'。'+(d===3?(mode?'工作区恢复，输出仍为初值。若答案本来就是零，看不出区别。':'工作区恢复，输出保留了 a AND b。'):'输入保留，按“下一步”继续。');
    }else if(key==='grover'){
      const N=2**a,target=Math.floor(N*.625);
      const amps=Array(N).fill(1/Math.sqrt(N));
      for(let i=0;i<b;i++){
        amps[target]*=-1;
        const mean=amps.reduce((x,y)=>x+y)/N;
        amps.forEach((v,j)=>amps[j]=2*mean-v);
      }
      if(mode)amps[target]*=-1;
      g=text(16,22,'命中概率　'+pct(amps[target]**2))+line(22,110,322,110,white,1);
      amps.forEach((v,i)=>g+=bar(22+i*300/N,110-Math.max(v,0)*78,Math.max(2,300/N-2),Math.abs(v)*78,i===target?gold:green));
      g+=text(4,44,'+')+text(5,180,'−')+text(16,205,'金色 · 正确编号　　柱高 · 振幅');
      msg='检查器调用 '+(b+mode)+' 次，目标振幅 '+amps[target].toFixed(4)+'，命中概率 '+pct(amps[target]**2)+'。'+(mode?'只改符号，概率不变。':'再标记一次，观察符号。');
    }else if(key==='hyper'){
      const dt=2**(1-a),need=h/(4*dt),E=10**b,last=Math.floor(1+Math.log2(4*E/h));
      const X=n=>19+300*(n-1)/159,Y=v=>181-(Math.log10(v)+34)*2.7;
      g=text(16,23,'所需能量下界 · 对数刻度',gold)+line(X(1),Y(h/4),X(160),Y(h*2**159/4),gold,2)
        +line(19,Y(E),319,Y(E),green,2)+dot(X(a),Y(need),5,white)+text(16,204,'第 1 步')+text(226,204,'第 160 步');
      msg='本步用时 '+sci(dt)+' 秒，至少需要 '+sci(need)+' J。绿色预算允许通过这项必要条件的最后一步是第 '+last+' 步。'+(a>last?'本步已超预算。':'满足必要条件，不保证可以实现。');
    }else{
      const side=['左','右'],f=x=>[x,1-x,0][mode];
      g=text(18,25,'公开预报')+text(135,25,'实际按下')+text(255,25,'命中？');
      [0,1].forEach((v,i)=>{
        const y=75+i*58;
        if(other===i)g+=bar(10,y-29,320,44,'#355e5d');
        g+=text(43,y,side[v],gold)+text(104,y,'→')+text(161,y,side[f(v)],green)+text(260,y,v===f(v)?'是':'否');
      });
      g+=text(16,195,'可行预报　'+[2,0,1][mode]+' 个');
      msg='预报'+side[other]+'，执行器按了'+side[f(other)]+'。'+['两种预报都会自我实现。','没有一个预报能命中。','只有预报左才会命中。'][mode];
    }
    graph.innerHTML=g;out.textContent=msg;
  }
  panel.addEventListener('input',draw);
  lab.querySelector('.reset32').onclick=()=>{
    mode=other=0;held=snapshot=null;sliders.forEach((el,i)=>el.value=params[i][4]);draw();
  };
  draw();
})();
