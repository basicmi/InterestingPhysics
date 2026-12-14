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
  ],
  [
    "科学争论",
    [
      ["探", "finds.html", "意外发现 · 伦琴、贝克勒尔、奥斯特、宇宙微波背景与脉冲星"],
      ["Ⅱ", "cosmic-forum.html", "宇宙学的争论 · 距离、时间与温度"],
      ["Ⅰ", "forum.html", "物理学家的争论 · 光、原子与量子理论的九轮判断"],
      [
        "01",
        "debate-rays.html",
        "牛顿与惠更斯 · 光进入水里，跑得更快还是更慢？"
      ],
      [
        "02",
        "debate-atoms.html",
        "玻尔兹曼与奥斯特瓦尔德 · 能算准气压，就算找到了原子吗？"
      ],
      [
        "03",
        "debate-epr.html",
        "爱因斯坦与玻尔 · 两地的答案，能在出发前写好吗？"
      ],
      [
        "04",
        "debate-orbit.html",
        "水星疑案 · 缺一颗行星，还是要改引力定律？"
      ]
    ]
  ],
  [
    "虚拟实验室",
    [
      [
        "01",
        "lab-magnet.html",
        "电磁场 · 两块磁铁之间，哪里指不出北？"
      ],
      [
        "02",
        "lab-slits.html",
        "双缝干涉 · 一个光子一次，条纹从哪里来？"
      ],
      [
        "03",
        "lab-orbit.html",
        "引力轨道 · 把行星扔得多快，它才不会回来？"
      ],
      [
        "04",
        "lab-pendulum.html",
        "混沌双摆 · 只差 0.1°，多久后会各走各路？"
      ],
      [
        "05",
        "lab-relativity.html",
        "相对论 · 两只对准的钟，重逢时还一样吗？"
      ],
      [
        "06",
        "lab-heat.html",
        "热力学 · 打气筒发热，能全怪摩擦吗？"
      ],
      [
        "07",
        "lab-lens.html",
        "光学 · 放大镜为什么会把字倒过来？"
      ],
      [
        "08",
        "lab-cosmos.html",
        "宇宙演化 · 宇宙一直在膨胀，为什么还会减速？"
      ]
    ]
  ],
  ["重走发现之路", [["01", "try-galileo.html", "伽利略 · 斜面上，滚两秒能走多远？"], ["02", "try-kepler.html", "开普勒 · 火星轨道，肉眼能看出不圆吗？"], ["03", "try-rutherford.html", "卢瑟福 · 一万次穿过，能抵消一次折返吗？"], ["04", "try-einstein.html", "爱因斯坦 · 坐上快车，能看见静止的光吗？"], ["05", "try-bell.html", "贝尔 · 两张预先写好的答题卡，能得几分？"]]],
  ["物理学未解之谜", [["01", "open-dark.html", "暗物质 · 称出了多余的质量，为什么还找不到它？"], ["02", "open-time.html", "时间之箭 · 牛奶散开以后，谁把倒带键拿走了？"], ["03", "open-measure.html", "量子测量 · 干涉条纹消失了，哪条路真的发生了？"], ["04", "open-origin.html", "宇宙起源 · 从最古老的光里，能看到时间的开头吗？"], ["05", "open-unity.html", "万物统一 · 如果引力也有量子性质，该把尺子缩到多短？"]]],
  ["思想演化地图", [["图", "atlas.html", "三条路线 · 从牛顿、卡诺、法拉第到黑洞热力学"]]],
  ["思想实验", [["01", "mind-fall.html", "伽利略的落体 · 把两块石头绑在一起，会落得更快吗？"], ["02", "mind-bucket.html", "牛顿的水桶 · 桶壁和水彼此静止，水面一定是平的吗？"], ["03", "mind-demon.html", "麦克斯韦妖 · 只靠开关小门，能让冷热自己分开吗？"], ["04", "mind-lift.html", "爱因斯坦的电梯 · 一部没有窗的电梯，能藏住地球吗？"], ["05", "mind-cat.html", "薛定谔的猫 · 盒子里的两种可能，跟抛硬币有什么不同？"], ["06", "mind-friend.html", "维格纳的朋友 · 朋友说“我看到了”，门外的人还能测干涉吗？"], ["07", "mind-page.html", "黑洞信息悖论 · 两本不同的书落进黑洞，最后还能分清吗？"]]],
  ["数学如何预言物理世界", [["01", "math-maxwell.html", "麦克斯韦与电磁波 · 只测电和磁，能算出光跑多快吗？"], ["02", "math-dirac.html", "狄拉克与反物质 · 多出来的负号，能在照片上留下痕迹吗？"], ["03", "math-riemann.html", "黎曼与弯曲时空 · 不离开地面，怎样知道脚下是弯的？"], ["04", "math-noether.html", "诺特与守恒律 · 滑冰者收回手臂，谁让她转得更快？"], ["05", "math-higgs.html", "希格斯与质量峰 · 粒子早已消失，怎样称出它的质量？"], ["06", "math-singularity.html", "奇点与无穷大 · 分母变成零，宇宙真的出了问题吗？"]]]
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
    const number=i===14?'六篇':i===13?'七篇':i===12?'导览':i===11?'五问':i===10?'五次':i===9?'八台':i===8?'专题':i===7?'六篇':'第'+'一二三四五六七'[i]+'编';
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
    if(!search.value&&!onlySaved)el.open=true;
    if(onlySaved)return;
    const focus=part?el.querySelector('summary'):current;
    if(focus&&!search.value)list.scrollTop+=focus.getBoundingClientRect().top-list.getBoundingClientRect().top-120;
  }
  const archive={"debate-rays.html": ["media/archive/debate5.webp", "1674 · 惠更斯肖像", "惠更斯用波前构造解释折射。看完两种解释，再决定是拿起量角器，还是想办法把光的路程变成钟上的时间。", "Gérard Edelinck · 荷兰国立博物馆", "公有领域", "https://commons.wikimedia.org/wiki/File:Christiaan_Huygens_(1674)_Portrait.png"], "debate-atoms.html": ["media/archive/debate1.webp", "1902 · 路德维希·玻尔兹曼", "玻尔兹曼于 1906 年去世。佩兰随后对布朗运动的定量测量，为此前的原子论争论带来了新的证据。", "摄影者不详 · 维也纳大学资料", "公有领域", "https://commons.wikimedia.org/wiki/File:Boltzmann-Ludwig.jpg"], "debate-epr.html": ["media/archive/debate2.webp", "1925 · 玻尔与爱因斯坦在莱顿", "埃伦费斯特在家里拍下了两位物理学家。距离 EPR 论文发表还有十年，这张照片记录的是更早的一次相聚。", "Paul Ehrenfest", "公有领域", "https://commons.wikimedia.org/wiki/File:Niels_Bohr_Albert_Einstein_by_Ehrenfest.jpg"],
  "stories/jovian.html": [
    "media/jupiter.png",
    "1610 年观测 · 木星旁的亮点",
    "先找每行的大圆。小点从两边聚到一边，图二到图三之间还漏掉了一个阴天。",
    "伽利略《星际信使》英译本",
    "公版图版",
    "https://www.gutenberg.org/files/46036/46036-h/46036-h.htm#Page_45"
  ],
  "stories/prism.html": [
    "media/archive/12.webp",
    "1672 · 牛顿的棱镜实验图",
    "沿图底部的光路找两块棱镜。中间的小孔只让一部分光继续前进，这一步让第二次折射成为检验。",
    "美国国会图书馆 · LCCN 92518608",
    "美国公有领域",
    "https://commons.wikimedia.org/wiki/File:Diagram_of_experiment_with_prisms_that_led_Newton_to_conclude_light_is_a_mixture_of_differently_refrangible_rays;_with_surrounding_text_LCCN92518608.jpg"
  ],
  "stories/earth-mass.html": [
    "media/archive/0.webp",
    "1798 · 卡文迪许的扭秤",
    "沿中间的悬线往下看。横杆两端的小球离转轴很远，微弱引力也能产生可测的扭转。",
    "Henry Cavendish · 原论文插图",
    "公有领域",
    "https://commons.wikimedia.org/wiki/File:Cavendish_Experiment.png"
  ],
  "stories/joule.html": [
    "media/archive/1.webp",
    "2008 年摄 · 焦耳的搅水装置",
    "左边的容器与右边的桨叶原本要合在一起工作。试想把它们的热容量漏掉，估出的热量会偏大还是偏小？",
    "Dr. Mirko Junge · 网页版缩放转码",
    "CC BY-SA 3.0",
    "https://commons.wikimedia.org/wiki/File:Joule_Apparatus.jpg"
  ],
  "stories/radio.html": [
    "media/archive/7.webp",
    "1879 年以前 · 麦克斯韦",
    "麦克斯韦没能亲眼看到赫兹的火花。方程预言的波抵达实验室时，提出预言的人已经去世。",
    "摄影者不详 · Smithsonian Libraries",
    "馆藏标注无已知版权限制",
    "https://commons.wikimedia.org/wiki/File:James_Clerk_Maxwell_profile.jpg"
  ],
  "stories/cepheids.html": [
    "media/archive/3.webp",
    "约 1898 · 亨丽埃塔·勒维特",
    "想象一摞在不同夜晚拍下的底片。逐一认出同一颗变星，记下它变亮的周期，才有了比较不同恒星的依据。",
    "摄影者不详 · Henrietta Swan Leavitt",
    "公有领域",
    "https://commons.wikimedia.org/wiki/File:Henrietta_Swan_Leavitt.jpg"
  ],
  "stories/brown.html": [
    "media/archive/4.webp",
    "1910 · 佩兰论文图 2",
    "折线拐点才是依次记下的位置。两点间画出的直线省略了观测间隔内更多的随机运动。",
    "Jean Perrin · F0x1 整理，网页版缩放转码",
    "CC BY-SA 4.0",
    "https://commons.wikimedia.org/wiki/File:Mouvement_brownien_et_molécules-f2.png"
  ],
  "stories/foil.html": [
    "media/archive/13.webp",
    "贝恩通讯社档案 · 卢瑟福",
    "在盖革和马斯登记录的碰撞中，最能约束原子模型的是极少发生的大角度散射。卢瑟福要解释的恰好是那些罕见例外。",
    "Bain News Service · 美国国会图书馆，拍摄日期未定",
    "美国公有领域",
    "https://commons.wikimedia.org/wiki/File:Prof._Ernest_Rutherford,_portrait_LCCN2014683386.jpg"
  ],
  "stories/cosmic-rays.html": [
    "media/archive/5.webp",
    "1912 年 8 月 · 气球归来",
    "赫斯把电离室带上高空。升高时气压也在变，怎样分清空气变稀和辐射变强各贡献了多少？",
    "摄影者不详 · 美国物理学会资料",
    "公有领域",
    "https://commons.wikimedia.org/wiki/File:Hessballon.jpg"
  ],
  "stories/mercury.html": [
    "media/archive/6.webp",
    "1919 · 索布拉尔日食观测",
    "太阳被月球遮住，附近的恒星才有机会显现。要测光线偏折，还得与太阳不在这片天空时拍摄的星位比较。",
    "Dyson、Eddington 与 Davidson · 1920 年报告图版",
    "公有领域",
    "https://commons.wikimedia.org/wiki/File:1919_eclipse_positive.jpg"
  ]
};
  const glossary=[["椭圆", "Ellipse", "到两个焦点的距离之和固定的平面曲线。行星轨道近似椭圆，太阳在其中一个焦点。"], ["轨道", "Orbit", "天体相对选定参考系运动时画出的路径。"], ["木卫一", "Io", "木星的四颗伽利略卫星中最靠近木星的一颗。进出木星阴影的时刻可用于研究光的传播。"], ["卫星", "Satellite", "绕行星等天体运行的天然或人造物体。"], ["光速", "Speed of light", "真空中的光速 c 固定为每秒 299,792,458 米。介质中的光传播速度可以不同。"], ["扭秤", "Torsion balance", "把微弱的力矩转成悬丝的扭转角，借此测量很小的力。"], ["密度", "Density", "单位体积内的质量。若讨论粒子数密度，则数的是单位体积内的粒子数。"], ["近日点", "Perihelion", "天体绕太阳运行时，轨道上离太阳最近的点。"], ["进动", "Precession", "轨道或转轴的方向随时间逐渐转动的现象。"], ["压强", "Pressure", "单位面积上垂直于表面的力。帕斯卡等于牛顿每平方米。"], ["大气压", "Atmospheric pressure", "空气施加在物体表面上的压强，随海拔与天气变化。"], ["真空", "Vacuum", "物质极稀少的空间。实验中的真空仍可能残留少量气体。"], ["体积", "Volume", "物体或气体所占的三维空间大小。"], ["热机", "Heat engine", "在循环中吸收热量并把其中一部分转化成机械功的装置。"], ["热源", "Heat reservoir", "可向系统供热或从中吸热的环境。理想热库在交换热量时温度不变。"], ["机械功", "Mechanical work", "力沿位移传递的能量。恒力沿运动方向做的功等于力乘位移。"], ["温升", "Temperature rise", "物体温度的增加量。相同能量输入下，热容量大的物体温升更小。"], ["熵", "Entropy", "描述宏观状态的物理量。等概率时，玻尔兹曼熵随可实现该状态的微观状态数的对数增加。"], ["布朗运动", "Brownian motion", "悬浮微粒受到周围分子不均匀碰撞而出现的无规则运动。"], ["扩散", "Diffusion", "微观随机运动导致物质分布逐渐展宽的过程。"], ["棱镜", "Prism", "具有不平行折射面的透明光学元件，可使不同波长的光偏向不同方向。"], ["折射", "Refraction", "波在介质交界处因传播速度不同而改变方向的现象，垂直入射时方向可以不变。"], ["干涉", "Interference", "波或概率幅相加产生增强与减弱的现象，取决于相对相位。"], ["相位", "Phase", "标记周期性变化进行到哪一步的量。一整轮对应 360°。"], ["电流", "Electric current", "电荷通过某个截面的速率，单位是安培。"], ["磁场", "Magnetic field", "描述磁相互作用的场。它可以改变运动电荷的方向，也可以对磁矩施加力矩。"], ["电磁波", "Electromagnetic wave", "变化的电场与磁场共同传播形成的波。可见光和无线电波都是例子。"], ["驻波", "Standing wave", "空间中振幅分布固定的波动图样，常由两列反向传播的波叠加形成。"], ["以太", "Luminiferous ether", "历史上为解释光的传播而假设的介质。现代电磁理论无需这种介质。"], ["黑体", "Blackbody", "能吸收全部入射辐射的理想物体。热平衡时它发出的辐射谱只由温度决定。"], ["光子", "Photon", "电磁场的能量量子，单个光子的能量等于普朗克常量乘频率。"], ["频率", "Frequency", "每秒发生的周期数，单位是赫兹。"], ["衍射", "Diffraction", "波通过孔隙或遇到障碍后扩展、叠加产生的空间图样。"], ["波长", "Wavelength", "波在空间中完成一次周期变化所对应的距离。"], ["散射", "Scattering", "入射粒子或波与物质相互作用后改变传播方向或能量的过程。"], ["原子核", "Atomic nucleus", "原子中心的致密部分，带正电，集中了原子绝大部分质量。"], ["夸克", "Quark", "组成质子、中子等强子的基本粒子。日常条件下无法把单个夸克分离出来。"], ["超导", "Superconductivity", "材料在一定条件下出现零直流电阻、迈斯纳效应等特性的量子相态。"], ["磁通", "Magnetic flux", "磁场垂直分量在一个面上的积分。改变磁场方向或面积都能改变它。"], ["自旋", "Spin", "量子粒子的内禀角动量。不能把它简单当成小球绕轴自转。"], ["磁矩", "Magnetic moment", "描述物体在磁场中取向和相互作用强弱的矢量。"], ["贝尔不等式", "Bell inequality", "在局域因果性、设置独立等假设下，多组测量结果的统计关联必须遵守的限制。"], ["纠缠", "Entanglement", "复合量子系统的状态无法写成各部分独立状态的概率混合。"], ["隐变量", "Hidden variable", "某些理论为补充量子态描述而引入的额外变量。"], ["光谱", "Spectrum", "光的强度随波长或频率的分布，其中的谱线可以携带物质成分信息。"], ["电离", "Ionization", "原子或分子失去或获得电子，变成离子的过程。"], ["造父变星", "Cepheid variable", "亮度周期性变化的一类脉动恒星。经校准后可从周期推断光度。"], ["光度", "Luminosity", "天体每单位时间向外辐射的总能量，与观测者的距离无关。"], ["简并压", "Degeneracy pressure", "费米子受泡利不相容原理约束而产生的压力，在低温下仍可存在。"], ["白矮星", "White dwarf", "许多恒星演化后留下的致密星体，主要依靠电子简并压抵抗引力。"], ["脉冲星", "Pulsar", "自转使辐射束周期性扫过我们视线的中子星。"], ["中子星", "Neutron star", "主要由极致密核物质组成的恒星遗迹，典型半径约十多千米。"], ["引力波", "Gravitational wave", "以光速传播的时空扰动，能使自由物体间的相对距离出现微小变化。"], ["中微子", "Neutrino", "电中性、质量极小的基本粒子，极少与普通物质发生相互作用。"], ["宇宙射线", "Cosmic ray", "从太空到达地球的高能粒子，主要包括质子和其他原子核。"], ["红移", "Redshift", "观测波长比发射波长更长。红移量 z 是波长增加值与原发射波长之比。"], ["暗物质", "Dark matter", "由引力效应推断的一类物质，尚未确定其微观身份。"], ["微波背景", "Cosmic microwave background", "早期宇宙变得透明后留下的热辐射，随宇宙膨胀红移至今天的微波波段。"], ["超新星", "Supernova", "恒星演化中某些剧烈爆发事件。经过校准的 Ia 型超新星可用于测距。"], ["暗能量", "Dark energy", "在标准宇宙学框架下解释宇宙加速膨胀的成分，其物理本质仍待研究。"], ["黑洞", "Black hole", "具有事件视界的时空区域。从视界内出发的光无法逃到遥远外界。"], ["量子引力", "Quantum gravity", "研究引力与时空量子性质的理论方向，仍缺少经实验确立的完整理论。"], ["弦理论", "String theory", "以一维弦的量子态描述粒子的候选理论框架，作为自然界的统一描述尚未得到实验证实。"], ["守恒", "Conservation", "在指定系统和条件下，某个物理量的总值不随时间改变。"], ["对称性", "Symmetry", "对系统施加某种变换后，所讨论的规律或性质保持不变。"], ["傅里叶", "Joseph Fourier", "法国数学家和物理学家。他在热传导研究中系统运用三角级数来表示温度分布。"], ["热力学第二定律", "Second law of thermodynamics", "孤立系统的宏观熵不会自发降低。局部变得有序时，还要计入环境中的变化。"], ["比特", "Bit", "信息量的基本单位。两个等可能的结果中，知道实际发生了哪一个就获得一比特信息。"], ["阿伏伽德罗常数", "Avogadro constant", "一摩尔指定粒子所对应的粒子数除以一摩尔，数值为 6.02214076 × 10²³ mol⁻¹。"], ["角动量", "Angular momentum", "描述相对某个参考点的转动状态的量。若关于该点的合外力矩为零，角动量守恒。"], ["广义相对论", "General relativity", "爱因斯坦提出的引力理论。物质与能量影响时空几何，几何又影响物质与光的运动。"], ["量子力学", "Quantum mechanics", "用量子态和测量规则预测物理结果及其概率的理论，能够解释原子光谱与干涉等现象。"]];
  const links=[...list.querySelectorAll('details a')];
  const relative=a=>a.pathname.slice(url.pathname.length);
  const page=current?relative(current):'';
  const recordKey='interesting-physics:v1:';
  const memory={};
  let persistent=true;
  function read(k){
    try{return JSON.parse(localStorage.getItem(recordKey+k)) || memory[k] || {}}
    catch{persistent=false;return memory[k]||{}}
  }
  function write(k,value){
    memory[k]=value;
    try{localStorage.setItem(recordKey+k,JSON.stringify(value))}
    catch{persistent=false}
  }
  const node=(tag,cls,html='')=>{
    const el=document.createElement(tag);
    el.className=cls;el.innerHTML=html;return el;
  };
  const controls=node('div','ri-options','<button type="button">我的收藏</button><button type="button">史料图册</button><button type="button">术语表</button>');
  const [stars,album,dictionary]=controls.children;
  const resume=node('a','ri-resume');
  list.before(controls,resume);
  const preview=node('dialog','rp-dialog');
  preview.setAttribute('aria-label','阅读资料');
  document.body.append(preview);
  function show(content){
    preview.innerHTML='<button class="rp-close" aria-label="关闭">×</button>';
    preview.append(content);
    preview.querySelector('button').onclick=()=>preview.close();
    if(!preview.open)preview.showModal();
    preview.scrollTop=0;
  }
  preview.onclick=e=>{if(e.target===preview)preview.close()};
  const pictures=Object.entries(archive);
  function picture(path){
    const [file,title,desc,author,license,source]=archive[path];
    const credit=license.startsWith('CC')?`<a href="https://creativecommons.org/licenses/by-sa/${license.slice(-3)}/">${license}</a>`:license;
    const name=links.find(a=>relative(a)===path).childNodes[1].textContent;
    const sheet=node('div','rp-photo',`<h2>${title}</h2><a href="${url+file}" target="_blank" rel="noopener"><img src="${url+file}" alt="${title}"></a>
      <p>${desc}</p><small>${author} · ${credit} · <a href="${source}" target="_blank" rel="noopener">来源与原图 ↗</a></small>
      <div><button type="button">← 上一张</button><button type="button">下一张 →</button></div><a href="${url+path}">${name}</a>`);
    sheet.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
      const n=pictures.findIndex(([p])=>p===path);
      picture(pictures[(n+(i?1:-1)+pictures.length)%pictures.length][0]);
    });
    show(sheet);
  }
  function gallery(){
    const grid=node('div','rp-grid','<h2>物理发现史 · 史料图册</h2>');
    for(const [p,[file,title]] of pictures){
      const item=node('button','',`<img src="${url+file}" alt="">${title}`);
      item.onclick=()=>picture(p);grid.append(item);
    }
    show(grid);
  }
  album.onclick=gallery;
  if(onBook||onHome){
    const link=node('button','rp-launch','浏览史料图册　·　13 份图像　↗');
    link.onclick=gallery;document.querySelector('.paths').after(link);
  }
  if(archive[page]){
    const [file,title,desc]=archive[page];
    const fig=node('figure','rp-plate',`<button aria-label="放大并查看来源"><img src="${url+file}" alt="${title}"></button>
      <figcaption><strong>${title}</strong>${desc}<button>放大与出处　↗</button></figcaption>`);
    fig.querySelectorAll('button').forEach(b=>b.onclick=()=>picture(page));
    document.querySelector('main .standfirst').after(fig);
  }
  function termCard([zh,en,def]){
    return node('div','rp-entry',`<strong>${zh}</strong><small>${en}</small><p>${def}</p>`);
  }
  dictionary.onclick=()=>{
    const box=node('div','rp-gloss','<h2>中英文术语</h2><input type="search" placeholder="输入中文或英文" aria-label="检索术语">');
    const cards=glossary.map(t=>termCard(t));
    const miss=node('p','','没有匹配的词条');miss.hidden=true;
    box.append(...cards,miss);show(box);
    const input=box.querySelector('input');
    input.oninput=()=>{
      cards.forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(input.value.trim().toLowerCase()));
      miss.hidden=cards.some(c=>!c.hidden);
    };
  };
  if(current){
    const tip=node('div','rp-tip');document.body.append(tip);tip.hidden=true;
    const used=new Set(), words=[...glossary].sort((a,b)=>b[0].length-a[0].length);
    const pattern=new RegExp(words.map(w=>w[0]).join('|'),'g');
    for(const p of document.querySelectorAll('main article p,main .standfirst')){
      if(p.closest('.chapter-bench,.story-lab,.lab,details,figure')||p.matches('.kicker,[role=status]'))continue;
      for(const n of [...p.childNodes]){
        if(n.nodeType!==3)continue;
        const frag=document.createDocumentFragment();let offset=0;
        for(const m of n.data.matchAll(pattern)){
          const zh=m[0];
          if(used.has(zh))continue;
          used.add(zh);
          const t=words.find(w=>w[0]===zh);
          const btn=node('button','rp-word',zh);btn.type='button';
          btn.setAttribute('aria-label',zh+' · '+t[1]+'，查看释义');
          function hover(){
            tip.replaceChildren(termCard(t));tip.hidden=false;
            const r=btn.getBoundingClientRect();
            tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,r.left))+'px';
            tip.style.top=(r.top>tip.offsetHeight+12?r.top-tip.offsetHeight-6:r.bottom+6)+'px';
          }
          btn.onpointerenter=e=>{if(e.pointerType==='mouse')hover()};
          btn.onfocus=hover;btn.onblur=btn.onpointerleave=()=>tip.hidden=true;
          btn.onclick=()=>{tip.hidden=true;show(termCard(t))};
          frag.append(n.data.slice(offset,m.index),btn);offset=m.index+zh.length;
        }
        if(offset){frag.append(n.data.slice(offset));n.replaceWith(frag)}
      }
    }
    window.addEventListener('scroll',()=>tip.hidden=true,{passive:true});
    window.addEventListener('keydown',e=>{if(e.key==='Escape')tip.hidden=true});
  }
  let onlySaved=false;
  let toolbar;
  if(current){
    toolbar=node('div','rp-tools','<span></span><button type="button"></button><button type="button"></button>');
    document.querySelector('main h1').after(toolbar);
    const [star,done]=toolbar.querySelectorAll('button');
    star.onclick=()=>{const v=read(page);v.star=!v.star;write(page,v);if(onlySaved)filter();else refresh()};
    done.onclick=()=>{const v=read(page);v.done=!v.done;write(page,v);if(onlySaved)filter();else refresh()};
  }
  function refresh(){
    let savedCount=0,doneCount=0;
    for(const a of links){
      const key=relative(a),v=read(key);
      a.classList.toggle('ri-star',!!v.star);
      a.classList.toggle('ri-done',!!v.done);
      if(v.star)savedCount++;
      if(v.done&&key.startsWith('stories/')&&!key.includes('inside-proton'))doneCount++;
    }
    stars.textContent='收藏 '+savedCount;
    stars.setAttribute('aria-pressed',onlySaved);
    list.querySelector('.ri-start span').textContent='已读 '+doneCount+' / 39 章';
    const last=read('last'),a=links.find(l=>relative(l)===last.page);
    resume.hidden=!a||last.page===page||!!search.value||onlySaved;
    if(a){resume.href=url.href+last.page+'#'+(read(last.page).station||'resume');resume.textContent='续读 · '+a.childNodes[1].textContent}
    if(toolbar){
      const v=read(page),[star,done]=toolbar.querySelectorAll('button');
      star.textContent=v.star?'★ 已收藏':'☆ 收藏';
      done.textContent=v.done?'✓ 已读':'标为已读';
      star.setAttribute('aria-pressed',!!v.star);done.setAttribute('aria-pressed',!!v.done);
      toolbar.querySelector('span').textContent=persistent?'阅读 '+(v.percent||0)+'%':'仅本页暂存';
    }
  }
  refresh();
  window.addEventListener('pageshow',refresh);
  window.addEventListener('storage',refresh);
  if(current){
    const ratio=()=>Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));
    function savePosition(){
      const v=read(page);
      if(page==='atlas.html')v.station=document.querySelector('#notes article:not([hidden])')?.dataset.key;
      v.position=ratio();v.percent=Math.round(100*v.position);
      write(page,v);write('last',{page});
      toolbar.querySelector('span').textContent=persistent?'阅读 '+v.percent+'%':'仅本页暂存';
    }
    let delay;
    window.addEventListener('scroll',()=>{clearTimeout(delay);delay=setTimeout(savePosition,150)},{passive:true});
    window.addEventListener('pagehide',()=>{clearTimeout(delay);savePosition()});
    const position=read(page).position;
    if(page!=='atlas.html'&&position&&(!location.hash||location.hash==='#resume')&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
      window.addEventListener('load',()=>{if(scrollY<2)scrollTo(0,position*(document.documentElement.scrollHeight-innerHeight))},{once:true});
    }
  }
  let loading=false;
  search.placeholder='搜索全文、章名或编号';
  search.setAttribute('aria-label',search.placeholder);
  const original=new Map(links.map(a=>[a,a.lastChild.textContent]));
  const hitInfo=node('p','ri-count');
  hitInfo.setAttribute('role','status');list.prepend(hitInfo);
  function loadText(){
    if(window.physicsText||loading)return;
    loading=true;
    const script=document.createElement('script');
    script.src=new URL('search-data.js',url);
    script.onload=()=>{loading=false;filter()};
    script.onerror=()=>{loading=false;hitInfo.textContent='全文索引暂不可用，仍可搜章名'};
    document.head.append(script);
  }
  let saved;
  function filter(){
    const raw=search.value.trim(),term=raw.toLowerCase(),filtering=!!term||onlySaved;
    if(filtering&&!saved)saved=sections.map(d=>d.open);
    let count=0;
    sections.forEach((d,i)=>{
      const all=d.querySelector('summary').textContent.includes(term);
      for(const a of d.querySelectorAll('a')){
        const file=relative(a),name=original.get(a);
        const title=all||(a.firstChild.textContent+name).toLowerCase().includes(term);
        const full=window.physicsText?.[file]||'';
        const pos=title?-1:full.toLowerCase().indexOf(term);
        a.querySelector('.ri-excerpt')?.remove();
        a.hidden=(onlySaved&&!a.classList.contains('ri-star'))||(!title&&pos<0);
        a.hash='';
        if(!a.hidden){
          count++;
          if(pos>=0){
            const snippet=node('small','ri-excerpt'),match=node('mark','');
            match.textContent=full.slice(pos,pos+term.length);
            snippet.append('…'+full.slice(Math.max(0,pos-12),pos),match,full.slice(pos+term.length,pos+term.length+18)+'…');
            a.append(snippet);a.hash='find='+encodeURIComponent(raw);
          }
        }
      }
      d.hidden=!d.querySelector('a:not([hidden])');
      d.open=filtering?!d.hidden:saved?.[i]??d.open;
    });
    if(!filtering)saved=null;
    end.hidden=onlySaved||!end.textContent.includes(term);
    list.querySelector('.ri-start').hidden=filtering;
    empty.textContent=onlySaved?'没有匹配的收藏':'没有匹配的章名或正文';
    empty.hidden=count>0||!end.hidden||loading;
    hitInfo.hidden=!filtering;
    hitInfo.textContent=loading?'正在检索全文…':count+' 篇'+(onlySaved?'收藏':'匹配');
    list.scrollTop=0;
    refresh();
    if(!filtering)reveal();
  }
  stars.onclick=()=>{onlySaved=!onlySaved;filter()};
  search.addEventListener('focus',loadText);
  search.oninput=()=>{loadText();filter()};
  function findPassage(){
    if(!location.hash.startsWith('#find='))return;
    let term;
    try{term=decodeURIComponent(location.hash.slice(6)).toLowerCase()}catch{return}
    if(!term)return;
    document.querySelector('.rp-found')?.classList.remove('rp-found');
    const block=[...document.querySelectorAll('main p,main h2,main h3,main li,main figcaption,main summary,main label,main h1')].find(p=>p.textContent.toLowerCase().includes(term));
    if(!block)return;
    if(document.body.dataset.case && block.closest("article"))block.closest("article").hidden=false;
    const details=block.closest('details');if(details)details.open=true;
    block.classList.add('rp-found');
    block.scrollIntoView({block:'center'});
  }
  window.addEventListener('load',findPassage);
  window.addEventListener('hashchange',findPassage);
  search.onkeydown=e=>{
    if(e.key==='Enter'&&!e.isComposing&&search.value.trim())(links.find(a=>!a.hidden&&!a.hash)||list.querySelector('details:not([hidden]) a:not([hidden]),.ri-end:not([hidden])'))?.click();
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
  panel.querySelector('.ri-head button').onclick=close;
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
      if(previous===index||search.value||onlySaved)return;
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
