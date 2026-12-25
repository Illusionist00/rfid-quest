// ==================== 操作系统期末复习题库（来源：《27操作系统 期末复习练习.pptx》全 30 页含备注） ====================
(function () {
  const L = (id, short, subtitle, estMin, mantras) => ({ id, short, title: `第 ${id} 关：${short}`, subtitle, estMin, mantras });

  const levels = [
    L(1, "OS 概述与进程管理", "四大特征、进程与程序区别、三态转换、进程创建/终止与上下文", 14, [
      "操作系统四大基本特征：<strong>并发、共享、虚拟、异步</strong>（「确定性」不属于！）。",
      "三态合法转换 4 条：就绪→运行、运行→就绪、运行→阻塞、阻塞→就绪；<strong>阻塞不能直接转运行</strong>！",
      "进程创建 4 步：<strong>申请空白 PCB → 分配资源 → 初始化 PCB → 插入就绪队列</strong>；同名进程靠 <strong>PID</strong> 区分。"
    ]),
    L(2, "处理机调度与中断", "三级调度任务、FCFS/SJF/RR/HRRN、抢占三原则、中断与调度关系", 10, [
      "三级调度：<strong>高级（作业调度）</strong>外存→内存；<strong>中级（内存/对换调度）</strong>挂起与激活；<strong>低级（进程调度）</strong>就绪→CPU，频率最高。",
      "抢占三原则：<strong>优先权原则、短作业（进程）优先原则、时间片原则</strong>；SJF 可能导致长作业<strong>饥饿</strong>。",
      "<strong>中断</strong>决定「何时切入内核」，<strong>调度</strong>决定「下一个由哪个进程上 CPU」。"
    ]),
    L(3, "同步机制与死锁", "临界区四原则、信号量、死锁四条件、银行家算法、哲学家就餐", 18, [
      "进入临界区四原则：<strong>空闲让进、忙则等待、有限等待、让权等待</strong>；允许 N 个进程同时访问则信号量初值 = <strong>N</strong>。",
      "死锁四必要条件：<strong>互斥、请求保持、不可剥夺、循环等待</strong>（缺一不可，破坏任一即可预防）。",
      "银行家算法（死锁避免）：先算 <strong>Need = Max − Allocation</strong> 和 <strong>Available</strong>；<strong>安全状态不会死锁，不安全状态可能死锁</strong>。"
    ]),
    L(4, "存储管理与虚拟内存", "地址重定位、分页计算、快表 TLB、分页 vs 分段、局部性原理", 16, [
      "分页计算三步：<strong>页号 = ⌊A / L⌋</strong>、<strong>偏移 = A % L</strong>、<strong>物理地址 = 块号 × L + 偏移</strong>（页号超表长 → 越界中断）。",
      "页式地址映射通常访存 <strong>2 次</strong>（查页表 + 访数据）；<strong>快表 TLB</strong> 缓存页表项加速映射。",
      "分页 = 固定大小、物理单位、一维地址、对用户透明；分段 = 变长、逻辑单位、二维地址、便于共享保护。"
    ]),
    L(5, "设备管理与文件管理", "设备分类、SPOOLing 三组成、四种 I/O 控制方式、绝对/相对路径", 12, [
      "I/O 控制方式 CPU 干预由多到少：<strong>程序查询 &gt; 中断驱动 &gt; DMA &gt; 通道</strong>。",
      "SPOOLing 三组成：<strong>输入/输出井（磁盘）+ 输入/输出缓冲区（内存）+ 输入/输出进程</strong>，把独占设备虚拟为多台逻辑设备。",
      "<strong>绝对路径</strong>从根目录开始（与当前目录无关）；<strong>相对路径</strong>从当前工作目录开始。"
    ]),
    L(6, "磁盘调度典型计算", "FCFS、SSTF 最短寻道时间优先、SCAN（电梯）算法", 12, [
      "<strong>FCFS</strong>：严格按请求队列到达顺序访问。",
      "<strong>SSTF</strong>：每次挑距离当前磁头<strong>最近</strong>的磁道（|目标 − 当前| 最小）。",
      "<strong>SCAN（电梯）</strong>：沿初始移动方向把该侧请求扫完到最远请求，再<strong>折返</strong>按反向顺序扫另一侧。"
    ])
  ];

  // ---------- 矢量参考图 ----------
  const mkDef = (id, color) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="${color}"/></marker></defs>`;

  // 1. 进程三态转换图
  const svgProcessState = `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg">
    ${mkDef("osArr1", "#38bdf8")}
    ${mkDef("osArrR", "#fb7185")}
    <rect x="60" y="34" width="160" height="58" rx="12" fill="#0f2942" stroke="#38bdf8" stroke-width="2"/>
    <text x="140" y="60" text-anchor="middle" fill="#e0f2fe" font-size="15" font-weight="700">就绪态 (Ready)</text>
    <text x="140" y="79" text-anchor="middle" fill="#94a3b8" font-size="11">在就绪队列等待 CPU</text>

    <rect x="540" y="34" width="160" height="58" rx="12" fill="rgba(52,211,153,0.14)" stroke="#34d399" stroke-width="2"/>
    <text x="620" y="60" text-anchor="middle" fill="#ecfdf5" font-size="15" font-weight="700">运行态 (Running)</text>
    <text x="620" y="79" text-anchor="middle" fill="#94a3b8" font-size="11">正在占用处理机执行</text>

    <rect x="300" y="182" width="160" height="58" rx="12" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" stroke-width="2"/>
    <text x="380" y="208" text-anchor="middle" fill="#fef3c7" font-size="15" font-weight="700">阻塞态 (Blocked)</text>
    <text x="380" y="227" text-anchor="middle" fill="#94a3b8" font-size="11">等待 I/O 或某事件完成</text>

    <!-- 就绪 -> 运行 -->
    <line x1="222" y1="50" x2="536" y2="50" stroke="#38bdf8" stroke-width="2" marker-end="url(#osArr1)"/>
    <text x="380" y="42" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">被调度程序选中（分配 CPU）</text>

    <!-- 运行 -> 就绪 -->
    <line x1="538" y1="76" x2="224" y2="76" stroke="#818cf8" stroke-width="2" marker-end="url(#osArr1)"/>
    <text x="380" y="96" text-anchor="middle" fill="#a5b4fc" font-size="12" font-weight="700">时间片用完 / 被高优先级进程抢占</text>

    <!-- 运行 -> 阻塞 -->
    <line x1="590" y1="94" x2="458" y2="180" stroke="#fbbf24" stroke-width="2" marker-end="url(#osArr1)"/>
    <text x="585" y="150" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="700">等待 I/O 或事件完成</text>

    <!-- 阻塞 -> 就绪 -->
    <line x1="302" y1="180" x2="170" y2="94" stroke="#34d399" stroke-width="2" marker-end="url(#osArr1)"/>
    <text x="172" y="150" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700">等待的事件已发生（唤醒）</text>

    <!-- 禁止：阻塞 -> 运行 -->
    <line x1="440" y1="180" x2="555" y2="96" stroke="#fb7185" stroke-width="1.6" stroke-dasharray="5,4" marker-end="url(#osArrR)"/>
    <text x="456" y="132" text-anchor="middle" fill="#fb7185" font-size="11.5" font-weight="700">✗ 不可直接转换</text>
  </svg>`;

  // 2. SPOOLing 系统结构图
  const svgSpooling = `<svg viewBox="0 0 820 190" xmlns="http://www.w3.org/2000/svg">
    ${mkDef("osArrS", "#38bdf8")}
    <rect x="14" y="64" width="110" height="58" rx="9" fill="#1e293b" stroke="#64748b"/>
    <text x="69" y="89" text-anchor="middle" fill="#f1f5f9" font-size="12.5" font-weight="700">输入设备</text>
    <text x="69" y="107" text-anchor="middle" fill="#94a3b8" font-size="11">（外设）</text>

    <rect x="160" y="22" width="145" height="50" rx="9" fill="#0f2942" stroke="#38bdf8"/>
    <text x="232" y="45" text-anchor="middle" fill="#e0f2fe" font-size="12" font-weight="700">输入缓冲区（内存）</text>
    <text x="232" y="62" text-anchor="middle" fill="#94a3b8" font-size="10.5">输入进程预输入</text>

    <rect x="160" y="114" width="145" height="50" rx="9" fill="#0f2942" stroke="#818cf8"/>
    <text x="232" y="137" text-anchor="middle" fill="#e0f2fe" font-size="12" font-weight="700">输出缓冲区（内存）</text>
    <text x="232" y="154" text-anchor="middle" fill="#94a3b8" font-size="10.5">输出进程缓输出</text>

    <rect x="345" y="22" width="155" height="142" rx="10" fill="rgba(251,191,36,0.08)" stroke="#fbbf24"/>
    <text x="422" y="46" text-anchor="middle" fill="#fbbf24" font-size="12.5" font-weight="700">磁盘缓冲存储区</text>
    <rect x="360" y="58" width="125" height="40" rx="7" fill="#1e293b" stroke="#38bdf8"/>
    <text x="422" y="83" text-anchor="middle" fill="#e0f2fe" font-size="12" font-weight="700">输入井</text>
    <rect x="360" y="110" width="125" height="40" rx="7" fill="#1e293b" stroke="#818cf8"/>
    <text x="422" y="135" text-anchor="middle" fill="#e0f2fe" font-size="12" font-weight="700">输出井</text>

    <rect x="540" y="64" width="115" height="58" rx="9" fill="rgba(52,211,153,0.14)" stroke="#34d399"/>
    <text x="597" y="89" text-anchor="middle" fill="#ecfdf5" font-size="12.5" font-weight="700">用户进程</text>
    <text x="597" y="107" text-anchor="middle" fill="#94a3b8" font-size="11">高速读写磁盘井</text>

    <rect x="695" y="64" width="110" height="58" rx="9" fill="#1e293b" stroke="#64748b"/>
    <text x="750" y="89" text-anchor="middle" fill="#f1f5f9" font-size="12.5" font-weight="700">输出设备</text>
    <text x="750" y="107" text-anchor="middle" fill="#94a3b8" font-size="11">（如打印机）</text>

    <line x1="124" y1="78" x2="158" y2="52" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#osArrS)"/>
    <line x1="305" y1="47" x2="358" y2="75" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#osArrS)"/>
    <line x1="485" y1="78" x2="538" y2="86" stroke="#34d399" stroke-width="1.8" marker-end="url(#osArrS)"/>
    <line x1="538" y1="104" x2="487" y2="128" stroke="#818cf8" stroke-width="1.8" marker-end="url(#osArrS)"/>
    <line x1="358" y1="130" x2="307" y2="138" stroke="#818cf8" stroke-width="1.8" marker-end="url(#osArrS)"/>
    <path d="M 232 164 L 232 180 L 750 180 L 750 124" fill="none" stroke="#818cf8" stroke-width="1.8" marker-end="url(#osArrS)"/>
  </svg>`;

  // 3. 磁盘调度（一）SCAN 轨迹图
  const svgDiskScan1 = `<svg viewBox="0 0 760 155" xmlns="http://www.w3.org/2000/svg">
    ${mkDef("osArrD", "#22d3ee")}
    <line x1="30" y1="30" x2="730" y2="30" stroke="#475569" stroke-width="2"/>
    ${[0, 20, 45, 59, 75, 88, 95, 110, 130, 160, 180].map(t => {
      const x = 30 + (t / 180) * 700;
      const isStart = t === 59;
      return `<line x1="${x.toFixed(1)}" y1="24" x2="${x.toFixed(1)}" y2="36" stroke="${isStart ? '#fbbf24' : '#64748b'}" stroke-width="${isStart ? 2.5 : 1.5}"/>` +
        `<text x="${x.toFixed(1)}" y="18" text-anchor="middle" fill="${isStart ? '#fbbf24' : '#94a3b8'}" font-size="11" font-weight="${isStart ? 700 : 400}">${t}</text>`;
    }).join("")}
    <!-- 去程 59 -> 160 -->
    <line x1="${(30 + (59/180)*700).toFixed(1)}" y1="62" x2="${(30 + (160/180)*700).toFixed(1)}" y2="62" stroke="#22d3ee" stroke-width="2.5" marker-end="url(#osArrD)"/>
    ${[59, 75, 88, 95, 110, 130, 160].map(t => `<circle cx="${(30 + (t/180)*700).toFixed(1)}" cy="62" r="4.5" fill="${t===59?'#fbbf24':'#22d3ee'}"/>`).join("")}
    <text x="450" y="54" text-anchor="middle" fill="#22d3ee" font-size="11.5" font-weight="700">① 向增加方向：59 → 75 → 88 → 95 → 110 → 130 → 160</text>
    <!-- 折返 160 -> 45 -> 20 -->
    <path d="M ${(30 + (160/180)*700).toFixed(1)} 62 L ${(30 + (160/180)*700).toFixed(1)} 108 L ${(30 + (20/180)*700).toFixed(1)} 108" fill="none" stroke="#34d399" stroke-width="2.5" marker-end="url(#osArrD)"/>
    ${[45, 20].map(t => `<circle cx="${(30 + (t/180)*700).toFixed(1)}" cy="108" r="4.5" fill="#34d399"/>`).join("")}
    <text x="360" y="132" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">② 走到最远请求 160 后折返：→ 45 → 20</text>
  </svg>`;

  const F = (id, lv, num, src, parts, tip) => ({ id, level: lv, type: "fill", num, src, parts, tip });
  const J = (id, lv, num, src, stem, answer, explain) => ({ id, level: lv, type: "judge", num, src, stem, answer, explain });
  const C = (id, lv, num, src, stem, options, answer, explain) => ({ id, level: lv, type: "choice", num, src, stem, options, answer, explain, multi: answer.length > 1 });
  const S = (id, lv, num, src, stem, tip, answerHtml, extra) => Object.assign({ id, level: lv, type: "short", num, src, stem, tip, answerHtml }, extra || {});
  const D = (id, lv, num, src, stem, tip, answerHtml, extra) => Object.assign({ id, level: lv, type: "draw", num, src, stem, tip, answerHtml }, extra || {});

  const questions = [
    // ==================== 第 1 关：OS 概述与进程管理 ====================
    F("OS-F01", 1, "填空 1", "模块一 · Slide 3",
      ["操作系统是方便用户、管理和控制计算机资源的 ", "系统软件", " 。其四大基本特征是 ", "并发性", " 、 ", "共享性", " 、 ", "虚拟性", " 和 ", "异步性", " 。"],
      "记住「并、共、虚、异」四字口诀，「确定性」不是 OS 特征！"),
    F("OS-F02", 1, "填空 2", "模块一 · Slide 3",
      ["在多道程序环境下，处理机的分配和运行是以 ", "进程", " 为基本单位的。"],
      "多道程序环境下，资源分配与处理机运行的基本单位是进程。"),
    F("OS-F03", 1, "填空 3", "模块二 · Slide 4",
      ["进程的三种基本状态是 ", "就绪", " 、 ", "运行（执行）", " 和 ", "阻塞（等待）", " ；系统依据 ", "进程标识（PID）", " 区分多个同名进程。"],
      "三态：就绪、运行、阻塞；唯一标识：PID。"),
    F("OS-F04", 1, "填空 4", "模块二 · Slide 4",
      ["进程创建的四个依次步骤为：申请空白 ", "PCB", " → ", "分配资源", " → 初始化 ", "PCB", " → 将新进程插入 ", "就绪队列", " 。"],
      "先要一张「身份证」（空白 PCB），分资源、填信息，最后排进就绪队。"),
    J("OS-J01", 1, "判断 1", "模块一 · Slide 3",
      "“确定性”属于操作系统的四大基本特征之一。", false,
      "操作系统四大基本特征是<strong>并发、共享、虚拟、异步</strong>，「确定性」不属于其基本特征。"),
    J("OS-J02", 1, "判断 2", "模块二 · Slide 4/12",
      "当等待的 I/O 事件完成时，处于阻塞状态的进程可以直接转换为运行状态。", false,
      "<strong>阻塞状态不能直接转换为运行状态</strong>，必须先被唤醒进入<strong>就绪队列</strong>，等待调度程序选中后才能投入运行。"),
    J("OS-J04", 1, "判断 4", "模块一 · Slide 3",
      "在多道程序环境下，处理机的分配和运行是以进程为基本单位的。", true,
      "多道程序环境下，处理机的分配与运行以<strong>进程</strong>为基本单位。"),
    J("OS-J05", 1, "判断 5", "模块一 · Slide 3 备注",
      "共享性是指系统中的资源可供内存中多个并发执行的进程共同使用。", true,
      "共享性即系统资源可供多个并发进程共同使用（互斥共享或同时访问）。"),
    J("OS-J06", 1, "判断 6", "模块一 · Slide 3 备注",
      "虚拟性是指把一个物理实体变为若干个逻辑上的对应物。", true,
      "例如把一台物理 CPU 虚拟为多个逻辑 CPU、把独占打印机虚拟为多台逻辑打印机。"),
    J("OS-J07", 1, "判断 7", "模块一 · Slide 3 备注",
      "异步性是指进程以不可预知的速度向前推进。", true,
      "因资源竞争和调度切换，各进程推进速度不可预知，但只要环境相同结果应可再现。"),
    J("OS-J08", 1, "判断 8", "模块二 · Slide 4",
      "同一份程序只能对应一个进程。", false,
      "同一份静态程序可以多次启动，对应<strong>多个相互独立的进程</strong>（各自拥有不同 PID 和 PCB）。"),
    J("OS-J09", 1, "判断 9", "模块二 · Slide 18",
      "进程切换时，只需要恢复新进程的上下文，不需要保存当前进程的上下文。", false,
      "必须<strong>先保存当前进程的上下文</strong>（PC、寄存器等），再恢复新进程上下文，否则被换下的进程无法从断点续跑。"),
    C("OS-C01", 1, "选择 1", "模块一 · Slide 3",
      "下列关于操作系统基本特征的叙述中，不属于操作系统基本特征的是：",
      ["并发性", "共享性", "确定性", "异步性"], [2],
      "四大基本特征是<strong>并发、共享、虚拟、异步</strong>，「确定性」不属于基本特征。"),
    C("OS-C02", 1, "选择 2", "模块一 · Slide 3 备注",
      "单核 CPU 上多个进程宏观上同时运行、微观上交替执行，这种特征称为：",
      ["并发", "并行", "共享", "虚拟"], [0],
      "<strong>并发</strong>是宏观同时、微观交替（单核即可实现）；并行需要多核真正同一时刻执行。"),
    C("OS-C03", 1, "选择 3", "模块二 · Slide 4/12",
      "一个正在运行的进程，其时间片用完，它的状态将变为：",
      ["就绪", "阻塞", "运行", "终止"], [0],
      "时间片用完或被高优先级进程抢占，进程从<strong>运行 → 就绪</strong>，重新排入就绪队列。"),
    C("OS-C04", 1, "选择 4", "模块二 · Slide 4/12",
      "下列进程状态转换中，不可能直接发生的是：",
      ["就绪 → 运行", "运行 → 阻塞", "阻塞 → 运行", "阻塞 → 就绪"], [2],
      "<strong>阻塞 → 运行</strong>不合法，必须先唤醒进入就绪态再被调度。"),
    C("OS-C05", 1, "选择 5", "模块二 · Slide 4",
      "进程创建的正确顺序是：①申请空白 PCB ②分配资源 ③初始化 PCB ④将新进程插入就绪队列",
      ["①②③④", "①③②④", "②①③④", "①②④③"], [0],
      "依次为：<strong>申请空白 PCB → 分配资源 → 初始化 PCB → 插入就绪队列</strong>。"),
    S("OS-S01", 1, "简答 1", "Slide 4 & 28",
      "简述进程与程序的区别，系统如何区分同一程序启动的多个进程，以及终止进程要做哪些工作？",
      "程序静态、进程动态（有 PCB 与独立资源）；一程序可对应多进程，靠 PID 区分；终止时撤 PCB、释资源、移队列、处理父子关系。",
      `<ol>
        <li><strong>进程与程序的区别</strong>：<strong>程序</strong>是静态的指令集合，本身不运行；<strong>进程</strong>是程序在某个数据集合上的一次<strong>动态执行过程</strong>，拥有独立的 <strong>PCB</strong>、状态、地址空间和资源。每次启动都会由系统创建一个新进程，因此<strong>同一份程序可以对应多个相互独立的进程</strong>。</li>
        <li><strong>区分同名进程</strong>：系统依据唯一的<strong>进程标识（PID）</strong>区分多个同名进程。</li>
        <li><strong>进程终止的工作</strong>：撤销该进程的 <strong>PCB</strong>、释放所占内存/文件/设备等资源、从相应队列中移除，并妥善处理父子进程关系。</li>
      </ol>`),
    D("OS-D01", 1, "画图 1", "Slide 12",
      "画出进程三种基本状态的转换关系图，并说明各条转换的触发条件。",
      "四条合法转换：就绪→运行（调度选中）、运行→就绪（时间片完/抢占）、运行→阻塞（等 I/O 或事件）、阻塞→就绪（事件发生唤醒）；阻塞不可直转运行。",
      `<ol>
        <li><strong>三种基本状态</strong>：就绪、运行（执行）、阻塞（等待）。</li>
        <li><strong>就绪 → 运行</strong>：被调度程序选中，分配处理机投入运行。</li>
        <li><strong>运行 → 就绪</strong>：时间片用完，或被更高优先级进程抢占。</li>
        <li><strong>运行 → 阻塞</strong>：等待 I/O 或某事件完成，主动进入等待。</li>
        <li><strong>阻塞 → 就绪</strong>：等待的事件已发生，被唤醒后进入就绪队列。</li>
        <li><strong>注意</strong>：<strong>阻塞状态不能直接转换为运行状态</strong>，必须先回到就绪队列再被调度。</li>
      </ol>`, { diagramId: "os_process_state" }),
    S("OS-S02", 1, "简答 2", "Slide 18",
      "什么是进程上下文？进程切换时为什么要保存和恢复上下文？",
      "上下文 = 运行现场（PC、寄存器、栈、内存映像）；切换时先保存当前现场、再恢复新进程现场，否则无法从断点正确续跑。",
      `<ol>
        <li><strong>进程上下文</strong>：是进程运行时的环境信息（现场），包括<strong>程序计数器（PC）、寄存器、栈和内存映像</strong>等。</li>
        <li><strong>切换流程</strong>：进程切换时，必须先<strong>保存当前进程的上下文</strong>，再<strong>恢复被调度进程的上下文</strong>。</li>
        <li><strong>原因</strong>：只有保存并恢复现场，被换下的进程才能在下次被调度时<strong>从断点正确续跑</strong>；若上下文丢失，进程现场无法恢复，将不能正确继续执行。</li>
      </ol>`),

    // ==================== 第 2 关：处理机调度与中断 ====================
    F("OS-F05", 2, "填空 5", "模块三 · Slide 5",
      ["高级调度又称 ", "作业调度", " ，中级调度又称 ", "内存调度（对换调度）", " ，低级调度又称 ", "进程调度（处理机调度）", " 。"],
      "高 = 作业、中 = 内存对换、低 = 进程（频率最高）。"),
    F("OS-F06", 2, "填空 6", "模块三 · Slide 5",
      ["常见的处理机调度算法有先来先服务（ ", "FCFS", " ）、短作业优先（ ", "SJF", " ）、时间片轮转（ ", "RR", " ）和 ", "高响应比优先", " ；其中 ", "短作业（进程）优先", " 可能使长作业长期得不到调度，出现 ", "饥饿", " 现象。"],
      "四大算法：FCFS / SJF / RR / 高响应比；SJF 易让长作业饥饿。"),
    F("OS-F07", 2, "填空 7", "模块三 · Slide 5",
      ["抢占方式下的三条原则是： ", "优先权原则", " 、 ", "短作业（进程）优先原则", " 和 ", "时间片原则", " 。"],
      "抢占三原则：优先权、短作业优先、时间片。"),
    J("OS-J10", 2, "判断 10", "模块三 · Slide 20",
      "低级调度（进程调度）是三种调度中执行频率最高的，高级调度频率最低。", true,
      "低级调度每次分配 CPU 都要执行，频率最高；高级调度（作业调度）频率最低。"),
    J("OS-J11", 2, "判断 11", "模块三 · Slide 5/19",
      "时钟中断是触发进程调度的典型时机，中断处理完成后由调度程序从就绪队列选择下一个进程投入运行。", true,
      "时钟中断夺回 CPU 进入内核，中断处理完成后由调度程序决定下一个投入运行的进程。"),
    C("OS-C06", 2, "选择 6", "模块三 · Slide 20",
      "从外存后备作业队列中选择作业调入内存、并为它创建进程，属于：",
      ["高级调度", "中级调度", "低级调度", "I/O 调度"], [0],
      "<strong>高级调度（作业调度）</strong>负责从外存后备队列选作业调入内存并创建进程。"),
    C("OS-C07", 2, "选择 7", "模块三 · Slide 20",
      "在内存与外存之间进行对换，完成进程的挂起与激活，属于：",
      ["高级调度", "中级调度", "低级调度", "作业调度"], [1],
      "<strong>中级调度（内存/对换调度）</strong>负责内外存对换与进程的挂起/激活。"),
    C("OS-C08", 2, "选择 8", "模块三 · Slide 5",
      "采用短作业（进程）优先算法可能导致的问题是：",
      ["长作业长期得不到调度（饥饿）", "系统吞吐量下降", "发生死锁", "发生抖动"], [0],
      "不断有短作业到来时，长作业会长期得不到 CPU，产生<strong>饥饿现象</strong>。"),
    D("OS-D08", 2, "计算 5", "拓展预测 · CPU 调度",
      "【拓展预测】三个作业同时到达（t = 0），P1 需 8、P2 需 4、P3 需 2（单位：时间片）。分别按 FCFS、SJF、RR（时间片 q = 2）给出执行顺序与平均周转时间。",
      "FCFS：(8+12+14)/3 = 11.33；SJF：(2+6+14)/3 = 7.33；RR(q=2)：(14+10+6)/3 = 10.00。",
      `<ol>
        <li><strong>FCFS（先来先服务）</strong>：执行顺序 <strong>P1 → P2 → P3</strong>；完成时刻：P1=8、P2=12、P3=14；平均周转时间 = (8 + 12 + 14) / 3 = <strong>11.33</strong>。</li>
        <li><strong>SJF（短作业优先）</strong>：执行顺序 <strong>P3 → P2 → P1</strong>；完成时刻：P3=2、P2=6、P1=14；平均周转时间 = (2 + 6 + 14) / 3 = <strong>7.33</strong>（最短）。</li>
        <li><strong>RR（时间片轮转，q = 2）</strong>：执行顺序 <strong>P1(0–2) → P2(2–4) → P3(4–6 完) → P1(6–8) → P2(8–10 完) → P1(10–14 完)</strong>；完成时刻：P1=14、P2=10、P3=6；平均周转时间 = (14 + 10 + 6) / 3 = <strong>10.00</strong>。</li>
      </ol>`),
    S("OS-S03", 2, "简答 3", "Slide 20",
      "简述高级调度、中级调度、低级调度的主要任务及频率差异。",
      "高级选作业进内存建进程（频率最低）；中级做内外存对换挂起/激活；低级从就绪队列选进程上 CPU（频率最高）。",
      `<ol>
        <li><strong>高级调度（作业调度）</strong>：从外存后备作业队列中选择作业调入内存、创建进程，执行<strong>频率最低</strong>。</li>
        <li><strong>中级调度（内存调度 / 对换）</strong>：在内存与外存之间对换，完成进程的<strong>挂起与激活</strong>，调节内存压力。</li>
        <li><strong>低级调度（进程调度）</strong>：从就绪队列中选择进程分配处理机，执行<strong>频率最高</strong>。</li>
      </ol>`),
    S("OS-S04", 2, "简答 4", "Slide 19",
      "简述中断与进程调度之间的关系。",
      "中断是调度发生的时机与内核入口（负责“何时切入内核”），调度负责在中断处理完后“选谁上 CPU”，二者配合完成进程切换。",
      `<ol>
        <li><strong>中断是调度的触发时机</strong>：时钟、I/O 等中断触发内核进入处理程序，使 CPU 从用户态转入内核态，为进程切换提供入口。</li>
        <li><strong>调度是中断后的分配决策</strong>：中断处理完成后，由调度程序从就绪队列选择下一个进程投入运行。</li>
        <li><strong>协同关系</strong>：<strong>中断负责“何时切入内核”</strong>，<strong>调度负责“下一个由哪个进程占用处理机”</strong>，二者配合完成进程切换。</li>
      </ol>`),

    // ==================== 第 3 关：同步机制与死锁 ====================
    F("OS-F08", 3, "填空 8", "模块四 · Slide 6",
      ["一次仅允许一个进程使用的资源称为 ", "临界资源", " ；进程中访问该资源的那段代码称为 ", "临界区", " 。若某资源最多允许 N 个进程同时访问，管理该资源的互斥信号量初值应设为 ", "N", " 。"],
      "资源 = 临界资源，代码 = 临界区，允许 N 个同时访问 → 信号量初值 = N。"),
    F("OS-F09", 3, "填空 9", "模块四 · Slide 6",
      ["进程进入临界区的四条调度原则是： ", "空闲让进", " 、 ", "忙则等待", " 、 ", "有限等待", " 、 ", "让权等待", " 。"],
      "四句四字口诀：空闲让进、忙则等待、有限等待、让权等待。"),
    F("OS-F10", 3, "填空 10", "模块四 · Slide 6",
      ["死锁产生的四个必要条件是： ", "互斥", " 、 ", "请求保持（占用并等待）", " 、 ", "不可剥夺", " 和 ", "循环等待", " 。"],
      "死锁四条件缺一不可：互斥、请求保持、不可剥夺、循环等待。"),
    F("OS-F11", 3, "填空 11", "模块四 · Slide 6",
      ["银行家算法属于 ", "死锁避免", " 策略，在资源分配前执行 ", "安全性检查", " ；处于 ", "安全", " 状态时不会发生死锁，处于 ", "不安全", " 状态时可能发生死锁。"],
      "银行家 = 死锁避免 + 安全性检查；安全→不死锁，不安全→可能死锁。"),
    J("OS-J03", 3, "判断 3", "模块四 · Slide 6",
      "系统处于不安全状态时，一定会立即发生死锁。", false,
      "处于<strong>安全状态</strong>时一定不会发生死锁；处于<strong>不安全状态</strong>只是<strong>可能</strong>发生死锁，并非一定会发生。"),
    J("OS-J12", 3, "判断 12", "模块四 · Slide 6/16",
      "临界资源是一次仅允许一个进程使用的资源，如共享变量、打印机。", true,
      "临界资源定义准确：一次仅允许一个进程互斥访问的资源。"),
    J("OS-J13", 3, "判断 13", "模块四 · Slide 6/16",
      "临界区是指一次仅允许一个进程使用的那段共享资源。", false,
      "那是<strong>临界资源</strong>的定义；<strong>临界区</strong>是指进程中访问临界资源的那段<strong>代码</strong>。"),
    J("OS-J14", 3, "判断 14", "模块四 · Slide 22",
      "死锁的四个必要条件缺一不可，只要破坏其中任意一个就可以预防死锁。", true,
      "四个必要条件同时满足才会死锁，破坏任一条件即可预防死锁。"),
    C("OS-C09", 3, "选择 9", "模块四 · Slide 16",
      "「让权等待」原则的含义是：",
      ["进程应主动放弃临界资源", "进程进不了临界区时应释放处理机，避免忙等", "进程进入临界区前必须等待一段随机时间", "进程退出临界区时必须唤醒所有等待进程"], [1],
      "<strong>让权等待</strong>：当进程不能进入临界区时，应立即释放处理机（CPU），防止忙等待浪费 CPU。"),
    C("OS-C10", 3, "选择 10", "模块四 · Slide 6",
      "银行家算法属于死锁的哪种处理策略？",
      ["预防", "避免", "检测", "解除"], [1],
      "银行家算法在动态分配资源前执行安全性检查，属于<strong>死锁避免</strong>策略。"),
    S("OS-S05", 3, "简答 5", "Slide 16",
      "什么是临界资源和临界区？进程进入临界区应遵循哪些调度原则？",
      "临界资源一次仅允许一进程用；临界区是访问临界资源的代码；四原则：空闲让进、忙则等待、有限等待、让权等待。",
      `<ol>
        <li><strong>临界资源</strong>：一次仅允许一个进程使用的资源（如共享变量、打印机等）。</li>
        <li><strong>临界区</strong>：进程中访问临界资源的那段代码。</li>
        <li><strong>进入临界区的四条调度原则</strong>：
          <ul>
            <li><strong>空闲让进</strong>：无进程在临界区时，允许一个请求进程立即进入；</li>
            <li><strong>忙则等待</strong>：已有进程在临界区时，其他进程必须等待；</li>
            <li><strong>有限等待</strong>：等待进入临界区的时间有界，不能无限期等待；</li>
            <li><strong>让权等待</strong>：不能进入临界区时应立即释放处理机，避免忙等。</li>
          </ul>
        </li>
      </ol>`),
    S("OS-S06", 3, "简答 6", "Slide 22",
      "简述死锁的定义、产生原因及四个必要条件。",
      "定义：争夺资源形成的僵局；成因：竞争必要资源 + 进程推进顺序不当；四条件：互斥、请求保持、不可剥夺、循环等待。",
      `<ol>
        <li><strong>定义</strong>：多个进程因争夺资源而形成的僵局，若无外力作用将无法向前推进。</li>
        <li><strong>成因</strong>：① 竞争必要资源；② 进程推进顺序不当。</li>
        <li><strong>四个必要条件</strong>：<strong>互斥</strong>、<strong>请求保持（占用并等待）</strong>、<strong>不可剥夺</strong>、<strong>循环等待</strong>。</li>
        <li>四个条件缺一不可，破坏其中任一条件即可预防或避免死锁。</li>
      </ol>`),
    D("OS-D02", 3, "计算 1", "Slide 10–11 · 银行家算法",
      "A 系统中有 15 台打印机，三个进程 P1、P2、P3 的最大需求分别为 9、8、6 台，当前已申请到 5、3、3 台。请按银行家算法判断当前分配是否安全，说明分配过程并给出安全序列。",
      "Need=(4,5,3)，Available=15−11=4；先 P3(3≤4)→Avail=7，再 P1(4≤7)→Avail=12，最后 P2(5≤12)；安全序列 P3→P1→P2（或 P3→P2→P1）。",
      `<table class="data-table">
        <thead><tr><th>进程</th><th>最大需求 Max</th><th>已分配 Allocation</th><th>剩余需求 Need = Max − Alloc</th></tr></thead>
        <tbody>
          <tr><td><strong>P1</strong></td><td>9</td><td>5</td><td><strong>4</strong></td></tr>
          <tr><td><strong>P2</strong></td><td>8</td><td>3</td><td><strong>5</strong></td></tr>
          <tr><td><strong>P3</strong></td><td>6</td><td>3</td><td><strong>3</strong></td></tr>
        </tbody>
      </table>
      <ol style="margin-top:8px;">
        <li><strong>计算剩余可用资源</strong>：Available = 15 − (5 + 3 + 3) = <strong>4 台</strong>。</li>
        <li><strong>第一步（满足 P3）</strong>：P3 剩余需求 3 ≤ 4，分配后 P3 完成并释放 3 台 → 可用资源变为 4 + 3 = <strong>7 台</strong>。</li>
        <li><strong>第二步（满足 P1）</strong>：P1 剩余需求 4 ≤ 7，分配后 P1 完成并释放 5 台 → 可用资源变为 7 + 5 = <strong>12 台</strong>。</li>
        <li><strong>第三步（满足 P2）</strong>：P2 剩余需求 5 ≤ 12，分配后 P2 完成并释放 3 台 → 可用资源恢复为 <strong>15 台</strong>。</li>
        <li><strong>结论</strong>：存在安全序列 <strong>P3 → P1 → P2</strong>（<strong>P3 → P2 → P1</strong> 亦可），因此<strong>当前分配安全</strong>。</li>
      </ol>`),
    D("OS-D03", 3, "分析 1", "Slide 29–30 · 哲学家就餐",
      "5 位哲学家围坐圆桌，每两人之间放一根筷子（共 5 根），需同时拿到左右两根筷子才能进食。（1）若每人先拿左筷再拿右筷，吃完放下，会导致什么问题？（2）提出两种不同解决方案并说明如何避免该问题。",
      "（1）每人持左等右形成循环等待→死锁；（2）限制最多 4 人同时拿筷、或奇偶号反向拿筷（破坏循环等待），也可成对申请/服务员协调。",
      `<p><strong>（1）产生的问题</strong>：若每人同时先拿左筷，会各自持有左筷并等待右侧筷子，形成<strong>循环等待</strong>，所有人都无法进食，从而<strong>发生死锁</strong>。</p>
      <p style="margin-top:8px;"><strong>（2）两种参考解决方案（答出任意两种即可）</strong>：</p>
      <ol>
        <li><strong>限制就餐人数</strong>：最多只允许 <strong>4 位</strong>哲学家同时申请筷子，保证至少有一人能拿到一双筷子吃完并释放，从而<strong>破坏循环等待条件</strong>。</li>
        <li><strong>奇偶反向拿筷</strong>：规定奇数号哲学家先拿左筷再拿右筷，偶数号先拿右筷再拿左筷（或反之），打破每人同向持筷的循环链，<strong>破坏循环等待条件</strong>。</li>
        <li><em>备选方案</em>：用信号量要求筷子<strong>成对申请</strong>（拿不到一双就放下已持有的，破坏请求保持/不可剥夺）；或由<strong>服务员统一协调</strong>分配筷子。</li>
      </ol>`),

    // ==================== 第 4 关：存储管理与虚拟内存 ====================
    F("OS-F12", 4, "填空 12", "模块五 · Slide 7",
      ["将逻辑（相对）地址转换为物理（绝对）地址的过程称为 ", "地址重定位", " 。"],
      "逻辑地址 → 物理地址 = 地址重定位。"),
    F("OS-F13", 4, "填空 13", "模块五 · Slide 7",
      ["分页存储中，逻辑地址 A 除以页面大小 L，取整得 ", "页号", " ，取余得 ", "页内偏移（页内地址）", " ； ", "页表", " 指出页号与物理块号之间的对应关系。"],
      "整除得页号，取余得偏移，查页表得物理块号。"),
    F("OS-F14", 4, "填空 14", "模块五 · Slide 7",
      ["页式地址映射通常需要访问内存 ", "2", " 次（先查页表、再访问数据）；使用 ", "快表（TLB）", " 命中后可减少为 ", "1", " 次。"],
      "无快表访存 2 次，快表（TLB）缓存页表项，命中时只需访存 1 次。"),
    F("OS-F15", 4, "填空 15", "模块五 · Slide 7",
      ["虚拟存储器借助 ", "请求调入", " 与 ", "页面置换", " 从逻辑上扩充内存容量，其实现基础是 ", "程序局部性原理", " 。"],
      "虚拟内存两功能（请求调入 + 置换）+ 一基础（程序局部性原理）。"),
    J("OS-J15", 4, "判断 15", "模块五 · Slide 7",
      "页表的作用是记录页号与物理块号之间的对应关系。", true,
      "页表建立逻辑页号与内存物理块号之间的一一映射关系。"),
    C("OS-C11", 4, "选择 11", "模块五 · Slide 7",
      "快表（TLB）在分页地址映射中的作用是：",
      ["缓存内存中的数据块", "保存进程的页表副本在磁盘上", "缓存页表项，加速地址映射", "替代页表完成地址转换"], [2],
      "TLB（快表）是高速联想寄存器，用于<strong>缓存常用页表项、加速地址映射</strong>。"),
    C("OS-C12", 4, "选择 12", "模块五 · Slide 7/15",
      "关于分页与分段存储管理的区别，正确的是：",
      ["页是逻辑单位，段是物理单位", "页大小固定，段大小不固定", "分页对用户可见，分段对用户透明", "分页是二维地址，分段是一维地址"], [1],
      "页是物理单位、大小固定、一维地址、对用户透明；段是逻辑单位、大小不固定、二维地址、对用户可见。"),
    C("OS-C13", 4, "选择 13", "模块五 · Slide 14",
      "刚被访问过的数据很可能马上又被访问，这体现了：",
      ["时间局部性", "空间局部性", "顺序性", "最优性"], [0],
      "近期再次访问 = <strong>时间局部性</strong>；邻近地址一起被访问 = 空间局部性。"),
    S("OS-S07", 4, "简答 7", "Slide 14",
      "简述什么是虚拟存储器及其实现基础（说明两种局部性）。",
      "具有请求调入与置换功能、从逻辑上扩充内存且对用户透明；实现基础 = 程序局部性原理（时间局部性 + 空间局部性）。",
      `<ol>
        <li><strong>虚拟存储器</strong>：具有<strong>请求调入</strong>和<strong>页面置换</strong>功能、能从逻辑上扩充内存容量的存储系统，对用户透明。</li>
        <li><strong>实现基础</strong>：<strong>程序局部性原理</strong>（配合请求调页/段与置换机制，在小内存上运行大程序）：
          <ul>
            <li><strong>时间局部性</strong>：刚被访问过的内容近期可能再次被访问；</li>
            <li><strong>空间局部性</strong>：邻近的内容可能随当前内容一起被访问。</li>
          </ul>
        </li>
      </ol>`),
    S("OS-S08", 4, "简答 8", "Slide 15",
      "简述分页与分段存储管理的主要区别。",
      "5 维度对比：大小固定 vs 不固定、物理单位 vs 逻辑单位、一维 vs 二维地址、提利用率 vs 便共享保护、透明 vs 可见。",
      `<table class="data-table">
        <thead><tr><th style="width:18%;">对比维度</th><th>分页存储管理</th><th>分段存储管理</th></tr></thead>
        <tbody>
          <tr><td>划分方式</td><td>页大小<strong>固定</strong>，由系统划分</td><td>段大小<strong>不固定</strong>，按逻辑意义划分</td></tr>
          <tr><td>单位性质</td><td><strong>物理单位</strong></td><td><strong>逻辑单位</strong></td></tr>
          <tr><td>地址结构</td><td><strong>一维地址</strong></td><td><strong>二维地址</strong>（段号 + 段内地址）</td></tr>
          <tr><td>设计目的</td><td>主要<strong>提升内存利用率</strong></td><td>便于<strong>共享、保护</strong>和按逻辑组织程序</td></tr>
          <tr><td>可见性</td><td>对用户<strong>透明</strong></td><td>对用户<strong>可见</strong></td></tr>
        </tbody>
      </table>`),
    D("OS-D04", 4, "计算 2", "Slide 23–24 · 分页地址转换",
      "某分页系统页面大小为 2048B，作业页表为：页号 0→块号 2，1→5，2→7，3→6。请将逻辑地址 2005、2600、4100、6200、10010 转换为相应的物理地址。",
      "公式：页号 = ⌊A÷2048⌋，偏移 = A%2048，物理地址 = 块号×2048 + 偏移；10010 页号为 4 越界！",
      `<p><strong>计算公式</strong>：页号 = 逻辑地址 ÷ 2048 取整；页内偏移 = 逻辑地址 % 2048；物理地址 = 块号 × 2048 + 页内偏移。</p>
      <table class="data-table" style="margin-top:8px;">
        <thead><tr><th>逻辑地址</th><th>页号</th><th>页内偏移</th><th>查页表得块号</th><th>物理地址</th></tr></thead>
        <tbody>
          <tr><td>2005</td><td>0</td><td>2005</td><td>2</td><td>2×2048 + 2005 = <strong>6101</strong></td></tr>
          <tr><td>2600</td><td>1</td><td>552</td><td>5</td><td>5×2048 + 552 = <strong>10792</strong></td></tr>
          <tr><td>4100</td><td>2</td><td>4</td><td>7</td><td>7×2048 + 4 = <strong>14340</strong></td></tr>
          <tr><td>6200</td><td>3</td><td>56</td><td>6</td><td>6×2048 + 56 = <strong>12344</strong></td></tr>
          <tr><td>10010</td><td>4</td><td>—</td><td>无</td><td><strong style="color:var(--rose);">越界（无对应块，触发越界中断）</strong></td></tr>
        </tbody>
      </table>`),

    // ==================== 第 5 关：设备管理与文件管理 ====================
    F("OS-F16", 5, "填空 16", "模块六 · Slide 8",
      ["设备按共享属性可分为 ", "独占（独享）设备", " 、 ", "共享设备", " 和 ", "虚拟设备", " ； ", "SPOOLing（假脱机）", " 技术把一台物理独占设备虚拟为多台逻辑设备。"],
      "三类设备：独占、共享、虚拟；假脱机 = SPOOLing。"),
    F("OS-F17", 5, "填空 17", "模块六 · Slide 8",
      ["四种 I/O 控制方式包括： ", "程序查询", " 、 ", "中断驱动", " 、 ", "DMA", " 和 ", "通道方式", " ；其中 ", "通道方式", " CPU 干预最少， ", "程序查询", " 干预最多。"],
      "干预由多到少：程序查询 > 中断驱动 > DMA > 通道。"),
    F("OS-F18", 5, "填空 18", "模块六 · Slide 8",
      [" ", "DMA", " 方式在 I/O 设备与主存之间建立直接数据通路，整块数据传输完成后再通知 CPU； ", "缓冲管理", " 是设备管理的主要功能之一。"],
      "DMA = 直接内存访问，成块传完再中断 CPU。"),
    F("OS-F19", 5, "填空 19", "模块七 · Slide 9",
      ["从根目录开始书写的完整路径称为 ", "绝对路径", " ；从当前工作目录开始书写的路径称为 ", "相对路径", " 。"],
      "根目录起 = 绝对路径（唯一固定）；当前目录起 = 相对路径（随位置变化）。"),
    J("OS-J16", 5, "判断 16", "模块六 · Slide 8",
      "缓冲管理是设备管理的主要功能之一。", true,
      "设备管理功能包括缓冲管理、设备分配、设备处理与虚拟设备等。"),
    J("OS-J17", 5, "判断 17", "模块七 · Slide 17",
      "同一文件在不同当前目录下，相对路径的写法可能不同；而绝对路径的写法始终不变。", true,
      "绝对路径从根目录起、与当前目录无关；相对路径随当前目录位置变化。"),
    C("OS-C14", 5, "选择 14", "模块六 · Slide 8",
      "SPOOLing（假脱机）技术的主要作用是：",
      ["把多台物理设备合并为一台逻辑设备", "把一台物理独占设备虚拟为多台逻辑设备", "让 CPU 直接控制设备传输", "用内存代替磁盘存放文件"], [1],
      "SPOOLing 将一台物理独占设备（如打印机）虚拟为多台逻辑设备，提高设备利用率。"),
    C("OS-C15", 5, "选择 15", "模块六 · Slide 8/13",
      "下列 I/O 控制方式中，CPU 干预最少的是：",
      ["程序查询", "中断驱动", "DMA", "通道方式"], [3],
      "CPU 干预由多到少：程序查询 > 中断驱动 > DMA > <strong>通道方式</strong>。"),
    C("OS-C16", 5, "选择 16", "模块六 · Slide 13",
      "CPU 不断查询设备状态、处于忙等待的 I/O 控制方式是：",
      ["程序查询（轮询）", "中断驱动", "DMA", "通道方式"], [0],
      "程序查询方式下 CPU 不断轮询设备状态寄存器，处于忙等待状态。"),
    C("OS-C17", 5, "选择 17", "拓展预测 · 文件路径",
      "【拓展预测】文件 /home/li/docs/notes.md，当当前工作目录为 /home/li 时，它的相对路径是：",
      ["docs/notes.md", "notes.md", "../notes.md", "/home/li/notes.md"], [0],
      "从当前目录 <code>/home/li</code> 出发，去掉前缀 <code>/home/li/</code>，相对路径为 <strong>docs/notes.md</strong>。"),
    S("OS-S09", 5, "简答 9", "Slide 13",
      "简述四种 I/O 控制方式及其各自特点。",
      "程序查询（忙等、干预最多）→ 中断驱动（就绪发中断、可并行）→ DMA（设备与主存直接成块传）→ 通道（独立通道程序、干预最少）。",
      `<ol>
        <li><strong>程序查询（轮询）</strong>：CPU 不断查询设备状态，处于忙等待，CPU 利用率最低、<strong>干预最多</strong>。</li>
        <li><strong>中断驱动</strong>：设备就绪后发中断通知 CPU，CPU 与设备可并行，仅在中断时处理。</li>
        <li><strong>DMA 方式</strong>：在设备与主存间建立直接通路，<strong>直接成块传输</strong>，整块完成后再中断 CPU，CPU 干预较少。</li>
        <li><strong>通道方式</strong>：由专用通道执行独立 I/O 程序管理一组设备，<strong>CPU 干预最少</strong>。</li>
      </ol>`),
    D("OS-D05", 5, "画图 2", "Slide 21",
      "简述 SPOOLing（假脱机）系统的组成部分与作用（可配合结构框图记忆）。",
      "三组成：输入/输出井（磁盘）+ 输入/输出缓冲区（内存）+ 输入/输出进程；作用：把物理独占设备虚拟为多台逻辑设备，提高利用率。",
      `<ol>
        <li><strong>输入井 / 输出井</strong>：<strong>磁盘</strong>上的缓冲存储区，分别暂存预输入和缓输出的数据。</li>
        <li><strong>输入缓冲区 / 输出缓冲区</strong>：<strong>内存</strong>中暂存数据，衔接磁盘与外部设备。</li>
        <li><strong>输入进程 / 输出进程</strong>：负责预输入与缓输出，配合外设缓冲将一台物理<strong>独占设备虚拟为多台逻辑（共享）设备</strong>，提高设备利用率与系统效率。</li>
      </ol>`, { diagramId: "os_spooling" }),
    S("OS-S10", 5, "简答 10", "Slide 17",
      "简述绝对路径与相对路径的区别。",
      "起点不同（根目录 vs 当前工作目录）；同一文件在不同当前目录下相对路径可能不同，但绝对路径始终一致。",
      `<ol>
        <li><strong>绝对路径</strong>：从<strong>根目录</strong>开始书写的完整路径，与当前所在目录无关。</li>
        <li><strong>相对路径</strong>：从<strong>当前工作目录</strong>开始书写，随当前目录位置变化而不同。</li>
        <li><strong>区别总结</strong>：同一文件在不同当前目录下，相对路径写法可能不同；但绝对路径<strong>始终一致</strong>。</li>
      </ol>`),

    // ==================== 第 6 关：磁盘调度典型计算 ====================
    F("OS-F20", 6, "填空 20", "磁盘调度 · Slide 25–27",
      ["磁盘调度中，按请求到达先后顺序访问的是 ", "FCFS（先来先服务）", " ；每次选距离当前磁头最近磁道的是 ", "SSTF（最短寻道时间优先）", " ；沿当前方向扫描到该侧最远请求再折返的是 ", "SCAN（电梯算法）", " 。"],
      "FCFS 看先后，SSTF 看最近，SCAN 像电梯走到头再折返。"),
    C("OS-C18", 6, "选择 18", "拓展预测 · 磁盘调度",
      "【拓展预测】下列磁盘调度算法中，可能导致某些请求长期得不到服务（饥饿）的是：",
      ["SSTF（最短寻道时间优先）", "FCFS（先来先服务）", "SCAN（电梯算法）", "以上都不会"], [0],
      "<strong>SSTF</strong> 总是优先服务离当前磁头最近的请求，如果附近不断有新请求到来，远处磁道的请求可能长期得不到服务（饥饿）。"),
    D("OS-D06", 6, "计算 3", "Slide 25–26 · 磁盘调度（一）",
      "某磁盘请求队列为：88，160，45，130，20，110，75，95，当前磁头位于 59 号磁道。（1）采用 FCFS 算法，磁道访问顺序是什么？（2）采用 SCAN（电梯）算法，初始向磁道号增加方向移动，磁道访问顺序是什么？",
      "FCFS 照抄原序列；SCAN 先升序扫 >59 的（75→88→95→110→130→160），再降序折返（45→20）。",
      `<p><strong>（1）FCFS（先来先服务）</strong>：按请求到达先后顺序访问：</p>
      <p style="margin:4px 0 10px;font-weight:700;color:var(--accent);">59 → 88 → 160 → 45 → 130 → 20 → 110 → 75 → 95</p>
      <p><strong>（2）SCAN（电梯算法，初始向增加方向）</strong>：先由小到大处理大于 59 的磁道（75、88、95、110、130、160），走到该方向最远请求后折返，由大到小处理小于 59 的磁道（45、20）：</p>
      <p style="margin-top:4px;font-weight:700;color:var(--green);">59 → 75 → 88 → 95 → 110 → 130 → 160 → 45 → 20</p>`,
      { diagramId: "os_disk_scan1" }),
    D("OS-D07", 6, "计算 4", "Slide 27 · 磁盘调度（二）",
      "某磁盘请求队列为：91，153，37，122，14，124，65，67，当前磁头位于 97 号磁道。（1）采用 SSTF（最短寻道时间优先）算法，下一个访问的磁道是哪个？（2）采用 SCAN（电梯）算法，初始向磁道号增加方向移动，磁道访问顺序是什么？",
      "SSTF：|97−91|=6 最近，下一个访问 91；SCAN：先升序 122→124→153，再降序折返 91→67→65→37→14。",
      `<p><strong>（1）SSTF（最短寻道时间优先）</strong>：比较各请求与当前磁头 97 的距离：|97 − 91| = <strong>6</strong>（最小），其次 |97 − 122| = 25，|97 − 67| = 30。故下一个访问的磁道是 <strong>91 号磁道</strong>。</p>
      <p style="font-size:12.5px;color:var(--muted);margin:4px 0 10px;">（附完整 SSTF 访问顺序：97 → 91 → 67 → 65 → 37 → 14 → 122 → 124 → 153）</p>
      <p><strong>（2）SCAN（电梯算法，初始向增加方向）</strong>：先升序处理大于 97 的磁道（122、124、153），走到最远请求后折返降序处理小于 97 的磁道（91、67、65、37、14）：</p>
      <p style="margin-top:4px;font-weight:700;color:var(--green);">97 → 122 → 124 → 153 → 91 → 67 → 65 → 37 → 14</p>`)
  ];

  window.SUBJECT_OS = {
    id: "os",
    shortName: "操作系统",
    icon: "OS",
    iconBg: "linear-gradient(135deg, #f59e0b, #ef4444)",
    brandTitle: "操作系统道场",
    brandSub: "操作系统期末",
    heroTag: "配套《27操作系统 期末复习练习.pptx》· 30 页核心考点与计算题全覆盖",
    heroTitle: "操作系统道场 · 期末",
    heroDesc: (summary, xp) => `把 PPT 全部 7 大模块与典型计算题拆成 6 个闯关主题（${summary}）。概念填空支持「遮罩背诵模式」，易错判断支持点选自动判分，计算与画图大题内置步骤详解与矢量图，刷满 ${xp} XP。`,
    stat3: (qs) => ({ val: qs.filter(q => q.type === "draw").length, lbl: "计算 / 分析 / 矢量图大题" }),
    ranks: ["还没出发", "内核萌新", "调度学徒", "同步技师", "虚存专家", "系统架构师", "OS 道场宗师"],
    examModes: [
      { id: "mix", label: "🎲 随机 15 题（混合）", count: 15 },
      { id: "obj", label: "⚡ 20 题判断/选择速刷", count: 20, types: ["judge", "choice"] },
      { id: "fill", label: "✏️ 20 题填空速刷", count: 20, types: ["fill"] },
      { id: "big", label: "🔥 6 题简答/计算专练", count: 6, types: ["short", "draw"] }
    ],
    strategies: [
      { h: "🎯 保及格突击路线（约 40 分钟）", p: "优先拿下 <strong>4 道必考计算/分析题</strong>：银行家算法（第 3 关）、分页地址转换（第 4 关）、磁盘调度 FCFS/SSTF/SCAN（第 6 关）和哲学家就餐问题。" },
      { h: "🔥 冲高分完整路线（约 80 分钟）", p: "按 1→6 关顺序刷完，填空题开启<strong>「遮罩背诵模式」</strong>逐空默背；重点背熟进程三态转换、分页 vs 分段 5 区别、四种 I/O 方式和 SPOOLing 三组成。" },
      { h: "🖨️ 考前 10 分钟速查", p: "打开左侧<strong>「考前速查表」</strong>，集中核对死锁四条件、进入临界区四原则、分页计算公式与 SCAN 电梯折返规则。" }
    ],
    cheatHtml: `
    <div class="formula-grid">
      <div class="formula-card">
        <h4>⚙️ 进程与三级调度</h4>
        <ul>
          <li>四大特征：<strong>并发、共享、虚拟、异步</strong>（无「确定性」）</li>
          <li>合法转换 4 条：就绪↔运行、运行→阻塞、阻塞→就绪；<strong>阻塞不可直转运行</strong></li>
          <li>三级调度：<strong>高级（作业）</strong>外→内、<strong>中级（对换）</strong>挂起/激活、<strong>低级（进程）</strong>上 CPU（频率最高）</li>
          <li>抢占三原则：<strong>优先权、短作业优先、时间片</strong></li>
        </ul>
      </div>
      <div class="formula-card">
        <h4>🔒 同步与死锁</h4>
        <ul>
          <li>临界区四原则：<strong>空闲让进、忙则等待、有限等待、让权等待</strong></li>
          <li>死锁四必要条件：<strong>互斥、请求保持、不可剥夺、循环等待</strong></li>
          <li>银行家算法：<strong>Need = Max − Alloc</strong>；<strong>安全不死锁，不安全可能死锁</strong></li>
          <li>哲学家防死锁：<strong>限 4 人就餐 / 奇偶反向拿筷</strong>（破坏循环等待）</li>
        </ul>
      </div>
      <div class="formula-card">
        <h4>🧠 存储管理与虚拟内存</h4>
        <ul>
          <li>分页公式：<strong>页号 = ⌊A / L⌋</strong>，<strong>偏移 = A % L</strong>，<strong>物理地址 = 块号 × L + 偏移</strong></li>
          <li>无快表访存 <strong>2 次</strong>；<strong>TLB 快表</strong>缓存页表项加速</li>
          <li>分页 = 定长/物理/一维/透明；分段 = 变长/逻辑/二维/便于共享保护</li>
          <li>虚拟内存基础：<strong>程序局部性原理</strong>（时间 + 空间局部性）</li>
        </ul>
      </div>
      <div class="formula-card">
        <h4>💾 设备、文件与磁盘调度</h4>
        <ul>
          <li>I/O 干预由多到少：<strong>程序查询 &gt; 中断驱动 &gt; DMA &gt; 通道</strong></li>
          <li>SPOOLing：<strong>输入/输出井（磁盘）+ 缓冲区（内存）+ 输入/输出进程</strong></li>
          <li>路径：<strong>绝对路径</strong>（根目录起，固定）vs <strong>相对路径</strong>（当前目录起）</li>
          <li>磁盘：<strong>FCFS</strong> 按序、<strong>SSTF</strong> 挑最近、<strong>SCAN</strong> 顺向扫到最远再折返</li>
        </ul>
      </div>
    </div>`,
    diagrams: {
      os_process_state: svgProcessState,
      os_spooling: svgSpooling,
      os_disk_scan1: svgDiskScan1
    },
    levels,
    questions
  };
})();
