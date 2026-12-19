(() => {
  const groups = [
  [
    "天空里的记录",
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
    "热怎样从一杯水里走出来",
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
    "光、磁与场",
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
    "走进原子",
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
    "用微观规律读一颗星",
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
    "把宇宙本身当作实验",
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
    "循环还没有结束",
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
    "发现怎样推进",
    [
      [
        "01",
        "method.html",
        "发现怎样推进 · 从现象到新的理解"
      ]
    ]
  ],
  [
    "现象与记录",
    [
      [
        "01",
        "finds.html",
        "意外发现 · 伦琴、贝克勒尔、奥斯特、宇宙微波背景与脉冲星"
      ],
      [
        "02",
        "trace-xray.html",
        "X 射线 · 一张影子，能告诉你里面藏了什么吗？"
      ],
      [
        "03",
        "trace-uranium.html",
        "放射性 · 抽屉里的底片，究竟排除了什么？"
      ],
      [
        "04",
        "trace-dipole.html",
        "宇宙微波背景 · 天空几乎一样亮，怎么量出我们正在飞？"
      ],
      [
        "05",
        "trace-mercury.html",
        "超导 · 仪表指着零，电阻就真的消失了吗？"
      ],
      [
        "06",
        "trace-pulse.html",
        "脉冲星 · 同一声宇宙节拍，为什么迟到了三次？"
      ],
      [
        "07",
        "trace-hall.html",
        "量子霍尔效应 · 一块有杂质的硅，怎么成了电阻的尺子？"
      ],
      [
        "08",
        "life-gps.html",
        "手机导航 · 手机定位，为什么要用到相对论？"
      ],
      [
        "09",
        "life-magnet.html",
        "两块磁铁 · 还隔着一段空气，手怎么就感到了推力？"
      ],
      [
        "10",
        "life-window.html",
        "玻璃与金属 · 为什么白天能看穿窗户，晚上却看见自己？"
      ],
      [
        "11",
        "life-chip.html",
        "芯片里的绝缘层 · 晶体管越小，关掉的电为什么还会漏？"
      ],
      [
        "12",
        "life-sun.html",
        "太阳的寿命 · 太阳一直在发光，怎么还没有烧完？"
      ],
      [
        "13",
        "life-wall.html",
        "手掌与墙 · 原子里面那么空，为什么手穿不过墙？"
      ],
      [
        "14",
        "odd-ice.html",
        "浮冰 · 为什么湖面先结冰，鱼却能在下面过冬？"
      ],
      [
        "15",
        "odd-freeze.html",
        "热水结冰 · 热水有时先结冰，究竟是哪一步抢了先？"
      ],
      [
        "16",
        "odd-bike.html",
        "自行车 · 自行车向右倒，为什么先要把车头转向右边？"
      ],
      [
        "17",
        "odd-flight.html",
        "倒飞的飞机 · 机翼翻过来，升力也一定翻过来吗？"
      ],
      [
        "18",
        "odd-rope.html",
        "绳上的波 · 波峰跑过整条绳子，线结为什么留在原地？"
      ],
      [
        "19",
        "odd-reverse.html",
        "时间箭头 · 把每颗粒子的速度都反过来，时间就会倒流吗？"
      ],
      [
        "20",
        "odd-vacuum.html",
        "真空的力 · 把空气抽光，两块金属板之间还会有力吗？"
      ],
      [
        "21",
        "odd-twins.html",
        "全同电子 · 两个电子相遇后，哪一个是刚才那个？"
      ],
      [
        "22",
        "observe-grain.html",
        "原子 · 一滴水里，藏着多高的一座山？"
      ],
      [
        "23",
        "observe-beam.html",
        "电子 · 玻璃管里的一点绿光，怎么拆开了原子？"
      ],
      [
        "24",
        "observe-foil.html",
        "原子核 · 一粒反弹是意外，一排数字呢？"
      ],
      [
        "25",
        "observe-sirius.html",
        "隐形伴星 · 天狼星的脚步为什么时快时慢？"
      ],
      [
        "26",
        "observe-s2.html",
        "黑洞 · 一颗星拐了个弯，银河系中心藏得住什么？"
      ],
      [
        "27",
        "observe-halo.html",
        "暗物质 · 星系的边缘为什么没有慢下来？"
      ]
    ]
  ],
  [
    "仪器与实验",
    [
      [
        "01",
        "instrument-scope.html",
        "伽利略望远镜 · 一颗光点，多久才绕木星一圈？"
      ],
      [
        "02",
        "instrument-prism.html",
        "牛顿棱镜 · 光谱里哪一种颜色最难拐弯？"
      ],
      [
        "03",
        "instrument-balance.html",
        "卡文迪许扭秤 · 一根总也停不准的指针，怎么称地球？"
      ],
      [
        "04",
        "instrument-fringe.html",
        "迈克耳孙干涉仪 · 一面镜子走了多远，为什么要数明暗？"
      ],
      [
        "05",
        "instrument-cloud.html",
        "威尔逊云室 · 一条没有箭头的弧线，怎么认出正电子？"
      ],
      [
        "06",
        "instrument-mass.html",
        "质谱仪 · 氖的原子量为什么不是整数？"
      ],
      [
        "07",
        "instrument-radio.html",
        "射电望远镜 · 每天早到四分钟的杂音，来自哪里？"
      ],
      [
        "08",
        "instrument-strain.html",
        "引力波探测器 · 比质子还小的位移，凭什么相信它？"
      ],
      [
        "09",
        "lab-magnet.html",
        "电磁场 · 两块磁铁之间，哪里指不出北？"
      ],
      [
        "10",
        "lab-slits.html",
        "双缝干涉 · 一个光子一次，条纹从哪里来？"
      ],
      [
        "11",
        "lab-orbit.html",
        "引力轨道 · 把行星扔得多快，它才不会回来？"
      ],
      [
        "12",
        "lab-pendulum.html",
        "混沌双摆 · 只差 0.1°，多久后会各走各路？"
      ],
      [
        "13",
        "lab-relativity.html",
        "相对论 · 两只对准的钟，重逢时还一样吗？"
      ],
      [
        "14",
        "lab-heat.html",
        "热力学 · 打气筒发热，能全怪摩擦吗？"
      ],
      [
        "15",
        "lab-lens.html",
        "光学 · 放大镜为什么会把字倒过来？"
      ],
      [
        "16",
        "lab-cosmos.html",
        "宇宙演化 · 宇宙一直在膨胀，为什么还会减速？"
      ],
      [
        "17",
        "try-galileo.html",
        "伽利略 · 斜面上，滚两秒能走多远？"
      ],
      [
        "18",
        "try-kepler.html",
        "开普勒 · 火星轨道，肉眼能看出不圆吗？"
      ],
      [
        "19",
        "try-rutherford.html",
        "卢瑟福 · 一万次穿过，能抵消一次折返吗？"
      ],
      [
        "20",
        "try-einstein.html",
        "爱因斯坦 · 坐上快车，能看见静止的光吗？"
      ],
      [
        "21",
        "try-bell.html",
        "贝尔 · 两张预先写好的答题卡，能得几分？"
      ],
      [
        "22",
        "decisions.html",
        "回到发现现场"
      ]
    ]
  ],
  [
    "假设与思想实验",
    [
      [
        "01",
        "mind-fall.html",
        "伽利略的落体 · 把两块石头绑在一起，会落得更快吗？"
      ],
      [
        "02",
        "mind-bucket.html",
        "牛顿的水桶 · 桶壁和水彼此静止，水面一定是平的吗？"
      ],
      [
        "03",
        "mind-demon.html",
        "麦克斯韦妖 · 只靠开关小门，能让冷热自己分开吗？"
      ],
      [
        "04",
        "mind-lift.html",
        "爱因斯坦的电梯 · 一部没有窗的电梯，能藏住地球吗？"
      ],
      [
        "05",
        "mind-cat.html",
        "薛定谔的猫 · 盒子里的两种可能，跟抛硬币有什么不同？"
      ],
      [
        "06",
        "mind-friend.html",
        "维格纳的朋友 · 朋友说“我看到了”，门外的人还能测干涉吗？"
      ],
      [
        "07",
        "mind-page.html",
        "黑洞信息悖论 · 两本不同的书落进黑洞，最后还能分清吗？"
      ],
      [
        "08",
        "math-maxwell.html",
        "麦克斯韦与电磁波 · 只测电和磁，能算出光跑多快吗？"
      ],
      [
        "09",
        "math-dirac.html",
        "狄拉克与反物质 · 多出来的负号，能在照片上留下痕迹吗？"
      ],
      [
        "10",
        "math-riemann.html",
        "黎曼与弯曲时空 · 不离开地面，怎样知道脚下是弯的？"
      ],
      [
        "11",
        "math-noether.html",
        "诺特与守恒律 · 滑冰者收回手臂，谁让她转得更快？"
      ],
      [
        "12",
        "math-higgs.html",
        "希格斯与质量峰 · 粒子早已消失，怎样称出它的质量？"
      ],
      [
        "13",
        "math-singularity.html",
        "奇点与无穷大 · 分母变成零，宇宙真的出了问题吗？"
      ],
      [
        "14",
        "idea-symmetry.html",
        "对称性 · 把实验推迟到明天，为什么会牵扯到能量守恒？"
      ],
      [
        "15",
        "idea-action.html",
        "最小作用量 · 光在岸边拐弯之前，怎么知道终点在哪儿？"
      ],
      [
        "16",
        "idea-traffic.html",
        "涌现 · 车都在往前开，堵车的地方为什么往后跑？"
      ],
      [
        "17",
        "idea-critical.html",
        "普适性 · 一块磁铁和一瓶流体，怎么会画出同一条曲线？"
      ],
      [
        "18",
        "idea-zoom.html",
        "重整化 · 每隔一颗磁针就藏起一颗，剩下的还听谁的？"
      ],
      [
        "19",
        "idea-entropy.html",
        "信息与熵 · 一条偶尔报错的消息，究竟值多少功？"
      ],
      [
        "20",
        "idea-effective.html",
        "有效理论 · 牛顿没算准水星，为什么还能把飞船送到月球？"
      ],
      [
        "21",
        "world-orbit.html",
        "多一个空间维度，地球还能绕太阳转吗？"
      ],
      [
        "22",
        "world-light.html",
        "光速只有每秒三十米，冲线成绩该听哪只表的？"
      ],
      [
        "23",
        "world-atom.html",
        "电子重十倍，一杯水会缩小多少？"
      ],
      [
        "24",
        "world-wave.html",
        "把普朗克常数调大，能看见尘埃穿过双缝吗？"
      ],
      [
        "25",
        "world-star.html",
        "引力强一百万倍，恒星还能亮多久？"
      ],
      [
        "26",
        "world-arrow.html",
        "宇宙倒带时，你还记得刚才发生过什么吗？"
      ],
      [
        "27",
        "laws-dimensions.html",
        "三维空间与一维时间 · 在黑暗里点一盏灯，能数出空间有几维吗？"
      ],
      [
        "28",
        "laws-mirror.html",
        "对称性与宇称破缺 · 给外星人打电话，怎样告诉他哪边是左？"
      ],
      [
        "29",
        "laws-speed.html",
        "光速上限与运动学 · 两艘飞船迎面飞来，为什么会有两种接近速度？"
      ],
      [
        "30",
        "laws-alpha.html",
        "精细结构常数的测量 · 只差十亿分之一，两把尺算不算量出了同一个数？"
      ],
      [
        "31",
        "laws-gravity.html",
        "引力为什么这么弱 · 一粒尘埃上的几颗电子，能跟整颗地球拔河吗？"
      ],
      [
        "32",
        "laws-lab.html",
        "宇宙参数实验室 · 把电磁作用调强一倍，还能把原子调回原来大小吗？"
      ],
      [
        "33",
        "laws-measure.html",
        "精细调节与抽样规则 · 抽中了适合自己的宇宙，能证明还有许多宇宙吗？"
      ],
      [
        "34",
        "laws-rules.html",
        "规律、解释与可检验性 · 一张行星表，能逼出唯一的自然定律吗？"
      ],
      [
        "35",
        "thought.html",
        "思想实验的方法"
      ],
      [
        "36",
        "beauty.html",
        "美与真理"
      ],
      [
        "37",
        "patterns.html",
        "自然为什么听从数学"
      ]
    ]
  ],
  [
    "验证与争论",
    [
      [
        "01",
        "forum.html",
        "物理学家的争论 · 光、原子与量子理论的九轮判断"
      ],
      [
        "02",
        "cosmic-forum.html",
        "宇宙学的争论 · 距离、时间与温度"
      ],
      [
        "03",
        "debate-rays.html",
        "牛顿与惠更斯 · 光进入水里，跑得更快还是更慢？"
      ],
      [
        "04",
        "debate-atoms.html",
        "玻尔兹曼与奥斯特瓦尔德 · 能算准气压，就算找到了原子吗？"
      ],
      [
        "05",
        "debate-epr.html",
        "爱因斯坦与玻尔 · 两地的答案，能在出发前写好吗？"
      ],
      [
        "06",
        "debate-orbit.html",
        "水星疑案 · 缺一颗行星，还是要改引力定律？"
      ],
      [
        "07",
        "dispute-space.html",
        "牛顿与莱布尼茨 · 把宇宙往东挪一米，谁能发现？"
      ],
      [
        "08",
        "dispute-box.html",
        "爱因斯坦与玻尔 · 把光关在箱子里称重，能难倒玻尔吗？"
      ],
      [
        "09",
        "dispute-grain.html",
        "玻尔兹曼与奥斯特瓦尔德 · 看不见的原子，怎样让怀疑者改口？"
      ],
      [
        "10",
        "dispute-duration.html",
        "爱因斯坦与柏格森 · 把旋律切成一秒一格，时间还剩下什么？"
      ],
      [
        "11",
        "dispute-horizon.html",
        "霍金与萨斯坎德 · 霍金交出百科全书，黑洞就交出了秘密吗？"
      ],
      [
        "12",
        "dispute-mind.html",
        "彭罗斯与计算主义者 · 能看出机器的盲点，就能证明人心超越机器吗？"
      ],
      [
        "13",
        "rivals.html",
        "科学家群像与争论"
      ]
    ]
  ],
  [
    "被修正的理论",
    [
      [
        "01",
        "past-fire.html",
        "燃素说 · 一块金属变重了，究竟是谁进了瓶子？"
      ],
      [
        "02",
        "past-heat.html",
        "热质说 · 两杯水混合，为什么像在倒一种看不见的液体？"
      ],
      [
        "03",
        "past-wind.html",
        "光以太 · 没有吹来的以太风，能证明以太不存在吗？"
      ],
      [
        "04",
        "past-venus.html",
        "托勒密宇宙 · 金星变成小满月，谁的宇宙图出了错？"
      ],
      [
        "05",
        "past-knot.html",
        "涡旋原子 · 一缕烟打了结，就能成为原子吗？"
      ],
      [
        "06",
        "past-sky.html",
        "稳恒态宇宙 · 如果宇宙一直这样，天空为什么还留着一炉余温？"
      ],
      [
        "07",
        "past-chaos.html",
        "拉普拉斯妖与决定论 · 知道全部定律，能预报一百年后的雨吗？"
      ],
      [
        "08",
        "rethink-shadow.html",
        "牛顿与光 · 隔着墙听得见琴声，为什么看不见琴？"
      ],
      [
        "09",
        "rethink-water.html",
        "流动的以太 · 一条算得很准的公式，能证明以太存在吗？"
      ],
      [
        "10",
        "rethink-pairs.html",
        "爱因斯坦与概率 · 一副预先配好的手套，能解释量子关联吗？"
      ],
      [
        "11",
        "rethink-lambda.html",
        "宇宙常数 · 把宇宙调到静止，它能一直静止吗？"
      ],
      [
        "12",
        "rethink-pauli.html",
        "泡利与中微子 · 看不见的粒子，怎样留下两次闪光？"
      ],
      [
        "13",
        "rethink-hawking.html",
        "霍金的赌约 · 一本棒球百科全书，能偿还黑洞里的信息吗？"
      ],
      [
        "14",
        "models.html",
        "旧理论的兴衰"
      ]
    ]
  ],
  [
    "从宏观到微观",
    [
      [
        "01",
        "scale-planck.html",
        "普朗克长度 · 空间也有最小的格子吗？"
      ],
      [
        "02",
        "scale-atom.html",
        "原子与苹果 · 把苹果放大到地球那么大，原子会有多大？"
      ],
      [
        "03",
        "scale-fall.html",
        "昆虫落地 · 为什么一只小虫掉下桌沿，常能接着走？"
      ],
      [
        "04",
        "scale-heat.html",
        "小动物散热 · 同一条毯子，为什么小个子更容易冷？"
      ],
      [
        "05",
        "scale-peak.html",
        "山的高度 · 为什么地球上没有一百千米高的山？"
      ],
      [
        "06",
        "scale-dense.html",
        "中子星 · 把太阳塞进一座城市，物质会怎样？"
      ],
      [
        "07",
        "scale-round.html",
        "行星的形状 · 为什么小行星像土豆，地球却接近球形？"
      ],
      [
        "08",
        "scale-signal.html",
        "光速与月球 · 和月球上的朋友说话，要等几秒？"
      ],
      [
        "09",
        "scale-sun.html",
        "恒星点火 · 木星再重一点，就能变成第二个太阳吗？"
      ],
      [
        "10",
        "scale-horizon.html",
        "可观测宇宙 · 宇宙才约 138 亿岁，为什么能看到更远的地方？"
      ],
      [
        "11",
        "energy-guide.html",
        "能量从哪里来？ · 19 个问题"
      ],
      [
        "12",
        "emerge-temperature.html",
        "温度与涨落 · 单个分子飞得快，就能说它很热吗？"
      ],
      [
        "13",
        "emerge-flock.html",
        "群体运动 · 领头鸟休息时，谁带整群鸟转弯？"
      ],
      [
        "14",
        "emerge-ising.html",
        "伊辛模型与相变 · 一块磁铁烧热了，里面的小磁针都坏了吗？"
      ],
      [
        "15",
        "emerge-cross.html",
        "渗流与普适性 · 封路和封路口，哪一种更容易让城市瘫痪？"
      ],
      [
        "16",
        "emerge-spots.html",
        "反应扩散与生命起源 · 一个斑点分成了两个，离生命还有多远？"
      ],
      [
        "17",
        "emerge-memory.html",
        "联想记忆与意识 · 一张残缺的脸被认出来时，谁在看它？"
      ],
      [
        "18",
        "emerge-glider.html",
        "元胞自动机与还原论 · 五个亮点都换了位置，飞过去的还是同一个东西吗？"
      ]
    ]
  ],
  [
    "尚未走完的循环",
    [
      [
        "01",
        "open-dark.html",
        "暗物质 · 称出了多余的质量，为什么还找不到它？"
      ],
      [
        "02",
        "open-time.html",
        "时间之箭 · 牛奶散开以后，谁把倒带键拿走了？"
      ],
      [
        "03",
        "open-measure.html",
        "量子测量 · 干涉条纹消失了，哪条路真的发生了？"
      ],
      [
        "04",
        "open-origin.html",
        "宇宙起源 · 从最古老的光里，能看到时间的开头吗？"
      ],
      [
        "05",
        "open-unity.html",
        "万物统一 · 如果引力也有量子性质，该把尺子缩到多短？"
      ],
      [
        "06",
        "mysteries.html",
        "未解之谜地图"
      ],
      [
        "07",
        "limits.html",
        "物理学的边界"
      ],
      [
        "08",
        "front-cone.html",
        "相隔一公里的两声雷，哪一声先响？"
      ],
      [
        "09",
        "front-field.html",
        "真空里量一次电荷，为什么还要问尺子多短？"
      ],
      [
        "10",
        "front-holo.html",
        "剪断量子纠缠，空间也会裂开吗？"
      ],
      [
        "11",
        "front-sky.html",
        "宇宙有多快，为什么量出两个答案？"
      ],
      [
        "12",
        "front-xenon.html",
        "地下的一次闪光，够不够发现暗物质？"
      ],
      [
        "13",
        "front-mirror.html",
        "为什么大爆炸之后还有东西剩下？"
      ],
      [
        "14",
        "front-mass.html",
        "知道三个人的体重差，能称出最轻的那个吗？"
      ],
      [
        "15",
        "reality-order.html",
        "如果只留下事件的先后，能拼回时空吗？"
      ],
      [
        "16",
        "reality-symmetry.html",
        "一把竖起的薄尺，为什么偏偏倒向左边？"
      ],
      [
        "17",
        "reality-code.html",
        "撕掉一角，里面的消息还在吗？"
      ],
      [
        "18",
        "reality-meet.html",
        "三条线差一点相交，值得相信吗？"
      ],
      [
        "19",
        "reality-axion.html",
        "为什么要给暗物质调收音机？"
      ],
      [
        "20",
        "reality-dawn.html",
        "宇宙才两亿多岁，怎么就点亮了这么亮的星系？"
      ],
      [
        "21",
        "reality-selection.html",
        "如果宇宙不适合生命，谁会坐在这里提问？"
      ],
      [
        "22",
        "reality-now.html",
        "迎面走来的两个人，能相差好几天吗？"
      ],
      [
        "23",
        "reality-clock.html",
        "没有宇宙外面的钟，宇宙怎么走时？"
      ],
      [
        "24",
        "reality-erase.html",
        "把一个比特清零，热去了哪里？"
      ],
      [
        "25",
        "reality-bridge.html",
        "传走一个量子态，算不算穿过虫洞？"
      ],
      [
        "26",
        "reality-alpha.html",
        "费曼惦记的 137，藏在哪一条谱线里？"
      ],
      [
        "27",
        "reality-landscape.html",
        "如果所有方程都能成立，哪一个世界是我们的？"
      ],
      [
        "28",
        "grain-zeno.html",
        "芝诺与无限分割 · 到家以前，要经过无穷多个路口吗？"
      ],
      [
        "29",
        "grain-planck.html",
        "普朗克长度与量纲 · 只靠三条常数，能算出宇宙的最小像素吗？"
      ],
      [
        "30",
        "grain-boost.html",
        "离散结构与洛伦兹对称性 · 如果时空是一张方格纸，谁有资格说它是正方形？"
      ],
      [
        "31",
        "grain-chain.html",
        "因果集与最长链 · 擦掉时间戳，还能读出哪条路经历得最久吗？"
      ],
      [
        "32",
        "grain-spin.html",
        "圈量子引力的几何谱 · 如果面积有一格，为什么下一档未必是两格？"
      ],
      [
        "33",
        "grain-surface.html",
        "黑洞熵与全息界 · 给黑洞加一倍半径，能多存几本书？"
      ],
      [
        "34",
        "grain-arcs.html",
        "纠缠与几何 · 两段互不接触的线，怎么会在深处连起来？"
      ],
      [
        "35",
        "grain-burst.html",
        "伽马暴与传播检验 · 一颗迟到的光子，能告诉我们空间有颗粒吗？"
      ],
      [
        "36",
        "vacuum-noise.html",
        "真空涨落与压缩光 · 把最后一束光挡住，仪器为什么还有读数？"
      ],
      [
        "37",
        "vacuum-fluid.html",
        "卡西米尔力的方向 · 两块互相吸引的材料，泡进液体就能互相推开吗？"
      ],
      [
        "38",
        "vacuum-lamb.html",
        "兰姆位移与虚粒子 · 氢原子里差出来的那一点，真是虚粒子撞出来的吗？"
      ],
      [
        "39",
        "vacuum-unruh.html",
        "昂鲁效应 · 同一片真空，为什么加速的温度计会热？"
      ],
      [
        "40",
        "vacuum-higgs.html",
        "场的底值与自相互作用 · 找到了希格斯粒子，为什么还要找两颗一起出现？"
      ],
      [
        "41",
        "vacuum-offset.html",
        "宇宙学常数问题 · 把能量零点往上挪，宇宙会察觉吗？"
      ],
      [
        "42",
        "vacuum-bubble.html",
        "假真空与成核 · 真空如果只是暂时稳定，怎样才算逃出了谷底？"
      ],
      [
        "43",
        "cosledger-mirror.html",
        "多普勒效应与做功 · 一面后退的镜子，能从光里拿走多少能量？"
      ],
      [
        "44",
        "cosledger-tower.html",
        "引力红移与守恒量 · 光爬上高塔变红了，再让它回来呢？"
      ],
      [
        "45",
        "cosledger-pulse.html",
        "宇宙时间膨胀 · 远方的超新星，为什么谢幕得格外慢？"
      ],
      [
        "46",
        "cosledger-thermometer.html",
        "微波背景的降温 · 怎样给一百多亿年前的天空量体温？"
      ],
      [
        "47",
        "cosledger-pressure.html",
        "压强与局部守恒 · 没有活塞，宇宙里的光在对谁做功？"
      ],
      [
        "48",
        "cosledger-curve.html",
        "空间曲率与标准尺 · 宇宙真是平的，拿什么尺子量过？"
      ],
      [
        "49",
        "cosledger-fate.html",
        "几何与宇宙命运 · 三座平直的宇宙，会有同一个结局吗？"
      ],
      [
        "50",
        "tempo-echo.html",
        "自旋回波 · 已经消失的信号，怎么会自己回来？"
      ],
      [
        "51",
        "tempo-heat.html",
        "熵与涨落 · 两块金属贴在一起，热量怎么知道该往哪边走？"
      ],
      [
        "52",
        "tempo-record.html",
        "记录与记忆 · 为什么相机里只有昨天的照片？"
      ],
      [
        "53",
        "tempo-dawn.html",
        "宇宙初态 · 早期宇宙那么热，为什么还说它熵很低？"
      ],
      [
        "54",
        "tempo-train.html",
        "相对同时性 · 两道闪电，谁有资格说它们同时发生？"
      ],
      [
        "55",
        "tempo-pendulum.html",
        "量子引力的时间难题 · 只剩一只摆，能给整个宇宙报时吗？"
      ],
      [
        "56",
        "tempo-pair.html",
        "纠缠与关系时间 · 两只停住的表，怎样显出一段旋律？"
      ],
      [
        "57",
        "cause-halt.html",
        "拉普拉斯妖与停机问题 · 知道每一步的规则，能预知机器终有一天会停吗？"
      ],
      [
        "58",
        "cause-digits.html",
        "混沌与信息 · 一台从不掷硬币的机器，能吐出一串硬币结果吗？"
      ],
      [
        "59",
        "cause-guess.html",
        "量子随机性 · 一串各占一半的零和一，谁能提前猜中？"
      ],
      [
        "60",
        "cause-missing.html",
        "贝尔检验与漏检 · 两台不会通信的机器，怎样赢下百分之百的贝尔游戏？"
      ],
      [
        "61",
        "cause-late.html",
        "延迟选择与量子擦除 · 第二天才拿到的名单，能改变昨天的照片吗？"
      ],
      [
        "62",
        "cause-switch.html",
        "量子开关 · 两道工序，能不能连先后次序也一起干涉？"
      ],
      [
        "63",
        "cause-agency.html",
        "准备电位与自由意志 · 手指还没动，大脑已经替你决定了吗？"
      ],
      [
        "64",
        "compute-universe.html",
        "数字物理学 · 如果宇宙在计算，它的程序写在哪里？"
      ],
      [
        "65",
        "compute-speed.html",
        "量子速度极限 · 一只钟最快能跳多少次？"
      ],
      [
        "66",
        "compute-laptop.html",
        "终极计算机模拟器 · 一公斤物质，最多能做多少次计算？"
      ],
      [
        "67",
        "compute-reverse.html",
        "可逆计算 · 把计算倒放，能把热也收回来吗？"
      ],
      [
        "68",
        "compute-grover.html",
        "量子加速 · 量子计算机找到答案后，为什么还会把它弄丢？"
      ],
      [
        "69",
        "compute-hyper.html",
        "超计算与停机问题 · 每一步只用上一步一半的时间，能算完无穷步吗？"
      ],
      [
        "70",
        "compute-self.html",
        "自指与宇宙模拟 · 宇宙能不能提前告诉你，你会按哪一个按钮？"
      ]
    ]
  ],
  [
    "档案、方程与串读",
    [
      [
        "01",
        "people.html",
        "物理学家人物志"
      ],
      [
        "02",
        "chronicle.html",
        "物理发现时间轴"
      ],
      [
        "03",
        "papers.html",
        "经典论文精读"
      ],
      [
        "04",
        "atlas.html",
        "三条路线 · 从牛顿、卡诺、法拉第到黑洞热力学"
      ],
      [
        "05",
        "clocks.html",
        "天上的钟"
      ],
      [
        "06",
        "invisible.html",
        "看不见的东西"
      ],
      [
        "07",
        "light.html",
        "光究竟是什么"
      ],
      [
        "08",
        "arrow.html",
        "时间为什么有方向"
      ],
      [
        "09",
        "forces.html",
        "世界可以被统一吗"
      ],
      [
        "10",
        "eq-force.html",
        "牛顿第二定律 · 松开手，车为什么还在走？"
      ],
      [
        "11",
        "eq-gravity.html",
        "万有引力定律 · 为什么月亮一直在掉，却没掉下来？"
      ],
      [
        "12",
        "eq-heat.html",
        "傅里叶热方程 · 热斑为什么先丢掉细节？"
      ],
      [
        "13",
        "eq-maxwell.html",
        "麦克斯韦方程组 · 电容器的两块板之间，电流去了哪里？"
      ],
      [
        "14",
        "eq-entropy.html",
        "玻尔兹曼熵公式 · 一枚硬币和一杯牛奶，怎样共用一行数学？"
      ],
      [
        "15",
        "eq-energy.html",
        "质能关系 · 给一只盒子充电，秤会变重吗？"
      ],
      [
        "16",
        "eq-gravity-field.html",
        "爱因斯坦场方程 · 一颗遥远的星，为什么会被看见两次？"
      ],
      [
        "17",
        "eq-schrodinger.html",
        "薛定谔方程 · 同一种材料，磨小后为什么会换颜色？"
      ],
      [
        "18",
        "eq-dirac.html",
        "狄拉克方程 · 为什么给电子写方程，会多出一个世界？"
      ],
      [
        "19",
        "eq-standard.html",
        "标准模型拉格朗日量 · 找到希格斯粒子，为什么还得再找它一次？"
      ]
    ]
  ]
];;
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
      <a class="ri-method" href="${url}method.html">发现怎样推进</a>
      <a class="ri-start" href="${url}book.html">全书概览 <span>七编 · 39 章</span></a>
      <a class="ri-scale" href="${url}scale-atom.html#atlas">◎　宇宙尺度浏览器 →</a>
    </div>`;
  const list=panel.querySelector('.ri-list');
  const search=panel.querySelector('input');
  const sections=groups.map(([title,items],i)=>{
    const el=document.createElement('details');
    const number=i<7?'第'+'一二三四五六七'[i]+'编':items.length+'篇';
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
  ;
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
  let wantTerms=false;
  dictionary.onclick=()=>{wantTerms=true;startRest()};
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

  function annotate(){
  const glossary=window.physicsGlossary;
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
    if(toolbar&&localSet.size){
      const terms=node('button','','本页术语 · '+localSet.size);
      terms.type='button';terms.onclick=()=>openTerms(true);
      toolbar.querySelectorAll('button')[1].after(terms);
    }
    if(wantTerms)openTerms(false);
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
  search.oninput=()=>{if(search.value.trim())loadText();filter()};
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
  const cycleSteps=['现象','假设','实验','验证','修正','新的理解'];
  const chapterCycle={
    'stories/mars.html':['现象','宏观 · 天空','先记下火星偏了八角分的位置，再问圆轨道这个假设还站不站得住。'],
    'stories/jovian.html':['实验','宏观 · 天空','把几个夜晚的图叠在一起，检验这些光点是不是跟着木星走。'],
    'stories/light-clock.html':['验证','宏观 · 天空','地球靠近或远离木星时，迟到的时刻应当改变方向。'],
    'stories/earth-mass.html':['实验','宏观 · 地面','找不到另一颗地球，就用已知质量的球设计一次可以比较的测量。'],
    'stories/mercury.html':['修正','宏观 · 时空','账本里剩下的进动足够稳定，引力理论要为此改写。'],
    'stories/air.html':['现象','地面','先量出玻璃管里的水银柱，再问头顶的空气有多重。'],
    'stories/gas.html':['实验','地面','堵住针筒，改变体积，看压强怎样跟着变。'],
    'stories/carnot.html':['假设','热机','再巧的蒸汽机，也要面对一条由温差写下的上限。'],
    'stories/joule.html':['验证','热与功','桨轮做过的功，要能在水温的升高里对上账。'],
    'stories/demon.html':['假设','热与时间','只靠开关小门，冷热会不会自己分开。'],
    'stories/brown.html':['验证','分子','静止的水里，微粒仍在抖。分子碰撞这个解释要能算出抖动的幅度。'],
    'stories/prism.html':['现象','光','先分清颜色是玻璃加上去的，还是白光里原来就有的。'],
    'stories/interference.html':['实验','光','让两束光相遇，看暗纹是否出现。'],
    'stories/compass.html':['现象','磁','通电以后，指南针转了向。先把这个偏转记清楚。'],
    'stories/radio.html':['验证','电磁波','若场能离开导线，屋子另一端的金属环也应当跳出火花。'],
    'stories/ether.html':['修正','光与时空','仪器精巧到能看见条纹移动，条纹却没有按以太风的预言移动。'],
    'stories/blackbody.html':['现象','微观的开端','炉孔的光比整块铁更有规律，旧的辐射公式在这里对不上。'],
    'stories/photoelectric.html':['验证','光与电子','更亮的红灯仍赶不走电子，频率才是这道门槛。'],
    'stories/matter-wave.html':['验证','物质','电子撞上晶体后出现亮峰，波长要能被两把尺量到同一个数。'],
    'stories/foil.html':['修正','原子','粒子被薄金箔送回来，原子内部的结构要改写。'],
    'stories/superconductor.html':['现象','凝聚态','电阻消失以后，还要再量一次磁场，才能判断发生了什么。'],
    'stories/silver.html':['实验','量子','若小磁针可以朝任何方向，银原子不该只留下两道。'],
    'stories/bell.html':['验证','量子关联','两地的计数要能判定，答案是不是出发前就写好了。'],
    'stories/solar-lines.html':['现象','恒星','太阳光里的黑线，要先和实验室里的谱线对上。'],
    'stories/starlight.html':['修正','恒星','氢很多，谱线却可能很弱。读成分的方法要改。'],
    'stories/cepheids.html':['验证','距离','脉动的快慢要先被校准，才能当作量距离的尺。'],
    'stories/white-dwarf.html':['假设','恒星内部','炉火熄灭以后，恒星靠什么撑住自身。'],
    'stories/pulsar-discovery.html':['现象','恒星遗迹','一段不干净的记录，要靠下一夜的重复观测来确认。'],
    'stories/binary-clock.html':['验证','引力波','双星周期的长期变化，要和引力波带走能量的预言对照。'],
    'stories/solar-neutrinos.html':['修正','太阳内部','探测器少收到中微子，可能是太阳模型，也可能是粒子的身份。'],
    'stories/cosmic-rays.html':['现象','高空','验电器升得越高，漏电越快。先把这个现象和气压变化分开。'],
    'stories/redshift.html':['现象','星系','越远的星系，谱线往往越偏红。先把这组记录量清楚。'],
    'stories/rotations.html':['修正','星系','外围转得太快，发光物质的账对不上，理论要补上尚未看见的质量。'],
    'stories/afterglow.html':['验证','早期宇宙','天线里的杂音若是宇宙余辉，它的谱应当接近黑体。'],
    'stories/supernovae.html':['修正','宇宙命运','远方的爆炸比预期更暗，膨胀史要改写。'],
    'stories/chirp.html':['验证','引力波','两处地面若记下相符的啁啾，并合的预言就有了直接的收据。'],
    'stories/unification.html':['假设','统一','黑洞若有温度，引力和量子就要在同一处给出可以检查的预言。'],
    'stories/reality.html':['验证','实在','预先写好的答案，能不能满足两地关联的上限。'],
    'stories/math-heat.html':['假设','数学','把热斑拆成看不见的波，这个算法要能预言后来的温度。']
  };
  function paintCycle(){
    const meta=chapterCycle[page];
    const path=document.querySelector('.chapter-path');
    if(!meta||!path||document.querySelector('.cycle-strip'))return;
    const [step,scale,note]=meta;
    const strip=document.createElement('div');
    strip.className='cycle-strip';
    strip.setAttribute('aria-label','这一章在发现循环中的位置');
    strip.innerHTML='<p class="cycle-scale">'+scale+'</p><ol>'+cycleSteps.map(name=>'<li'+(name===step?' aria-current="step"':'')+'>'+name+'</li>').join('')+'</ol><p>'+note+' <a href="'+new URL('method.html',url).href+'">发现怎样推进</a></p>';
    path.after(strip);
  }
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
    document.getElementById('rd-last').textContent=a?'上次读到 · '+a.childNodes[1].textContent+'　已读 '+count+' / 39 章':'也可以从下面的三条路线开始';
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
  let trailsPainted=false;
  function paintTrails(){
    if(!toolbar||trailsPainted||!window.physicsTrails)return;
    trailsPainted=true;
    for(const group of window.physicsTrails[page]||[]){
      toolbar.after(node('div','history-back',group.map(([href,label])=>'<a href="'+url+href+'">'+label+'</a>').join('')));
    }
  }
  let restReady=false;
  const rest=document.createElement('script');
  rest.src=new URL('shell-rest.js?v=59',url);
  rest.onload=bootRest;
  function bootRest(){
    if(restReady||!window.physicsGlossary)return;
    restReady=true;
    annotate();
    paintTrails();
  }
  function startRest(){
    if(rest.dataset.started)return;
    rest.dataset.started='1';
    document.head.append(rest);
  }
  paintCycle();
  layout();
  if(window.requestIdleCallback)requestIdleCallback(startRest,{timeout:400});
  else setTimeout(startRest,1);
})();
