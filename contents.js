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
  [
    "椭圆",
    "Ellipse",
    "到两个焦点的距离之和固定的平面曲线。行星轨道近似椭圆，太阳在其中一个焦点。"
  ],
  [
    "轨道",
    "Orbit",
    "天体相对选定参考系运动时画出的路径。"
  ],
  [
    "木卫一",
    "Io",
    "木星的四颗伽利略卫星中最靠近木星的一颗。进出木星阴影的时刻可用于研究光的传播。"
  ],
  [
    "卫星",
    "Satellite",
    "绕行星等天体运行的天然或人造物体。"
  ],
  [
    "光速",
    "Speed of light",
    "真空中的光速 c 固定为每秒 299,792,458 米。介质中的光传播速度可以不同。"
  ],
  [
    "扭秤",
    "Torsion balance",
    "把微弱的力矩转成悬丝的扭转角，借此测量很小的力。"
  ],
  [
    "密度",
    "Density",
    "单位体积内的质量。若讨论粒子数密度，则数的是单位体积内的粒子数。"
  ],
  [
    "近日点",
    "Perihelion",
    "天体绕太阳运行时，轨道上离太阳最近的点。"
  ],
  [
    "进动",
    "Precession",
    "轨道或转轴的方向随时间逐渐转动的现象。"
  ],
  [
    "压强",
    "Pressure",
    "单位面积上垂直于表面的力。帕斯卡等于牛顿每平方米。"
  ],
  [
    "大气压",
    "Atmospheric pressure",
    "空气施加在物体表面上的压强，随海拔与天气变化。"
  ],
  [
    "真空",
    "Vacuum",
    "物质极稀少的空间。实验中的真空仍可能残留少量气体。"
  ],
  [
    "体积",
    "Volume",
    "物体或气体所占的三维空间大小。"
  ],
  [
    "热机",
    "Heat engine",
    "在循环中吸收热量并把其中一部分转化成机械功的装置。"
  ],
  [
    "热源",
    "Heat reservoir",
    "可向系统供热或从中吸热的环境。理想热库在交换热量时温度不变。"
  ],
  [
    "机械功",
    "Mechanical work",
    "力沿位移传递的能量。恒力沿运动方向做的功等于力乘位移。"
  ],
  [
    "温升",
    "Temperature rise",
    "物体温度的增加量。相同能量输入下，热容量大的物体温升更小。"
  ],
  [
    "熵",
    "Entropy",
    "描述宏观状态的物理量。等概率时，玻尔兹曼熵随可实现该状态的微观状态数的对数增加。"
  ],
  [
    "布朗运动",
    "Brownian motion",
    "悬浮微粒受到周围分子不均匀碰撞而出现的无规则运动。"
  ],
  [
    "扩散",
    "Diffusion",
    "微观随机运动导致物质分布逐渐展宽的过程。"
  ],
  [
    "棱镜",
    "Prism",
    "具有不平行折射面的透明光学元件，可使不同波长的光偏向不同方向。"
  ],
  [
    "折射",
    "Refraction",
    "波在介质交界处因传播速度不同而改变方向的现象，垂直入射时方向可以不变。"
  ],
  [
    "干涉",
    "Interference",
    "波或概率幅相加产生增强与减弱的现象，取决于相对相位。"
  ],
  [
    "相位",
    "Phase",
    "标记周期性变化进行到哪一步的量。一整轮对应 360°。"
  ],
  [
    "电流",
    "Electric current",
    "电荷通过某个截面的速率，单位是安培。"
  ],
  [
    "磁场",
    "Magnetic field",
    "描述磁相互作用的场。它可以改变运动电荷的方向，也可以对磁矩施加力矩。"
  ],
  [
    "电磁波",
    "Electromagnetic wave",
    "变化的电场与磁场共同传播形成的波。可见光和无线电波都是例子。"
  ],
  [
    "驻波",
    "Standing wave",
    "空间中振幅分布固定的波动图样，常由两列反向传播的波叠加形成。"
  ],
  [
    "以太",
    "Luminiferous ether",
    "历史上为解释光的传播而假设的介质。现代电磁理论无需这种介质。"
  ],
  [
    "黑体",
    "Blackbody",
    "能吸收全部入射辐射的理想物体。热平衡时它发出的辐射谱只由温度决定。"
  ],
  [
    "光子",
    "Photon",
    "电磁场的能量量子，单个光子的能量等于普朗克常量乘频率。"
  ],
  [
    "频率",
    "Frequency",
    "每秒发生的周期数，单位是赫兹。"
  ],
  [
    "衍射",
    "Diffraction",
    "波通过孔隙或遇到障碍后扩展、叠加产生的空间图样。"
  ],
  [
    "波长",
    "Wavelength",
    "波在空间中完成一次周期变化所对应的距离。"
  ],
  [
    "散射",
    "Scattering",
    "入射粒子或波与物质相互作用后改变传播方向或能量的过程。"
  ],
  [
    "原子核",
    "Atomic nucleus",
    "原子中心的致密部分，带正电，集中了原子绝大部分质量。"
  ],
  [
    "夸克",
    "Quark",
    "组成质子、中子等强子的基本粒子。日常条件下无法把单个夸克分离出来。"
  ],
  [
    "超导",
    "Superconductivity",
    "材料在一定条件下出现零直流电阻、迈斯纳效应等特性的量子相态。"
  ],
  [
    "磁通",
    "Magnetic flux",
    "磁场垂直分量在一个面上的积分。改变磁场方向或面积都能改变它。"
  ],
  [
    "自旋",
    "Spin",
    "量子粒子的内禀角动量。不能把它简单当成小球绕轴自转。"
  ],
  [
    "磁矩",
    "Magnetic moment",
    "描述物体在磁场中取向和相互作用强弱的矢量。"
  ],
  [
    "贝尔不等式",
    "Bell inequality",
    "在局域因果性、设置独立等假设下，多组测量结果的统计关联必须遵守的限制。"
  ],
  [
    "纠缠",
    "Entanglement",
    "复合量子系统的状态无法写成各部分独立状态的概率混合。"
  ],
  [
    "隐变量",
    "Hidden variable",
    "某些理论为补充量子态描述而引入的额外变量。"
  ],
  [
    "光谱",
    "Spectrum",
    "光的强度随波长或频率的分布，其中的谱线可以携带物质成分信息。"
  ],
  [
    "电离",
    "Ionization",
    "原子或分子失去或获得电子，变成离子的过程。"
  ],
  [
    "造父变星",
    "Cepheid variable",
    "亮度周期性变化的一类脉动恒星。经校准后可从周期推断光度。"
  ],
  [
    "光度",
    "Luminosity",
    "天体每单位时间向外辐射的总能量，与观测者的距离无关。"
  ],
  [
    "简并压",
    "Degeneracy pressure",
    "费米子受泡利不相容原理约束而产生的压力，在低温下仍可存在。"
  ],
  [
    "白矮星",
    "White dwarf",
    "许多恒星演化后留下的致密星体，主要依靠电子简并压抵抗引力。"
  ],
  [
    "脉冲星",
    "Pulsar",
    "自转使辐射束周期性扫过我们视线的中子星。"
  ],
  [
    "中子星",
    "Neutron star",
    "主要由极致密核物质组成的恒星遗迹，典型半径约十多千米。"
  ],
  [
    "引力波",
    "Gravitational wave",
    "以光速传播的时空扰动，能使自由物体间的相对距离出现微小变化。"
  ],
  [
    "中微子",
    "Neutrino",
    "电中性、质量极小的基本粒子，极少与普通物质发生相互作用。"
  ],
  [
    "宇宙射线",
    "Cosmic ray",
    "从太空到达地球的高能粒子，主要包括质子和其他原子核。"
  ],
  [
    "红移",
    "Redshift",
    "观测波长比发射波长更长。红移量 z 是波长增加值与原发射波长之比。"
  ],
  [
    "暗物质",
    "Dark matter",
    "由引力效应推断的一类物质，尚未确定其微观身份。"
  ],
  [
    "微波背景",
    "Cosmic microwave background",
    "早期宇宙变得透明后留下的热辐射，随宇宙膨胀红移至今天的微波波段。"
  ],
  [
    "超新星",
    "Supernova",
    "恒星演化中某些剧烈爆发事件。经过校准的 Ia 型超新星可用于测距。"
  ],
  [
    "暗能量",
    "Dark energy",
    "在标准宇宙学框架下解释宇宙加速膨胀的成分，其物理本质仍待研究。"
  ],
  [
    "黑洞",
    "Black hole",
    "具有事件视界的时空区域。从视界内出发的光无法逃到遥远外界。"
  ],
  [
    "量子引力",
    "Quantum gravity",
    "研究引力与时空量子性质的理论方向，仍缺少经实验确立的完整理论。"
  ],
  [
    "弦理论",
    "String theory",
    "以一维弦的量子态描述粒子的候选理论框架，作为自然界的统一描述尚未得到实验证实。"
  ],
  [
    "守恒",
    "Conservation",
    "在指定系统和条件下，某个物理量的总值不随时间改变。"
  ],
  [
    "对称性",
    "Symmetry",
    "对系统施加某种变换后，所讨论的规律或性质保持不变。"
  ],
  [
    "傅里叶",
    "Joseph Fourier",
    "法国数学家和物理学家。他在热传导研究中系统运用三角级数来表示温度分布。"
  ],
  [
    "热力学第二定律",
    "Second law of thermodynamics",
    "孤立系统的宏观熵不会自发降低。局部变得有序时，还要计入环境中的变化。"
  ],
  [
    "比特",
    "Bit",
    "信息量的基本单位。两个等可能的结果中，知道实际发生了哪一个就获得一比特信息。"
  ],
  [
    "阿伏伽德罗常数",
    "Avogadro constant",
    "一摩尔指定粒子所对应的粒子数除以一摩尔，数值为 6.02214076 × 10²³ mol⁻¹。"
  ],
  [
    "角动量",
    "Angular momentum",
    "描述相对某个参考点的转动状态的量。若关于该点的合外力矩为零，角动量守恒。"
  ],
  [
    "广义相对论",
    "General relativity",
    "爱因斯坦提出的引力理论。物质与能量影响时空几何，几何又影响物质与光的运动。"
  ],
  [
    "量子力学",
    "Quantum mechanics",
    "用量子态和测量规则预测物理结果及其概率的理论，能够解释原子光谱与干涉等现象。"
  ],
  [
    "参考系",
    "reference frame",
    "用谁的尺和钟标记位置与时刻。乘客相对座位静止，相对站台却在移动。"
  ],
  [
    "惯性系",
    "inertial frame",
    "在这种参考系里，不受合力的物体会静止或沿直线匀速运动。刹车的车厢就不符合这一点。"
  ],
  [
    "加速度",
    "acceleration",
    "速度每秒怎样变。车速表读数不变，转弯时方向在变，也有加速度。"
  ],
  [
    "动量",
    "momentum",
    "衡量运动物体能在碰撞中传递多少运动，有方向。低速时等于质量乘速度。"
  ],
  [
    "动能",
    "kinetic energy",
    "物体因运动具有的能量。低速下，同一辆车车速加倍，动能变为四倍。"
  ],
  [
    "势能",
    "potential energy",
    "由各部分相对位置决定的能量。抬高重物后，重物和地球这个系统多了引力势能。"
  ],
  [
    "功率",
    "power",
    "每秒转移多少能量。灯泡消耗 10 瓦，表示每秒用掉 10 焦耳电能。"
  ],
  [
    "数量级",
    "order of magnitude",
    "粗看一个数接近 10 的几次方。相差三个数量级，约差一千倍。"
  ],
  [
    "量纲",
    "dimension",
    "一个量由长度、时间等基本量怎样组合成。速度用米每秒或千米每小时，量纲都是长度除以时间。"
  ],
  [
    "无量纲",
    "dimensionless",
    "单位能完全约掉。例如路程与轮子周长之比就是圈数。"
  ],
  [
    "角分",
    "arcminute",
    "把一度分成 60 份，其中一份就是一角分。满月看起来约有 30 角分宽。"
  ],
  [
    "角秒",
    "arcsecond",
    "一角分的六十分之一。约等于在两百米外看一毫米宽的东西所张的角。"
  ],
  [
    "平方反比",
    "inverse square",
    "距离变成两倍，效果只剩四分之一。想想同样的光摊在四倍大的球面上。"
  ],
  [
    "周期",
    "period",
    "重复一次要花的时间。秒针走一圈的周期是 60 秒。"
  ],
  [
    "振幅",
    "amplitude",
    "衡量起伏有多大。弹簧上下振动时，从中间位置到最高点的距离就是振幅。"
  ],
  [
    "叠加原理",
    "superposition principle",
    "在线性系统里，可把各自引起的变化相加。水面上升一厘米和下降一厘米在相遇处可以抵消。"
  ],
  [
    "偏振",
    "polarization",
    "光的电场朝哪些方向振动。旋转偏光镜时某些反光会暗下去。"
  ],
  [
    "光程",
    "optical path length",
    "用真空中的距离表示光积累的相位。在均匀玻璃里，等于路程乘折射率。"
  ],
  [
    "折射率",
    "refractive index",
    "真空光速除以光波波峰在材料中的速度。值为 1.5 时，波峰速度约为真空中的三分之二。"
  ],
  [
    "干涉仪",
    "interferometer",
    "把波分开、再合起来的装置。路程有微小改变，明暗条纹就可能移动。"
  ],
  [
    "分辨率",
    "resolution",
    "分清相邻细节的能力。能发现一个亮点，未必能看清它其实是两颗星。"
  ],
  [
    "电场",
    "electric field",
    "在某处放一个很小的正电荷，它每单位电荷受到的电力，包括大小和方向。"
  ],
  [
    "电荷",
    "electric charge",
    "决定物体怎样参与电磁作用的量。正负两种电荷可以相互抵消，电子带负电。"
  ],
  [
    "磁畴",
    "magnetic domain",
    "磁性材料中许多微小磁矩朝向大致一致的小区。不同小区的效果可能互相抵消。"
  ],
  [
    "磁通量",
    "magnetic flux",
    "衡量穿过一个面的磁场。把线圈转到与均匀磁场平行，穿过圈面的磁通量就为零。"
  ],
  [
    "热力学",
    "thermodynamics",
    "从温度、压强、热和功等整体读数研究能量怎样转移，无需逐个跟踪分子。"
  ],
  [
    "内能",
    "internal energy",
    "物体内部各部分运动和相互作用等带来的能量。整杯水随火车向前跑的动能另算。"
  ],
  [
    "微观状态",
    "microstate",
    "把内部细节也列出来的一种安排。两枚硬币一正一反，可以是正反，也可以是反正。"
  ],
  [
    "涨落",
    "fluctuation",
    "读数围绕平均值的起伏。即使平均每秒收到十颗光子，每秒也未必恰好收到十颗。"
  ],
  [
    "相变",
    "phase transition",
    "许多粒子的整体行为随条件改变而发生质变。水结冰时，分子排列出现了长程秩序。"
  ],
  [
    "临界点",
    "critical point",
    "性质发生关键变化的条件。例如液体和气体的差别在液气临界点消失。"
  ],
  [
    "混沌",
    "chaos",
    "规则确定，接近的起点却可能很快走向不同结果。初始读数有限的精度会限制预报时间。"
  ],
  [
    "涌现",
    "emergence",
    "许多个体相互作用才显出的整体规律。堵车会向后传，单辆车却一直向前开。"
  ],
  [
    "噪声",
    "noise",
    "混在目标信号里的无关变化。同一段天线杂音，换个研究问题也可能成为信号。"
  ],
  [
    "校准",
    "calibration",
    "拿已知的标准和仪器比较，弄清读数对应的实际量。比如先用标准砝码检查秤。"
  ],
  [
    "误差",
    "measurement error",
    "测量值与真值的差。重复测量能减轻随机起伏，却未必能发现整把尺都刻短了。"
  ],
  [
    "不确定度",
    "uncertainty",
    "说明测量结果能精确到什么程度。比较两个读数的差别时，也要看各自可能波动多大。"
  ],
  [
    "残差",
    "residual",
    "实测值减去模型预报值。预报 10，实测 12，残差就是 2。"
  ],
  [
    "相关性",
    "correlation",
    "知道一个量能帮助猜另一个量。两只钟一起变快，也可能是它们同时受温度影响。"
  ],
  [
    "期望值",
    "expectation value",
    "按每种结果出现的概率加权平均。公平骰子的期望点数是 3.5，单次却掷不出这个数。"
  ],
  [
    "指数衰减",
    "exponential decay",
    "每过同样长的时间，剩下同样的比例。例如每分钟减半，80 就依次变成 40、20、10。"
  ],
  [
    "对数",
    "logarithm",
    "问底数要乘方到多少才得到目标数。10 的三次方是 1000，所以 1000 的常用对数是 3。"
  ],
  [
    "梯度",
    "gradient",
    "一个量往哪边增大最快、每走一米增大多少。地图上的陡坡就是高度梯度大的地方。"
  ],
  [
    "微分方程",
    "differential equation",
    "把一个量和它的变化快慢联系起来的等式。例如水温每分钟降多少，取决于它比室温高多少。"
  ],
  [
    "边界条件",
    "boundary condition",
    "事先说明系统边缘受什么限制。细绳两端钉死，就要求两端的位移始终为零。"
  ],
  [
    "初始条件",
    "initial conditions",
    "计算开始时已知的情况。只知道球在哪里还不够，通常还要知道它往哪儿、以多快的速度运动。"
  ],
  [
    "自由度",
    "degree of freedom",
    "描述系统时可以独立改变的量有几个。珠子沿固定铁丝滑动，一个位置数就够了。"
  ],
  [
    "作用量",
    "action",
    "给整段运动轨迹算的数。普通力学里，把每一小段的动能减势能，乘这段时长，再全部相加。"
  ],
  [
    "拉格朗日量",
    "Lagrangian",
    "用来写运动规律的量。常见力学问题里取动能减势能，场论还要描述各处的场怎样相互影响。"
  ],
  [
    "狭义相对论",
    "special relativity",
    "研究匀速直线运动的观察者怎样比较时空读数。他们测得相同的真空光速，却可能不同意两件事是否同时。"
  ],
  [
    "时空",
    "spacetime",
    "把地点和时刻合起来描述事件。只给车站名或只给发车时间，都找不到那次发车。"
  ],
  [
    "固有时",
    "proper time",
    "钟沿自己的旅程实际走过的时间。两只钟再次相遇，直接比较各自累积的读数即可。"
  ],
  [
    "光锥",
    "light cone",
    "在时空图上，从一点发出的光划出信号能到达的边界。倒过来画，也能看出哪些事可能影响这一点。"
  ],
  [
    "类空",
    "spacelike",
    "两件事相距太远，连光都来不及从一处赶到另一处。不同运动状态的人可能给出相反的先后次序。"
  ],
  [
    "曲率",
    "curvature",
    "几何偏离平直的程度。在球面上沿大圆围出三角形，三个角加起来会超过 180 度。"
  ],
  [
    "测地线",
    "geodesic",
    "在弯曲几何中尽可能直的路。地球表面沿赤道前进就是一例。"
  ],
  [
    "等效原理",
    "equivalence principle",
    "在足够小的自由落体实验室里，物体会像在远离引力源的太空中一样漂浮。大范围仍能看出引力差异。"
  ],
  [
    "事件视界",
    "event horizon",
    "黑洞周围的一道因果边界。越过它以后，即便向外发光，信号也到不了遥远的外界。"
  ],
  [
    "施瓦西半径",
    "Schwarzschild radius",
    "不旋转、不带电黑洞的视界半径。质量翻倍，这个半径也翻倍。"
  ],
  [
    "奇点",
    "singularity",
    "广义相对论里常指某些自由落体或光的路径走到有限参数值就无法再延伸。公式里除以零本身还不能判定。"
  ],
  [
    "潮汐力",
    "tidal force",
    "物体不同部位受到的引力有差别，因而被拉长或压扁。月球对地球近侧和远侧的拉力就不同。"
  ],
  [
    "引力透镜",
    "gravitational lensing",
    "前景物体的引力改变光路，使背景星系的像变形、变亮，甚至出现多份。"
  ],
  [
    "多普勒效应",
    "Doppler effect",
    "波源和接收者相对运动会改变收到的频率。救护车驶过后，听到的音调会降低。"
  ],
  [
    "光年",
    "light-year",
    "光在真空中一年走过的距离，约九万四千六百亿千米。"
  ],
  [
    "秒差距",
    "parsec",
    "从这个距离看，地球绕太阳的轨道半径垂直于视线时约占一角秒。约合 3.26 光年。"
  ],
  [
    "视差",
    "parallax",
    "换个位置看，近物相对远景挪动的角度。轮流闭一只眼看手指就能观察到。"
  ],
  [
    "吸收线",
    "absorption line",
    "某些颜色的光更容易被沿途物质吸收，在光谱相应位置留下暗线。"
  ],
  [
    "核聚变",
    "nuclear fusion",
    "较轻的原子核结合成较重的核。太阳里氢变成氦的过程能释放能量。"
  ],
  [
    "哈勃常数",
    "Hubble constant",
    "描述今天宇宙膨胀速率的数。在较近的大尺度上，星系距离加倍，平均退行速度也约加倍。"
  ],
  [
    "宇宙学常数",
    "cosmological constant",
    "引力方程中一个固定的项。它可等效为一种宇宙膨胀时能量密度仍不变的成分。"
  ],
  [
    "尺度因子",
    "scale factor",
    "标记宇宙整体伸展程度的比例尺。它翻倍时，随膨胀漂移的两点之间的距离也翻倍。"
  ],
  [
    "暴胀",
    "cosmic inflation",
    "早期宇宙曾极快地加速膨胀的假说。它能解释相距很远的天区为何温度相近，具体机制仍待检验。"
  ],
  [
    "量子场论",
    "quantum field theory · QFT",
    "把量子规律用到遍布空间的场上。场可以多出或少掉一份激发，因此也能描述粒子的产生和消失。"
  ],
  [
    "量子场",
    "quantum field",
    "遵守量子规律的场。电磁场吸收或放出一份特定频率的能量时，就涉及一个光子。"
  ],
  [
    "量子态",
    "quantum state",
    "用来预测各种测量结果及其概率的数学描述。即使已知量子态，也可能猜不中下一次测量。"
  ],
  [
    "波函数",
    "wave function",
    "描述量子态的一种方式。在位置表示下，把它的模平方在一小段上累加，就得到在那里找到粒子的概率。"
  ],
  [
    "概率幅",
    "probability amplitude",
    "带有大小和相位的数，能像箭头一样相加。无法区分的路径要先加这些数，再取模平方求概率。"
  ],
  [
    "叠加态",
    "superposition",
    "几种可能性按一定相位合在同一个量子态中。重新合并路径时，结果可能因相位而增强或抵消。"
  ],
  [
    "退相干",
    "decoherence",
    "环境也留下了路径线索，使只观察系统的人越来越难看到干涉。它还没有回答为何只看见某个结果。"
  ],
  [
    "隧穿",
    "tunneling",
    "按经典力学能量不够翻过的障碍，在量子实验里仍可能在另一侧发现粒子。障碍越厚，通常越难穿过。"
  ],
  [
    "能级",
    "energy level",
    "系统允许测到的某个能量值。原子从高能级降到低能级时，可以把差额交给一个光子。"
  ],
  [
    "跃迁",
    "transition",
    "系统从一个状态换到另一个状态，例如原子吸收光后进入较高能级。"
  ],
  [
    "基态",
    "ground state",
    "给定条件下能量最低的量子态。能量已经最低，某些测量结果仍然会有起伏。"
  ],
  [
    "激发态",
    "excited state",
    "能量高于基态的状态，例如吸收了能量的原子。返回低能级时可能发光。"
  ],
  [
    "算符",
    "operator",
    "作用在状态上的数学操作。代表测量时，它的特殊取值告诉我们可能读到哪些数。"
  ],
  [
    "本征值",
    "eigenvalue",
    "一个操作只把某个非零向量乘上一个数，这个数就是本征值。量子测量可能给出的离散读数就是例子。"
  ],
  [
    "对易",
    "commute",
    "先做甲再做乙，与交换次序的结果相同。先加一再翻倍与先翻倍再加一就不对易。"
  ],
  [
    "局域性",
    "locality",
    "影响只能通过附近逐步传递。在贝尔实验里要具体问，给定共同原因后，本地结果还依赖远处的什么？"
  ],
  [
    "局域模型",
    "local model",
    "贝尔实验中，两端可以共享过去的资料，各自根据本地设置作答，无需得知对方刚选了什么。"
  ],
  [
    "不确定性原理",
    "uncertainty principle",
    "同样制备许多粒子，位置分布压得越窄，动量分布就必须足够宽。换更精密的尺也绕不开。"
  ],
  [
    "泡利不相容原理",
    "Pauli exclusion principle",
    "两个电子不能占据完全相同的单粒子量子态。同一原子轨道能住两个电子，因为自旋状态可不同。"
  ],
  [
    "费米子",
    "fermion",
    "遵守泡利不相容原理的一类粒子，包括电子和夸克。把许多电子挤在一起会迫使它们占用更多状态。"
  ],
  [
    "玻色子",
    "boson",
    "允许许多同类粒子处于同一量子态的一类粒子。激光中许多光子就占据同一模式。"
  ],
  [
    "正电子",
    "positron",
    "电子的反粒子，质量相同，电荷大小相同、符号相反。"
  ],
  [
    "反物质",
    "antimatter",
    "由反粒子组成的物质。反氢原子由反质子和正电子组成。"
  ],
  [
    "湮灭",
    "annihilation",
    "粒子与反粒子相遇后转化成别的粒子。例如电子和正电子可以转化为两个光子，能量仍有去处。"
  ],
  [
    "衰变",
    "decay",
    "不稳定的粒子或原子核自发转化成别的粒子。能预测一大群的变化比例，却难指定某一颗的时刻。"
  ],
  [
    "质子",
    "proton",
    "带一个单位正电荷的粒子。氢最常见的原子核就是一颗质子。"
  ],
  [
    "中子",
    "neutron",
    "原子核中不带净电荷的粒子。它和质子质量接近，内部也有夸克。"
  ],
  [
    "强相互作用",
    "strong interaction",
    "把夸克束缚成质子和中子等粒子的作用。它的剩余效果还把质子和中子结合在原子核内。"
  ],
  [
    "弱相互作用",
    "weak interaction",
    "能改变粒子种类的一种基本作用。自由中子变为质子、电子和反中微子就靠它。"
  ],
  [
    "胶子",
    "gluon",
    "在夸克之间传递强相互作用的粒子。胶子之间也能直接发生强相互作用。"
  ],
  [
    "强子",
    "hadron",
    "由夸克和胶子等组成的粒子，质子、中子都是例子。"
  ],
  [
    "重子",
    "baryon",
    "普通重子中，夸克数减去反夸克数等于三。质子和中子就属于这一类。"
  ],
  [
    "轻子",
    "lepton",
    "不参加强相互作用的一类基本粒子。电子和中微子都是轻子。"
  ],
  [
    "标准模型",
    "Standard Model",
    "描述已知基本粒子以及电磁、弱、强三种作用的理论框架。它还没有把引力纳入其中。"
  ],
  [
    "希格斯场",
    "Higgs field",
    "即使在真空中平均值也不为零的场。电子等基本粒子与它的相互作用和自身质量有关。"
  ],
  [
    "希格斯粒子",
    "Higgs boson",
    "希格斯场的一份激发。它很快衰变，实验者从留下的其他粒子反推它的质量。"
  ],
  [
    "电弱理论",
    "electroweak theory",
    "把电磁和弱相互作用写进同一个框架，曾预言中微子撞到物质后仍以中微子离开的过程。"
  ],
  [
    "大统一理论",
    "grand unified theory",
    "尝试把强、弱和电磁作用归到同一套规则下的一类猜想。多数方案还不包括引力。"
  ],
  [
    "规范场",
    "gauge field",
    "允许各地独立选取某些数学约定时，用来比较相邻地点状态的场。电磁势是一个例子。"
  ],
  [
    "耦合",
    "coupling",
    "两个系统彼此影响的联系。两只摆用弹簧连起来，一只摆就能把能量交给另一只。"
  ],
  [
    "耦合常数",
    "coupling constant",
    "描述相互作用强弱的参数。量子场论中，换一个探测尺度，测得的有效强度也可能改变。"
  ],
  [
    "精细结构常数",
    "fine-structure constant · α",
    "衡量电磁作用强弱、不带单位的数。低能下约为 1/137，能影响原子谱线间的细小间距。"
  ],
  [
    "重整化",
    "renormalization",
    "先用一些实测量固定理论参数，改变计算所能分辨的尺度时相应调整参数，再检验对其他读数的预测。"
  ],
  [
    "有效理论",
    "effective theory",
    "在指定尺度和精度内保留重要影响的理论。算水波时可以先用密度和流速，不逐个追踪分子。"
  ],
  [
    "量子电动力学",
    "quantum electrodynamics · QED",
    "描述光和带电粒子如何相互作用的量子理论，可用来计算氢原子能级的细微差别。"
  ],
  [
    "量子色动力学",
    "quantum chromodynamics · QCD",
    "描述夸克和胶子之间强相互作用的理论。“色”是区分相互作用性质的标签，眼睛看不到。"
  ],
  [
    "虚粒子",
    "virtual particle",
    "某些近似计算中用来表示中间过程的记号。实验末端不能像接收一颗飞来的光子那样直接接收它。"
  ],
  [
    "真空涨落",
    "vacuum fluctuations",
    "即使场处在最低能量状态，重复测量某些量仍会得到分散的读数。"
  ],
  [
    "卡西米尔力",
    "Casimir force",
    "由电磁涨落和材料响应等产生的物体间作用力。两块相距很近的平板是典型例子。"
  ],
  [
    "自发对称性破缺",
    "spontaneous symmetry breaking",
    "规律同等对待多个方向，系统实际却选定一个。竖直细杆受压向某一侧弯曲就是直观类比。"
  ],
  [
    "宇称",
    "parity",
    "把三个空间坐标同时反号的变换所关联的性质。结合旋转，可以用镜子里的实验来理解。"
  ],
  [
    "普朗克常数",
    "Planck constant · h",
    "把光的频率换成单个光子能量的比例常数。频率加倍，每个光子的能量也加倍。ℏ 等于 h 除以 2π。"
  ],
  [
    "普朗克长度",
    "Planck length",
    "用光速、引力常数和约化普朗克常数组合出的长度，约 1.6 × 10⁻³⁵ 米。还没有实验证明它是最小刻度。"
  ],
  [
    "圈量子引力",
    "loop quantum gravity",
    "尝试把几何本身量子化的研究方案。某些面积有分立的可能读数，这一预测仍待实验检验。"
  ],
  [
    "因果集",
    "causal set",
    "用一批分立事件和哪些事件能影响哪些事件来描述时空的模型。事件之间未必都能排出先后。"
  ],
  [
    "全息对偶",
    "holographic duality",
    "在某些理论中，有引力的空间内部与少一维的边界理论能描述同一套物理。能否直接用于我们的宇宙仍是问题。"
  ],
  [
    "霍金辐射",
    "Hawking radiation",
    "量子场在黑洞时空中的理论预言。远方会收到近似热辐射，孤立黑洞因而逐渐失去质量。"
  ],
  [
    "轴子",
    "axion",
    "为解释强相互作用中某种对称性为何保持得如此好而提出的假想粒子，也是暗物质候选者。"
  ],
  [
    "量子比特",
    "qubit",
    "量子信息的基本单位。按指定方式读出得到 0 或 1，换一种测法还能看出相位的影响。"
  ],
  [
    "量子纠错",
    "quantum error correction",
    "把一个量子态的资料分散到多个系统里，让一部分出错时仍有机会恢复原态。"
  ],
  [
    "停机问题",
    "halting problem",
    "给出任意程序和输入，能否总在有限时间内判断它最终会不会停？没有适用于全部情况的通用算法。"
  ],
  [
    "可逆计算",
    "reversible computation",
    "根据输出能唯一找回输入的计算。把 0 和 1 都改成 0 就丢了原来的信息。"
  ],
  [
    "像素",
    "pixel",
    "一张数字图像中单独记录颜色或明暗的最小图格。把照片放大到能看见小方块，就能看出一格格的排列。"
  ],
  [
    "动力系统",
    "dynamical system",
    "给一个初始状态，再指定它怎样随时间更新。钟摆的角度和速度就能构成这样的状态。"
  ],
  [
    "肌电信号",
    "electromyogram · EMG",
    "肌肉活动伴随的电变化。用电极记录它，可以给动作开始的时刻做标记。"
  ],
  [
    "准备电位",
    "readiness potential",
    "把多次自主动作前的脑电记录对齐并平均后，常见的一段缓慢变化。它的起点未必就是一次决定的时刻。"
  ],
  [
    "参数",
    "parameter",
    "模型里用来指定具体条件的数。同一个降温公式，换个保温杯，表示散热快慢的参数就得换。"
  ],
  [
    "极限",
    "limit",
    "不断继续某个过程时，结果可以任意接近的目标值。0.9、0.99、0.999 这样写下去，极限是 1。"
  ],
  [
    "对照",
    "control comparison",
    "有意让两次实验只在关心的条件上不同，帮助判断读数为何变化。比如给同一台仪器轮流接通和断开信号源。"
  ],
  [
    "公理",
    "axiom",
    "一套推理选定的出发点。在这套推理里先接受它，其他结论再由它和推理规则导出。"
  ],
  [
    "焦距",
    "focal length",
    "平行于主轴的光经过会聚薄透镜后聚到一点。从透镜中心到这一点的距离就是焦距。"
  ],
  [
    "物距",
    "object distance",
    "在薄透镜实验中，物体到透镜中心沿主轴方向的距离。把书移近放大镜，物距就减小。"
  ],
  [
    "实像",
    "real image",
    "光线实际会聚形成的像。放一张白纸在那里就能接住它。"
  ],
  [
    "虚像",
    "virtual image",
    "光线的反向延长线会合形成的像。人能看见镜中的脸，却无法在镜后用纸接住这张脸。"
  ],
  [
    "纠缠熵",
    "entanglement entropy",
    "当整体处在纯态时，只看其中一部分会因纠缠而缺少多少信息，可以用这个量表示。"
  ],
  [
    "纯态",
    "pure state",
    "可以用一个量子态向量完整描述的状态。即使制备完全一样，某些测量仍有多种可能结果。"
  ],
  [
    "模拟读数",
    "simulated reading",
    "根据给定的模型和条件算出的仪器示例值。它可以帮助练习判断，不能当作历史实验的原始记录。"
  ]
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

  function termCard([zh,en,def]){
    const card=node('div','rp-entry',`<strong>${zh}</strong><small>${en}</small><p>${def}</p>`);
    const row=routes.find(r=>r[1].includes(zh));
    if(row)card.append(routeLinks(row));
    return card;
  }
  const pageText=document.querySelector('main')?.textContent||'';
  const localTerms=glossary.filter(([name])=>pageText.includes(name))
    .sort((a,b)=>pageText.indexOf(a[0])-pageText.indexOf(b[0]));
  function openTerms(local){
    const box=node('div','rp-gloss','<h2></h2><input type="search" placeholder="输入中文、英文或缩写" aria-label="检索术语">');
    const terms=local?localTerms:glossary;
    box.querySelector('h2').textContent=(local?'本页术语':'全书术语')+' · '+terms.length;
    if(current){
      const flip=node('button','rp-launch',local?'看全书术语':'只看本页');
      flip.type='button';flip.onclick=()=>openTerms(!local);
      box.append(flip,node('p','','正文里带虚线的词，点一下就能查看释义。'));
    }
    const cards=terms.map(t=>termCard(t));
    const miss=node('p','','没有匹配的词条');miss.hidden=true;
    box.append(...cards,miss);show(box);
    const input=box.querySelector('input');
    input.oninput=()=>{
      cards.forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(input.value.trim().toLowerCase()));
      miss.hidden=cards.some(c=>!c.hidden);
    };
  }
  dictionary.onclick=()=>openTerms(false);
  if(current){
    const tip=node('div','rp-tip');document.body.append(tip);tip.hidden=true;
    const visibleTerms=new Set(),foldedTerms=new Set(), words=[...glossary].sort((a,b)=>b[0].length-a[0].length);
    const pattern=new RegExp(words.map(w=>w[0]).join('|'),'g');
    for(const p of document.querySelectorAll('main p,main li,main figcaption,main dd,main .plain-example')){
      if(p.closest('nav,footer,button,a,label,svg,[aria-live],[role=status],.refs,.kicker,.result'))continue;
      const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);
      const nodes=[];
      while(walker.nextNode()){
        const el=walker.currentNode.parentElement;
        if(!el.closest('a,button,label,summary,select,output,code,math,svg,sup,sub,script,style,[aria-live],[role=status]') && el.closest('p,li,figcaption,dd,.plain-example')===p)nodes.push(walker.currentNode);
      }
      const used=p.closest("details")?foldedTerms:visibleTerms;
      let count=0;
      for(const n of nodes){
        const frag=document.createDocumentFragment();let offset=0;
        for(const m of n.data.matchAll(pattern)){
          const zh=m[0];
          if(used.has(zh)||count>=2)continue;
          used.add(zh);count++;
          const t=words.find(w=>w[0]===zh);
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
    if(localTerms.length){
      const terms=node('button','','本页术语 · '+localTerms.length);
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
    script.src=new URL('search-data.js?v=56',url);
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
