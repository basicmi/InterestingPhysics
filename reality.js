(() => {
  const lab=document.querySelector('[data-case]');
  const key=lab.dataset.case;
  const params={
    order:[['平均事件数',10,300,10,100,'个']],
    symmetry:[['二次项系数 a',-3,2,.1,1,''],['偏向 h',-.5,.5,.05,0,'']],
    code:[],
    meet:[['新粒子质量门槛的十进对数（GeV）',2,12,.5,3,'']],
    axion:[['调谐频率',1100,1300,1,1150,' MHz']],
    dawn:[['红移 z',6,18,.01,14.44,''],['单位质量紫外光度',.5,5,.1,1,' 倍']],
    selection:[['拥挤车占比',0,100,1,10,'%']]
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
  const bar=(x,y,w,c)=>`<rect x="${x}" y="${y}" width="${w}" height="14" rx="2" fill="${c}"/>`;
  const actions=document.createElement('div');
  function button(name,fn){
    const el=document.createElement('button');
    el.textContent=name;
    el.onclick=()=>{fn();draw()};
    actions.append(el);
    return el;
  }
  let mask,secret,kept,peak,susy,seed;
  const rand=n=>Math.floor(Math.random()*n);
  function deal(){
    secret=rand(11);mask=rand(11);kept=[true,true,true];
  }
  function defaults(){
    seed=47;peak=1226;susy=false;deal();
    sliders.forEach((e,i)=>e.value=params[i][4]);
  }
  const buttons=[];
  if(key==='code'){
    for(let i=0;i<3;i++)buttons.push(button('',()=>kept[i]=!kept[i]));
    button('重新发牌',deal);
  }
  if(key==='order')button('换一次抽样',()=>seed=rand(2147483646)+1);
  if(key==='axion')button('换一条谱线',()=>peak=1110+rand(181));
  if(key==='meet'){
    buttons.push(button('标准模型',()=>susy=false),button('最小超对称扩展',()=>susy=true));
  }
  if(actions.childElementCount)inputs.prepend(actions);
  function draw(){
    const [a,b]=sliders.map((e,i)=>{
      inputs.querySelectorAll('b')[i].textContent=e.value+params[i][5];
      return +e.value;
    });
    let g='',msg='';
    if(key==='order'){
      let s=seed,n=0,t=0;
      const random=()=> (s=s*16807%2147483647)/2147483647;
      // Interarrival times of a unit-rate Poisson process.
      while((t-=Math.log(random()))<a)n++;
      g=path(['170,10','303,95','170,180','37,95','170,10'],green);
      for(let i=0;i<n;i++){
        const u=random(),v=random();
        g+=`<circle cx="${170+133*(u-v)}" cy="${10+85*(u+v)}" r="1.9" fill="${gold}"/>`;
      }
      g+=label(12,24,n+' 个')+label(260,176,'时间 ↑');
      msg=`数到 ${n} 个事件。用点数估计体积，是设定体积的 ${(100*n/a).toFixed(1)}%。典型相对起伏约 ${(100/Math.sqrt(a)).toFixed(1)}%。`;
    }else if(key==='symmetry'){
      const V=x=>x**4+a*x*x-b*x;
      const xs=Array.from({length:401},(_,i)=>(i-200)/125);
      const vs=xs.map(V),lo=Math.min(...vs),hi=Math.max(...vs);
      const y=v=>146-107*(v-lo)/(hi-lo);
      const mins=xs.filter((x,i)=>vs[i]-lo<1e-10);
      g=line(170,32,170,156,green,'4 4')+path(xs.map((x,i)=>[170+90*x,y(vs[i])]),gold)
        +label(17,23,'势能 ↑')+label(27,178,'左弯')+label(152,178,'直立')+label(278,178,'右弯');
      for(const x of mins)g+=dot(170+90*x,y(V(x)),green);
      msg='最低点 x ≈ '+mins.map(x=>x.toFixed(2)).join(' 和 ')+'。'+(b?'外加偏向打破了左右对称。':a<0?'方程仍左右对称，两个谷底等深。':'直立位置的能量最低。');
    }else if(key==='code'){
      const shares=kept.map((_,i)=>(secret+(i+1)*mask)%11);
      const possible=[];
      for(let j=0;j<11;j++){
        for(let r=0;r<11;r++){
          if(kept.every((on,i)=>!on||(j+(i+1)*r)%11===shares[i])){possible.push(j);break}
        }
      }
      buttons.forEach((el,i)=>{
        el.textContent='卡 '+(i+1)+' · '+(kept[i]?shares[i]:'已擦除');
        el.setAttribute('aria-pressed',kept[i]);
        g+=label(27+i*105,36,'卡 '+(i+1)+'　'+(kept[i]?shares[i]:'？'),kept[i]?gold:green);
      });
      g+=label(17,92,'仍可能的密码');
      for(let j=0;j<11;j++){
        const x=21+j*29;
        g+=label(x-6,155,j,possible.includes(j)?gold:'#91a8a7');
        if(possible.includes(j))g+=dot(x,124);
      }
      if(possible.length===1){
        const [i,j]=kept.flatMap((on,index)=>on?[index]:[]);
        const delta=(shares[j]-shares[i]+11)%11;
        const step=i+1, gap=j-i;
        // 6 is the multiplicative inverse of 2 modulo 11.
        const r=gap===1?delta:delta*6%11;
        const undo=gap===1?'相邻两张相差一步。':
          '中间隔了一张，两步合计走 '+delta+' 格。'+(delta%2?'绕回一圈，加上 11 再除以 2。':'直接除以 2。');
        msg='用卡 '+(i+1)+' 和卡 '+(j+1)+'。从 '+shares[i]+' 到 '+shares[j]+'，往前数 '+delta+' 格。'+
          undo+'每步走 '+r+' 格。从 '+shares[i]+' 往回退 '+step+' × '+r+' 格，得到密码 '+possible[0]+'。';
      }else{
        msg='11 种密码都成立。还需要至少两张有效卡片才能恢复密码。';
      }
    }else if(key==='meet'){
      const start=Math.log10(91.2),cut=susy?a:18;
      const coeff=[4.1,-19/6,-7],alt=[6.6,1,-3],init=[59,29.6,8.5],colors=[gold,green,'#dfb7fc'];
      const inv=(i,t)=>init[i]-Math.log(10)/(2*Math.PI)*(coeff[i]*(Math.min(cut,t)-start)+alt[i]*Math.max(0,t-cut));
      const X=t=>26+17*(t-start), Y=v=>164-v*2.1;
      sliders[0].disabled=!susy;
      sliders[0].parentElement.hidden=!susy;
      sliders[0].parentElement.style.display=susy?'block':'none';
      buttons.forEach((el,i)=>el.setAttribute('aria-pressed',i===+susy));
      if(susy)g+=line(X(cut),34,X(cut),164,white,'4 5');
      g+=line(26,164,X(18),164,white);
      for(let t=2;t<=18;t+=4)g+=label(X(t)-5,184,t);
      init.forEach((v,i)=>{
        g+=path([start,cut,18].map(t=>[X(t),Y(inv(i,t))]),colors[i])+label(20+i*108,22,['超荷','弱','强'][i],colors[i]);
      });
      let l=start,h=18;
      for(let i=0;i<48;i++){
        const t=(l+h)/2;
        if(inv(0,t)>inv(1,t))l=t;else h=t;
      }
      g+=dot(X(l),Y(inv(0,l)),white);
      msg=`超荷和弱作用的逆耦合在约 10^${l.toFixed(2)} GeV 相交。此处强作用逆耦合与它们相差 ${Math.abs(inv(2,l)-inv(0,l)).toFixed(2)}。越接近零，三线越接近共点。`;
    }else if(key==='axion'){
      const power=1/(1+((a-peak)/9)**2);
      g=label(18,29,'相对响应　'+(power*100).toFixed(1)+'%')+bar(18,46,300,'#426461')+bar(18,46,300*power,gold)
        +line(20,126,320,126,white)+dot(20+1.5*(a-1100),126)+label(16,159,'1100')+label(144,159,'1200')+label(251,159,'1300 MHz');
      msg=a===peak?`峰顶在 ${a} MHz。忽略动能，按 E＝hf，轴子质量约为 ${(.00413567*a).toFixed(3)} μeV/c²。`:'试着向任意一侧挪动 5 MHz。响应变弱，就回头向另一侧搜索。';
    }else if(key==='dawn'){
      const edge=.1216*(1+a),x=20+150*(edge-.5);
      g=label(19,27,'吸收边界　'+edge.toFixed(3)+' μm')+bar(20,48,300,'#436367')+bar(x,48,320-x,gold)+line(x,40,x,70,white)
        +label(17,90,'0.5')+label(149,90,'1.5')+label(268,90,'2.5 μm')
        +label(19,133,'推断质量　'+(1/b).toFixed(2)+' 倍')+bar(20,147,150/b,green);
      msg=`边界波长变成原来的 ${(1+a).toFixed(2)} 倍。仅改变发光效率，所需质量就变成基准的 ${(100/b).toFixed(1)}%。金色表示长波侧，未模拟真实谱线。`;
    }else{
      const pct=100*a*100/(100*a+10*(100-a));
      g=label(18,33,'按车次抽样　'+a+'%')+bar(18,50,a*3,green)
        +label(18,113,'按乘客抽样　'+pct.toFixed(1)+'%')+bar(18,130,pct*3,gold);
      msg=`每 100 趟车，拥挤车送来 ${100*a} 人，空闲车送来 ${10*(100-a)} 人。被访者坐了拥挤车的概率为 ${pct.toFixed(1)}%。`;
    }
    graph.innerHTML=g;
    status.textContent=msg;
  }
  inputs.addEventListener('input',draw);
  lab.querySelector('.reset32').onclick=()=>{defaults();draw()};
  defaults();draw();
})();
