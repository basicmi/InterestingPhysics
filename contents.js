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
  ["数学如何预言物理世界", [["01", "math-maxwell.html", "麦克斯韦与电磁波 · 只测电和磁，能算出光跑多快吗？"], ["02", "math-dirac.html", "狄拉克与反物质 · 多出来的负号，能在照片上留下痕迹吗？"], ["03", "math-riemann.html", "黎曼与弯曲时空 · 不离开地面，怎样知道脚下是弯的？"], ["04", "math-noether.html", "诺特与守恒律 · 滑冰者收回手臂，谁让她转得更快？"], ["05", "math-higgs.html", "希格斯与质量峰 · 粒子早已消失，怎样称出它的质量？"], ["06", "math-singularity.html", "奇点与无穷大 · 分母变成零，宇宙真的出了问题吗？"]]],
  ["探索物理发现史", [["1", "people.html", "物理学家人物志"], ["2", "chronicle.html", "物理发现时间轴"], ["3", "papers.html", "经典论文精读"], ["4", "mysteries.html", "未解之谜地图"], ["5", "rivals.html", "科学家群像与争论"], ["6", "models.html", "旧理论的兴衰"], ["7", "decisions.html", "回到发现现场"], ["8", "beauty.html", "美与真理"], ["9", "thought.html", "思想实验的方法"], ["10", "limits.html", "物理学的边界"]]],
  ["改变世界的十个方程", [["01", "eq-force.html", "牛顿第二定律 · 松开手，车为什么还在走？"], ["02", "eq-gravity.html", "万有引力定律 · 为什么月亮一直在掉，却没掉下来？"], ["03", "eq-heat.html", "傅里叶热方程 · 热斑为什么先丢掉细节？"], ["04", "eq-maxwell.html", "麦克斯韦方程组 · 电容器的两块板之间，电流去了哪里？"], ["05", "eq-entropy.html", "玻尔兹曼熵公式 · 一枚硬币和一杯牛奶，怎样共用一行数学？"], ["06", "eq-energy.html", "质能关系 · 给一只盒子充电，秤会变重吗？"], ["07", "eq-gravity-field.html", "爱因斯坦场方程 · 一颗遥远的星，为什么会被看见两次？"], ["08", "eq-schrodinger.html", "薛定谔方程 · 同一种材料，磨小后为什么会换颜色？"], ["09", "eq-dirac.html", "狄拉克方程 · 为什么给电子写方程，会多出一个世界？"], ["10", "eq-standard.html", "标准模型拉格朗日量 · 找到希格斯粒子，为什么还得再找它一次？"]]],
  ["藏在身边的现代物理", [["01", "life-gps.html", "手机导航 · 手机定位，为什么要用到相对论？"], ["02", "life-magnet.html", "两块磁铁 · 还隔着一段空气，手怎么就感到了推力？"], ["03", "life-window.html", "玻璃与金属 · 为什么白天能看穿窗户，晚上却看见自己？"], ["04", "life-chip.html", "芯片里的绝缘层 · 晶体管越小，关掉的电为什么还会漏？"], ["05", "life-sun.html", "太阳的寿命 · 太阳一直在发光，怎么还没有烧完？"], ["06", "life-wall.html", "手掌与墙 · 原子里面那么空，为什么手穿不过墙？"]]],
  ["改变世界的意外发现", [["01", "trace-xray.html", "X 射线 · 一张影子，能告诉你里面藏了什么吗？"], ["02", "trace-uranium.html", "放射性 · 抽屉里的底片，究竟排除了什么？"], ["03", "trace-dipole.html", "宇宙微波背景 · 天空几乎一样亮，怎么量出我们正在飞？"], ["04", "trace-mercury.html", "超导 · 仪表指着零，电阻就真的消失了吗？"], ["05", "trace-pulse.html", "脉冲星 · 同一声宇宙节拍，为什么迟到了三次？"], ["06", "trace-hall.html", "量子霍尔效应 · 一块有杂质的硅，怎么成了电阻的尺子？"]]],
  ["物理学家的错误与失败", [["01", "rethink-shadow.html", "牛顿与光 · 隔着墙听得见琴声，为什么看不见琴？"], ["02", "rethink-water.html", "流动的以太 · 一条算得很准的公式，能证明以太存在吗？"], ["03", "rethink-pairs.html", "爱因斯坦与概率 · 一副预先配好的手套，能解释量子关联吗？"], ["04", "rethink-lambda.html", "宇宙常数 · 把宇宙调到静止，它能一直静止吗？"], ["05", "rethink-pauli.html", "泡利与中微子 · 看不见的粒子，怎样留下两次闪光？"], ["06", "rethink-hawking.html", "霍金的赌约 · 一本棒球百科全书，能偿还黑洞里的信息吗？"]]],
  ["看不见的世界是怎样被发现的", [["01", "observe-grain.html", "原子 · 一滴水里，藏着多高的一座山？"], ["02", "observe-beam.html", "电子 · 玻璃管里的一点绿光，怎么拆开了原子？"], ["03", "observe-foil.html", "原子核 · 一粒反弹是意外，一排数字呢？"], ["04", "observe-sirius.html", "隐形伴星 · 天狼星的脚步为什么时快时慢？"], ["05", "observe-s2.html", "黑洞 · 一颗星拐了个弯，银河系中心藏得住什么？"], ["06", "observe-halo.html", "暗物质 · 星系的边缘为什么没有慢下来？"]]],
  ["十个数量级故事", [["01", "scale-planck.html", "普朗克长度 · 空间也有最小的格子吗？"], ["02", "scale-atom.html", "原子与苹果 · 把苹果放大到地球那么大，原子会有多大？"], ["03", "scale-fall.html", "昆虫落地 · 为什么一只小虫掉下桌沿，常能接着走？"], ["04", "scale-heat.html", "小动物散热 · 同一条毯子，为什么小个子更容易冷？"], ["05", "scale-peak.html", "山的高度 · 为什么地球上没有一百千米高的山？"], ["06", "scale-dense.html", "中子星 · 把太阳塞进一座城市，物质会怎样？"], ["07", "scale-round.html", "行星的形状 · 为什么小行星像土豆，地球却接近球形？"], ["08", "scale-signal.html", "光速与月球 · 和月球上的朋友说话，要等几秒？"], ["09", "scale-sun.html", "恒星点火 · 木星再重一点，就能变成第二个太阳吗？"], ["10", "scale-horizon.html", "可观测宇宙 · 宇宙才约 138 亿岁，为什么能看到更远的地方？"]]],
  ["物理学中的反直觉世界", [["01", "odd-ice.html", "浮冰 · 为什么湖面先结冰，鱼却能在下面过冬？"], ["02", "odd-freeze.html", "热水结冰 · 热水有时先结冰，究竟是哪一步抢了先？"], ["03", "odd-bike.html", "自行车 · 自行车向右倒，为什么先要把车头转向右边？"], ["04", "odd-flight.html", "倒飞的飞机 · 机翼翻过来，升力也一定翻过来吗？"], ["05", "odd-rope.html", "绳上的波 · 波峰跑过整条绳子，线结为什么留在原地？"], ["06", "odd-reverse.html", "时间箭头 · 把每颗粒子的速度都反过来，时间就会倒流吗？"], ["07", "odd-vacuum.html", "真空的力 · 把空气抽光，两块金属板之间还会有力吗？"], ["08", "odd-twins.html", "全同电子 · 两个电子相遇后，哪一个是刚才那个？"]]],
  ["物理学与计算的边界", [["01", "compute-universe.html", "数字物理学 · 如果宇宙在计算，它的程序写在哪里？"], ["02", "compute-speed.html", "量子速度极限 · 一只钟最快能跳多少次？"], ["03", "compute-laptop.html", "终极计算机模拟器 · 一公斤物质，最多能做多少次计算？"], ["04", "compute-reverse.html", "可逆计算 · 把计算倒放，能把热也收回来吗？"], ["05", "compute-grover.html", "量子加速 · 量子计算机找到答案后，为什么还会把它弄丢？"], ["06", "compute-hyper.html", "超计算与停机问题 · 每一步只用上一步一半的时间，能算完无穷步吗？"], ["07", "compute-self.html", "自指与宇宙模拟 · 宇宙能不能提前告诉你，你会按哪一个按钮？"]]],
  ["时间的本质", [["01", "tempo-echo.html", "自旋回波 · 已经消失的信号，怎么会自己回来？"], ["02", "tempo-heat.html", "熵与涨落 · 两块金属贴在一起，热量怎么知道该往哪边走？"], ["03", "tempo-record.html", "记录与记忆 · 为什么相机里只有昨天的照片？"], ["04", "tempo-dawn.html", "宇宙初态 · 早期宇宙那么热，为什么还说它熵很低？"], ["05", "tempo-train.html", "相对同时性 · 两道闪电，谁有资格说它们同时发生？"], ["06", "tempo-pendulum.html", "量子引力的时间难题 · 只剩一只摆，能给整个宇宙报时吗？"], ["07", "tempo-pair.html", "纠缠与关系时间 · 两只停住的表，怎样显出一段旋律？"]]],
  ["因果、自由意志与宇宙的可预测性", [["01", "cause-halt.html", "拉普拉斯妖与停机问题 · 知道每一步的规则，能预知机器终有一天会停吗？"], ["02", "cause-digits.html", "混沌与信息 · 一台从不掷硬币的机器，能吐出一串硬币结果吗？"], ["03", "cause-guess.html", "量子随机性 · 一串各占一半的零和一，谁能提前猜中？"], ["04", "cause-missing.html", "贝尔检验与漏检 · 两台不会通信的机器，怎样赢下百分之百的贝尔游戏？"], ["05", "cause-late.html", "延迟选择与量子擦除 · 第二天才拿到的名单，能改变昨天的照片吗？"], ["06", "cause-switch.html", "量子开关 · 两道工序，能不能连先后次序也一起干涉？"], ["07", "cause-agency.html", "准备电位与自由意志 · 手指还没动，大脑已经替你决定了吗？"]]],
  ["听讲伴读", [["01", "energy-guide.html", "能量从哪里来？ · 19 个问题"]]],
  ["物理定律为什么是现在这个样子？", [["01", "laws-dimensions.html", "三维空间与一维时间 · 在黑暗里点一盏灯，能数出空间有几维吗？"], ["02", "laws-mirror.html", "对称性与宇称破缺 · 给外星人打电话，怎样告诉他哪边是左？"], ["03", "laws-speed.html", "光速上限与运动学 · 两艘飞船迎面飞来，为什么会有两种接近速度？"], ["04", "laws-alpha.html", "精细结构常数的测量 · 只差十亿分之一，两把尺算不算量出了同一个数？"], ["05", "laws-gravity.html", "引力为什么这么弱 · 一粒尘埃上的几颗电子，能跟整颗地球拔河吗？"], ["06", "laws-lab.html", "宇宙参数实验室 · 把电磁作用调强一倍，还能把原子调回原来大小吗？"], ["07", "laws-measure.html", "精细调节与抽样规则 · 抽中了适合自己的宇宙，能证明还有许多宇宙吗？"], ["08", "laws-rules.html", "规律、解释与可检验性 · 一张行星表，能逼出唯一的自然定律吗？"]]],
  ["空间是连续的，还是离散的？", [["01", "grain-zeno.html", "芝诺与无限分割 · 到家以前，要经过无穷多个路口吗？"], ["02", "grain-planck.html", "普朗克长度与量纲 · 只靠三条常数，能算出宇宙的最小像素吗？"], ["03", "grain-boost.html", "离散结构与洛伦兹对称性 · 如果时空是一张方格纸，谁有资格说它是正方形？"], ["04", "grain-chain.html", "因果集与最长链 · 擦掉时间戳，还能读出哪条路经历得最久吗？"], ["05", "grain-spin.html", "圈量子引力的几何谱 · 如果面积有一格，为什么下一档未必是两格？"], ["06", "grain-surface.html", "黑洞熵与全息界 · 给黑洞加一倍半径，能多存几本书？"], ["07", "grain-arcs.html", "纠缠与几何 · 两段互不接触的线，怎么会在深处连起来？"], ["08", "grain-burst.html", "伽马暴与传播检验 · 一颗迟到的光子，能告诉我们空间有颗粒吗？"]]],
  ["真空究竟是什么？", [["01", "vacuum-noise.html", "真空涨落与压缩光 · 把最后一束光挡住，仪器为什么还有读数？"], ["02", "vacuum-fluid.html", "卡西米尔力的方向 · 两块互相吸引的材料，泡进液体就能互相推开吗？"], ["03", "vacuum-lamb.html", "兰姆位移与虚粒子 · 氢原子里差出来的那一点，真是虚粒子撞出来的吗？"], ["04", "vacuum-unruh.html", "昂鲁效应 · 同一片真空，为什么加速的温度计会热？"], ["05", "vacuum-higgs.html", "场的底值与自相互作用 · 找到了希格斯粒子，为什么还要找两颗一起出现？"], ["06", "vacuum-offset.html", "宇宙学常数问题 · 把能量零点往上挪，宇宙会察觉吗？"], ["07", "vacuum-bubble.html", "假真空与成核 · 真空如果只是暂时稳定，怎样才算逃出了谷底？"]]],
  ["宇宙的能量账", [["01", "cosledger-mirror.html", "多普勒效应与做功 · 一面后退的镜子，能从光里拿走多少能量？"], ["02", "cosledger-tower.html", "引力红移与守恒量 · 光爬上高塔变红了，再让它回来呢？"], ["03", "cosledger-pulse.html", "宇宙时间膨胀 · 远方的超新星，为什么谢幕得格外慢？"], ["04", "cosledger-thermometer.html", "微波背景的降温 · 怎样给一百多亿年前的天空量体温？"], ["05", "cosledger-pressure.html", "压强与局部守恒 · 没有活塞，宇宙里的光在对谁做功？"], ["06", "cosledger-curve.html", "空间曲率与标准尺 · 宇宙真是平的，拿什么尺子量过？"], ["07", "cosledger-fate.html", "几何与宇宙命运 · 三座平直的宇宙，会有同一个结局吗？"]]],
  ["涌现：复杂世界怎样从简单规律中产生", [["01", "emerge-temperature.html", "温度与涨落 · 单个分子飞得快，就能说它很热吗？"], ["02", "emerge-flock.html", "群体运动 · 领头鸟休息时，谁带整群鸟转弯？"], ["03", "emerge-ising.html", "伊辛模型与相变 · 一块磁铁烧热了，里面的小磁针都坏了吗？"], ["04", "emerge-cross.html", "渗流与普适性 · 封路和封路口，哪一种更容易让城市瘫痪？"], ["05", "emerge-spots.html", "反应扩散与生命起源 · 一个斑点分成了两个，离生命还有多远？"], ["06", "emerge-memory.html", "联想记忆与意识 · 一张残缺的脸被认出来时，谁在看它？"], ["07", "emerge-glider.html", "元胞自动机与还原论 · 五个亮点都换了位置，飞过去的还是同一个东西吗？"]]],
  ["物理学中最深刻的思想", [["01", "idea-symmetry.html", "对称性 · 把实验推迟到明天，为什么会牵扯到能量守恒？"], ["02", "idea-action.html", "最小作用量 · 光在岸边拐弯之前，怎么知道终点在哪儿？"], ["03", "idea-traffic.html", "涌现 · 车都在往前开，堵车的地方为什么往后跑？"], ["04", "idea-critical.html", "普适性 · 一块磁铁和一瓶流体，怎么会画出同一条曲线？"], ["05", "idea-zoom.html", "重整化 · 每隔一颗磁针就藏起一颗，剩下的还听谁的？"], ["06", "idea-entropy.html", "信息与熵 · 一条偶尔报错的消息，究竟值多少功？"], ["07", "idea-effective.html", "有效理论 · 牛顿没算准水星，为什么还能把飞船送到月球？"]]],
  ["改变世界的错误理论", [["01", "past-fire.html", "燃素说 · 一块金属变重了，究竟是谁进了瓶子？"], ["02", "past-heat.html", "热质说 · 两杯水混合，为什么像在倒一种看不见的液体？"], ["03", "past-wind.html", "光以太 · 没有吹来的以太风，能证明以太不存在吗？"], ["04", "past-venus.html", "托勒密宇宙 · 金星变成小满月，谁的宇宙图出了错？"], ["05", "past-knot.html", "涡旋原子 · 一缕烟打了结，就能成为原子吗？"], ["06", "past-sky.html", "稳恒态宇宙 · 如果宇宙一直这样，天空为什么还留着一炉余温？"], ["07", "past-chaos.html", "拉普拉斯妖与决定论 · 知道全部定律，能预报一百年后的雨吗？"]]],
  ["物理学家的世纪论战", [["01", "dispute-space.html", "牛顿与莱布尼茨 · 把宇宙往东挪一米，谁能发现？"], ["02", "dispute-box.html", "爱因斯坦与玻尔 · 把光关在箱子里称重，能难倒玻尔吗？"], ["03", "dispute-grain.html", "玻尔兹曼与奥斯特瓦尔德 · 看不见的原子，怎样让怀疑者改口？"], ["04", "dispute-duration.html", "爱因斯坦与柏格森 · 把旋律切成一秒一格，时间还剩下什么？"], ["05", "dispute-horizon.html", "霍金与萨斯坎德 · 霍金交出百科全书，黑洞就交出了秘密吗？"], ["06", "dispute-mind.html", "彭罗斯与计算主义者 · 能看出机器的盲点，就能证明人心超越机器吗？"]]],
  ["宇宙参数实验室", [["01", "world-orbit.html", "多一个空间维度，地球还能绕太阳转吗？"], ["02", "world-light.html", "光速只有每秒三十米，冲线成绩该听哪只表的？"], ["03", "world-atom.html", "电子重十倍，一杯水会缩小多少？"], ["04", "world-wave.html", "把普朗克常数调大，能看见尘埃穿过双缝吗？"], ["05", "world-star.html", "引力强一百万倍，恒星还能亮多久？"], ["06", "world-arrow.html", "宇宙倒带时，你还记得刚才发生过什么吗？"]]],
  ["现实的底层结构", [["01", "reality-order.html", "如果只留下事件的先后，能拼回时空吗？"], ["02", "reality-symmetry.html", "一把竖起的薄尺，为什么偏偏倒向左边？"], ["03", "reality-code.html", "撕掉一角，里面的消息还在吗？"], ["04", "reality-meet.html", "三条线差一点相交，值得相信吗？"], ["05", "reality-axion.html", "为什么要给暗物质调收音机？"], ["06", "reality-dawn.html", "宇宙才两亿多岁，怎么就点亮了这么亮的星系？"], ["07", "reality-selection.html", "如果宇宙不适合生命，谁会坐在这里提问？"], ["08", "reality-now.html", "迎面走来的两个人，能相差好几天吗？"], ["09", "reality-clock.html", "没有宇宙外面的钟，宇宙怎么走时？"], ["10", "reality-erase.html", "把一个比特清零，热去了哪里？"], ["11", "reality-bridge.html", "传走一个量子态，算不算穿过虫洞？"], ["12", "reality-alpha.html", "费曼惦记的 137，藏在哪一条谱线里？"], ["13", "reality-landscape.html", "如果所有方程都能成立，哪一个世界是我们的？"]]],
  ["时空、量子场与未解之谜", [["01", "front-cone.html", "相隔一公里的两声雷，哪一声先响？"], ["02", "front-field.html", "真空里量一次电荷，为什么还要问尺子多短？"], ["03", "front-holo.html", "剪断量子纠缠，空间也会裂开吗？"], ["04", "front-sky.html", "宇宙有多快，为什么量出两个答案？"], ["05", "front-xenon.html", "地下的一次闪光，够不够发现暗物质？"], ["06", "front-mirror.html", "为什么大爆炸之后还有东西剩下？"], ["07", "front-mass.html", "知道三个人的体重差，能称出最轻的那个吗？"]]],
  ["物理学史上的伟大仪器", [["01", "instrument-scope.html", "伽利略望远镜 · 一颗光点，多久才绕木星一圈？"], ["02", "instrument-prism.html", "牛顿棱镜 · 光谱里哪一种颜色最难拐弯？"], ["03", "instrument-balance.html", "卡文迪许扭秤 · 一根总也停不准的指针，怎么称地球？"], ["04", "instrument-fringe.html", "迈克耳孙干涉仪 · 一面镜子走了多远，为什么要数明暗？"], ["05", "instrument-cloud.html", "威尔逊云室 · 一条没有箭头的弧线，怎么认出正电子？"], ["06", "instrument-mass.html", "质谱仪 · 氖的原子量为什么不是整数？"], ["07", "instrument-radio.html", "射电望远镜 · 每天早到四分钟的杂音，来自哪里？"], ["08", "instrument-strain.html", "引力波探测器 · 比质子还小的位移，凭什么相信它？"]]]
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
      <a class="ri-scale" href="${url}scale-atom.html#atlas">◎　宇宙尺度浏览器 →</a>
    </div>`;
  const list=panel.querySelector('.ri-list');
  const search=panel.querySelector('input');
  const sections=groups.map(([title,items],i)=>{
    const el=document.createElement('details');
    const number=i>=17?items.length+'篇':i===16?'十篇':i===15?'十卷':i===14?'六篇':i===13?'七篇':i===12?'导览':i===11?'五问':i===10?'五次':i===9?'八台':i===8?'专题':i===7?'六篇':'第'+'一二三四五六七'[i]+'编';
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
  Object.assign(archive,{"stories/ether.html": ["media/archive/Michelson_morley_experiment_1887.webp", "1887 · 迈克耳孙与莫雷的干涉仪", "找出互相垂直的两条光路。旋转整台仪器，原来顺着假想以太风的光路就会转到侧面。", "凯斯西储大学 · 网页版已缩放转码", "美国公有领域", "https://commons.wikimedia.org/wiki/File:Michelson_morley_experiment_1887.jpg"], "stories/afterglow.html": ["media/archive/Holmdel_Horn_Antenna.webp", "2012 年摄 · 霍姆德尔喇叭天线", "开口接收天空信号，另一端连接接收机。要认出宇宙余辉，还得扣掉天线自身和大气的贡献。", "Erik Dunham · 网页版已缩放转码", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Holmdel_Horn_Antenna.jpg"], "stories/chirp.html": ["media/archive/LIGO_Hanford_aerial_05.webp", "2008 · 汉福德引力波观测站", "从建筑群向外追踪两条垂直的长臂。干涉仪比较两条光路的相对长度变化。", "LIGO Laboratory · 网页版已缩放转码", "美国公有领域", "https://commons.wikimedia.org/wiki/File:LIGO_Hanford_aerial_05.jpg"], "math-dirac.html": ["media/archive/PositronDiscovery.webp", "1932 · 正电子的云室径迹", "水平暗带是铅板。比较粒子穿过它前后的弯曲程度，再判断哪一侧是出射方向。", "Carl D. Anderson · 网页版已缩放转码", "美国公有领域", "https://commons.wikimedia.org/wiki/File:PositronDiscovery.jpg"], "math-noether.html": ["media/archive/Noether.webp", "埃米·诺特", "她从引力理论里的守恒问题出发，找到了连续对称性和守恒律之间的联系。", "摄影者不详 · 美国数学协会档案 · 网页版已缩放转码", "公有领域", "https://commons.wikimedia.org/wiki/File:Noether.jpg"], "stories/unification.html": ["media/archive/Apjlab0ec7f3_EHT-image-of-M87-black-hole.webp", "2019 年公布 · M87 星系中心的黑洞", "上图整合观测，下排比较不同日期的重建。亮环来自黑洞周围的辐射，不能把它读成视界本身在发光。", "事件视界望远镜合作组 · 网页版已缩放转码", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Apjlab0ec7f3_EHT-image-of-M87-black-hole.jpg"]});
  const glossary=[
    ["偏序", "partial order", "只给有根据的对子排先后。甲早于乙、乙早于丙，就知道甲早于丙。若丁和三者都不能比较，仍然是一套完整的偏序关系。"],
    ["时空体积", "spacetime volume", "同时计算一片区域有多大、延续多久。在平直时空中，同一房间开放两小时，对应的时空体积是开放一小时的两倍。"],
    ["同时性", "simultaneity", "给相隔两地的事件标上相同的时间。要判断两地是否同时，得先规定用哪个参考系、如何对钟。"],
    ["块宇宙", "block universe", "把过去、现在和未来都看作四维时空中同样真实的部分的一种哲学立场。相对论本身没有判定只有这种解释可行。"],
    ["因果关系", "causal relation", "在时空问题里，问从一个事件发出的影响是否来得及抵达另一个事件。能抵达只说明有可能，不能证明前者真的造成了后者。"],
    ["条件概率", "conditional probability", "先筛出满足条件的那部分记录，再在其中求比例。例如只数乘客而不数车次，分母就变成了人的总数。"],
    ["统计态", "statistical state", "给出系统各种测量结果如何分布的描述。它能保留许多量之间的关联，比单独报一个温度包含更多信息。"],
    ["热时间假说", "thermal time hypothesis", "尝试利用系统的统计状态与可测物理量来选定时间演化的理论设想。它还需要解释这种演化何时对应真实钟表。"],
    ["惠勒–德威特方程", "Wheeler–DeWitt equation", "在一种量子引力方法里，宇宙状态必须满足的约束。式中没有通常放在系统外的钟，怎样读出变化就成了问题。"],
    ["贝尔测量", "Bell measurement", "把两个量子比特作为一对，区分四种纠缠状态的联合测量。传态时得到的两个普通比特告诉接收方该如何修正。"],
    ["量子隐形传态", "quantum teleportation", "借助事先共享的纠缠和后来送达的普通消息，在另一处恢复未知量子态。原态没有在发送端保留第二份。"],
    ["测量基底", "measurement basis", "给量子系统选定一组能分辨的结果。沿 Z 轴问 0 或 1 与沿 X 轴问正或负，是两种不同的问法。"],
    ["相对相位", "relative phase", "两个概率幅的相位差。把其中一个振幅的符号翻转，两条路径再相遇时，原来的增强就可能变成抵消。"],
    ["完全混合态", "maximally mixed state", "对单个量子比特，沿任意轴做两结果的投影测量都各占一半。只检查一个方向不足以确认这种状态。"],
    ["虫洞", "wormhole", "某些引力方程解中连接两个区域的几何结构。方程允许这样的几何，与现实中能否穿行是两个问题。"],
    ["热化", "thermalization", "系统经历相互作用后，局部的测量统计逐渐接近热平衡时的样子，即使整体仍保留初态的某些信息。"],
    ["掩码", "mask", "在这里是给密码加上的随机数。单看一张卡，无法区分哪部分来自密码，哪部分来自随机数。"],
    ["取余", "modulo", "除法中只保留余数。绕有 11 格的圆走 13 步和走 2 步会到同一格，记作 13 mod 11＝2。"],
    ["电偶极矩", "electric dipole moment · EDM", "描述正负电荷分布偏离的大小和方向。等量异号的两点电荷，电荷量的大小乘间距就是偶极矩的大小。"],
    ["CP 破坏", "CP violation", "把粒子换成反粒子，再把空间方向翻转，若实验规律仍有差别，就出现了 CP 破坏。"],
    ["强 CP 问题", "strong CP problem", "强作用理论允许一项使镜像加粒子替换后结果不同的效应，实验却把它限制得极小。原因尚未确定。"],
    ["超对称", "supersymmetry · SUSY", "尝试把费米子和玻色子联系起来的对称性。常见模型预言新的伙伴粒子，三条曲线靠近本身无法证实它们存在。"],
    ["超荷", "hypercharge", "在电弱理论里，描述粒子如何参与其中一种相互作用的量子数。它与弱同位旋的一个分量共同决定电荷。"],
    ["一圈近似", "one-loop approximation", "在最简单的计算上加入带一个闭合回路的量子修正。若要求更高精度，往往还需算更多层修正。"],
    ["逆耦合", "inverse coupling", "把作用强度参数取倒数。强度从 0.05 增到 0.1，图上的逆耦合便从 20 降到 10。"],
    ["结合能", "binding energy", "把结合在一起的系统拆成彼此远离的部分至少要提供的能量。氢原子里要把电子从原子核旁带到远方。"],
    ["精细结构", "fine structure", "用更高分辨率看，原来的一条谱线可能分成很近的几条。与电子的相对论效应和自旋有关的这类细分称为精细结构。"],
    ["参数不可辨识", "parameter non-identifiability", "同一组观测允许不同参数给出相同预言。原样重复实验未必有效，换一个能让预言分开的条件才有帮助。"],
    ["选择效应", "selection effect", "进入样本的机会不同，样本比例会随之改变。随机选一位乘客，满座列车比空车更容易被选中。"],
    ["测度问题", "measure problem", "当一类模型给出无限多种情形，想比较它们的比例就得先规定如何计数和加权。不同办法可能得出不同答案。"],
    ["光谱仪", "spectrograph", "把收到的光按波长分开并记录各处强弱的仪器，能量出照片上难以分辨的谱线和吸收边界。"],
    ["热浴", "heat bath", "大到能吸收或释放一小笔热量而温度几乎不变的环境。例如实验中包围微小样品的大水槽。"],
    ["纳焦耳", "nanojoule", "十亿分之一焦耳。一万亿次操作若每次耗能一仄焦，总计就是一纳焦耳。", "单位", "M L² T⁻²", "nJ"],
    ["微电子伏每光速平方", "microelectronvolt divided by c squared", "把百万分之一电子伏的能量除以光速平方，得到一个很小的质量单位。轴子搜寻常用它标记质量。", "单位", "M", "μeV/c²"],

    ["椭圆", "Ellipse", "到两个焦点的距离之和固定的平面曲线。行星轨道近似椭圆，太阳在其中一个焦点。"],
    ["轨道", "Orbit", "天体相对选定参考系运动时画出的路径。"],
    ["木卫一", "Io", "木星的四颗伽利略卫星中最靠近木星的一颗。进出木星阴影的时刻可用于研究光的传播。"],
    ["卫星", "Satellite", "绕行星等天体运行的天然或人造物体。"],
    ["光速", "Speed of light", "真空中的光速 c 固定为每秒 299,792,458 米。介质中的光传播速度可以不同。"],
    ["扭秤", "Torsion balance", "把微弱的力矩转成悬丝的扭转角，借此测量很小的力。"],
    ["密度", "Density", "单位体积内的质量。若讨论粒子数密度，则数的是单位体积内的粒子数。"],
    ["近日点", "Perihelion", "天体绕太阳运行时，轨道上离太阳最近的点。"],
    ["进动", "Precession", "轨道或转轴的方向随时间逐渐转动的现象。"],
    ["压强", "Pressure", "单位面积上垂直于表面的力。帕斯卡等于牛顿每平方米。"],
    ["大气压", "Atmospheric pressure", "空气施加在物体表面上的压强，随海拔与天气变化。"],
    ["真空", "Vacuum", "物质极稀少的空间。实验中的真空仍可能残留少量气体。"],
    ["体积", "Volume", "物体或气体所占的三维空间大小。"],
    ["热机", "Heat engine", "在循环中吸收热量并把其中一部分转化成机械功的装置。"],
    ["热源", "Heat reservoir", "可向系统供热或从中吸热的环境。理想热库在交换热量时温度不变。"],
    ["机械功", "Mechanical work", "力沿位移传递的能量。恒力沿运动方向做的功等于力乘位移。"],
    ["温升", "Temperature rise", "物体温度的增加量。相同能量输入下，热容量大的物体温升更小。"],
    ["熵", "Entropy", "描述宏观状态的物理量。等概率时，玻尔兹曼熵随可实现该状态的微观状态数的对数增加。"],
    ["布朗运动", "Brownian motion", "悬浮微粒受到周围分子不均匀碰撞而出现的无规则运动。"],
    ["扩散", "Diffusion", "微观随机运动导致物质分布逐渐展宽的过程。"],
    ["棱镜", "Prism", "具有不平行折射面的透明光学元件，可使不同波长的光偏向不同方向。"],
    ["折射", "Refraction", "波在介质交界处因传播速度不同而改变方向的现象，垂直入射时方向可以不变。"],
    ["干涉", "Interference", "波或概率幅相加产生增强与减弱的现象，取决于相对相位。"],
    ["相位", "Phase", "标记周期性变化进行到哪一步的量。一整轮对应 360°。"],
    ["电流", "Electric current", "电荷通过某个截面的速率，单位是安培。"],
    ["磁场", "Magnetic field", "描述磁相互作用的场。它可以改变运动电荷的方向，也可以对磁矩施加力矩。"],
    ["电磁波", "Electromagnetic wave", "变化的电场与磁场共同传播形成的波。可见光和无线电波都是例子。"],
    ["驻波", "Standing wave", "空间中振幅分布固定的波动图样，常由两列反向传播的波叠加形成。"],
    ["以太", "Luminiferous ether", "历史上为解释光的传播而假设的介质。现代电磁理论无需这种介质。"],
    ["黑体", "Blackbody", "能吸收全部入射辐射的理想物体。热平衡时它发出的辐射谱只由温度决定。"],
    ["光子", "Photon", "电磁场的能量量子，单个光子的能量等于普朗克常量乘频率。"],
    ["频率", "Frequency", "每秒发生的周期数，单位是赫兹。"],
    ["衍射", "Diffraction", "波通过孔隙或遇到障碍后扩展、叠加产生的空间图样。"],
    ["波长", "Wavelength", "波在空间中完成一次周期变化所对应的距离。"],
    ["散射", "Scattering", "入射粒子或波与物质相互作用后改变传播方向或能量的过程。"],
    ["原子核", "Atomic nucleus", "原子中心的致密部分，带正电，集中了原子绝大部分质量。"],
    ["夸克", "Quark", "组成质子、中子等强子的基本粒子。日常条件下无法把单个夸克分离出来。"],
    ["超导", "Superconductivity", "材料在一定条件下出现零直流电阻、迈斯纳效应等特性的量子相态。"],
    ["磁通", "Magnetic flux", "磁场垂直分量在一个面上的积分。改变磁场方向或面积都能改变它。"],
    ["自旋", "Spin", "量子粒子的内禀角动量。不能把它简单当成小球绕轴自转。"],
    ["磁矩", "Magnetic moment", "描述物体在磁场中取向和相互作用强弱的矢量。"],
    ["贝尔不等式", "Bell inequality", "在局域因果性、设置独立等假设下，多组测量结果的统计关联必须遵守的限制。"],
    ["纠缠", "Entanglement", "复合量子系统的状态无法写成各部分独立状态的概率混合。"],
    ["隐变量", "Hidden variable", "某些理论为补充量子态描述而引入的额外变量。"],
    ["光谱", "Spectrum", "光的强度随波长或频率的分布，其中的谱线可以携带物质成分信息。"],
    ["电离", "Ionization", "原子或分子失去或获得电子，变成离子的过程。"],
    ["造父变星", "Cepheid variable", "亮度周期性变化的一类脉动恒星。经校准后可从周期推断光度。"],
    ["光度", "Luminosity", "天体每单位时间向外辐射的总能量，与观测者的距离无关。"],
    ["简并压", "Degeneracy pressure", "费米子受泡利不相容原理约束而产生的压力，在低温下仍可存在。"],
    ["白矮星", "White dwarf", "许多恒星演化后留下的致密星体，主要依靠电子简并压抵抗引力。"],
    ["脉冲星", "Pulsar", "自转使辐射束周期性扫过我们视线的中子星。"],
    ["中子星", "Neutron star", "主要由极致密核物质组成的恒星遗迹，典型半径约十多千米。"],
    ["引力波", "Gravitational wave", "以光速传播的时空扰动，能使自由物体间的相对距离出现微小变化。"],
    ["中微子", "Neutrino", "电中性、质量极小的基本粒子，极少与普通物质发生相互作用。"],
    ["宇宙射线", "Cosmic ray", "从太空到达地球的高能粒子，主要包括质子和其他原子核。"],
    ["红移", "Redshift", "观测波长比发射波长更长。红移量 z 是波长增加值与原发射波长之比。"],
    ["暗物质", "Dark matter", "由引力效应推断的一类物质，尚未确定其微观身份。"],
    ["微波背景", "Cosmic microwave background", "早期宇宙变得透明后留下的热辐射，随宇宙膨胀红移至今天的微波波段。"],
    ["超新星", "Supernova", "恒星演化中某些剧烈爆发事件。经过校准的 Ia 型超新星可用于测距。"],
    ["暗能量", "Dark energy", "在标准宇宙学框架下解释宇宙加速膨胀的成分，其物理本质仍待研究。"],
    ["黑洞", "Black hole", "具有事件视界的时空区域。从视界内出发的光无法逃到遥远外界。"],
    ["量子引力", "Quantum gravity", "研究引力与时空量子性质的理论方向，仍缺少经实验确立的完整理论。"],
    ["弦理论", "String theory", "以一维弦的量子态描述粒子的候选理论框架，作为自然界的统一描述尚未得到实验证实。"],
    ["守恒", "Conservation", "在指定系统和条件下，某个物理量的总值不随时间改变。"],
    ["对称性", "Symmetry", "对系统施加某种变换后，所讨论的规律或性质保持不变。"],
    ["傅里叶", "Joseph Fourier", "法国数学家和物理学家。他在热传导研究中系统运用三角级数来表示温度分布。"],
    ["热力学第二定律", "Second law of thermodynamics", "孤立系统的宏观熵不会自发降低。局部变得有序时，还要计入环境中的变化。"],
    ["比特", "Bit", "信息量的基本单位。两个等可能的结果中，知道实际发生了哪一个就获得一比特信息。"],
    ["阿伏伽德罗常数", "Avogadro constant", "一摩尔指定粒子所对应的粒子数除以一摩尔，数值为 6.02214076 × 10²³ mol⁻¹。"],
    ["角动量", "Angular momentum", "描述相对某个参考点的转动状态的量。若关于该点的合外力矩为零，角动量守恒。"],
    ["广义相对论", "General relativity", "爱因斯坦提出的引力理论。物质与能量影响时空几何，几何又影响物质与光的运动。"],
    ["量子力学", "Quantum mechanics", "用量子态和测量规则预测物理结果及其概率的理论，能够解释原子光谱与干涉等现象。"],
    ["参考系", "reference frame", "用谁的尺和钟标记位置与时刻。乘客相对座位静止，相对站台却在移动。"],
    ["惯性系", "inertial frame", "在这种参考系里，不受合力的物体会静止或沿直线匀速运动。刹车的车厢就不符合这一点。"],
    ["加速度", "acceleration", "速度每秒怎样变。车速表读数不变，转弯时方向在变，也有加速度。"],
    ["动量", "momentum", "衡量运动物体能在碰撞中传递多少运动，有方向。低速时等于质量乘速度。"],
    ["动能", "kinetic energy", "物体因运动具有的能量。低速下，同一辆车车速加倍，动能变为四倍。"],
    ["势能", "potential energy", "由各部分相对位置决定的能量。抬高重物后，重物和地球这个系统多了引力势能。"],
    ["功率", "power", "每秒转移多少能量。灯泡消耗 10 瓦，表示每秒用掉 10 焦耳电能。"],
    ["数量级", "order of magnitude", "粗看一个数接近 10 的几次方。相差三个数量级，约差一千倍。"],
    ["量纲", "dimension", "一个量由长度、时间等基本量怎样组合成。速度用米每秒或千米每小时，量纲都是长度除以时间。"],
    ["无量纲", "dimensionless", "单位能完全约掉。例如路程与轮子周长之比就是圈数。"],
    ["角分", "arcminute", "把一度分成 60 份，其中一份就是一角分。满月看起来约有 30 角分宽。"],
    ["角秒", "arcsecond", "一角分的六十分之一。约等于在两百米外看一毫米宽的东西所张的角。"],
    ["平方反比", "inverse square", "距离变成两倍，效果只剩四分之一。想想同样的光摊在四倍大的球面上。"],
    ["周期", "period", "重复一次要花的时间。秒针走一圈的周期是 60 秒。"],
    ["振幅", "amplitude", "衡量起伏有多大。弹簧上下振动时，从中间位置到最高点的距离就是振幅。"],
    ["叠加原理", "superposition principle", "在线性系统里，可把各自引起的变化相加。水面上升一厘米和下降一厘米在相遇处可以抵消。"],
    ["偏振", "polarization", "光的电场朝哪些方向振动。旋转偏光镜时某些反光会暗下去。"],
    ["光程", "optical path length", "用真空中的距离表示光积累的相位。在均匀玻璃里，等于路程乘折射率。"],
    ["折射率", "refractive index", "真空光速除以光波波峰在材料中的速度。值为 1.5 时，波峰速度约为真空中的三分之二。"],
    ["干涉仪", "interferometer", "把波分开、再合起来的装置。路程有微小改变，明暗条纹就可能移动。"],
    ["分辨率", "resolution", "分清相邻细节的能力。能发现一个亮点，未必能看清它其实是两颗星。"],
    ["电场", "electric field", "在某处放一个很小的正电荷，它每单位电荷受到的电力，包括大小和方向。"],
    ["电荷", "electric charge", "决定物体怎样参与电磁作用的量。正负两种电荷可以相互抵消，电子带负电。"],
    ["磁畴", "magnetic domain", "磁性材料中许多微小磁矩朝向大致一致的小区。不同小区的效果可能互相抵消。"],
    ["磁通量", "magnetic flux", "衡量穿过一个面的磁场。把线圈转到与均匀磁场平行，穿过圈面的磁通量就为零。"],
    ["热力学", "thermodynamics", "从温度、压强、热和功等整体读数研究能量怎样转移，无需逐个跟踪分子。"],
    ["内能", "internal energy", "物体内部各部分运动和相互作用等带来的能量。整杯水随火车向前跑的动能另算。"],
    ["微观状态", "microstate", "把内部细节也列出来的一种安排。两枚硬币一正一反，可以是正反，也可以是反正。"],
    ["涨落", "fluctuation", "读数围绕平均值的起伏。即使平均每秒收到十颗光子，每秒也未必恰好收到十颗。"],
    ["相变", "phase transition", "许多粒子的整体行为随条件改变而发生质变。水结冰时，分子排列出现了长程秩序。"],
    ["临界点", "critical point", "性质发生关键变化的条件。例如液体和气体的差别在液气临界点消失。"],
    ["混沌", "chaos", "规则确定，接近的起点却可能很快走向不同结果。初始读数有限的精度会限制预报时间。"],
    ["涌现", "emergence", "许多个体相互作用才显出的整体规律。堵车会向后传，单辆车却一直向前开。"],
    ["噪声", "noise", "混在目标信号里的无关变化。同一段天线杂音，换个研究问题也可能成为信号。"],
    ["校准", "calibration", "拿已知的标准和仪器比较，弄清读数对应的实际量。比如先用标准砝码检查秤。"],
    ["误差", "measurement error", "测量值与真值的差。重复测量能减轻随机起伏，却未必能发现整把尺都刻短了。"],
    ["不确定度", "uncertainty", "说明测量结果能精确到什么程度。比较两个读数的差别时，也要看各自可能波动多大。"],
    ["残差", "residual", "实测值减去模型预报值。预报 10，实测 12，残差就是 2。"],
    ["相关性", "correlation", "知道一个量能帮助猜另一个量。两只钟一起变快，也可能是它们同时受温度影响。"],
    ["期望值", "expectation value", "按每种结果出现的概率加权平均。公平骰子的期望点数是 3.5，单次却掷不出这个数。"],
    ["指数衰减", "exponential decay", "每过同样长的时间，剩下同样的比例。例如每分钟减半，80 就依次变成 40、20、10。"],
    ["对数", "logarithm", "问底数要乘方到多少才得到目标数。10 的三次方是 1000，所以 1000 的常用对数是 3。"],
    ["梯度", "gradient", "一个量往哪边增大最快、每走一米增大多少。地图上的陡坡就是高度梯度大的地方。"],
    ["微分方程", "differential equation", "把一个量和它的变化快慢联系起来的等式。例如水温每分钟降多少，取决于它比室温高多少。"],
    ["边界条件", "boundary condition", "事先说明系统边缘受什么限制。细绳两端钉死，就要求两端的位移始终为零。"],
    ["初始条件", "initial conditions", "计算开始时已知的情况。只知道球在哪里还不够，通常还要知道它往哪儿、以多快的速度运动。"],
    ["自由度", "degree of freedom", "描述系统时可以独立改变的量有几个。珠子沿固定铁丝滑动，一个位置数就够了。"],
    ["作用量", "action", "给整段运动轨迹算的数。普通力学里，把每一小段的动能减势能，乘这段时长，再全部相加。"],
    ["拉格朗日量", "Lagrangian", "用来写运动规律的量。常见力学问题里取动能减势能，场论还要描述各处的场怎样相互影响。"],
    ["狭义相对论", "special relativity", "研究匀速直线运动的观察者怎样比较时空读数。他们测得相同的真空光速，却可能不同意两件事是否同时。"],
    ["时空", "spacetime", "把地点和时刻合起来描述事件。只给车站名或只给发车时间，都找不到那次发车。"],
    ["固有时", "proper time", "钟沿自己的旅程实际走过的时间。两只钟再次相遇，直接比较各自累积的读数即可。"],
    ["光锥", "light cone", "在时空图上，从一点发出的光划出信号能到达的边界。倒过来画，也能看出哪些事可能影响这一点。"],
    ["类空", "spacelike", "两件事相距太远，连光都来不及从一处赶到另一处。不同运动状态的人可能给出相反的先后次序。"],
    ["曲率", "curvature", "几何偏离平直的程度。在球面上沿大圆围出三角形，三个角加起来会超过 180 度。"],
    ["测地线", "geodesic", "在弯曲几何中尽可能直的路。地球表面沿赤道前进就是一例。"],
    ["等效原理", "equivalence principle", "在足够小的自由落体实验室里，物体会像在远离引力源的太空中一样漂浮。大范围仍能看出引力差异。"],
    ["事件视界", "event horizon", "黑洞周围的一道因果边界。越过它以后，即便向外发光，信号也到不了遥远的外界。"],
    ["施瓦西半径", "Schwarzschild radius", "不旋转、不带电黑洞的视界半径。质量翻倍，这个半径也翻倍。"],
    ["奇点", "singularity", "广义相对论里常指某些自由落体或光的路径走到有限参数值就无法再延伸。公式里除以零本身还不能判定。"],
    ["潮汐力", "tidal force", "物体不同部位受到的引力有差别，因而被拉长或压扁。月球对地球近侧和远侧的拉力就不同。"],
    ["引力透镜", "gravitational lensing", "前景物体的引力改变光路，使背景星系的像变形、变亮，甚至出现多份。"],
    ["多普勒效应", "Doppler effect", "波源和接收者相对运动会改变收到的频率。救护车驶过后，听到的音调会降低。"],
    ["光年", "light-year", "光在真空中一年走过的距离，约九万四千六百亿千米。"],
    ["秒差距", "parsec", "从这个距离看，地球绕太阳的轨道半径垂直于视线时约占一角秒。约合 3.26 光年。"],
    ["视差", "parallax", "换个位置看，近物相对远景挪动的角度。轮流闭一只眼看手指就能观察到。"],
    ["吸收线", "absorption line", "某些颜色的光更容易被沿途物质吸收，在光谱相应位置留下暗线。"],
    ["核聚变", "nuclear fusion", "较轻的原子核结合成较重的核。太阳里氢变成氦的过程能释放能量。"],
    ["哈勃常数", "Hubble constant", "描述今天宇宙膨胀速率的数。在较近的大尺度上，星系距离加倍，平均退行速度也约加倍。"],
    ["宇宙学常数", "cosmological constant", "引力方程中一个固定的项。它可等效为一种宇宙膨胀时能量密度仍不变的成分。"],
    ["尺度因子", "scale factor", "标记宇宙整体伸展程度的比例尺。它翻倍时，随膨胀漂移的两点之间的距离也翻倍。"],
    ["暴胀", "cosmic inflation", "早期宇宙曾极快地加速膨胀的假说。它能解释相距很远的天区为何温度相近，具体机制仍待检验。"],
    ["量子场论", "quantum field theory · QFT", "把量子规律用到遍布空间的场上。场可以多出或少掉一份激发，因此也能描述粒子的产生和消失。"],
    ["量子场", "quantum field", "遵守量子规律的场。电磁场吸收或放出一份特定频率的能量时，就涉及一个光子。"],
    ["量子态", "quantum state", "用来预测各种测量结果及其概率的数学描述。即使已知量子态，也可能猜不中下一次测量。"],
    ["波函数", "wave function", "描述量子态的一种方式。在位置表示下，把它的模平方在一小段上累加，就得到在那里找到粒子的概率。"],
    ["概率幅", "probability amplitude", "带有大小和相位的数，能像箭头一样相加。无法区分的路径要先加这些数，再取模平方求概率。"],
    ["叠加态", "superposition", "几种可能性按一定相位合在同一个量子态中。重新合并路径时，结果可能因相位而增强或抵消。"],
    ["退相干", "decoherence", "环境也留下了路径线索，使只观察系统的人越来越难看到干涉。它还没有回答为何只看见某个结果。"],
    ["隧穿", "tunneling", "按经典力学能量不够翻过的障碍，在量子实验里仍可能在另一侧发现粒子。障碍越厚，通常越难穿过。"],
    ["能级", "energy level", "系统允许测到的某个能量值。原子从高能级降到低能级时，可以把差额交给一个光子。"],
    ["跃迁", "transition", "系统从一个状态换到另一个状态，例如原子吸收光后进入较高能级。"],
    ["基态", "ground state", "给定条件下能量最低的量子态。能量已经最低，某些测量结果仍然会有起伏。"],
    ["激发态", "excited state", "能量高于基态的状态，例如吸收了能量的原子。返回低能级时可能发光。"],
    ["算符", "operator", "作用在状态上的数学操作。代表测量时，它的特殊取值告诉我们可能读到哪些数。"],
    ["本征值", "eigenvalue", "一个操作只把某个非零向量乘上一个数，这个数就是本征值。量子测量可能给出的离散读数就是例子。"],
    ["对易", "commute", "先做甲再做乙，与交换次序的结果相同。先加一再翻倍与先翻倍再加一就不对易。"],
    ["局域性", "locality", "影响只能通过附近逐步传递。在贝尔实验里要具体问，给定共同原因后，本地结果还依赖远处的什么？"],
    ["局域模型", "local model", "贝尔实验中，两端可以共享过去的资料，各自根据本地设置作答，无需得知对方刚选了什么。"],
    ["不确定性原理", "uncertainty principle", "同样制备许多粒子，位置分布压得越窄，动量分布就必须足够宽。换更精密的尺也绕不开。"],
    ["泡利不相容原理", "Pauli exclusion principle", "两个电子不能占据完全相同的单粒子量子态。同一原子轨道能住两个电子，因为自旋状态可不同。"],
    ["费米子", "fermion", "遵守泡利不相容原理的一类粒子，包括电子和夸克。把许多电子挤在一起会迫使它们占用更多状态。"],
    ["玻色子", "boson", "允许许多同类粒子处于同一量子态的一类粒子。激光中许多光子就占据同一模式。"],
    ["正电子", "positron", "电子的反粒子，质量相同，电荷大小相同、符号相反。"],
    ["反物质", "antimatter", "由反粒子组成的物质。反氢原子由反质子和正电子组成。"],
    ["湮灭", "annihilation", "粒子与反粒子相遇后转化成别的粒子。例如电子和正电子可以转化为两个光子，能量仍有去处。"],
    ["衰变", "decay", "不稳定的粒子或原子核自发转化成别的粒子。能预测一大群的变化比例，却难指定某一颗的时刻。"],
    ["质子", "proton", "带一个单位正电荷的粒子。氢最常见的原子核就是一颗质子。"],
    ["中子", "neutron", "原子核中不带净电荷的粒子。它和质子质量接近，内部也有夸克。"],
    ["强相互作用", "strong interaction", "把夸克束缚成质子和中子等粒子的作用。它的剩余效果还把质子和中子结合在原子核内。"],
    ["弱相互作用", "weak interaction", "能改变粒子种类的一种基本作用。自由中子变为质子、电子和反中微子就靠它。"],
    ["胶子", "gluon", "在夸克之间传递强相互作用的粒子。胶子之间也能直接发生强相互作用。"],
    ["强子", "hadron", "由夸克和胶子等组成的粒子，质子、中子都是例子。"],
    ["重子", "baryon", "普通重子中，夸克数减去反夸克数等于三。质子和中子就属于这一类。"],
    ["轻子", "lepton", "不参加强相互作用的一类基本粒子。电子和中微子都是轻子。"],
    ["标准模型", "Standard Model", "描述已知基本粒子以及电磁、弱、强三种作用的理论框架。它还没有把引力纳入其中。"],
    ["希格斯场", "Higgs field", "即使在真空中平均值也不为零的场。电子等基本粒子与它的相互作用和自身质量有关。"],
    ["希格斯粒子", "Higgs boson", "希格斯场的一份激发。它很快衰变，实验者从留下的其他粒子反推它的质量。"],
    ["电弱理论", "electroweak theory", "把电磁和弱相互作用写进同一个框架，曾预言中微子撞到物质后仍以中微子离开的过程。"],
    ["大统一理论", "grand unified theory", "尝试把强、弱和电磁作用归到同一套规则下的一类猜想。多数方案还不包括引力。"],
    ["规范场", "gauge field", "允许各地独立选取某些数学约定时，用来比较相邻地点状态的场。电磁势是一个例子。"],
    ["耦合", "coupling", "两个系统彼此影响的联系。两只摆用弹簧连起来，一只摆就能把能量交给另一只。"],
    ["耦合常数", "coupling constant", "描述相互作用强弱的参数。量子场论中，换一个探测尺度，测得的有效强度也可能改变。"],
    ["精细结构常数", "fine-structure constant · α", "衡量电磁作用强弱、不带单位的数。低能下约为 1/137，能影响原子谱线间的细小间距。"],
    ["重整化", "renormalization", "先用一些实测量固定理论参数，改变计算所能分辨的尺度时相应调整参数，再检验对其他读数的预测。"],
    ["有效理论", "effective theory", "在指定尺度和精度内保留重要影响的理论。算水波时可以先用密度和流速，不逐个追踪分子。"],
    ["量子电动力学", "quantum electrodynamics · QED", "描述光和带电粒子如何相互作用的量子理论，可用来计算氢原子能级的细微差别。"],
    ["量子色动力学", "quantum chromodynamics · QCD", "描述夸克和胶子之间强相互作用的理论。“色”是区分相互作用性质的标签，眼睛看不到。"],
    ["虚粒子", "virtual particle", "某些近似计算中用来表示中间过程的记号。实验末端不能像接收一颗飞来的光子那样直接接收它。"],
    ["真空涨落", "vacuum fluctuations", "即使场处在最低能量状态，重复测量某些量仍会得到分散的读数。"],
    ["卡西米尔力", "Casimir force", "由电磁涨落和材料响应等产生的物体间作用力。两块相距很近的平板是典型例子。"],
    ["自发对称性破缺", "spontaneous symmetry breaking", "规律同等对待多个方向，系统实际却选定一个。竖直细杆受压向某一侧弯曲就是直观类比。"],
    ["宇称", "parity", "把三个空间坐标同时反号的变换所关联的性质。结合旋转，可以用镜子里的实验来理解。"],
    ["普朗克常数", "Planck constant · h", "把光的频率换成单个光子能量的比例常数。频率加倍，每个光子的能量也加倍。ℏ 等于 h 除以 2π。"],
    ["普朗克长度", "Planck length", "用光速、引力常数和约化普朗克常数组合出的长度，约 1.6 × 10⁻³⁵ 米。还没有实验证明它是最小刻度。"],
    ["圈量子引力", "loop quantum gravity", "尝试把几何本身量子化的研究方案。某些面积有分立的可能读数，这一预测仍待实验检验。"],
    ["因果集", "causal set", "用一批分立事件和哪些事件能影响哪些事件来描述时空的模型。事件之间未必都能排出先后。"],
    ["全息对偶", "holographic duality", "在某些理论中，有引力的空间内部与少一维的边界理论能描述同一套物理。能否直接用于我们的宇宙仍是问题。"],
    ["霍金辐射", "Hawking radiation", "量子场在黑洞时空中的理论预言。远方会收到近似热辐射，孤立黑洞因而逐渐失去质量。"],
    ["轴子", "axion", "为解释强相互作用中某种对称性为何保持得如此好而提出的假想粒子，也是暗物质候选者。"],
    ["量子比特", "qubit", "量子信息的基本单位。按指定方式读出得到 0 或 1，换一种测法还能看出相位的影响。"],
    ["量子纠错", "quantum error correction", "把一个量子态的资料分散到多个系统里，让一部分出错时仍有机会恢复原态。"],
    ["停机问题", "halting problem", "给出任意程序和输入，能否总在有限时间内判断它最终会不会停？没有适用于全部情况的通用算法。"],
    ["可逆计算", "reversible computation", "根据输出能唯一找回输入的计算。把 0 和 1 都改成 0 就丢了原来的信息。"],
    ["像素", "pixel", "一张数字图像中单独记录颜色或明暗的最小图格。把照片放大到能看见小方块，就能看出一格格的排列。"],
    ["动力系统", "dynamical system", "给一个初始状态，再指定它怎样随时间更新。钟摆的角度和速度就能构成这样的状态。"],
    ["肌电信号", "electromyogram · EMG", "肌肉活动伴随的电变化。用电极记录它，可以给动作开始的时刻做标记。"],
    ["准备电位", "readiness potential", "把多次自主动作前的脑电记录对齐并平均后，常见的一段缓慢变化。它的起点未必就是一次决定的时刻。"],
    ["参数", "parameter", "模型里用来指定具体条件的数。同一个降温公式，换个保温杯，表示散热快慢的参数就得换。"],
    ["极限", "limit", "不断继续某个过程时，结果可以任意接近的目标值。0.9、0.99、0.999 这样写下去，极限是 1。"],
    ["对照", "control comparison", "有意让两次实验只在关心的条件上不同，帮助判断读数为何变化。比如给同一台仪器轮流接通和断开信号源。"],
    ["公理", "axiom", "一套推理选定的出发点。在这套推理里先接受它，其他结论再由它和推理规则导出。"],
    ["焦距", "focal length", "平行于主轴的光经过会聚薄透镜后聚到一点。从透镜中心到这一点的距离就是焦距。"],
    ["物距", "object distance", "在薄透镜实验中，物体到透镜中心沿主轴方向的距离。把书移近放大镜，物距就减小。"],
    ["实像", "real image", "光线实际会聚形成的像。放一张白纸在那里就能接住它。"],
    ["虚像", "virtual image", "光线的反向延长线会合形成的像。人能看见镜中的脸，却无法在镜后用纸接住这张脸。"],
    ["纠缠熵", "entanglement entropy", "当整体处在纯态时，只看其中一部分会因纠缠而缺少多少信息，可以用这个量表示。"],
    ["纯态", "pure state", "可以用一个量子态向量完整描述的状态。即使制备完全一样，某些测量仍有多种可能结果。"],
    ["模拟读数", "simulated reading", "根据给定的模型和条件算出的仪器示例值。它可以帮助练习判断，不能当作历史实验的原始记录。"],
    ["亚里士多德", "Aristotle", "古希腊哲学家，曾用物体的性质解释自然运动。落体实验后来给这种解释出了难题。", "人物"],
    ["阿基米德", "Archimedes", "古希腊数学家，研究杠杆与浮力。漂浮的冰排开的水恰好和冰一样重。", "人物"],
    ["芝诺", "Zeno of Elea", "古希腊哲学家，用把路程不断分半的悖论追问运动如何可能。", "人物"],
    ["托勒密", "Claudius Ptolemy", "古代天文学家，用圆套圆计算从地球看到的行星位置。", "人物"],
    ["哥白尼", "Nicolaus Copernicus", "天文学家，让地球也绕太阳运动，由此解释行星为什么有时像在倒退。", "人物"],
    ["第谷", "Tycho Brahe", "丹麦天文学家，望远镜普及前就积累了精密的行星观测，给开普勒提供了检验轨道的数据。", "人物"],
    ["开普勒", "Johannes Kepler", "天文学家，拿火星的实测位置反复检验轨道，发现椭圆比圆更合适。", "人物"],
    ["伽利略", "Galileo Galilei", "意大利物理学家和天文学家，用斜面放慢落体过程，也在木星旁看到了绕它运动的卫星。", "人物"],
    ["牛顿", "Isaac Newton", "英国物理学家，用同一套运动和引力定律解释苹果下落与月亮绕地球。力的单位 N 以他命名。", "人物"],
    ["莱布尼茨", "Gottfried Wilhelm Leibniz", "数学家和哲学家，独立发展微积分，主张用物体之间的关系理解空间。", "人物"],
    ["塞缪尔·克拉克", "Samuel Clarke", "英国哲学家，在与莱布尼茨的通信中为牛顿的空间观辩护。", "人物"],
    ["胡克", "Robert Hooke", "英国实验家，研究弹性，在一定范围内弹簧伸长多少与拉力成正比。", "人物"],
    ["惠更斯", "Christiaan Huygens", "荷兰科学家，用波的传播解释折射，还用摆改进钟表。", "人物"],
    ["罗默", "Ole Rømer", "丹麦天文学家，从木卫一进出阴影的时刻偏差推断光走过空间需要时间。", "人物"],
    ["拉普拉斯", "Pierre-Simon Laplace", "数学家，研究天体运动。设想过一个知道所有初始状态、能据此推算未来的智者。", "人物"],
    ["卡文迪许", "Henry Cavendish", "英国实验物理学家，用细丝的扭转测出铅球间极小的引力，估算地球平均密度。", "人物"],
    ["米歇尔", "John Michell", "英国学者，设计了测量小物体之间引力的扭秤，装置后来由卡文迪许改进使用。", "人物"],
    ["勒维耶", "Urbain Le Verrier", "法国天文学家，从天王星轨道推算海王星的位置，又指出水星的轨道仍有偏差。", "人物"],
    ["伽勒", "Johann Galle", "德国天文学家，根据勒维耶的预报寻找并确认海王星。", "人物"],
    ["贝塞尔", "Friedrich Bessel", "天文学家，从天狼星运动中的细小摇摆推断它有一颗看不见的伴星。", "人物"],
    ["阿尔万·格雷厄姆·克拉克", "Alvan Graham Clark", "美国望远镜制造者，测试镜头时看到了天狼星的暗伴星。", "人物"],
    ["托里拆利", "Evangelista Torricelli", "意大利物理学家，用玻璃管里的水银柱研究大气压。", "人物"],
    ["帕斯卡", "Blaise Pascal", "法国科学家，提出比较山脚和山顶的气压。压强单位 Pa 以他命名。", "人物"],
    ["佩里耶", "Florin Périer", "帕斯卡的姐夫，带水银气压计登山，比较空气柱变短时气压怎样变。", "人物"],
    ["波义耳", "Robert Boyle", "实验科学家，研究封闭气体的压强怎样随体积变化。", "人物"],
    ["卡诺", "Sadi Carnot", "法国工程师，从理想的热机循环研究一份热最多能做多少功。", "人物"],
    ["焦耳", "James Prescott Joule", "英国实验物理学家，让重物带动桨轮搅水，量出机械功和温升的关系。能量单位 J 以他命名。", "人物"],
    ["威廉·汤姆孙", "William Thomson · Lord Kelvin", "英国物理学家，后来受封开尔文勋爵。他研究绝对温标，也尝试过用涡旋解释原子。", "人物"],
    ["克劳修斯", "Rudolf Clausius", "热力学先驱，为追踪热量在不同温度间的转移，引入了熵这个量。", "人物"],
    ["玻尔兹曼", "Ludwig Boltzmann", "奥地利物理学家，用分子有多少种排列方式解释热现象和时间方向。", "人物"],
    ["洛施密特", "Josef Loschmidt", "奥地利科学家，追问若把所有分子速度反转，熵为何不能回头。", "人物"],
    ["奥斯特瓦尔德", "Wilhelm Ostwald", "物理化学家，曾质疑原子是否真实存在，后接受了布朗运动等证据。", "人物"],
    ["马赫", "Ernst Mach", "奥地利物理学家和哲学家，追问绝对运动和原子等看不见的概念有什么可观察的依据。", "人物"],
    ["布朗", "Robert Brown", "植物学家，在显微镜下观察到花粉释放的小颗粒不停地抖动。", "人物"],
    ["佩兰", "Jean Perrin", "法国物理学家，通过悬浮微粒的分布和运动估算一摩尔里有多少粒子。", "人物"],
    ["阿伏伽德罗", "Amedeo Avogadro", "意大利科学家，提出同温同压下相同体积的理想气体含有同样多的分子。", "人物"],
    ["拉瓦锡", "Antoine Lavoisier", "法国化学家，通过称量反应前后的物质，说明金属燃烧时会结合空气中的氧。", "人物"],
    ["普里斯特利", "Joseph Priestley", "英国实验家，分离出氧气，却仍用燃素说解释实验。", "人物"],
    ["施塔尔", "Georg Ernst Stahl", "德国医生和化学家，发展了燃烧时物质会失去燃素的学说。", "人物"],
    ["道尔顿", "John Dalton", "英国化学家，用原子按整数个数结合解释元素之间固定的质量比。", "人物"],
    ["费马", "Pierre de Fermat", "法国数学家，用光沿相邻路径所需时间的变化研究反射和折射。", "人物"],
    ["斯涅尔", "Willebrord Snell", "荷兰学者，找出了入射角与折射角之间的定量关系。", "人物"],
    ["帕尔迪", "Ignace-Gaston Pardies", "法国学者，用光路图质疑牛顿棱镜实验，促使牛顿说明如何排除光束形状的影响。", "人物"],
    ["托马斯·杨", "Thomas Young", "英国科学家，用两路光相遇时产生的明暗条纹支持光的波动解释。", "人物"],
    ["菲涅耳", "Augustin Fresnel", "法国物理学家，发展波动光学，用相位解释光绕过边缘后的明暗图样。", "人物"],
    ["斐索", "Hippolyte Fizeau", "法国实验家，用齿轮测光速，又测量流水对光传播的影响。", "人物"],
    ["迈克耳孙", "Albert Michelson", "实验物理学家，把一束光分成两路再合起来，用明暗变化比较极小的路程差。", "人物"],
    ["莫雷", "Edward Morley", "美国科学家，与迈克耳孙合作检验地球运动是否让不同方向的光往返时间出现差别。", "人物"],
    ["洛伦兹", "Hendrik Lorentz", "荷兰物理学家，研究运动电荷，并推导出联系不同运动参考系的坐标变换。", "人物"],
    ["菲茨杰拉德", "George FitzGerald", "爱尔兰物理学家，提出沿运动方向的长度收缩可能解释以太风实验的结果。", "人物"],
    ["奥斯特", "Hans Christian Ørsted", "丹麦物理学家，发现通电导线会使旁边的磁针偏转。", "人物"],
    ["安培", "André-Marie Ampère", "法国物理学家，研究通电导线之间的力。电流单位 A 以他命名。", "人物"],
    ["库仑", "Charles-Augustin de Coulomb", "法国物理学家，用扭秤研究带电物体间的力。电荷单位 C 以他命名。", "人物"],
    ["法拉第", "Michael Faraday", "英国实验家，发现穿过线圈的磁通变化能感应出电压，并用力线描画场。", "人物"],
    ["麦克斯韦", "James Clerk Maxwell", "苏格兰物理学家，把电和磁的规律联立起来，发现方程允许以光速传播的波。", "人物"],
    ["赫兹", "Heinrich Hertz", "德国实验家，在实验室产生并探测电磁波。频率单位 Hz 以他命名。", "人物"],
    ["基尔霍夫", "Gustav Kirchhoff", "德国物理学家，把物质发出的亮线与它吸收的暗线联系起来，还研究热辐射。", "人物"],
    ["夫琅禾费", "Joseph von Fraunhofer", "德国光学家，系统标记太阳光谱中的暗线，让不同光谱可以精确对照。", "人物"],
    ["多普勒", "Christian Doppler", "奥地利物理学家，提出波源与接收者的相对运动会改变收到的频率。", "人物"],
    ["普朗克", "Max Planck", "德国物理学家，研究热辐射时引入与频率成正比的能量单元，比例常数记作 h。", "人物"],
    ["爱因斯坦", "Albert Einstein", "物理学家，研究光的量子性质和布朗运动，并用相对论重新说明时间、空间和引力。", "人物"],
    ["闵可夫斯基", "Hermann Minkowski", "数学家，把时间和三个空间方向合在同一幅四维几何图景里。", "人物"],
    ["黎曼", "Bernhard Riemann", "德国数学家，研究怎样在空间内部定义距离和曲率，后来成为描述引力的数学工具。", "人物"],
    ["诺特", "Emmy Noether", "数学家，证明作用量的连续对称性与守恒律之间有普遍联系。", "人物"],
    ["希尔伯特", "David Hilbert", "德国数学家，研究几何基础和引力方程，与诺特在哥廷根的工作有密切联系。", "人物"],
    ["拉格朗日", "Joseph-Louis Lagrange", "数学家，用能量和描述位置的变量组织力学，使复杂约束更容易处理。", "人物"],
    ["哈密顿", "William Rowan Hamilton", "爱尔兰数学家，发展了用位置和动量追踪运动的力学方法。", "人物"],
    ["达朗贝尔", "Jean le Rond d’Alembert", "法国数学家，研究弦如何振动，把波形分成向两侧传播的部分。", "人物"],
    ["史瓦西", "Karl Schwarzschild", "德国天文学家，求出球对称物体外部的引力场解。也译作施瓦西。", "人物"],
    ["爱丁顿", "Arthur Eddington", "英国天体物理学家，研究恒星内部，并参与日食时测量星光偏折。", "人物"],
    ["J. J. 汤姆孙", "J. J. Thomson", "英国物理学家，用阴极射线测量电子的电荷与质量之比。与同姓的开尔文勋爵是两位不同的科学家。", "人物"],
    ["阿斯顿", "Francis Aston", "英国物理学家，用质谱仪把同种元素中质量不同的原子分开。", "人物"],
    ["伦琴", "Wilhelm Röntgen", "德国物理学家，研究放电管时发现可穿过不透明材料的 X 射线。", "人物"],
    ["贝克勒尔", "Henri Becquerel", "法国物理学家，发现铀盐即使未受日晒也能使包好的底片变黑。", "人物"],
    ["居里夫人", "Marie Curie", "物理学家和化学家，系统测量放射性，与皮埃尔·居里等发现钋和镭。", "人物"],
    ["卢瑟福", "Ernest Rutherford", "物理学家，从少数大角度散射事件推断原子的正电荷集中在很小的核内。", "人物"],
    ["盖革", "Hans Geiger", "实验物理学家，与马斯登一起测量穿过薄金属箔的粒子往哪些方向偏转。", "人物"],
    ["马斯登", "Ernest Marsden", "参与薄箔散射实验的物理学家，在卢瑟福指导下寻找几乎折返的粒子。", "人物"],
    ["密立根", "Robert Millikan", "美国物理学家，用油滴测基本电荷，也精确检验了光电效应的频率关系。", "人物"],
    ["戴维孙", "Clinton Davisson", "美国物理学家，与革末观察到电子在镍晶体上的衍射。", "人物"],
    ["革末", "Lester Germer", "美国实验物理学家，与戴维孙测量不同角度上的散射电子，检验电子的波动性。", "人物"],
    ["德布罗意", "Louis de Broglie", "法国物理学家，提出电子等物质粒子也有波长，动量越大波长越短。", "人物"],
    ["玻尔", "Niels Bohr", "丹麦物理学家，用特定能级解释氢的谱线，后来与爱因斯坦争论量子测量的意义。", "人物"],
    ["海森堡", "Werner Heisenberg", "德国物理学家，发展矩阵力学，提出位置和动量的不确定性关系。", "人物"],
    ["薛定谔", "Erwin Schrödinger", "奥地利物理学家，提出描述波函数演化的方程，用猫的思想实验追问测量的意义。", "人物"],
    ["玻恩", "Max Born", "物理学家，给波函数以概率解释，把计算结果与多次实验的统计联系起来。", "人物"],
    ["泡利", "Wolfgang Pauli", "理论物理学家，提出不相容原理，又为解释衰变中缺少的能量提出中微子假说。", "人物"],
    ["狄拉克", "Paul Dirac", "英国物理学家，把量子理论和狭义相对论结合起来描述电子，预言反电子。", "人物"],
    ["安德森", "Carl Anderson", "美国物理学家，在宇宙射线的云室照片里辨认出正电子。", "人物"],
    ["斯特恩", "Otto Stern", "物理学家，与盖拉赫让银原子束穿过不均匀磁场，观察到分开的两束。", "人物"],
    ["盖拉赫", "Walther Gerlach", "德国实验物理学家，与斯特恩一起用银原子检验磁矩分量能取哪些值。", "人物"],
    ["费曼", "Richard Feynman", "美国物理学家，用不同路径的概率幅研究量子运动，也用图组织粒子相互作用的计算。", "人物"],
    ["施温格", "Julian Schwinger", "美国物理学家，发展量子电动力学，算出了电子磁性的一项微小修正。", "人物"],
    ["朝永振一郎", "Sin-Itiro Tomonaga", "日本物理学家，发展与相对论相容的量子电动力学计算方法。", "人物"],
    ["费米", "Enrico Fermi", "物理学家，建立描述一类粒子如何占据能级的统计规律，也研究了贝塔衰变。", "人物"],
    ["玻色", "Satyendra Nath Bose", "印度物理学家，研究如何给无法逐个区分的光子计数，玻色子由此得名。", "人物"],
    ["盖尔曼", "Murray Gell-Mann", "美国物理学家，用对称性整理强子，提出夸克模型。", "人物"],
    ["茨威格", "George Zweig", "物理学家，独立提出用更基本的成分解释强子分类。", "人物"],
    ["贝尔", "John Stewart Bell", "北爱尔兰物理学家，把关于局域性的争论化成一条能用实验统计检验的不等式。", "人物"],
    ["乔丝琳·贝尔", "Jocelyn Bell Burnell", "射电天文学家，在长卷记录纸上发现反复出现的脉冲信号，参与发现首批脉冲星。", "人物"],
    ["波多尔斯基", "Boris Podolsky", "与爱因斯坦和罗森共同提出 EPR 问题，追问量子态是否给出了完整描述。", "人物"],
    ["罗森", "Nathan Rosen", "参与提出 EPR 问题，也与爱因斯坦研究连接两片时空的几何解。", "人物"],
    ["玻姆", "David Bohm", "物理学家，提出用一对粒子的自旋来讨论 EPR 问题，发展了量子理论的另一种解释。", "人物"],
    ["克劳泽", "John Clauser", "物理学家，参与提出适合实验检验的 CHSH 不等式，并用光子检验它。", "人物"],
    ["亨森", "Bas Hensen", "参与代尔夫特贝尔实验的研究者，团队用相距约 1.3 千米的电子自旋检验局域模型。", "人物"],
    ["维格纳", "Eugene Wigner", "理论物理学家，用实验室外的观察者与里面的朋友追问量子测量如何描述。", "人物"],
    ["勒维特", "Henrietta Swan Leavitt", "天文学家，在麦哲伦云的变星中发现，变化节拍越慢的造父变星通常越亮。", "人物"],
    ["哈勃", "Edwin Hubble", "美国天文学家，用造父变星测定星系距离，又整理出星系距离和退行速度的关系。", "人物"],
    ["勒梅特", "Georges Lemaître", "比利时物理学家，从广义相对论得到膨胀宇宙模型，并把它与星系退行联系起来。", "人物"],
    ["弗里德曼", "Alexander Friedmann", "数学家，发现爱因斯坦的引力方程容许随时间膨胀或收缩的宇宙。", "人物"],
    ["沙普利", "Harlow Shapley", "天文学家，用球状星团研究银河系大小，参与星云究竟有多远的争论。", "人物"],
    ["柯蒂斯", "Heber Curtis", "天文学家，主张一些旋涡状星云是银河系以外的独立星系。", "人物"],
    ["佩恩", "Cecilia Payne-Gaposchkin", "天体物理学家，从恒星大气的温度与谱线推断，恒星主要由氢和氦组成。", "人物"],
    ["萨哈", "Meghnad Saha", "印度物理学家，研究温度如何改变气体中的电离比例，帮助读懂恒星的光谱。", "人物"],
    ["巴耳末", "Johann Balmer", "瑞士数学教师，从氢光谱可见部分的几条线找出波长规律。", "人物"],
    ["钱德拉塞卡", "Subrahmanyan Chandrasekhar", "天体物理学家，计算出白矮星依靠电子简并压可以支撑的质量有上限。", "人物"],
    ["鲁宾", "Vera Rubin", "天文学家，与福特等测量星系外围的转速，揭示了可见物质难以解释的引力。", "人物"],
    ["福特", "Kent Ford", "天文学家，改进微弱光谱的观测技术，与鲁宾等测量星系的旋转。", "人物"],
    ["赫斯", "Victor Hess", "物理学家，把仪器带上气球，发现高空电离增强，指向来自太空的辐射。", "人物"],
    ["赫尔斯", "Russell Hulse", "射电天文学家，与泰勒发现一颗在双星系统中运行的脉冲星。", "人物"],
    ["泰勒", "Joseph Taylor", "天体物理学家，参与发现双星脉冲星，通过长期计时检验引力辐射预言。", "人物"],
    ["彭齐亚斯", "Arno Penzias", "射电天文学家，与罗伯特·威尔逊一起追查天线杂音，发现宇宙微波背景。", "人物"],
    ["罗伯特·威尔逊", "Robert W. Wilson", "在贝尔实验室研究射电信号，与彭齐亚斯一起发现从天空各方向到来的微波背景。", "人物"],
    ["查尔斯·威尔逊", "Charles T. R. Wilson", "苏格兰物理学家，发明云室，让带电粒子经过时留下肉眼可见的雾滴轨迹。", "人物"],
    ["肯尼斯·威尔逊", "Kenneth G. Wilson", "理论物理学家，研究改变观察尺度时模型怎样变化，用重整化解释相变附近的共同规律。", "人物"],
    ["迪克", "Robert Dicke", "普林斯顿物理学家，带领团队研究早期宇宙可能留下的热辐射。", "人物"],
    ["皮布尔斯", "James Peebles", "宇宙学家，研究热早期宇宙和星系结构的形成，参与解释微波背景。", "人物"],
    ["里斯", "Adam Riess", "天文学家，参与用远方超新星的亮度和红移发现宇宙加速膨胀。", "人物"],
    ["珀尔马特", "Saul Perlmutter", "物理学家，带领团队寻找遥远超新星，检验宇宙膨胀速度怎样变化。", "人物"],
    ["戴维斯", "Raymond Davis Jr.", "用地下的大罐含氯液体探测太阳中微子，发现计数远少于预期。", "人物"],
    ["巴考尔", "John Bahcall", "天体物理学家，计算太阳内部反应应当向地球送来多少中微子。", "人物"],
    ["麦克唐纳", "Arthur McDonald", "物理学家，领导萨德伯里中微子观测团队，检验太阳中微子是否改变了种类。", "人物"],
    ["科万", "Clyde Cowan", "物理学家，与莱因斯利用反应堆附近成对出现的信号探测反中微子。", "人物"],
    ["莱因斯", "Frederick Reines", "物理学家，与科万合作，利用两次相继出现的闪光辨认反中微子。", "人物"],
    ["李政道", "Tsung-Dao Lee", "与杨振宁一起指出弱相互作用是否左右对称需要实验检验。", "人物"],
    ["杨振宁", "Chen-Ning Yang", "理论物理学家，研究基本相互作用的对称性，与李政道提出检验弱作用中的宇称守恒。", "人物"],
    ["吴健雄", "Chien-Shiung Wu", "实验物理学家，与合作者测量钴原子核衰变时电子偏爱的方向，证实弱作用不总是左右对称。", "人物"],
    ["希格斯", "Peter Higgs", "物理学家，参与提出基本粒子获得质量的机制，并预言相关的粒子。", "人物"],
    ["布劳特", "Robert Brout", "与恩格勒共同研究对称性破缺如何使传递相互作用的粒子获得质量。", "人物"],
    ["恩格勒", "François Englert", "与布劳特共同提出一种用场的对称性破缺解释粒子质量的机制。", "人物"],
    ["格拉肖", "Sheldon Glashow", "参与建立电弱理论，与霍华德·乔治提出 SU(5) 大统一模型。", "人物"],
    ["乔治", "Howard Georgi", "理论物理学家，与格拉肖研究能否把强、弱和电磁作用纳入同一理论。", "人物"],
    ["温伯格", "Steven Weinberg", "理论物理学家，参与建立电弱统一理论，也研究宇宙学常数问题。", "人物"],
    ["佩切伊", "Roberto Peccei", "与奎因一起提出一种新对称性，试图解释强作用中某类不对称为何极小。", "人物"],
    ["奎因", "Helen Quinn", "理论物理学家，与佩切伊提出的机制引出了轴子这一可寻找的粒子。", "人物"],
    ["维切克", "Frank Wilczek", "理论物理学家，独立预言了轴子，研究夸克在极短距离上的相互作用。", "人物"],
    ["霍金", "Stephen Hawking", "理论物理学家，研究黑洞附近的量子场，预言黑洞会发出近似热辐射。", "人物"],
    ["彭罗斯", "Roger Penrose", "数学物理学家，用光的传播和因果关系研究引力坍缩何时导致奇点。", "人物"],
    ["贝肯斯坦", "Jacob Bekenstein", "理论物理学家，提出黑洞有熵，并把熵的大小与视界面积联系起来。", "人物"],
    ["萨斯坎德", "Leonard Susskind", "理论物理学家，研究黑洞信息问题和用边界描述空间内部的全息原理。", "人物"],
    ["惠勒", "John Wheeler", "美国物理学家，研究黑洞与量子引力，提出延迟选择思想实验。", "人物"],
    ["德威特", "Bryce DeWitt", "与惠勒等研究如何把整个空间的几何写成量子态，引出宇宙的时间难题。", "人物"],
    ["佩奇", "Don Page", "理论物理学家，研究黑洞蒸发时信息怎样体现在辐射中，也研究用量子关联定义时间。", "人物"],
    ["伍特斯", "William Wootters", "量子信息学家，与佩奇研究怎样用系统内部的一只钟描述其余部分的变化。", "人物"],
    ["马尔达塞纳", "Juan Maldacena", "理论物理学家，提出一类有引力的时空可能与边界上的量子理论等价。", "人物"],
    ["范拉姆斯东克", "Mark Van Raamsdonk", "理论物理学家，用全息模型研究两片空间的连接如何与量子纠缠有关。", "人物"],
    ["昂鲁", "William Unruh", "理论物理学家，预言匀加速的探测器在真空中会有类似置于热环境的响应。", "人物"],
    ["卡鲁扎", "Theodor Kaluza", "物理学家，尝试增加一个空间维度，把电磁和引力写进同一套几何方程。", "人物"],
    ["克莱因", "Oskar Klein", "理论物理学家，研究卷成微小圆圈的额外维度如何与量子条件相联系。", "人物"],
    ["罗韦利", "Carlo Rovelli", "物理学家，参与发展圈量子引力，并研究怎样用物理量之间的关系描述时间。", "人物"],
    ["康涅", "Alain Connes", "数学家，与罗韦利研究能否从系统的统计状态确定时间流动。", "人物"],
    ["卡西米尔", "Hendrik Casimir", "荷兰物理学家，预言真空中两块平行理想导体板之间会有吸引力。", "人物"],
    ["兰姆", "Willis Lamb", "物理学家，与雷瑟福测出氢原子两种原本被认为等能的状态之间的差别。", "人物"],
    ["雷瑟福", "Robert Retherford", "物理学家，与兰姆合作，用微波测氢原子的能级差。请留意他和研究原子核的 Rutherford 姓氏不同。", "人物"],
    ["庞德", "Robert Pound", "物理学家，与雷布卡在塔楼中用伽马射线测量引力造成的频率变化。", "人物"],
    ["雷布卡", "Glen Rebka", "与庞德用极小的运动造成频率补偿，测出了光在不同高度的引力频移。", "人物"],
    ["昂内斯", "Heike Kamerlingh Onnes", "荷兰低温物理学家，液化氦，并在冷却汞时发现超导现象。", "人物"],
    ["迈斯纳", "Walther Meissner", "物理学家，与奥克森费尔德发现某些材料进入超导态时会把内部磁场排出去。", "人物"],
    ["奥克森费尔德", "Robert Ochsenfeld", "与迈斯纳合作，测量超导转变前后样品附近的磁场。", "人物"],
    ["冯·克利青", "Klaus von Klitzing", "德国物理学家，发现低温强磁场中霍尔电阻会停在一系列精确的平台上。", "人物"],
    ["伊辛", "Ernst Ising", "物理学家，研究一列只许朝两个方向的磁针，检验邻居的影响能否带来整体磁性。", "人物"],
    ["昂萨格", "Lars Onsager", "理论科学家，求出二维方格伊辛模型在零外磁场下的精确解。", "人物"],
    ["图灵", "Alan Turing", "英国数学家，研究计算的极限，也提出化学反应和扩散能产生斑纹。", "人物"],
    ["哥德尔", "Kurt Gödel", "逻辑学家，证明足够强且满足一定条件的形式算术体系存在自身无法判定的命题。", "人物"],
    ["格罗弗", "Lov Grover", "计算机科学家，提出通过反复增强目标答案的概率幅来加快搜索的量子算法。", "人物"],
    ["朗道尔", "Rolf Landauer", "物理学家，研究擦除信息的热力学代价。也常译作兰道尔。", "人物"],
    ["贝内特", "Charles Bennett", "研究可逆计算和量子信息，说明如何保留结果并撤销计算中的临时步骤。", "人物"],
    ["西拉德", "Leo Szilard", "物理学家，用只有一个分子的热机研究知道分子位置能帮助做多少功。", "人物"],
    ["霍普菲尔德", "John Hopfield", "物理学家，用相互影响的简单单元研究网络怎样从残缺线索恢复记忆。", "人物"],
    ["康威", "John Conway", "数学家，设计生命游戏，让格子按邻居状态更新，产生能移动的图案。", "人物"],
    ["利贝特", "Benjamin Libet", "生理学家，比较自述行动意愿、脑电变化和肌肉活动的时间。", "人物"],
    ["柏格森", "Henri Bergson", "法国哲学家，讨论钟表测得的时间与人在记忆中体验到的连续时间。", "人物"],
    ["霍尔丹", "J. B. S. Haldane", "生物学家，用面积与体积的增长差别解释不同体型的动物面临的物理限制。", "人物"],
    ["姆潘巴", "Erasto Mpemba", "坦桑尼亚学生，观察到热的冰淇淋混合物有时先冻结，与奥斯本合作研究这一问题。", "人物"],
    ["奥斯本", "Denis Osborne", "物理学家，与姆潘巴共同研究不同初温的水在什么条件下会先冻结。", "人物"],
    ["博基永", "E. Bocquillon", "实验研究者，用两路独立发射的单电子研究到达时间和量子干涉之间的关系。", "人物"],
    ["科伊曼", "J. D. G. Kooijman", "自行车动力学研究者，参与设计一辆削弱常见稳定机制后仍能自行保持平衡的自行车。", "人物"],
    ["施密特", "Brian Schmidt", "天文学家，领导高红移超新星团队，和里斯等一起研究宇宙膨胀的变化。", "人物"],
    ["康普顿", "Arthur Compton", "物理学家，发现 X 射线经电子散射后波长会改变，支持光子也携带动量。", "人物"],
    ["索末菲", "Arnold Sommerfeld", "物理学家，把相对论修正引入早期原子模型，研究谱线为什么会细分。", "人物"],
    ["穆斯堡尔", "Rudolf Mössbauer", "物理学家，发现晶体中的原子核能几乎不损失反冲能量地发射和吸收伽马射线。", "人物"],
    ["泰特", "Peter Guthrie Tait", "苏格兰数学物理学家，研究烟圈和纽结，试图给涡旋原子分类。", "人物"],
    ["邦迪", "Hermann Bondi", "宇宙学家，与戈尔德等提出稳恒态宇宙模型，要求大尺度宇宙在不同时代看起来相似。", "人物"],
    ["戈尔德", "Thomas Gold", "天文学家，参与提出稳恒态宇宙学说，也研究了脉冲星的自转。", "人物"],
    ["霍伊尔", "Fred Hoyle", "天文学家，发展稳恒态宇宙模型，也研究恒星怎样制造重元素。", "人物"],
    ["索恩", "Kip Thorne", "理论物理学家，研究黑洞、引力波，与霍金一起参与有关黑洞信息的赌约。", "人物"],
    ["普雷斯基尔", "John Preskill", "物理学家，研究量子信息，曾与霍金和索恩打赌，主张黑洞不会彻底抹掉信息。", "人物"],
    ["贝吕", "Antoine Bérut", "实验物理学家，与同事用微粒在两个位置之间的运动研究擦除一比特信息要放出多少热。", "人物"],
    ["哈恩", "Erwin Hahn", "物理学家，发现分散开的自旋信号可以借助脉冲重新聚集成回波。", "人物"],
    ["劳埃德", "Seth Lloyd", "物理学家，用量子力学和热力学估算给定能量和体积能支持多快的计算。", "人物"],
    ["马戈勒斯", "Norman Margolus", "研究物理系统的计算能力，与列维京求出量子状态变为可完全区分状态所需时间的下限。", "人物"],
    ["列维京", "Lev Levitin", "与马戈勒斯一起把量子系统高于基态的平均能量和变化速度的极限联系起来。", "人物"],
    ["埃伦费斯特", "Paul Ehrenfest", "物理学家，研究如果空间维数改变，熟悉的轨道和物理定律会发生什么变化。", "人物"],
    ["朗道", "Lev Landau", "理论物理学家，研究相变、量子液体和磁场中的电子运动。", "人物"],
    ["卡丹诺夫", "Leo Kadanoff", "物理学家，研究把一片微小磁针合成一个大单元后，怎样描述相变附近的行为。", "人物"],
    ["雅克", "Vincent Jacques", "物理学家，与合作者利用单光子检验惠勒的延迟选择思想实验。", "人物"],
    ["皮尔", "Philip Pearle", "物理学家，提出选择性漏掉部分事件可能让局域模型产生貌似违反贝尔不等式的统计结果。", "人物"],
    ["卢卡斯", "John Lucas", "哲学家，用哥德尔定理质疑人的数学推理能否完全等同于一台形式机器。", "人物"],
    ["宾宁", "Gerd Binnig", "与罗雷尔发明扫描隧道显微镜，用微小电流探查表面原子尺度的起伏。", "人物"],
    ["罗雷尔", "Heinrich Rohrer", "与宾宁合作，把对距离极敏感的隧穿电流变成研究表面的测量工具。", "人物"],
    ["海林斯", "Ronald Hellings", "与唐斯研究引力波背景会怎样同时影响天球上不同方向的脉冲星计时。", "人物"],
    ["唐斯", "George Downs", "与海林斯提出用不同脉冲星计时偏差的相关性寻找引力波背景。", "人物"],
    ["斯里弗", "Vesto Slipher", "美国天文学家，测量许多螺旋星云的谱线位移，后来人们把这些数据和距离联系起来。", "人物"],
    ["皮克林", "Edward Pickering", "哈佛天文台台长，组织对大批恒星照片和光谱的测量，勒维特参与了这项工作。", "人物"],
    ["里德伯", "Johannes Rydberg", "瑞典物理学家，归纳原子谱线之间的数学关系，相关常数以他命名。", "人物"],
    ["霍尔", "Edwin Hall", "物理学家，发现通电薄片放进磁场后，侧边之间能出现电压。", "人物"],
    ["央斯基", "Karl Jansky", "无线电工程师，追查跨洋通信的杂音时发现一种随星空一起移动的射电信号。也译作扬斯基。", "人物"],
    ["兹威基", "Fritz Zwicky", "天文学家，从星系团内星系的速度推算出仅靠发光物质很难维系星系团。", "人物"],
    ["萨哈罗夫", "Andrei Sakharov", "理论物理学家，提出早期宇宙从物质与反物质相等发展到不相等所需的一组条件。", "人物"],
    ["卡茨", "Mark Kac", "数学家，用一圈改变颜色的珠子研究简单运动规律怎样产生宏观上的不可逆现象。", "人物"],
    ["伯里奇", "Henry Burridge", "研究传热和流体运动，与林登比较不同初温的水冷却到零摄氏度需要多久。", "人物"],
    ["林登", "Paul Linden", "流体力学家，与伯里奇重新检验热水和冷水的冷却时间，强调测温条件和终点定义。", "人物"],
    ["拉莫罗", "Steve Lamoreaux", "实验物理学家，利用扭秤测量球面与平面之间的卡西米尔力。", "人物"],
    ["芒迪", "Jeremy Munday", "物理学家，与同事测量不同材料隔着液体时的排斥性卡西米尔力。", "人物"],
    ["卡帕索", "Federico Capasso", "物理学家，参与研究如何借助材料及液体选择改变卡西米尔力的方向。", "人物"],
    ["帕尔塞吉安", "V. Adrian Parsegian", "物理学家，研究介质中的分子间作用和涨落引起的力。", "人物"],
    ["克劳斯", "Lawrence Krauss", "宇宙学家，与特纳讨论暗能量会怎样改变人们根据空间几何推断宇宙命运的做法。", "人物"],
    ["特纳", "Michael Turner", "宇宙学家，研究暗能量与宇宙膨胀，以及它们同空间曲率的关系。", "人物"],
    ["亚当斯", "Fred Adams", "天体物理学家，研究改变引力等常数后，恒星在什么条件下仍可存在。", "人物"],
    ["莫雷瓦", "Ekaterina Moreva", "实验物理学家，参与用纠缠光子的偏振模拟系统内部的时钟。", "人物"],
    ["姆洛迪诺", "Leonard Mlodinow", "物理学家，与布伦研究物理记录怎样形成，以及记忆方向与热力学的关系。", "人物"],
    ["布伦", "Todd Brun", "研究量子信息和记忆装置应满足什么条件，讨论为什么我们通常记录过去。", "人物"],
    ["绍斯塔克", "Jack Szostak", "研究生命起源的科学家，与同事研究简单脂肪酸膜如何增长和分裂。", "人物"],
    ["朱（原始细胞实验）", "Ting F. Zhu", "与绍斯塔克研究脂肪酸囊泡，探讨没有复杂细胞机器时膜的生长能否与分裂联系起来。", "人物"],
    ["邦贝利", "Luca Bombelli", "理论物理学家，与同事提出用离散事件及其因果关系来刻画时空的因果集方案。", "人物"],
    ["伊米尔齐", "Giorgio Immirzi", "理论物理学家，圈量子引力面积谱中有一个影响整体刻度的参数以他命名。", "人物"],
    ["奥尔登堡", "Henry Oldenburg", "英国皇家学会早期秘书，通过通信和出版物使牛顿等人的实验与质疑得以传播。", "人物"],
    ["皮尔逊", "Karl Pearson", "统计学家，以他命名的相关系数用于衡量两组数据一起沿直线变化的程度。", "人物"],
    ["约翰·皮尔逊", "John E. Pearson", "研究反应与扩散形成的图案，展示了格雷–斯科特模型中斑点分裂等多种行为。", "人物"],
    ["物理量", "physical quantity", "能用数和单位等描述的性质。如一段绳子的长度，可写成 1 米或 100 厘米。", "术语"],
    ["单位", "measurement unit", "约好用来比较的标准大小。同一段距离用米或厘米来报，数字不同，距离不变。", "术语"],
    ["量纲分析", "dimensional analysis", "暂时去掉数字，只查长度、时间等怎么相乘相除。等号两边量纲不同一定有问题，相同仍可能差一个系数。", "术语"],
    ["基本量", "base quantity", "选来描述其他量的一组独立物理量。国际单位制选了长度、质量、时间、电流、热力学温度、物质的量和发光强度。", "术语"],
    ["速度", "velocity", "位置每单位时间怎样改变，有方向。绕圈回到原处，全程平均速度为零，平均速率却可以很大。", "术语"],
    ["质量", "mass", "用来衡量物体改变运动状态有多难。用相同的力推，质量大的车加速更慢。", "术语"],
    ["重量", "weight", "这里指物体受到的重力。在同一地点，质量乘当地的重力加速度就是重量，通常用牛顿表示。", "术语"],
    ["能量", "energy", "能在运动、发热等过程中转移和转化的量。给电池充电和举起重物都能储存能量。", "术语"],
    ["热量", "heat", "由于温度差而转移的能量。热茶放凉，能量由茶传给周围，这一过程传出的量可以用焦耳计。", "术语"],
    ["力矩", "torque", "力使物体绕轴转动的效果。门把手离转轴越远，同样垂直推门越容易。它的量纲与能量相同，含义不同。", "术语"],
    ["力", "force", "物体之间的相互作用。合力决定动量改变得多快，单位是牛顿。", "术语"],
    ["温度", "temperature", "决定两个物体接触时热自发传递方向的量。在通常情况下，热从高温处流向低温处。", "术语"],
    ["时间", "time", "可用钟比较两个事件之间经历了多久。不同运动路径上的钟可能记录不同的时长。", "术语"],
    ["长度", "length", "用尺比较两点隔多远。米和光年大小不同，量纲相同。", "术语"],
    ["面积", "area", "一个面有多大。用边长一米的方块铺满它，数一数需要多少块。", "术语"],
    ["电压", "voltage", "两点之间每单位电荷对应的电势能差。电池标出的伏数就描述这种差别。", "术语"],
    ["电阻", "electrical resistance", "描述通过材料的电流受到多少阻碍。在给定条件下用两端电压除以电流求得。", "术语"],
    ["磁感应强度", "magnetic flux density", "用 B 表示磁场在某点的大小和方向，能据此计算运动电荷受到的磁力。", "术语"],
    ["热容", "heat capacity", "给物体升高一度所需要传入的热量，须说明加热条件。同温下整壶水通常比一杯水热容大。", "术语"],
    ["扩散系数", "diffusion coefficient", "描述随机移动把一群粒子摊开得多快。普通一维扩散中，位移平方的平均值等于这个系数乘时间再乘二。", "术语"],
    ["引力常数", "gravitational constant · G", "把两个质量和它们的间距换成引力大小的比例常数。它和地面附近的重力加速度 g 是两回事。", "术语"],
    ["玻尔兹曼常数", "Boltzmann constant · kB", "把温度换成微观能量尺度的常数。室温下 kB 乘绝对温度约为 4×10⁻²¹ 焦耳。", "术语"],
    ["电子", "electron", "带负电荷的基本粒子。金属里能移动的电子参与导电，原子里的电子状态影响原子吸收哪些颜色的光。", "术语"],
    ["原子", "atom", "保有一种元素身份的基本单元。中心是带正电的核，周围是电子，元素种类取决于核内质子数。", "术语"],
    ["分子", "molecule", "若干原子结合在一起形成的微小整体。如一个水分子由两个氢原子和一个氧原子组成。", "术语"],
    ["量子", "quantum", "某种物理量在特定过程中以一份一份的方式交换，每一份可称为量子。光子是电磁场的量子。", "术语"],
    ["磁矩分量", "magnetic moment component", "把磁矩想成带方向的箭头，它在装置指定轴上的投影就是这一方向的分量。量子测量允许的值可能只有几档。", "术语"],
    ["哈密顿量", "Hamiltonian", "组织系统能量并决定它如何随时间演化的数学量。量子力学中可由它求出允许的能级。", "术语"],
    ["配分函数", "partition function", "给各种微观状态按温度和能量分配权重再求和。某个状态的权重除以总和，就得到它在热平衡中的概率。", "术语"],
    ["卷积", "convolution", "把一个形状滑过另一个，逐个位置把重叠部分相乘再相加。模糊一张照片就可以这样算。", "术语"],
    ["偏导数", "partial derivative", "一个量同时依赖好几个变量时，先固定其他变量，只看其中一个改变带来的变化。符号 ∂ 常用于此。", "术语"],
    ["二阶导数", "second derivative", "斜率本身变化得多快。直坡再陡，斜率不变，二阶导数也为零。", "术语"],
    ["正弦", "sine · sin", "在单位圆上从向右的半径开始转，端点的竖直坐标就是角度的正弦，常用来描画周期起伏。", "术语"],
    ["余弦", "cosine · cos", "在单位圆上从向右的半径开始转，端点的水平坐标就是余弦。", "术语"],
    ["矢量", "vector", "既有大小又有方向的量，也叫向量。两股一样大的力方向相反时，相加得到零。", "术语"],
    ["标量", "scalar", "只要一个数值和相应单位就能给出，不需要方向。例如温度。", "术语"],
    ["张量", "tensor", "描述多个方向之间关系的量。例如沿不同方向切开一块受力的材料，切面上受到的力也不同，应力张量能一起描述这些关系。", "术语"],
    ["纯量子态", "pure quantum state", "可用一个态向量来描述的量子态。确定它以后，测量结果依然可能有随机性。", "术语"],
    ["希格斯机制", "Higgs mechanism", "一些粒子与真空中不为零的希格斯场相互作用，因而表现出质量。质子的大部分质量另有来源。", "术语"],
    ["共振", "resonance", "周期性推动恰好跟上系统自身的节拍，一次次小推也能积累出很大的振动。", "术语"],
    ["共动距离", "comoving distance", "量宇宙中的距离时，把整体膨胀的比例除掉。随宇宙一起膨胀、没有额外运动的两点，这种距离不变。", "术语"],
    ["标准烛光", "standard candle", "能估算本身发光功率的天体。把它和地球上收到的亮度比较，可以推断距离。", "术语"],
    ["中微子振荡", "neutrino oscillation", "中微子传播一段距离后，测到它属于哪一种的概率会发生周期性变化。", "术语"],
    ["兰姆位移", "Lamb shift", "氢原子某些在简单理论里能量相同的状态，实测却略有差别。这个小差值能检验量子电动力学。", "术语"],
    ["量子霍尔效应", "quantum Hall effect", "在低温、强磁场等条件下，二维电子系统的横向电阻会出现一系列精确平台，能用来建立电阻标准。", "术语"],
    ["超导体", "superconductor", "在一定条件下电阻消失，并呈现特殊磁响应的材料。温度、电流或磁场超过一定范围会破坏超导态。", "术语"],
    ["宇宙微波背景", "cosmic microwave background · CMB", "早期宇宙变得透明后一直传播到今天的光，宇宙膨胀把它的波长拉到了微波范围。", "术语"],
    ["引力红移", "gravitational redshift", "在静态引力场中，低处发出的光到达高处时，高处静止的观察者量到的频率会变低。", "术语"],
    ["波粒二象性", "wave–particle duality", "同一实验能逐个记录局部的落点，又能在许多落点中看到干涉。只用小球或水波中的任何一个图景都不够。", "术语"],
    ["啁啾", "chirp", "频率随时间改变的信号。双星相互靠近时绕得越来越快，引力波的音调也会升高。", "术语"],
    ["韦伯空间望远镜", "James Webb Space Telescope · JWST", "主要接收红外光的空间望远镜，能看到因宇宙膨胀而被拉到红外波段的遥远星光。", "术语"],
    ["LIGO", "Laser Interferometer Gravitational-Wave Observatory", "激光干涉引力波天文台。比较两条长臂中光走过的路程差，寻找引力波造成的微小相对伸缩。", "术语"],
    ["CHSH", "Clauser–Horne–Shimony–Holt inequality", "一种贝尔不等式，名称取自四位作者姓氏首字母。把四组测量的相关程度组合起来，检验局域模型。", "术语"],
    ["EPR", "Einstein–Podolsky–Rosen", "爱因斯坦、波多尔斯基和罗森三人的姓氏首字母。他们追问量子力学是否完整描述了物理实在。", "术语"],
    ["CERN", "European Organization for Nuclear Research", "欧洲核子研究中心。实验者在那里让粒子高速碰撞，从散射和衰变产物研究物质结构。", "术语"],
    ["GPS", "Global Positioning System", "全球定位系统。接收多颗卫星发来的时间信号，用传播时间估计距离，同时校正接收机自己的钟差。", "术语"],
    ["SNO", "Sudbury Neutrino Observatory", "萨德伯里中微子观测站，加拿大地下的重水探测器，可以比较电子中微子和三种活跃中微子的总通量。", "术语"],
    ["JUNO", "Jiangmen Underground Neutrino Observatory", "江门中微子实验。在地下用液体闪烁体接收核电站等来源的中微子信号，研究中微子的质量顺序。", "术语"],
    ["KATRIN", "Karlsruhe Tritium Neutrino Experiment", "卡尔斯鲁厄氚中微子实验。测量氚衰变时能量最高的那部分电子，限制中微子质量。", "术语"],
    ["COBE", "Cosmic Background Explorer", "宇宙背景探测者卫星，用来测量天空微波的光谱和不同方向之间细微的温度差。", "术语"],
    ["FIRAS", "Far Infrared Absolute Spectrophotometer", "装在 COBE 卫星上的远红外绝对分光光度计，用已知温度的黑体与天空辐射作比较。", "术语"],
    ["DESI", "Dark Energy Spectroscopic Instrument", "暗能量光谱仪，测量大量天体的红移，借星系分布留下的尺度研究宇宙膨胀史。", "术语"],
    ["ATLAS", "A Toroidal LHC Apparatus", "大型强子对撞机上的一台通用探测器，像多层相机一样记录碰撞产物。", "术语"],
    ["CMS", "Compact Muon Solenoid", "紧凑缪子线圈探测器。与 ATLAS 分处不同碰撞点，能独立检验同一种新粒子的信号。", "术语"],
    ["LEP", "Large Electron–Positron Collider", "欧洲核子研究中心曾运行的大型正负电子对撞机，适合精密检验电弱理论。", "术语"],
    ["SLAC", "Stanford Linear Accelerator Center", "斯坦福直线加速器中心，历史上用高能电子探查质子内部的结构。", "术语"],
    ["ADMX", "Axion Dark Matter eXperiment", "轴子暗物质实验，在强磁场里调节微波腔的共振频率，寻找假想轴子转化成的微弱信号。", "术语"],
    ["NANOGrav", "North American Nanohertz Observatory for Gravitational Waves", "北美纳赫兹引力波观测合作组，把许多毫秒脉冲星当作远处的钟，比较它们的计时偏差。", "术语"],
    ["GRB", "gamma-ray burst", "伽马射线暴。天空某个方向在短时间内突然发出大量高能光子，常简称伽马暴。", "术语"],
    ["PSR", "pulsar", "脉冲星的编目前缀。后面的数字通常给出它在天空中的大致位置。", "术语"],
    ["XOR", "exclusive OR", "异或运算。两位相同输出 0，两位不同输出 1。保留其中一位和结果，就能倒推另一位。", "术语"],
    ["AND", "logical AND", "逻辑与。两个输入都是 1 时才输出 1，输出为 0 时有三种可能的输入。", "术语"],
    ["FLOPS", "floating-point operations per second", "每秒执行的浮点运算次数。衡量计算速度，需要一起说明数字精度和运算如何计数。", "术语"],
    ["引力势", "gravitational potential", "选好零点后，单位质量对应的引力势能。地表附近升高一米，每千克的势能约增加 9.8 焦耳。", "术语"],
    ["转矩", "torque", "也叫力矩，表示力使物体绕轴转动的效果。两股大小相等、方向相反的力也可能让物体旋转。", "术语"],
    ["准直", "collimation", "限制光束或粒子束的方向，让射线尽量平行。用两道相隔一定距离的窄缝，就能挡掉大部分斜着飞的粒子。", "术语"],
    ["投影", "projection", "只看某个方向上有多少。拿手电垂直照向地面，倾斜的直尺留下的影长就是它在地面上的投影长度。", "术语"],
    ["立体角", "solid angle", "从一点看一块面遮住了多大的视野。用它在球面上对应的面积除以半径平方，整个球面是 4π 球面度。", "术语"],
    ["泊松分布", "Poisson distribution", "描述独立、平均发生率稳定的事件在固定时间内可能出现多少次。平均每分钟两次，某一分钟一次也没有仍很正常。", "术语"],
    ["α 粒子", "alpha particle", "由两个质子和两个中子组成的氦原子核，带两个单位正电荷。薄箔散射实验用它探查原子内部。", "术语"],
    ["缪子", "muon", "与电子一样带一个单位负电荷的基本粒子，质量约为电子的 207 倍，且会衰变。也译作 μ 子。", "术语"],
    ["质谱仪", "mass spectrometer", "按离子的质量与电荷之比分开粒子。电荷相同时，轨迹差别就能透露质量差别。", "术语"],
    ["同位素", "isotope", "质子数相同、中子数不同的原子。它们属于同一元素，质量却不同。", "术语"],
    ["事件视界望远镜", "Event Horizon Telescope · EHT", "把相隔遥远的射电望远镜联合起来观测，以分辨黑洞周围发光气体形成的细小结构。", "术语"],
    ["自旋回波", "spin echo", "用脉冲让先前散开的自旋相位重新聚拢，原先减弱的合成信号再次出现。", "术语"],
    ["贝尔实验室", "Bell Labs", "美国研究机构，英文名称中的 Bell 来自电话发明家亚历山大·格拉汉姆·贝尔的姓氏。彭齐亚斯和威尔逊在那里发现了宇宙微波背景。", "术语"],
    ["热力学熵", "thermodynamic entropy", "同样多的热量送进较冷的物体，带来的熵增更大。可逆过程的一小步里，熵变等于传入的热量除以绝对温度。", "术语"],
    ["信息熵", "Shannon entropy", "收到消息之前，平均有多少不确定性。若抛一枚公平硬币，一次结果带来一比特信息。若总是正面，就没有悬念。", "术语"],
    ["角速度", "angular velocity", "方向每秒转过多少角度。秒针每分钟走一圈，角速度大小为每秒 6 度。", "术语"],
    ["光强", "light intensity", "光学实验中常指单位面积上接收到的光功率，比较干涉条纹明暗时可以用它。", "术语"],
    ["米", "metre", "长度的基本单位。光在真空中走一米约需 3.34 纳秒。", "单位", "L", "m"],
    ["千米", "kilometre", "1 千米等于 1000 米，也叫一公里。", "单位", "L", "km"],
    ["厘米", "centimetre", "1 米的百分之一。十个毫米排起来就是一厘米。", "单位", "L", "cm"],
    ["毫米", "millimetre", "1 米的千分之一，常用来量薄片厚度。", "单位", "L", "mm"],
    ["微米", "micrometre", "一毫米的千分之一。头发丝的直径通常有几十微米。", "单位", "L", "μm"],
    ["纳米", "nanometre", "十亿分之一米。可见光的波长是几百纳米。", "单位", "L", "nm"],
    ["皮米", "picometre", "一纳米的千分之一，适合描述原子间距的微小变化。", "单位", "L", "pm"],
    ["飞米", "femtometre", "一米的千万亿分之一，常用来描述原子核的大小。", "单位", "L", "fm"],
    ["天文单位", "astronomical unit", "约 1.496 亿千米，接近日地平均距离。", "单位", "L", "au"],
    ["光秒", "light-second", "光在真空中一秒走过的路程，约三十万千米。", "单位", "L", ""],
    ["千秒差距", "kiloparsec", "一千秒差距，约 3260 光年，常用来量星系内部距离。", "单位", "L", "kpc"],
    ["百万秒差距", "megaparsec", "约 326 万光年。哈勃常数用它标出一段星系间的距离。", "单位", "L", "Mpc"],
    ["平方米", "square metre", "边长一米的正方形的面积。边长加倍，面积变为四倍。", "单位", "L²", "m²"],
    ["立方米", "cubic metre", "棱长一米的立方体的体积，等于一千升。", "单位", "L³", "m³"],
    ["升", "litre", "一升等于一千毫升，约是一千克常温水占的体积。", "单位", "L³", "L"],
    ["毫升", "millilitre", "一立方厘米，也就是一升的千分之一。", "单位", "L³", "mL"],
    ["千克", "kilogram", "质量的基本单位，又叫公斤。同一块物体到月球后质量不变，重量会减小。", "单位", "M", "kg"],
    ["克", "gram", "一千克的千分之一。一毫升水的质量约为一克。", "单位", "M", "g"],
    ["毫克", "milligram", "一克的千分之一。换成千克要除以一百万。", "单位", "M", "mg"],
    ["微克", "microgram", "一克的百万分之一。称微小尘粒时会用到。", "单位", "M", "μg"],
    ["原子质量单位", "unified atomic mass unit", "取自由的、静止且处于基态的碳 12 原子质量的十二分之一，约 1.66×10⁻²⁷ 千克。", "单位", "M", "u"],
    ["太阳质量", "solar mass", "把太阳当作质量标尺，约为 1.99×10³⁰ 千克。", "单位", "M", "M☉"],
    ["秒", "second", "时间的基本单位。今天用铯原子两种状态之间跃迁所对应的频率定义秒。", "单位", "T", "s"],
    ["毫秒", "millisecond", "千分之一秒。周期一毫秒，表示一秒重复一千次。", "单位", "T", "ms"],
    ["微秒", "microsecond", "百万分之一秒。光在真空中约走三百米。", "单位", "T", "μs"],
    ["纳秒", "nanosecond", "十亿分之一秒。光在真空中约走三十厘米。", "单位", "T", "ns"],
    ["赫兹（单位）", "hertz", "每秒重复一次就是 1 Hz。频率越高，每次耗时越短。", "单位", "T⁻¹", "Hz"],
    ["千赫", "kilohertz", "每秒一千次。1 kHz 音调的周期是一毫秒。", "单位", "T⁻¹", "kHz"],
    ["兆赫", "megahertz", "每秒一百万次。100 MHz 的无线电波在真空中波长约三米。", "单位", "T⁻¹", "MHz"],
    ["吉赫", "gigahertz", "每秒十亿次，周期一纳秒。常用来描述微波频率。", "单位", "T⁻¹", "GHz"],
    ["太赫兹", "terahertz", "每秒一万亿次，常用来表示红外和可见光的频率。", "单位", "T⁻¹", "THz"],
    ["米每秒", "metre per second", "以每秒一米匀速前进，一小时走 3.6 千米。", "单位", "L T⁻¹", "m/s"],
    ["千米每秒", "kilometre per second", "每秒走一千米，相当于每小时 3600 千米。", "单位", "L T⁻¹", "km/s"],
    ["米每二次方秒", "metre per second squared", "每过一秒，速度改变多少米每秒。地表自由落体的加速度约为 9.8 m/s²。", "单位", "L T⁻²", "m/s²"],
    ["千克每立方米", "kilogram per cubic metre", "体积一立方米的物质含多少千克质量。水的密度约为 1000 kg/m³。", "单位", "M L⁻³", "kg/m³"],
    ["牛顿（单位）", "newton", "让一千克物体产生一米每二次方秒加速度所需的合力。地面托住约一百克的苹果需要约一牛顿。", "单位", "M L T⁻²", "N"],
    ["焦耳（单位）", "joule", "一牛顿的力沿力的方向移动物体一米，做功一焦耳。把一百克的苹果举高一米，约要做一焦耳的功。", "单位", "M L² T⁻²", "J"],
    ["仄焦", "zeptojoule", "10⁻²¹ 焦耳。讨论室温下清除一个比特的理想耗能时会遇到这个小单位。", "单位", "M L² T⁻²", "zJ"],
    ["瓦特", "watt", "一瓦表示每秒传递一焦耳能量。瓦数告诉你快慢，乘上时间才得到能量。", "单位", "M L² T⁻³", "W"],
    ["帕斯卡（单位）", "pascal", "一牛顿垂直作用力均匀分布在一平方米上，产生一帕的压强。", "单位", "M L⁻¹ T⁻²", "Pa"],
    ["兆帕", "megapascal", "一百万帕，约十个标准大气压。常用来表示材料能承受多大的应力。", "单位", "M L⁻¹ T⁻²", "MPa"],
    ["吉帕", "gigapascal", "十亿帕，常用来表示岩石深处的压强。", "单位", "M L⁻¹ T⁻²", "GPa"],
    ["毫米汞柱", "millimetre of mercury", "用一毫米高的水银柱产生的压强作标尺，约 133.3 帕。", "单位", "M L⁻¹ T⁻²", "mmHg"],
    ["开尔文", "kelvin", "从绝对零度起算。温差 1 K 和温差 1 ℃ 一样大。0 ℃ 对应 273.15 K。", "单位", "Θ", "K"],
    ["纳开尔文", "nanokelvin", "十亿分之一开尔文，常见于超冷原子实验。", "单位", "Θ", "nK"],
    ["摄氏度", "degree Celsius", "把摄氏温度的数值加 273.15 就得到以 K 表示的温度。热机效率公式里的温度比要用绝对温度。", "单位", "Θ", "℃"],
    ["焦耳每开尔文", "joule per kelvin", "熵和热容都能用它表示。要看测的是可逆传热除以温度，还是升温一度所需的热量。", "单位", "M L² T⁻² Θ⁻¹", "J/K"],
    ["安培（单位）", "ampere", "每秒通过某截面的净电荷为一库仑，电流就是一安培。", "单位", "I", "A"],
    ["库仑（单位）", "coulomb", "一安培电流持续一秒通过的电荷量。", "单位", "I T", "C"],
    ["伏特", "volt", "每库仑电荷对应一焦耳的电势能差，电势差就为一伏。", "单位", "M L² T⁻³ I⁻¹", "V"],
    ["千伏", "kilovolt", "一千伏特。一个电子通过一千伏的加速电压，获得一千电子伏能量。", "单位", "M L² T⁻³ I⁻¹", "kV"],
    ["欧姆", "ohm", "电阻两端电压一伏、通过电流一安时，电阻为一欧姆。", "单位", "M L² T⁻³ I⁻²", "Ω"],
    ["特斯拉", "tesla", "磁感应强度的单位。垂直于 1 T 均匀磁场的一米直导线通一安电流，受力一牛顿。", "单位", "M T⁻² I⁻¹", "T"],
    ["韦伯", "weber", "磁通量单位。一特斯拉的均匀磁场垂直穿过一平方米，磁通量就是一韦伯。", "单位", "M L² T⁻² I⁻¹", "Wb"],
    ["摩尔", "mole", "数粒子用的单位。一摩尔恰有 6.02214076×10²³ 个指定对象，要说明数的是原子还是分子等。", "单位", "N", "mol"],
    ["电子伏", "electronvolt", "一个电子通过一伏加速电压获得的能量，约等于 1.602×10⁻¹⁹ 焦耳。伏是电势差，电子伏是能量。", "单位", "M L² T⁻²", "eV"],
    ["毫电子伏", "millielectronvolt", "千分之一电子伏。小写 m 表示千分之一，大写 M 表示一百万。", "单位", "M L² T⁻²", "meV"],
    ["千电子伏", "kiloelectronvolt", "一千电子伏，常用来标记 X 射线光子的能量。", "单位", "M L² T⁻²", "keV"],
    ["兆电子伏", "megaelectronvolt", "一百万电子伏，常用来描述原子核反应释放的能量。", "单位", "M L² T⁻²", "MeV"],
    ["吉电子伏", "gigaelectronvolt", "十亿电子伏。若用 GeV/c² 表示质量，就是把能量除以光速的平方。", "单位", "M L² T⁻²", "GeV"],
    ["吉电子伏每光速平方", "GeV divided by c squared", "按 E＝mc² 把能量换成质量。质子质量约为 0.938 GeV/c²。", "单位", "M", "GeV/c²"],
    ["吉电子伏每光速", "GeV divided by c", "动量单位。把能量单位除以一个速度，就得到动量单位。", "单位", "M L T⁻¹", "GeV/c"],
    ["千米每秒每百万秒差距", "kilometres per second per megaparsec", "距离每增加一百万秒差距，平均退行速度增加多少千米每秒。速度再除以距离，剩下时间的倒数。", "单位", "T⁻¹", "km/s/Mpc"],
    ["弧度", "radian", "用圆弧长度除以半径来量角度。一整圈是 2π 弧度。", "单位", "1", "rad"],
    ["分贝", "decibel", "用对数表示比值。对功率而言，增加 10 分贝相当于变为十倍。", "单位", "1", "dB"],
    ["纳赫兹", "nanohertz", "十亿分之一赫兹。频率 1 nHz 的波约 32 年才振荡一次。", "单位", "T⁻¹", "nHz"],
    ["分钟", "minute", "一分钟等于六十秒。角分则量角度，两者不能互换。", "单位", "T", "min"],
    ["小时", "hour", "一小时等于六十分钟，也就是 3600 秒。", "单位", "T", "h"],
    ["毫开尔文", "millikelvin", "一千分之一开尔文，常用来表示接近绝对零度的温度。", "单位", "Θ", "mK"],
    ["微米平方每秒", "square micrometre per second", "扩散系数的一种单位。扩散问题里常看位移的平方平均值每秒增加多少。", "单位", "L² T⁻¹", "μm²/s"],
    ["焦耳秒", "joule second", "能量乘时间，也是作用量和角动量的单位。普朗克常数就用它表示。", "单位", "M L² T⁻¹", "J·s"],
    ["千克米每秒", "kilogram metre per second", "动量的单位。一千克物体以每秒一米的速度运动，动量大小就是一个这样的单位。", "单位", "M L T⁻¹", "kg·m/s"]
  ];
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
    const credit=license.startsWith('CC')?`<a href="https://creativecommons.org/licenses/by${license.includes("SA")?"-sa":""}/${license.slice(-3)}/">${license}</a>`:license;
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
    const link=node('button','rp-launch','浏览史料图册　·　'+pictures.length+' 份图像　↗');
    link.onclick=gallery;(document.querySelector('#scales')||document.querySelector('.paths')).after(link);
  }
  if(archive[page]){
    const [file,title,desc]=archive[page];
    const fig=node('figure','rp-plate',`<button aria-label="放大并查看来源"><img src="${url+file}" alt="${title}"></button>
      <figcaption><strong>${title}</strong>${desc}<button>放大与出处　↗</button></figcaption>`);
    fig.querySelectorAll('button').forEach(b=>b.onclick=()=>picture(page));
    const anchor=document.querySelector('main .standfirst')||document.querySelector('main article h2');
    if(anchor)anchor.after(fig);
  }
  // Each row links a person, a physical relationship, and the pages that explore it.
  const routes=[
    ['开普勒、牛顿','椭圆 · 轨道 · 角动量','mars jovian try-kepler lab-orbit math-noether'],
    ['伽利略、罗默','光速 · 木卫一 · 卫星','jovian light-clock ether lab-relativity try-einstein'],
    ['卡文迪许、爱因斯坦','密度 · 扭秤 · 广义相对论 · 进动 · 近日点','earth-mass mercury binary-clock math-riemann mind-lift debate-orbit'],
    ['托里拆利、玻意耳','真空 · 大气压 · 压强 · 体积','air gas lab-heat try-galileo'],
    ['卡诺、焦耳、诺特','热机 · 热源 · 温升 · 机械功 · 守恒','carnot joule math-heat lab-heat math-noether'],
    ['玻尔兹曼、麦克斯韦、兰道尔','熵 · 比特 · 热力学第二定律','demon brown mind-demon open-time mind-page'],
    ['爱因斯坦、佩兰','布朗运动 · 扩散 · 阿伏伽德罗常数','brown gas debate-atoms forum'],
    ['牛顿、惠更斯','棱镜 · 折射 · 波长 · 干涉 · 相位 · 衍射','prism interference matter-wave lab-lens lab-slits debate-rays'],
    ['奥斯特、法拉第、麦克斯韦','磁场 · 电流 · 电磁波 · 驻波 · 以太','compass radio ether lab-magnet math-maxwell'],
    ['普朗克、爱因斯坦','黑体 · 光子 · 频率','blackbody photoelectric interference open-measure mind-cat'],
    ['卢瑟福、狄拉克、安德森','散射 · 原子核 · 夸克 · 宇宙射线 · 正电子','foil cosmic-rays inside-proton try-rutherford math-dirac math-higgs'],
    ['昂内斯、库珀','超导 · 磁通','superconductor compass lab-magnet'],
    ['施特恩、盖拉赫、贝尔','自旋 · 磁矩 · 纠缠 · 隐变量 · 贝尔不等式 · 量子力学','silver bell reality try-bell mind-friend debate-epr'],
    ['夫琅禾费、佩恩','光谱 · 电离 · 光度','solar-lines starlight prism blackbody'],
    ['钱德拉塞卡、贝尔·伯内尔','简并压 · 白矮星 · 中子星 · 脉冲星','white-dwarf pulsar-discovery binary-clock chirp finds'],
    ['戴维斯、小柴昌俊','中微子 · 超新星','solar-neutrinos supernovae cosmic-rays'],
    ['勒维特、哈勃','造父变星 · 红移 · 暗能量','cepheids redshift supernovae cosmic-forum lab-cosmos'],
    ['鲁宾、福特','暗物质 · 轨道','rotations mars lab-orbit open-dark'],
    ['彭齐亚斯、威尔逊','微波背景 · 黑体','afterglow blackbody open-origin cosmic-forum'],
    ['爱因斯坦、霍金','黑洞 · 引力波 · 量子引力 · 弦理论','chirp unification math-singularity open-unity mind-page'],
    ['伽利略、惠更斯','单摆 · 周期 · 自由落体','lab-pendulum try-galileo mind-fall clocks'],
    ['傅里叶、诺特','傅里叶 · 对称性 · 守恒','math-heat joule math-noether atlas']
  ];
  function pathsFor(row){
    return row[2].split(' ').map(s=>links.some(a=>relative(a)===s+'.html')?s+'.html':'stories/'+s+'.html');
  }
  function routeLinks(row){
    const el=node('div','rd-related');
    el.append(node('b','',row[0]),node('p','',row[1]));
    for(const path of pathsFor(row)){
      const a=links.find(a=>relative(a)===path);
      if(!a)continue;
      const dest=node(path===page?'span':'a','');
      dest.textContent=(path===page?'本页 · ':'')+a.childNodes[1].textContent;
      if(path!==page)dest.href=url+path;
      el.append(dest);
    }
    return el;
  }

  const dimensions={
    '热力学熵':'M L² T⁻² Θ⁻¹','角速度':'T⁻¹','电偶极矩':'I T L','结合能':'M L² T⁻²','引力势':'L² T⁻²','转矩':'M L² T⁻²','立体角':'1','质量':'M','时间':'T','长度':'L','面积':'L²','体积':'L³','温度':'Θ','温升':'Θ','电流':'I',
    '光速':'L T⁻¹','速度':'L T⁻¹','加速度':'L T⁻²','频率':'T⁻¹','周期':'T','波长':'L','焦距':'L','物距':'L','光程':'L','光年':'L','秒差距':'L','普朗克长度':'L','施瓦西半径':'L',
    '力':'M L T⁻²','重量':'M L T⁻²','动量':'M L T⁻¹','角动量':'M L² T⁻¹','普朗克常数':'M L² T⁻¹','作用量':'M L² T⁻¹',
    '密度':'M L⁻³','功率':'M L² T⁻³','引力常数':'L³ M⁻¹ T⁻²','哈勃常数':'T⁻¹','扩散系数':'L² T⁻¹',
    '电荷':'I T','电场':'M L T⁻³ I⁻¹','电压':'M L² T⁻³ I⁻¹','电阻':'M L² T⁻³ I⁻²','磁感应强度':'M T⁻² I⁻¹','磁矩':'I L²',
    '磁通':'M L² T⁻² I⁻¹','磁通量':'M L² T⁻² I⁻¹','热容':'M L² T⁻² Θ⁻¹','玻尔兹曼常数':'M L² T⁻² Θ⁻¹','阿伏伽德罗常数':'N⁻¹',
    '压强':'M L⁻¹ T⁻²','大气压':'M L⁻¹ T⁻²','简并压':'M L⁻¹ T⁻²'
  };
  for(const name of '能量 热量 内能 动能 势能 机械功 力矩'.split(' '))dimensions[name]='M L² T⁻²';
  for(const name of '角秒 角分 相位 红移 精细结构常数 折射率'.split(' '))dimensions[name]='1';
  const aliases={
    '施瓦西':'史瓦西','兰道尔':'朗道尔','公里':'千米','摄氏':'摄氏度','°C':'摄氏度','开尔文勋爵':'威廉·汤姆孙',
    '乔丝琳·贝尔·伯内尔':'乔丝琳·贝尔','贝尔·伯内尔':'乔丝琳·贝尔','汤姆孙':page==='past-knot.html'?'威廉·汤姆孙':'J. J. 汤姆孙',
    '威尔逊':page==='instrument-cloud.html'?'查尔斯·威尔逊':page==='idea-zoom.html'?'肯尼斯·威尔逊':'罗伯特·威尔逊',
    '兆赫兹':'兆赫','千赫兹':'千赫','吉赫兹':'吉赫','瓦':'瓦特','伏':'伏特','赫':'赫兹（单位）',
    'sin':'正弦','cos':'余弦','向量':'矢量','朱':'朱（原始细胞实验）','扬斯基':'央斯基','CMB':'宇宙微波背景','QFT':'量子场论','QED':'量子电动力学','QCD':'量子色动力学',
    'µm':'微米','µs':'微秒','µg':'微克','公里每秒':'千米每秒','每秒千米':'千米每秒',
    '杨':'托马斯·杨'
  };
  const byName=new Map(glossary.map(t=>[t[0],t]));
  const symbols=new Map();
  const names=new Map(byName);
  for(const t of glossary){
    if(!t[3])t[3]=t[0]==='傅里叶'?'人物':'术语';
    if(!t[4])t[4]=dimensions[t[0]];
    if(t[5]){symbols.set(t[5],t);names.set(t[5],t)}
  }
  for(const [a,b] of Object.entries(aliases))if(byName.has(b))names.set(a,byName.get(b));
  const escapeWord=w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const pattern=new RegExp([...names.keys()].sort((a,b)=>b.length-a.length).map(escapeWord).join('|'),'g');
  const dimensionNames={M:'质量',L:'长度',T:'时间',I:'电流',Θ:'温度',N:'物质的量'};
  function identify(m){
    const w=m[0],left=m.input.slice(Math.max(0,m.index-15),m.index),right=m.input.slice(m.index+w.length,m.index+w.length+10);
    const numeric=/[0-9⁰¹²³⁴⁵⁶⁷⁸⁹一二两三四五六七八九十百千万亿几每多少半]\s*$/.test(left);
    if(w==='贝尔'&&left.endsWith('诺'))return;
    if(w==='威尔逊'&&right.startsWith('山'))return;
    if(w==='贝尔'&&/pulsar-discovery|clocks\.html/.test(page))return byName.get('乔丝琳·贝尔');
    if(w==='乔治'&&!right.startsWith('和格拉肖')&&!right.startsWith('与格拉肖'))return;
    if(w==='杨'&&!right.startsWith('和菲涅耳')&&!left.endsWith('托马斯·'))return;
    if(w==='朱'&&!right.startsWith('和绍斯塔克'))return;
    if(w==='向量'&&left.endsWith('方'))return;
    if(w==='皮尔逊'&&page==='emerge-spots.html')return byName.get('约翰·皮尔逊');
    if(w==='皮尔'&&right.startsWith('逊'))return;
    if(w==='戴维斯'&&right.startsWith('分校'))return;
    if(['牛顿','焦耳','赫兹','安培','帕斯卡','库仑'].includes(w)&&(numeric||/单位是$|单位为$|joules，$/i.test(left)))return byName.get(w+'（单位）');
    if(symbols.has(w)||/^[A-Za-zμµ]/.test(w)){
      if(/[a-zA-Z]$/.test(left)||/^[a-zA-Z]/.test(right))return;
      if(w.length===1&&!numeric)return;
      if(w==='K'&&right.startsWith('²'))return;
    }
    if('米秒克瓦伏赫升'.includes(w)&&w.length===1&&!numeric)return;
    if(w==='力'&&!/[个的种股受施合推拉]$/.test(left))return;
    if(w==='里斯'&&!/supernovae/.test(page))return;
    if(w==='韦伯'&&right.startsWith('望远镜'))return;
    return names.get(w);
  }
  function termCard([zh,en,def,kind,dim,symbol]){
    const card=node('div','rp-entry');
    card.append(node('strong','',zh+(symbol?' · '+symbol:'')),node('small','',kind+'　'+en),node('p','',def));
    if(dim){
      const key=[...new Set(dim.match(/[MLTIΘN]/g)||[])].map(k=>k+' 指'+dimensionNames[k]).join('，');
      card.append(node('div','rp-dim',dim==='1'?'量纲为 1 · 比值中的单位相消':'量纲　<b>'+dim+'</b><br>'+key));
    }
    const row=routes.find(r=>r[1].split(' · ').includes(zh));
    if(row)card.append(routeLinks(row));
    return card;
  }
  const pageText=[...document.querySelectorAll('main h1,main h2,main h3,main p,main li,main dd,main figcaption,main label,main output,main .plain-example,main .formula,main summary,main td,main small,main .copy')].map(el=>el.textContent).join('\n');
  const localSet=new Set();
  for(const m of pageText.matchAll(pattern)){const t=identify(m);if(t)localSet.add(t)}
  function openTerms(local,query=''){
    const box=node('div','rp-gloss','<h2></h2><input type="search" placeholder="人名、术语、英文或单位符号" aria-label="检索术语"><div class="rp-tabs"></div><details class="rp-key"><summary>量纲怎么看？用速度试一次</summary><p>同一辆车的速度可以写成 36 km/h，也可以写成 10 m/s。数字和单位一起换，量纲始终是长度除以时间，写作 L T⁻¹。</p><p>M 质量，L 长度，T 时间，I 电流，Θ 热力学温度，N 物质的量。字母相邻表示相乘，负指数表示除。例如 M L T⁻² 表示质量乘长度，再除以时间的平方。</p><p>量纲里的 T 表示时间，单位栏里的 T 表示特斯拉。能量和力矩量纲相同，物理意义各有不同。</p></details><p class="rp-total" role="status"></p><div class="rp-items"></div>');
    const tabs=box.querySelector('.rp-tabs'),input=box.querySelector('input'),items=box.querySelector('.rp-items');
    input.value=query;let filter='全部';
    function render(){
      const pool=local?[...localSet]:glossary;
      box.querySelector('h2').textContent=local?'本页术语':'全书术语';
      const q=input.value.trim(),exact=symbols.get(q)||names.get(q);
      const hits=pool.filter(t=>(filter==='全部'||filter===t[3]||(filter==='量纲'&&t[4]))&&
        (!q||t===exact||(!symbols.has(q)&&t.slice(0,3).join(' ').toLowerCase().includes(q.toLowerCase()))||t[4]===q));
      if(hits.includes(exact))hits.unshift(...hits.splice(hits.indexOf(exact),1));
      for(const btn of tabs.children)btn.setAttribute('aria-pressed',btn.textContent===filter);
      box.querySelector('.rp-total').textContent=hits.length?'共 '+hits.length+' 条 · 单位符号区分大小写':local?'本页未找到，可切换到全书。':'没有匹配项，请换个关键词。';
      items.replaceChildren(...hits.map(termCard));
    }
    for(const key of ['全部','人物','术语','单位','量纲']){
      const tab=node('button','',key);tab.type='button';tabs.append(tab);
      tab.onclick=()=>{filter=key;render()};
    }
    if(current){
      const flip=node('button','rp-launch',local?'查全书':'只看本页');
      flip.type='button';flip.onclick=()=>{local=!local;flip.textContent=local?'查全书':'只看本页';render()};
      tabs.after(flip);
    }
    const key=box.querySelector('.rp-key');
    const demo=node('div','rp-speed','<label>试着换单位 <input aria-label="速度（千米每小时）" type="range" min="0" max="144" value="36" step="9"></label><output aria-live="polite"></output>');
    const speed=demo.querySelector('input');
    speed.oninput=()=>demo.querySelector('output').textContent=speed.value+' km/h ＝ '+Number((speed.value/3.6).toFixed(1))+' m/s · 量纲 L T⁻¹';
    speed.oninput();key.append(demo);
    input.oninput=render;render();show(box);
  }
  dictionary.onclick=()=>openTerms(false);
  if(current){
    const tip=node('div','rp-tip');document.body.append(tip);tip.hidden=true;
    const visibleTerms=new Set(),foldedTerms=new Set();
    const lowPriority=new Set('力 时间 质量 长度 温度 面积 速度 电子 能量 热量 量子 单位 米 秒 分钟 小时 克 升'.split(' '));
    for(const p of document.querySelectorAll('main p,main li,main figcaption,main dd,main article>small,main .copy,main .plain-example')){
      if(p.closest('nav,footer,button,a,label,svg,[aria-live],[role=status],.refs,.kicker,.result'))continue;
      const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);
      const nodes=[];
      while(walker.nextNode()){
        const el=walker.currentNode.parentElement;
        if(!el.closest('a,button,label,summary,select,output,code,math,svg,sup,sub,script,style,[aria-live],[role=status]') && el.closest('p,li,figcaption,dd,article>small,.copy,.plain-example')===p)nodes.push(walker.currentNode);
      }
      const used=p.closest("details")?foldedTerms:visibleTerms;
      let count=0;
      for(const n of nodes){
        const frag=document.createDocumentFragment();let offset=0;
        for(const m of n.data.matchAll(pattern)){
          const zh=m[0];
          const t=identify(m);
          if(!t)continue;
          localSet.add(t);
          if(used.has(t)||count>=4||lowPriority.has(zh))continue;
          used.add(t);count++;
          const btn=node('button','rp-word',zh);btn.type='button';
          btn.setAttribute('aria-label',zh+' · '+t[1]+'，查看释义');
          function hover(){
            tip.replaceChildren(termCard(t));tip.hidden=false;
            const r=btn.getBoundingClientRect();
            tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,r.left))+'px';
            tip.style.top=Math.max(6,Math.min(innerHeight-tip.offsetHeight-6,r.top>tip.offsetHeight+12?r.top-tip.offsetHeight-6:r.bottom+6))+'px';
          }
          btn.onpointerenter=e=>{if(e.pointerType==='mouse')hover()};
          btn.onfocus=hover;btn.onblur=btn.onpointerleave=()=>tip.hidden=true;
          btn.onclick=()=>{tip.hidden=true;
            const card=termCard(t);
            const more=node('button','rp-launch','查更多人物、术语和单位');
            more.type='button';more.onclick=()=>openTerms(false);
            card.append(more);show(card)};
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
    if(localSet.size){
      const terms=node('button','','本页术语 · '+localSet.size);
      terms.type='button';terms.onclick=()=>openTerms(true);toolbar.append(terms);
    }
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
    if(onHome)paintCover(a,doneCount);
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
    script.src=new URL('search-data.js?v=58',url);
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
    list.querySelector('.ri-scale').hidden=filtering&&!('宇宙尺度浏览器'.includes(term)&&!onlySaved);
    empty.textContent=onlySaved?'没有匹配的收藏':'没有匹配的章名或正文';
    empty.hidden=count>0||!end.hidden||!list.querySelector('.ri-scale').hidden||loading;
    hitInfo.hidden=!filtering||(!count&&!list.querySelector('.ri-scale').hidden);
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
    const block=[...document.querySelectorAll('main .plain-example,main p,main h2,main h3,main li,main figcaption,main summary,main label,main h1')].find(p=>p.textContent.toLowerCase().includes(term));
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
    else {e.preventDefault();folded=false;open();search.focus({preventScroll:true})}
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
  function paintCover(a,count){
    const start=document.getElementById('rd-start');
    if(!start)return;
    start.href=a?resume.href:url+'stories/mars.html';
    start.textContent=a?'继续阅读　→':'从第一章读起　→';
    document.getElementById('rd-last').textContent=a?'上次读到 · '+a.childNodes[1].textContent+'　已读 '+count+' / 39 章':'也可以从下面的三个问题开始';
  }
  if(onHome){
    const svg=document.getElementById('rd-orbit');
    if(svg){
      let ink='',path='';
      for(let j=0;j<72;j++){
        const t=j*Math.PI/36,c=Math.cos(t),s=Math.sin(t),r=j%6?147:141;
        ink+='<path stroke="#939e92" d="M'+(180+c*r)+' '+(160+s*r)+'L'+(180+c*151)+' '+(160+s*151)+'"/>';
      }
      for(let j=0;j<=1600;j++){
        const t=j/1600*16*Math.PI;
        const x=180+79*(Math.cos(t)-.723*Math.cos(t*13/8)),y=160+79*(Math.sin(t)-.723*Math.sin(t*13/8));
        path+=(j?'L':'M')+x.toFixed(2)+' '+y.toFixed(2);
        if(j%100===0)ink+='<circle cx="'+x+'" cy="'+y+'" r="3" fill="#b26937"/>';
      }
      svg.innerHTML='<circle cx="180" cy="160" r="137" fill="none" stroke="#c5cab7"/><circle cx="180" cy="160" r="7" fill="#ab5a2f"/><path fill="none" stroke="#22695f" stroke-width="1.5" d="'+path+'"/>'+ink;
    }
  }
  const paperSite=!!document.querySelector('link[href$="style.css"]');
  document.body.classList.toggle('rd-paper',paperSite);
  const prefs=read('preferences');
  function applyPrefs(){
    document.documentElement.classList.toggle('rd-dark',prefs.night===true);
    document.documentElement.classList.toggle('rd-serif',prefs.serif===true);
    document.documentElement.style.setProperty('--rd-size',([17,19,21,23].includes(prefs.size)?prefs.size:18)+'px');
  }
  applyPrefs();
  const homeButton=node('button','rd-desk','书房');
  homeButton.type='button';controls.append(homeButton);
  const notesFor=path=>read('marks/'+path).items||[];
  const titleFor=path=>links.find(a=>relative(a)===path)?.childNodes[1].textContent||path;
  const paragraphs=[...document.querySelectorAll('main article p,main>.standfirst,main>p,main article h2,main article h3,main h1')].filter(el=>!el.closest('figure,.rp-tools,.chapter-bench,.lab,.story-lab,.refs,.rp-plate')&&el.textContent.trim().length>=4);
  const markTargets=paragraphs.filter(p=>!p.closest('.result,.summary,.evidence,.decision,.feedback,.story,.checks,.reply,.round,article[data-key],article[data-topic],article[data-caseid]'));
  function targetAt(y){
    return markTargets.filter(el=>el.getClientRects().length).reduce((prev,el)=>!prev||Math.abs(el.getBoundingClientRect().top-y)<Math.abs(prev.getBoundingClientRect().top-y)?el:prev,null);
  }
  function jump(){
    if(!location.hash.startsWith('#mark-'))return;
    const mark=notesFor(page).find(m=>'#mark-'+m.id===location.hash);
    if(!mark)return;
    const el=markTargets.find(e=>e.textContent.trim().startsWith(mark.quote))||markTargets[mark.index];
    if(el){
      for(let p=el.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
      el.scrollIntoView({block:'center'});el.classList.add('rd-flash');setTimeout(()=>el.classList.remove('rd-flash'),3400);
    }else scrollTo(0,mark.position*Math.max(0,document.documentElement.scrollHeight-innerHeight));
  }
  window.addEventListener('load',jump);window.addEventListener('hashchange',jump);
  function editor(path,existing,anchor){
    const box=node('div','rd-window','<h2>书签与笔记</h2>');
    const m=existing||{id:Date.now().toString(36),quote:anchor?.textContent.trim().slice(0,90)||titleFor(path),index:markTargets.indexOf(anchor),position:scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)};
    const quote=node('blockquote','');quote.textContent=m.quote;
    const area=node('textarea','');area.placeholder='记下一个想法，或留空只存书签';area.setAttribute('aria-label','我的笔记');area.value=m.note||'';
    const save=node('button','','保存到书房'),cancel=node('button','','取消');
    const msg=node('p','','仅保存在此浏览器中。可在书房导出备份。');
    box.append(quote,area,msg,save,cancel);
    function commit(remove){
      const items=notesFor(path).filter(e=>e.id!==m.id);
      if(!remove)items.unshift({...m,note:area.value.trim()});
      write('marks/'+path,{items});
      if(!persistent){msg.textContent='本地存储不可用，请复制笔记后再关闭。';return}
      desk('marks');
    }
    save.onclick=()=>commit(false);cancel.onclick=()=>preview.close();
    if(existing){
      const del=node('button','','删除此条');del.onclick=()=>{if(confirm('删除这条书签和笔记？'))commit(true)};box.append(del);
    }
    show(box);area.focus({preventScroll:true});
  }
  function desk(view='settings'){
    const box=node('div','rd-window','<h2>我的书房</h2>');
    for(const [id,label] of [['settings','阅读设置'],['marks','书签与笔记'],['network','知识关联']]){
      const b=node('button','',label);b.setAttribute('aria-pressed',view===id);b.onclick=()=>desk(id);box.append(b);
    }
    const content=node('div','rd-content');box.append(content);
    if(view==='settings'){
      for(const [pref,title,values] of [['size','正文字号',[17,18,19,21,23]],['serif','正文字体',['黑体','宋体']],['night','阅读配色',['暖白','夜间']]]){
        content.append(node('h3','',title));
        values.forEach((v,i)=>{
          const b=node('button','',String(v)),value=pref==='size'?v:!!i;
          b.setAttribute('aria-pressed',(prefs[pref]??(pref==='size'?18:false))===value);
          b.onclick=()=>{prefs[pref]=value;write('preferences',prefs);applyPrefs();desk('settings')};content.append(b);
        });
      }
      content.append(node('p','rd-sample','一根指针为什么会偏转？从这个小问题出发，我们能走到光的电磁理论。'));
      const art=node('button','','史料图册 · '+pictures.length+' 幅');art.onclick=gallery;content.append(art);
      const fav=node('button','','查看收藏');fav.onclick=()=>{preview.close();if(!panel.open)open();if(!onlySaved)stars.click()};content.append(fav);
    }else if(view==='marks'){
      const items=links.flatMap(a=>notesFor(relative(a)).map(m=>[relative(a),m])).sort((a,b)=>b[1].id.localeCompare(a[1].id));
      if(page){
        const add=node('button','','在当前阅读位置添加书签');
        add.onclick=()=>editor(page,null,targetAt(innerHeight*.35));content.append(add);
      }
      if(!items.length)content.append(node('p','','在章节标题下点“记一笔”，或选中正文后点“记下这段”。笔记保存在当前浏览器。'));
      else{
        const exportBtn=node('button','','导出 Markdown');
        exportBtn.onclick=()=>{
          const md=items.map(([path,m])=>'## ['+titleFor(path)+']('+url+path+')\n\n> '+m.quote.replaceAll('\n','\n> ')+'\n\n'+m.note).join('\n\n');
          const a=node('a','');a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));a.download='物理发现史-我的笔记.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
        };content.append(exportBtn);
      }
      for(const [path,m] of items){
        const entry=node('div','rd-note'),link=node('a',''),quote=node('blockquote',''),note=node('p',''),edit=node('button','','编辑');
        link.href=url+path+'#mark-'+m.id;link.textContent=titleFor(path)+' ↗';quote.textContent=m.quote;note.textContent=m.note;
        link.onclick=()=>{preview.close();if(panel.open&&!desktop.matches)close();if(location.href===link.href)requestAnimationFrame(jump)};
        edit.onclick=()=>editor(path,m);entry.append(link,quote,note,edit);content.append(entry);
      }
    }else{
      const input=node('input','');input.type='search';input.placeholder='搜索人物、概念、章节或实验';input.setAttribute('aria-label',input.placeholder);content.append(input);
      const cards=routes.map(routeLinks),none=node('p','','没有匹配的关联，请换一个关键词。');none.hidden=true;content.append(...cards,none);
      input.oninput=()=>{for(const c of cards)c.hidden=!c.textContent.toLowerCase().includes(input.value.trim().toLowerCase());none.hidden=cards.some(c=>!c.hidden)};
    }
    show(box);
  }
  homeButton.onclick=()=>desk();
  document.querySelectorAll('[data-desk]').forEach(b=>b.onclick=()=>desk('marks'));
  if(toolbar){
    const settings=node('button','','我的书房'),add=node('button','','记一笔');
    settings.onclick=()=>desk();add.onclick=()=>editor(page,null,targetAt(innerHeight*.35));toolbar.append(add,settings);
    const quick=node('button','rd-quick','记下这段');quick.hidden=true;document.body.append(quick);
    let anchor;
    document.addEventListener('selectionchange',()=>{
      const selection=getSelection();anchor=selection.anchorNode?.parentElement?.closest('p,h2,h3');
      quick.hidden=!selection.toString().trim()||!markTargets.includes(anchor)||preview.open;
    });
    quick.onpointerdown=e=>e.preventDefault();
    quick.onclick=()=>{quick.hidden=true;editor(page,null,anchor)};
    const matching=routes.filter(r=>pathsFor(r).includes(page));
    if(matching.length){
      const block=node('details','rd-neighbors','<summary>知识关联 · 人物、概念与实验</summary>');
      block.append(...matching.map(routeLinks));
      const more=node('button','','探索全部关联');more.onclick=()=>desk('network');block.append(more);
      const turn=document.querySelector('.book-turn');
      if(turn)turn.before(block);else document.querySelector('main').append(block);
    }
  }

  // Preserve the text formulas as the no-script fallback.
  const derivations={
    dirac:[
      ['r = p / (|q| B)','r 是轨道半径，p 是垂直于磁场的动量大小，q 是带符号的电荷，B 是磁感应强度。','在匀强磁场中只看横向运动。磁力垂直于速度，改变动量方向。','绕过小角度 Δθ 时，动量变化量约为 pΔθ。又有 Δθ = vΔt / r，这里 v 是横向速率。','把 pv / r 与磁力 |q|vB 相等起来。穿过铅板损失动量后，弯得更紧。电荷正负要从弯曲方向判断。'],
      ['E² = p²c² + m²c⁴','E 为总能量，p 为总动量大小，m 为静质量，c 为真空光速。','对有质量的粒子，取 γ = 1 / √(1 − v²/c²)。相对论给出 E = γmc²，p = γmv。','相减得 E² − p²c² = γ²m²c⁴(1 − v²/c²)，括号恰好抵消 γ²。','移项后取平方根会出现两个符号。从这里到反粒子的预言，还需要量子理论。仅靠开平方，无法断定粒子的电荷。']
    ],
    higgs:[
      ['m²c⁴ = 2E₁E₂(1 − cos θ)','E₁、E₂ 是两光子能量，θ 是方向夹角，m 是这一对光子的系统不变质量。','光子各自的动量大小是 E / c。把两支动量箭头相加，平方时会多出交叉项 2E₁E₂ cos θ / c²。','总能量平方里也有交叉项 2E₁E₂。减去总动量平方乘 c²，两项自乘的部分全部消去。','平行时剩零。若等能量 E、背对背飞出，总动量为零，质量就是 2E / c²。单个光子仍没有静质量。'],
      ['m²c⁴ = E² − |p⃗|²c²','E 是所有选中粒子的能量之和，p⃗ 是动量的矢量和。','设想跟着母粒子飞行。它在这个参考系静止，能量为 mc²。','换到实验室系，能量和动量都变了，四动量的平方 E² − |p⃗|²c² 保持不变。','由四动量守恒，用完整衰变产物就能重建母粒子质量。无关光子也可以配对，因而要看大量事件中是否有峰。']
    ],
    maxwell:[
      ['λ = c / f','λ 是相邻波峰间距，f 是频率，c 是真空光速。','每秒经过 f 个波峰，相邻波峰抵达的时间差是 T = 1 / f。','一个周期内波峰前进一个波长，于是 λ = cT。在介质中要换成该频率的相速度。','例如真空中 100 MHz 对应约 3 米。若实验测的是驻波相邻波节间距，读数只有半个波长。'],
      ['c = 1 / √(μ₀ ε₀)','μ₀ 是真空磁导率，ε₀ 是真空介电常数。','想象平面波沿 x 传播。取电场沿 y、磁场沿 z，在没有电荷和电流的真空中，法拉第定律给出 ∂E/∂x = −∂B/∂t。','另一条旋度方程给出 ∂B/∂x = −μ₀ε₀ ∂E/∂t。对前式再求一次空间导数，代入后得到 ∂²E/∂x² = μ₀ε₀ ∂²E/∂t²。','把向右平移的波形 F(x − vt) 代进去，得到 1 = μ₀ε₀v²。正的波速恰与光速吻合。']
    ],
    noether:[
      ['L = Iω　 K = L² / (2I)','L 为沿转轴的角动量，I 为转动惯量，ω 为角速度，K 为转动动能。','绕固定轴同速转动时，每个质点的速率是 rω。加总动能得 K = Iω² / 2。','把 ω 换成 L / I。外力矩可忽略时，收手前后 L 一样。','若 I 减半，角速度和转动动能都翻倍。多出的动能来自收手做功。试试加入制动，哪一步失效了？'],
      ['I = I₀ + 2mr²','I₀ 是其余身体的转动惯量，m 是每只手里重物的质量，r 是到轴的垂直距离。','用同一角速度旋转，离轴两倍远的重物跑得快一倍，动能变成四倍。','把动能写成 m r²ω² / 2，就读出单个质点对 I 的贡献 mr²。','两边各加一份。若 r 减半，变为四分之一的只有重物贡献，身体部分在这个模型中不变。']
    ],
    riemann:[
      ['角度和 = 180° + Δφ','Δφ 是两条经线的较小经度差。这里只考虑北极和赤道上两点围成的三角形。','沿赤道走，再转向正北。经线与赤道垂直，两个底角各占 90°。','到北极看，两条经线的夹角就是经度差。三角形的边都是大圆弧。','三角相加。经度差为 90° 时，三个角都是直角，三角形占全球面积的八分之一。'],
      ['α + β + γ − π = A / R²','α、β、γ 用弧度表示，R 为球半径，A 为球面三角形面积。','两条经线夹角 Δφ 占整圈的 Δφ / (2π)。北半球面积为 2πR²。','因此前例的三角形面积 A = Δφ R²。恰好多出的角度就是 A / R²。','一般球面三角形也满足这一关系，称为吉拉尔定理。上面的切分只验证了特殊情形。固定面积，球越大，角盈越小。']
    ],
    singularity:[
      ['x = r / rₛ　 K / Kₛ = x⁻⁶','r 是面积半径，rₛ 是史瓦西半径，Kₛ 是视界处的曲率标量 K。','固定黑洞质量，把 K 写成常数乘 r⁻⁶。','除以视界处的值，常数抵消，剩下 (rₛ / r)⁶。','在视界上比值为 1。半径减半，比值变成 64。只有让半径趋向零，经典表达式才发散。'],
      ['K = 48G²M² / (c⁴r⁶)','K 是黎曼曲率张量与自身的缩并，G 是引力常数，M 是质量。限于无自转、不带电的史瓦西真空解。','潮汐来自相邻位置的引力差。对 GM / r² 求导，可以看出潮汐与 GM / r³ 同量级。','用长度作时空单位，曲率尺度是 GM / (c²r³)。平方后就出现 r⁻⁶。','这个估算只解释幂次。系数 48 需要用完整的时空度规计算，不能靠量纲推出。']
    ]
  };
  const guides=derivations[document.body.dataset.math];
  if(guides)document.querySelectorAll('.formula').forEach((el,i)=>{
    const [formula,key,...steps]=guides[i];
    el.textContent=formula;
    const fraction=(a,b)=>'<mfrac><mrow>'+a+'</mrow><mrow>'+b+'</mrow></mfrac>';
    const eq='<mo>=</mo>';
    const typeset={
      'dirac0':'<mi>r</mi>'+eq+fraction('<mi>p</mi>','<mo>|</mo><mi>q</mi><mo>|</mo><mi>B</mi>'),
      'maxwell0':'<mi>λ</mi>'+eq+fraction('<mi>c</mi>','<mi>f</mi>'),
      'maxwell1':'<mi>c</mi>'+eq+fraction('<mn>1</mn>','<msqrt><msub><mi>μ</mi><mn>0</mn></msub><msub><mi>ε</mi><mn>0</mn></msub></msqrt>'),
      'noether0':'<mi>L</mi>'+eq+'<mi>I</mi><mi>ω</mi><mspace width="1em"/><mi>K</mi>'+eq+fraction('<msup><mi>L</mi><mn>2</mn></msup>','<mn>2</mn><mi>I</mi>'),
      'riemann1':'<mi>α</mi><mo>+</mo><mi>β</mi><mo>+</mo><mi>γ</mi><mo>−</mo><mi>π</mi>'+eq+fraction('<mi>A</mi>','<msup><mi>R</mi><mn>2</mn></msup>'),
      'singularity1':'<mi>K</mi>'+eq+fraction('<mn>48</mn><msup><mi>G</mi><mn>2</mn></msup><msup><mi>M</mi><mn>2</mn></msup>','<msup><mi>c</mi><mn>4</mn></msup><msup><mi>r</mi><mn>6</mn></msup>')
    }[document.body.dataset.math+i];
    if(typeset&&window.MathMLElement&&CSS.supports('display','math')){
      el.innerHTML='<math displaystyle="true" aria-label="'+formula+'">'+typeset+'</math>';
    }

    const guide=node('details','rd-steps','<summary>符号与推理 · 分三步看</summary>');
    const ol=node('ol','');
    for(const step of steps)ol.append(node('li','',step));
    guide.append(node('p','',key),ol);el.after(guide);
  });
  const profiles={"stories/brown.html": ["einstein", "爱因斯坦"], "stories/cepheids.html": ["leavitt", "亨丽爱塔·勒维特"], "math-noether.html": ["noether", "埃米·诺特"], "stories/bell.html": ["bell", "约翰·贝尔"], "stories/afterglow.html": ["penzias", "阿诺·彭齐亚斯"], "stories/rotations.html": ["rubin", "薇拉·鲁宾"]};
  if(profiles[page]){
    const [id,name]=profiles[page];
    toolbar.after(node('div','history-back',`<a href="${url}people.html#${id}">人物志 · ${name}</a><a href="${url}papers.html#${id}">精读原论文 →</a>`));
  }
  if(/^open-/.test(page))toolbar.after(node('div','history-back',`<a href="${url}mysteries.html#${page.slice(5,-5)}">未解之谜地图 →</a>`));
  const historyRoute={"stories/prism.html": "rivals.html#light", "debate-epr.html": "rivals.html#box", "stories/matter-wave.html": "rivals.html#waves", "stories/carnot.html": "models.html#heat", "stories/blackbody.html": "models.html#uv", "stories/ether.html": "decisions.html#fringes", "stories/joule.html": "decisions.html#paddle"};
  if(toolbar&&historyRoute[page]){
    const dest=historyRoute[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">${dest.startsWith('decisions')?'回到发现现场 · 选择实验':dest.startsWith('models')?'旧理论的兴衰':'科学家群像与争论'} →</a>`));
  }
  const essays={"stories/mars.html": "beauty.html#kepler", "math-dirac.html": "beauty.html#dirac", "math-noether.html": "beauty.html#parity", "stories/light-clock.html": "thought.html#train", "stories/superconductor.html": "limits.html#gap", "mind-bucket.html": "thought.html#fall", "mind-fall.html": "thought.html#fall", "mind-lift.html": "thought.html#train", "mind-cat.html": "thought.html#cat", "mind-friend.html": "thought.html#cat", "mind-demon.html": "thought.html#cat", "mind-page.html": "thought.html#cat"};
  if(toolbar&&essays[page]){
    const dest=essays[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">${dest.startsWith('beauty')?'美与真理':dest.startsWith('limits')?'物理学的边界':'思想实验的方法'} →</a>`));
  }
  const equationRoutes={"stories/rotations.html": ["eq-gravity.html", "万有引力定律"], "stories/radio.html": ["eq-maxwell.html", "麦克斯韦方程组"], "try-galileo.html": ["eq-force.html", "牛顿第二定律"], "stories/unification.html": ["eq-standard.html", "标准模型拉格朗日量"], "open-measure.html": ["eq-schrodinger.html", "薛定谔方程"], "math-dirac.html": ["eq-dirac.html", "狄拉克方程"], "stories/math-heat.html": ["eq-heat.html", "傅里叶热方程"], "stories/mercury.html": ["eq-gravity-field.html", "爱因斯坦场方程"], "math-noether.html": ["eq-energy.html", "质能关系"], "stories/demon.html": ["eq-entropy.html", "玻尔兹曼熵公式"]};
  if(toolbar&&equationRoutes[page]){
    const [dest,title]=equationRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">十个方程 · ${title} →</a>`));
  }
  const lifeRoutes={"lab-relativity.html": ["life-gps.html", "手机导航"], "lab-magnet.html": ["life-magnet.html", "两块磁铁"], "lab-lens.html": ["life-window.html", "玻璃与金属"], "stories/matter-wave.html": ["life-chip.html", "芯片里的绝缘层"], "stories/solar-neutrinos.html": ["life-sun.html", "太阳的寿命"], "eq-schrodinger.html": ["life-wall.html", "手掌与墙"]};
  if(toolbar&&lifeRoutes[page]){
    const [dest,title]=lifeRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">藏在身边的现代物理 · ${title} →</a>`));
  }
  const traceRoutes={"finds.html": ["trace-xray.html", "X 射线"], "eq-energy.html": ["trace-uranium.html", "放射性"], "stories/afterglow.html": ["trace-dipole.html", "宇宙微波背景"], "stories/superconductor.html": ["trace-mercury.html", "超导"], "stories/pulsar-discovery.html": ["trace-pulse.html", "脉冲星"], "life-chip.html": ["trace-hall.html", "量子霍尔效应"]};
  if(toolbar&&traceRoutes[page]){
    const [dest,title]=traceRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">改变世界的意外发现 · ${title} →</a>`));
  }
  const rethinkRoutes={"debate-rays.html": ["rethink-shadow.html", "牛顿与光"], "stories/ether.html": ["rethink-water.html", "流动的以太"], "debate-epr.html": ["rethink-pairs.html", "爱因斯坦与概率"], "stories/supernovae.html": ["rethink-lambda.html", "宇宙常数"], "stories/solar-neutrinos.html": ["rethink-pauli.html", "泡利与中微子"], "mind-page.html": ["rethink-hawking.html", "霍金的赌约"]};
  if(toolbar&&rethinkRoutes[page]){
    const [dest,title]=rethinkRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">物理学家的错误与失败 · ${title} →</a>`));
  }
  const observeRoutes={"stories/brown.html": ["observe-grain.html", "原子"], "stories/matter-wave.html": ["observe-beam.html", "电子"], "stories/foil.html": ["observe-foil.html", "原子核"], "stories/white-dwarf.html": ["observe-sirius.html", "隐形伴星"], "stories/binary-clock.html": ["observe-s2.html", "黑洞"], "stories/rotations.html": ["observe-halo.html", "暗物质"]};
  if(toolbar&&observeRoutes[page]){
    const [dest,title]=observeRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">观测手记 · ${title} →</a>`));
  }
  const scaleRoutes={"stories/unification.html": ["scale-planck.html", "普朗克长度"], "observe-grain.html": ["scale-atom.html", "原子与苹果"], "mind-fall.html": ["scale-fall.html", "昆虫落地"], "lab-heat.html": ["scale-heat.html", "小动物散热"], "stories/earth-mass.html": ["scale-peak.html", "山的高度"], "stories/pulsar-discovery.html": ["scale-dense.html", "中子星"], "lab-orbit.html": ["scale-round.html", "行星的形状"], "stories/jovian.html": ["scale-signal.html", "光速与月球"], "life-sun.html": ["scale-sun.html", "恒星点火"], "lab-cosmos.html": ["scale-horizon.html", "可观测宇宙"]};
  if(toolbar&&scaleRoutes[page]){
    const [dest,title]=scaleRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">尺度手记 · ${title} →</a>`));
  }
  const oddRoutes={"scale-heat.html": ["odd-ice.html", "浮冰"], "lab-heat.html": ["odd-freeze.html", "热水结冰"], "lab-pendulum.html": ["odd-bike.html", "自行车"], "stories/air.html": ["odd-flight.html", "倒飞的飞机"], "stories/interference.html": ["odd-rope.html", "绳上的波"], "open-time.html": ["odd-reverse.html", "时间箭头"], "rethink-lambda.html": ["odd-vacuum.html", "真空的力"], "life-wall.html": ["odd-twins.html", "全同电子"]};
  if(toolbar&&oddRoutes[page]){
    const [dest,title]=oddRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">反直觉实验 · ${title} →</a>`));
  }
  const computeRoutes={"reality-erase.html": ["compute-reverse.html", "把计算倒放，能把热也收回来吗？"], "reality-clock.html": ["compute-speed.html", "一只钟最快能跳多少次？"], "lab-slits.html": ["compute-grover.html", "量子计算机找到答案后，为什么还会把它弄丢？"], "limits.html": ["compute-hyper.html", "每一步只用上一步一半的时间，能算完无穷步吗？"], "dispute-mind.html": ["compute-self.html", "宇宙能不能提前告诉你，你会按哪一个按钮？"], "idea-entropy.html": ["compute-reverse.html", "可逆计算 · 把计算倒放，能把热也收回来吗？"], "idea-effective.html": ["compute-laptop.html", "终极计算机模拟器 · 一公斤物质，最多能做多少次计算？"], "past-chaos.html": ["compute-self.html", "自指与宇宙模拟 · 宇宙能不能提前告诉你，你会按哪一个按钮？"], "world-arrow.html": ["compute-reverse.html", "可逆计算 · 把计算倒放，能把热也收回来吗？"], "scale-signal.html": ["compute-laptop.html", "终极计算机模拟器 · 一公斤物质，最多能做多少次计算？"], "reality-bridge.html": ["compute-grover.html", "量子加速 · 量子计算机找到答案后，为什么还会把它弄丢？"]};
  if(toolbar&&computeRoutes[page]){
    const [dest,title]=computeRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">计算的边界 · ${title} →</a>`));
  }
  const tempoRoutes={"open-time.html": ["tempo-echo.html", "已经消失的信号，怎么会自己回来？"], "eq-entropy.html": ["tempo-heat.html", "两块金属贴在一起，热量怎么知道该往哪边走？"], "world-arrow.html": ["tempo-record.html", "为什么相机里只有昨天的照片？"], "reality-dawn.html": ["tempo-dawn.html", "早期宇宙那么热，为什么还说它熵很低？"], "reality-now.html": ["tempo-train.html", "两道闪电，谁有资格说它们同时发生？"], "reality-clock.html": ["tempo-pendulum.html", "只剩一只摆，能给整个宇宙报时吗？"], "compute-speed.html": ["tempo-pair.html", "两只停住的表，怎样显出一段旋律？"]};
  if(toolbar&&tempoRoutes[page]){
    const [dest,title]=tempoRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">时间的本质 · ${title} →</a>`));
  }
  const causeRoutes={"compute-self.html": ["cause-halt.html", "知道每一步的规则，能预知机器终有一天会停吗？"], "past-chaos.html": ["cause-digits.html", "一台从不掷硬币的机器，能吐出一串硬币结果吗？"], "mind-cat.html": ["cause-guess.html", "一串各占一半的零和一，谁能提前猜中？"], "try-bell.html": ["cause-missing.html", "两台不会通信的机器，怎样赢下百分之百的贝尔游戏？"], "open-measure.html": ["cause-late.html", "第二天才拿到的名单，能改变昨天的照片吗？"], "reality-order.html": ["cause-switch.html", "两道工序，能不能连先后次序也一起干涉？"], "dispute-mind.html": ["cause-agency.html", "手指还没动，大脑已经替你决定了吗？"]};
  if(toolbar&&causeRoutes[page]){
    const [dest,title]=causeRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">因果与预测 · ${title} →</a>`));
  }
  const emergeRoutes={"tempo-heat.html": ["emerge-temperature.html", "单个分子飞得快，就能说它很热吗？"], "past-chaos.html": ["emerge-flock.html", "领头鸟休息时，谁带整群鸟转弯？"], "life-magnet.html": ["emerge-ising.html", "一块磁铁烧热了，里面的小磁针都坏了吗？"], "idea-critical.html": ["emerge-cross.html", "封路和封路口，哪一种更容易让城市瘫痪？"], "eq-heat.html": ["emerge-spots.html", "一个斑点分成了两个，离生命还有多远？"], "dispute-mind.html": ["emerge-memory.html", "一张残缺的脸被认出来时，谁在看它？"], "compute-universe.html": ["emerge-glider.html", "五个亮点都换了位置，飞过去的还是同一个东西吗？"]};
  if(toolbar&&emergeRoutes[page]){
    const [dest,title]=emergeRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">涌现 · ${title} →</a>`));
  }
  const cosledgerRoutes={"eq-energy.html": ["cosledger-mirror.html", "一面后退的镜子，能从光里拿走多少能量？"], "mind-lift.html": ["cosledger-tower.html", "光爬上高塔变红了，再让它回来呢？"], "lab-cosmos.html": ["cosledger-pulse.html", "远方的超新星，为什么谢幕得格外慢？"], "tempo-dawn.html": ["cosledger-thermometer.html", "怎样给一百多亿年前的天空量体温？"], "idea-symmetry.html": ["cosledger-pressure.html", "没有活塞，宇宙里的光在对谁做功？"], "scale-horizon.html": ["cosledger-curve.html", "宇宙真是平的，拿什么尺子量过？"], "rethink-lambda.html": ["cosledger-fate.html", "三座平直的宇宙，会有同一个结局吗？"]};
  if(toolbar&&cosledgerRoutes[page]){
    const [dest,title]=cosledgerRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">宇宙的能量账 · ${title} →</a>`));
  }
  const vacuumRoutes={"instrument-strain.html": ["vacuum-noise.html", "把最后一束光挡住，仪器为什么还有读数？"], "odd-vacuum.html": ["vacuum-fluid.html", "两块互相吸引的材料，泡进液体就能互相推开吗？"], "front-field.html": ["vacuum-lamb.html", "氢原子里差出来的那一点，真是虚粒子撞出来的吗？"], "mind-lift.html": ["vacuum-unruh.html", "同一片真空，为什么加速的温度计会热？"], "reality-symmetry.html": ["vacuum-higgs.html", "找到了希格斯粒子，为什么还要找两颗一起出现？"], "cosledger-pressure.html": ["vacuum-offset.html", "把能量零点往上挪，宇宙会察觉吗？"], "math-higgs.html": ["vacuum-bubble.html", "真空如果只是暂时稳定，怎样才算逃出了谷底？"]};
  if(toolbar&&vacuumRoutes[page]){
    const [dest,title]=vacuumRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">量子真空 · ${title} →</a>`));
  }
  const grainRoutes={"compute-hyper.html": ["grain-zeno.html", "到家以前，要经过无穷多个路口吗？"], "scale-planck.html": ["grain-planck.html", "只靠三条常数，能算出宇宙的最小像素吗？"], "front-cone.html": ["grain-boost.html", "如果时空是一张方格纸，谁有资格说它是正方形？"], "reality-order.html": ["grain-chain.html", "擦掉时间戳，还能读出哪条路经历得最久吗？"], "open-unity.html": ["grain-spin.html", "如果面积有一格，为什么下一档未必是两格？"], "compute-laptop.html": ["grain-surface.html", "给黑洞加一倍半径，能多存几本书？"], "front-holo.html": ["grain-arcs.html", "两段互不接触的线，怎么会在深处连起来？"], "trace-pulse.html": ["grain-burst.html", "一颗迟到的光子，能告诉我们空间有颗粒吗？"]};
  if(toolbar&&grainRoutes[page]){
    const [dest,title]=grainRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">时空结构 · ${title} →</a>`));
  }
  const lawRoutes={"world-orbit.html": ["laws-dimensions.html", "在黑暗里点一盏灯，能数出空间有几维吗？"], "idea-symmetry.html": ["laws-mirror.html", "给外星人打电话，怎样告诉他哪边是左？"], "world-light.html": ["laws-speed.html", "两艘飞船迎面飞来，为什么会有两种接近速度？"], "reality-alpha.html": ["laws-alpha.html", "只差十亿分之一，两把尺算不算量出了同一个数？"], "scale-round.html": ["laws-gravity.html", "一粒尘埃上的几颗电子，能跟整颗地球拔河吗？"], "world-star.html": ["laws-lab.html", "把电磁作用调强一倍，还能把原子调回原来大小吗？"], "reality-selection.html": ["laws-measure.html", "抽中了适合自己的宇宙，能证明还有许多宇宙吗？"], "try-kepler.html": ["laws-rules.html", "一张行星表，能逼出唯一的自然定律吗？"]};
  if(toolbar&&lawRoutes[page]){
    const [dest,title]=lawRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">物理定律 · ${title} →</a>`));
  }
  const ideaRoutes={"math-noether.html": ["idea-symmetry.html", "对称性 · 把实验推迟到明天，为什么会牵扯到能量守恒？"], "stories/prism.html": ["idea-action.html", "最小作用量 · 光在岸边拐弯之前，怎么知道终点在哪儿？"], "past-chaos.html": ["idea-traffic.html", "涌现 · 车都在往前开，堵车的地方为什么往后跑？"], "life-magnet.html": ["idea-critical.html", "普适性 · 一块磁铁和一瓶流体，怎么会画出同一条曲线？"], "front-field.html": ["idea-zoom.html", "重整化 · 每隔一颗磁针就藏起一颗，剩下的还听谁的？"], "mind-demon.html": ["idea-entropy.html", "信息与熵 · 一条偶尔报错的消息，究竟值多少功？"], "stories/mercury.html": ["idea-effective.html", "有效理论 · 牛顿没算准水星，为什么还能把飞船送到月球？"], "reality-erase.html": ["idea-entropy.html", "信息与熵 · 一条偶尔报错的消息，究竟值多少功？"], "reality-symmetry.html": ["idea-critical.html", "普适性 · 一块磁铁和一瓶流体，怎么会画出同一条曲线？"], "past-venus.html": ["idea-effective.html", "有效理论 · 牛顿没算准水星，为什么还能把飞船送到月球？"], "patterns.html": ["idea-symmetry.html", "对称性 · 把实验推迟到明天，为什么会牵扯到能量守恒？"], "past-heat.html": ["idea-entropy.html", "信息与熵 · 一条偶尔报错的消息，究竟值多少功？"]};
  if(toolbar&&ideaRoutes[page]){
    const [dest,title]=ideaRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">跨章追问 · ${title} →</a>`));
  }
  const frontierRoutes={"eq-gravity-field.html": ["front-cone.html", "相隔一公里的两声雷，哪一声先响？"], "eq-standard.html": ["front-field.html", "真空里量一次电荷，为什么还要问尺子多短？"], "mind-page.html": ["front-holo.html", "剪断量子纠缠，空间也会裂开吗？"], "stories/supernovae.html": ["front-sky.html", "宇宙有多快，为什么量出两个答案？"], "open-dark.html": ["front-xenon.html", "地下的一次闪光，够不够发现暗物质？"], "instrument-cloud.html": ["front-mirror.html", "为什么大爆炸之后还有东西剩下？"], "stories/solar-neutrinos.html": ["front-mass.html", "知道三个人的体重差，能称出最轻的那个吗？"]};
  if(toolbar&&frontierRoutes[page]){
    const [dest,title]=frontierRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">前沿追问 · ${title} →</a>`));
  }
  const instrumentRoutes={"stories/jovian.html": ["instrument-scope.html", "伽利略望远镜"], "stories/prism.html": ["instrument-prism.html", "牛顿棱镜"], "stories/earth-mass.html": ["instrument-balance.html", "卡文迪许扭秤"], "stories/ether.html": ["instrument-fringe.html", "迈克耳孙干涉仪"], "math-dirac.html": ["instrument-cloud.html", "威尔逊云室"], "observe-beam.html": ["instrument-mass.html", "质谱仪"], "stories/radio.html": ["instrument-radio.html", "射电望远镜"], "stories/chirp.html": ["instrument-strain.html", "引力波探测器"]};
  if(toolbar&&instrumentRoutes[page]){
    const [dest,title]=instrumentRoutes[page];
    toolbar.after(node('div','history-back',`<a href="${url}${dest}">虚拟实验室 · ${title} →</a>`));
  }
  layout();
})();
