(()=>{
  const experiments=[
  [
    [
      [
        "只称固体",
        "固体 · 10.00 → 10.12 g",
        "固体增重 0.12 克。它能排除“只丢掉有正质量的成分”，却没有标明新增物质来自哪里。"
      ],
      [
        "称未开封的整瓶",
        "整瓶 · 120.00 → 120.00 g",
        "冷却到相同温度后，没有测到净增重。瓶壁外面若只进不出地送来物质，秤应该记录到它。"
      ],
      [
        "核算瓶内气体",
        "气体 · 1.20 → 1.08 g",
        "把剩余气体移到已知质量的容器中比较，发现少了 0.12 克。还得问这份缺口能否同固体对上。"
      ]
    ],
    [
      "玻璃从外面吸进了物质，瓶内其余部分都没变",
      "结果符合瓶内物质从气体向固体转移",
      "已经证明消耗的气体就是纯氧"
    ],
    1,
    "假设玻璃本身不变，固体的增加与气体的减少相抵，整瓶质量守恒。即使三份记录全有，物质的化学身份也不能靠这些重量单独确定。",
    "models.html#fire"
  ],
  [
    [
      [
        "让桨轮静置",
        "0 J　·　升温 0.02 K",
        "桨轮不动，水还是变暖。若要从温升计算机械功，这一小格也要记账。"
      ],
      [
        "输入 420 J 的功",
        "420 J　·　升温 0.12 K",
        "如果把所有温升都归给桨轮，会算出 504 J。多出来的能量也许来自实验环境。"
      ],
      [
        "输入 840 J 的功",
        "840 J　·　升温 0.22 K",
        "温度计记录了水桶收到的全部能量。把它与另一轮相减，共同的温升会消去。"
      ]
    ],
    [
      "每多做 420 J 的功，水多升温 0.10 K",
      "每次升温都只来自阳光",
      "温度读数应当与做功量严格成正比并经过原点"
    ],
    0,
    "用两轮温差除以功的差值，得到每焦耳对应 1/4200 K。外界给每轮的固定贡献改变截距，却不改变斜率。如果阳光在两轮中强弱不同，就需要再做交错的空白实验。",
    "models.html#heat"
  ],
  [
    [
      [
        "查四分之一圈",
        "90°　·　+0.110 条纹",
        "读数确实向正方向变了。若同时有温度漂移，仪器转动的贡献可能比它更小。"
      ],
      [
        "查半圈复测",
        "180°　·　+0.200 条纹",
        "预言的方向效应已经复原，读数却没有复原。若线性漂移成立，中途就要扣去 0.100 条纹。"
      ],
      [
        "注入已知位移",
        "注入 0.400　·　读出 0.401",
        "用校准装置检查，预期量级的移动能被看见。校准本身没有测出旋转带来的净变化。"
      ]
    ],
    [
      "已经看见了假说预言的 0.40 条纹",
      "已经排除一切可能的传播介质",
      "尚未证实预言，还要核查漂移或仪器响应"
    ],
    2,
    "把三项拼起来。90° 的原始位移减去 180° 位移的一半，还剩 0.010 条纹。注入测试说明 0.40 量级可以分辨。这个数来自模拟，历史论文给出的限制与实验程序请看原文。",
    "models.html#wind"
  ]
];
  for(const host of document.querySelectorAll('.trial')){
    const [tests,answers,correct,analysis,url]=experiments[host.dataset.index];
    const key='interesting-physics:trial:1:'+host.closest('article').id;
    let picked=[],answer=-1;
    try{
      const saved=JSON.parse(localStorage.getItem(key));
      if(saved&&Array.isArray(saved.picked)&&saved.picked.length<=2&&saved.picked.every(i=>[0,1,2].includes(i))&&new Set(saved.picked).size===saved.picked.length){
        picked=saved.picked;
        if(picked.length===2&&[0,1,2].includes(saved.answer))answer=saved.answer;
      }
    }catch{}
    host.innerHTML='<h3>先选两项观测</h3><div class="options"></div><div class="results" aria-live="polite"></div><div class="judgment"><h3>只凭这两份记录，你愿意写下哪一句？</h3><div class="answers"></div></div><div class="verdict" aria-live="polite"></div><div class="actions"></div>';
    const el=s=>host.querySelector('.'+s);
    function button(row,label,action){
      const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=action;el(row).append(b);return b;
    }
    function note(row,name,text){
      const record=document.createElement('div'),title=document.createElement('strong');
      title.textContent=name;record.append(title,document.createTextNode(text));el(row).append(record);
    }
    const controls=tests.map(([title],i)=>button('options',title,()=>{
      picked.push(i);render();
      (picked.length===2?choices[0]:controls.find(b=>!b.disabled)).focus({preventScroll:true});
    }));
    const choices=answers.map((choice,i)=>button('answers',choice,()=>{answer=i;render()}));
    const undo=button('actions','撤回上一步',()=>{
      if(answer!==-1)answer=-1;else picked.pop();
      render();
    });
    const reset=button('actions','重新推演',()=>{picked=[];answer=-1;render();controls[0].focus({preventScroll:true})});
    const history=document.createElement('a');history.href=url;history.textContent='对照科学史 →';el('actions').append(history);
    // Keep all three slots on the same scale, revealing only the chosen measurements.
    const graph=document.createElementNS('http://www.w3.org/2000/svg','svg');
    graph.setAttribute('viewBox','0 0 344 151');graph.setAttribute('role','img');
    graph.setAttribute('aria-label','模拟记录，未打开的项目显示问号，详细数值在下方');
    host.querySelector('h3').after(graph);
    function plot(){
      const [unit,names,values,zero,scale]=[
        ['质量变化 / g',['固体','整瓶','气体'],[.12,0,-.12],83,257],
        ['温升 / K',['静置','420 J','840 J'],[.02,.12,.22],111,312],
        ['位移 / 条纹',['90°','180°','校准'],[.11,.2,.401],111,168]
      ][Number(host.dataset.index)];
      let html='<text x="15" y="20" text-anchor="start">'+unit+'</text><path stroke="#91b2a8" d="M12 '+zero+'H332"/>';
      values.forEach((v,i)=>{
        const x=59+i*113,y=zero-v*scale;
        const visible=answer!==-1||picked.includes(i);
        html+='<text x="'+x+'" y="142">'+names[i]+'</text>';
        if(!visible){html+='<text x="'+x+'" y="66">?</text>';return}
        const color=picked.includes(i)?'#8ddcc6':'#ffd18d';
        html+='<path stroke="'+color+'" stroke-width="22" d="M'+x+' '+zero+'V'+y+'"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="'+color+'"/>';
        html+='<text x="'+x+'" y="'+(y+(v<0?15:-8))+'">'+v.toFixed(host.dataset.index==='2'?3:2)+'</text>';
      });
      graph.innerHTML=html;
    }
    function render(){
      plot();
      const done=answer!==-1,full=picked.length===2;
      controls.forEach((b,i)=>{b.disabled=full||picked.includes(i);b.setAttribute('aria-pressed',picked.includes(i))});
      el('results').replaceChildren();el('verdict').replaceChildren();
      picked.forEach((v,i)=>note('results','记录 '+(i+1)+'　'+tests[v][1],tests[v][2]));
      el('judgment').hidden=!full;
      choices.forEach((b,i)=>b.setAttribute('aria-pressed',answer===i));
      undo.disabled=reset.disabled=!picked.length;history.hidden=!done;
      if(done){
        const missing=tests.find((_,i)=>!picked.includes(i));
        note('verdict',answer===correct?'这句符合现有证据。':'这句话超出了证据，或与记录矛盾。','更稳妥的判断是，'+answers[correct]+'。');
        note('verdict','补看未选的记录 · '+missing[1],missing[2]);
        note('verdict','合并三份证据',analysis);
      }
      try{localStorage.setItem(key,JSON.stringify({picked,answer}))}catch{}
    }
    render();
  }
})();
