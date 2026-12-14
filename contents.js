(() => {
  const groups = [
  [
    "天上的钟与地上的秤",
    [
      [
        "01",
        "stories/mars.html",
        "火星偏了八角分，值得放弃一个圆吗？"
      ],
      [
        "02",
        "stories/jovian.html",
        "木星旁边的三点微光，第二晚去了哪里？"
      ],
      [
        "03",
        "stories/light-clock.html",
        "一颗卫星怎么会半年迟到、半年赶早？"
      ],
      [
        "04",
        "stories/earth-mass.html",
        "不挖开地球，怎样知道它平均有多重？"
      ],
      [
        "05",
        "stories/mercury.html",
        "水星账本里，多出来的 43 角秒"
      ]
    ]
  ],
  [
    "一杯水里的热与时间",
    [
      [
        "06",
        "stories/air.html",
        "一根玻璃管，怎样量出头顶空气的重量？"
      ],
      [
        "07",
        "stories/gas.html",
        "堵住针筒，把空气压到一半会怎样？"
      ],
      [
        "08",
        "stories/carnot.html",
        "再巧的蒸汽机，也有一条过不去的线吗？"
      ],
      [
        "09",
        "stories/joule.html",
        "一桶被搅动的水，记得重物下落了多远吗？"
      ],
      [
        "10",
        "stories/demon.html",
        "一个只管开门的小妖，能把冷热分开吗？"
      ],
      [
        "11",
        "stories/brown.html",
        "水已经静了，花粉里的颗粒为什么还在抖？"
      ]
    ]
  ],
  [
    "从一束白光到无线电",
    [
      [
        "12",
        "stories/prism.html",
        "彩虹的颜色，原先藏在光里还是玻璃里？"
      ],
      [
        "13",
        "stories/interference.html",
        "让两束光相遇，为什么反倒会暗下去？"
      ],
      [
        "14",
        "stories/compass.html",
        "一根铜线，怎么让指南针转了向？"
      ],
      [
        "15",
        "stories/radio.html",
        "屋子另一端的金属环，为什么也跳出了火花？"
      ],
      [
        "16",
        "stories/ether.html",
        "精巧到能看见条纹挪动的仪器，为何因没动而出名？"
      ]
    ]
  ],
  [
    "物质深处的量子规则",
    [
      [
        "17",
        "stories/blackbody.html",
        "炉壁上一个发亮的小孔，为什么比整块铁更有规律？"
      ],
      [
        "18",
        "stories/photoelectric.html",
        "换一盏更亮的红灯，为什么仍赶不走电子？"
      ],
      [
        "19",
        "stories/matter-wave.html",
        "一束电子撞上镍晶体，怎么出现了一条挑角度的亮峰？"
      ],
      [
        "20",
        "stories/foil.html",
        "一张薄金箔，怎么把粒子送了回来？"
      ],
      [
        "＋",
        "stories/inside-proton.html",
        "延伸 · 质子里面有什么？"
      ],
      [
        "21",
        "stories/superconductor.html",
        "电阻消失以后，为什么还要量一次磁场？"
      ],
      [
        "22",
        "stories/silver.html",
        "如果小磁针可以朝任何方向，银原子为什么只留下两道？"
      ],
      [
        "23",
        "stories/bell.html",
        "两只盒子各亮一盏灯，怎样检验它们是否事先约好了？"
      ]
    ]
  ],
  [
    "怎样读懂一颗星",
    [
      [
        "24",
        "stories/solar-lines.html",
        "太阳光里的两条黑线，怎么认出了厨房里的盐？"
      ],
      [
        "25",
        "stories/starlight.html",
        "恒星里那么多氢，为什么它的谱线有时反而很弱？"
      ],
      [
        "26",
        "stories/cepheids.html",
        "一颗星眨眼的快慢，怎样变成量距离的尺？"
      ],
      [
        "27",
        "stories/white-dwarf.html",
        "炉火熄灭以后，恒星靠什么撑住自身？"
      ],
      [
        "28",
        "stories/pulsar-discovery.html",
        "一小段不干净的记录纸，为什么值得再盯一个夜晚？"
      ],
      [
        "29",
        "stories/binary-clock.html",
        "一颗走快又走慢的星，怎样替引力波作证？"
      ],
      [
        "30",
        "stories/solar-neutrinos.html",
        "太阳少寄了粒子，还是我们只认得其中一种？"
      ]
    ]
  ],
  [
    "把宇宙本身当作实验对象",
    [
      [
        "31",
        "stories/cosmic-rays.html",
        "把验电器带上高空，它为什么漏电漏得更快？"
      ],
      [
        "32",
        "stories/redshift.html",
        "为什么越远的星系，谱线往往越偏红？"
      ],
      [
        "33",
        "stories/rotations.html",
        "星系外围的物质，为什么转得这么快？"
      ],
      [
        "34",
        "stories/afterglow.html",
        "天线里的杂音，怎么成了宇宙的旧照片？"
      ],
      [
        "35",
        "stories/supernovae.html",
        "远方的爆炸暗了一点，为什么会改写宇宙史？"
      ],
      [
        "36",
        "stories/chirp.html",
        "两处地面一起“响”了一声，怎样听出是黑洞合并？"
      ]
    ]
  ],
  [
    "统一、实在与数学",
    [
      [
        "37",
        "stories/unification.html",
        "如果黑洞也有温度，两套物理该在哪里碰面？"
      ],
      [
        "38",
        "stories/reality.html",
        "给两只盒子预先写好答案，能冒充量子世界吗？"
      ],
      [
        "39",
        "stories/math-heat.html",
        "把一圈冷热不均的金属，拆成几道永远看不见的波？"
      ]
    ]
  ],
  [
    "跨章节专题",
    [
      [
        "01",
        "clocks.html",
        "天上的钟"
      ],
      [
        "02",
        "invisible.html",
        "看不见的东西"
      ],
      [
        "03",
        "light.html",
        "光究竟是什么"
      ],
      [
        "04",
        "arrow.html",
        "时间为什么有方向"
      ],
      [
        "05",
        "patterns.html",
        "自然为什么听从数学"
      ],
      [
        "06",
        "forces.html",
        "世界可以被统一吗"
      ]
    ]
  ]
];
  const url = new URL('.', document.currentScript.src);
  const onBook = location.pathname.endsWith('/book.html');
  const onHome = location.pathname.endsWith('/') || location.pathname.endsWith('/index.html');
  const desktop = matchMedia('(min-width: 1080px)');
  const topLink = [...document.querySelectorAll('header a')].find(a=>a.textContent.includes('全书目录'));
  const panel = document.createElement('dialog');
  panel.id='reader-index';
  panel.setAttribute('aria-label','全书目录');
  panel.innerHTML=`
    <div class="ri-head"><a href="${url}book.html#part-1">全书目录</a>
      <button type="button" aria-label="收起目录">×</button></div>
    <label class="ri-find"><input type="search" aria-label="搜索章节和专题" placeholder="搜索章名、专题或编号"></label>
    <div class="ri-list" role="navigation" aria-label="按编浏览">
      <a class="ri-start" href="${url}book.html">全书概览 <span>七编 · 39 章</span></a>
    </div>`;
  const list=panel.querySelector('.ri-list');
  const search=panel.querySelector('input');
  const sections=groups.map(([title,items],i)=>{
    const el=document.createElement('details');
    const number=i===7?'六篇':'第'+'一二三四五六七'[i]+'编';
    el.innerHTML=`<summary><span>${number}</span>${title}</summary>`;
    for(const [n,path,name] of items){
      const a=document.createElement('a');
      a.href=new URL(path,url);
      a.innerHTML=`<span>${n}</span>${name}`;
      if(a.pathname===location.pathname)a.setAttribute('aria-current','page');
      el.append(a);
    }
    list.append(el);
    return el;
  });
  const end=document.createElement('a');
  end.textContent='尾声 · 还差哪一次测量？';
  end.href=new URL('book.html#end',url);
  end.className='ri-end';
  const empty=document.createElement('p');
  empty.textContent='没有匹配的章名或专题';
  empty.hidden=true;
  empty.setAttribute('role','status');
  list.append(end,empty);
  const tab=document.createElement('button');
  tab.id='reader-open';
  tab.type='button';
  tab.innerHTML='<span aria-hidden="true">☰</span> 目录';
  tab.setAttribute('aria-controls',panel.id);
  document.body.append(panel,tab);
  const current=list.querySelector('[aria-current]');
  function reveal(){
    const part=onBook?document.querySelector('.book-part:target'):null;
    const el=part?sections[Number(part.id.slice(5))-1]:current?.parentElement||sections[0];
    if(!search.value)el.open=true;
    const focus=part?el.querySelector('summary'):current;
    if(focus&&!search.value)list.scrollTop+=focus.getBoundingClientRect().top-list.getBoundingClientRect().top-120;
  }
  let saved;
  search.oninput=()=>{
    const term=search.value.trim().toLowerCase();
    if(term&&!saved)saved=sections.map(d=>d.open);
    let found=false;
    sections.forEach((d,i)=>{
      const all=d.querySelector('summary').textContent.includes(term);
      for(const a of d.querySelectorAll('a'))a.hidden=!all&&!a.textContent.toLowerCase().includes(term);
      d.hidden=!d.querySelector('a:not([hidden])');
      d.open=term?!d.hidden:saved?.[i]??d.open;
      found ||= !d.hidden;
    });
    if(!term)saved=null;
    end.hidden=!end.textContent.includes(term);
    list.querySelector('.ri-start').hidden=!!term;
    empty.hidden=found||!end.hidden;
    list.scrollTop=0;
    if(!term)reveal();
  };
  search.onkeydown=e=>{
    if(e.key==='Enter'&&!e.isComposing&&search.value.trim())list.querySelector('details:not([hidden]) a:not([hidden]),.ri-end:not([hidden])')?.click();
  };
  let folded=false;
  function update(){
    document.body.classList.toggle('ri-docked',desktop.matches&&panel.open);
    document.body.classList.toggle('ri-modal',!desktop.matches&&panel.open);
    tab.hidden=panel.open||(!desktop.matches&&scrollY<100);
    tab.setAttribute('aria-expanded',String(panel.open));
  }
  function open(){
    if(!panel.open){
      if(desktop.matches){
        const before=document.activeElement;
        panel.show();
        if(before===document.body)document.activeElement.blur();
        else before.focus({preventScroll:true});
      }else panel.showModal();
    }
    update();reveal();
  }
  function close(){
    if(desktop.matches)folded=true;
    panel.close();
    update();
  }
  panel.querySelector('button').onclick=close;
  panel.addEventListener('close',update);
  panel.addEventListener('click',e=>{
    if(!desktop.matches&&(e.target.closest('a')||e.clientX>panel.getBoundingClientRect().right))close();
  });
  tab.onclick=()=>{folded=false;open();panel.querySelector('button').focus({preventScroll:true})};
  topLink?.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    if(!desktop.matches){e.preventDefault();open()}
    else if(onBook){folded=false;open()}
  });
  function layout(){
    if(panel.open)panel.close();
    if(desktop.matches&&!folded)open();else update();
  }
  desktop.addEventListener('change',layout);
  window.addEventListener('scroll',()=>{if(!desktop.matches&&!panel.open)tab.hidden=scrollY<100},{passive:true});
  window.addEventListener('hashchange',()=>{if(panel.open&&onBook)reveal()});
  window.addEventListener('pageshow',update);
  if(onBook){
    const parts=[...document.querySelectorAll('.book-part')];
    let previous=-1;
    const track=()=>{
      const index=parts.findLastIndex(el=>el.getBoundingClientRect().top<140);
      if(previous===index||search.value)return;
      previous=index;
      sections.forEach((d,i)=>d.classList.toggle('ri-here',i===index));
      if(index>=0&&desktop.matches&&panel.open&&!panel.matches(':hover')&&!panel.contains(document.activeElement)){
        sections[index].open=true;
        const row=sections[index].querySelector('summary');
        if(row.getBoundingClientRect().bottom>list.getBoundingClientRect().bottom||row.getBoundingClientRect().top<list.getBoundingClientRect().top)
          list.scrollTop+=row.getBoundingClientRect().top-list.getBoundingClientRect().top-20;
      }
    };
    window.addEventListener('scroll',track,{passive:true});
  }
  if(onHome)document.body.classList.add('ri-home');
  layout();
})();
