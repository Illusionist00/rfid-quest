// ==================== 物联网通信技术复习题库（iot-quest 28 题 + 教材蓝笔填空新增 23 题 = 6 关 51 题） ====================
(function () {
  // ---------- 矢量参考图 ----------
  const box = (x, y, w, h, lines, stroke, fill) => {
    const c = stroke || "#64748b";
    const f = fill || "#1e293b";
    const lh = 15;
    const startY = y + h / 2 - ((lines.length - 1) * lh) / 2 + 4;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${f}" stroke="${c}"/>` +
      lines.map((t, i) => `<text x="${x + w / 2}" y="${startY + i * lh}" text-anchor="middle" fill="#f1f5f9" font-size="12">${t}</text>`).join("");
  };
  const arrowDefs = (id, color) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="${color}"/></marker></defs>`;
  const line = (x1, y1, x2, y2, mk, color, both) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color || "#38bdf8"}" stroke-width="1.8" marker-end="url(#${mk})" ${both ? `marker-start="url(#${mk})"` : ""}/>`;

  // 1. 典型数字通信系统框图（九块 + 噪声源）
  const svgDigital = (() => {
    const mk = "iotArrA";
    const top = ["信源", "信源编码", "信道编码", "调制"];
    const bottom = ["信宿", "信源译码", "信道译码", "解调"];
    let s = `<svg viewBox="0 0 860 255" xmlns="http://www.w3.org/2000/svg">${arrowDefs(mk, "#38bdf8")}`;
    top.forEach((t, i) => {
      s += box(24 + i * 145, 32, 112, 46, [t], i === 0 ? "#34d399" : "#64748b");
      s += line(136 + i * 145, 55, 167 + i * 145, 55, mk);
    });
    bottom.forEach((t, i) => {
      s += box(24 + i * 145, 160, 112, 46, [t], i === 0 ? "#34d399" : "#64748b");
      if (i < 3) s += line(167 + i * 145, 183, 138 + i * 145, 183, mk);
    });
    s += box(604, 32, 104, 174, ["信 道"], "#22d3ee", "#0f2942");
    s += line(604, 183, 573, 183, mk);
    s += box(746, 96, 98, 46, ["噪声源"], "#fb7185", "rgba(251,113,133,0.12)");
    s += line(746, 119, 710, 119, mk, "#fb7185");
    s += `<text x="295" y="18" text-anchor="middle" fill="#94a3b8" font-size="12">发送端（有效性：信源编码 · 可靠性：信道编码）</text>`;
    s += `<text x="295" y="232" text-anchor="middle" fill="#94a3b8" font-size="12">接收端（注：部分教材在信源编码后加加密、信道译码后加解密，顺序不变）</text>`;
    s += `</svg>`;
    return s;
  })();

  // 2. ZigBee 智能仓储系统三层总体框图
  const svgWarehouse = (() => {
    const mk = "iotArrW";
    let s = `<svg viewBox="0 0 880 340" xmlns="http://www.w3.org/2000/svg">${arrowDefs(mk, "#38bdf8")}`;
    // 应用层
    s += `<rect x="14" y="14" width="852" height="84" rx="10" fill="rgba(52,211,153,0.06)" stroke="#34d399" stroke-dasharray="5,4"/>`;
    s += `<text x="32" y="61" fill="#34d399" font-size="13" font-weight="700">应用层</text>`;
    s += box(106, 28, 250, 56, ["监控主机 / WMS 数据库", "库存台账 · 调配单 · 检索定位"], "#34d399", "rgba(52,211,153,0.14)");
    s += box(384, 28, 214, 56, ["声光报警装置", "超温/烟雾越限及时报警"], "#fb7185", "rgba(251,113,133,0.12)");
    s += box(626, 28, 220, 56, ["大屏 / 移动 APP / ERP", "远程监控 · 叉车/AGV 任务"], "#38bdf8", "#0f2942");

    // 双向连接
    s += line(440, 124, 440, 99, mk, "#38bdf8", true);

    // 网络层
    s += `<rect x="14" y="126" width="852" height="84" rx="10" fill="rgba(56,189,248,0.06)" stroke="#38bdf8" stroke-dasharray="5,4"/>`;
    s += `<text x="32" y="173" fill="#38bdf8" font-size="13" font-weight="700">网络层</text>`;
    s += box(106, 140, 232, 56, ["ZigBee 协调器（监控室）", "FFD · 建网与汇聚数据"], "#22d3ee", "#0f2942");
    s += box(366, 140, 236, 56, ["路由器 × N（仓库分区）", "FFD · Mesh 网状多跳转发"], "#818cf8");
    s += box(630, 140, 216, 56, ["网关（以太网 / 4G）", "协议转换 · 上传至上位机"], "#38bdf8", "#0f2942");

    s += line(440, 236, 440, 211, mk, "#fbbf24", true);

    // 感知层
    s += `<rect x="14" y="238" width="852" height="86" rx="10" fill="rgba(251,191,36,0.06)" stroke="#fbbf24" stroke-dasharray="5,4"/>`;
    s += `<text x="32" y="286" fill="#fbbf24" font-size="13" font-weight="700">感知层</text>`;
    s += box(106, 253, 178, 56, ["温湿度 / 烟雾传感节点", "周期采集 · 电池低功耗"], "#fbbf24");
    s += box(298, 253, 184, 56, ["RFID 读写器 + 电子标签", "货物唯一编码 · 出入库登记"], "#fbbf24");
    s += box(496, 253, 176, 56, ["货位 LED 指示灯", "上位机点亮引导快速找货"], "#fbbf24");
    s += box(686, 253, 160, 56, ["门禁读卡器", "人员/货物进出核验"], "#fbbf24");
    s += `</svg>`;
    return s;
  })();

  // 3. ZigBee 体温监测系统三层总体框图
  const svgTemperature = (() => {
    const mk = "iotArrT";
    let s = `<svg viewBox="0 0 880 340" xmlns="http://www.w3.org/2000/svg">${arrowDefs(mk, "#38bdf8")}`;
    // 应用层
    s += `<rect x="14" y="14" width="852" height="84" rx="10" fill="rgba(52,211,153,0.06)" stroke="#34d399" stroke-dasharray="5,4"/>`;
    s += `<text x="32" y="61" fill="#34d399" font-size="13" font-weight="700">应用层</text>`;
    s += box(106, 28, 250, 56, ["护士站主机 / 服务器数据库", "体温列表 · 历史曲线 · 绑定床位"], "#34d399", "rgba(52,211,153,0.14)");
    s += box(384, 28, 224, 56, ["声光报警 / 短信推送", "超阈值（如 &gt;37.3℃）定位床位"], "#fb7185", "rgba(251,113,133,0.12)");
    s += box(636, 28, 210, 56, ["移动查房 APP", "医护人员随时查看告警"], "#38bdf8", "#0f2942");

    s += line(440, 124, 440, 99, mk, "#38bdf8", true);

    // 网络层
    s += `<rect x="14" y="126" width="852" height="84" rx="10" fill="rgba(56,189,248,0.06)" stroke="#38bdf8" stroke-dasharray="5,4"/>`;
    s += `<text x="32" y="173" fill="#38bdf8" font-size="13" font-weight="700">网络层</text>`;
    s += box(106, 140, 232, 56, ["ZigBee 协调器（护士站）", "FFD · 病区建网与汇聚"], "#22d3ee", "#0f2942");
    s += box(366, 140, 236, 56, ["路由器（病房 / 走廊）", "FFD · Mesh 多跳与断线重连"], "#818cf8");
    s += box(630, 140, 216, 56, ["网关（以太网 / WiFi）", "接入医院局域网/护士站"], "#38bdf8", "#0f2942");

    s += line(440, 236, 440, 211, mk, "#fbbf24", true);

    // 感知层
    s += `<rect x="14" y="238" width="852" height="86" rx="10" fill="rgba(251,191,36,0.06)" stroke="#fbbf24" stroke-dasharray="5,4"/>`;
    s += `<text x="32" y="286" fill="#fbbf24" font-size="13" font-weight="700">感知层</text>`;
    s += box(106, 253, 256, 56, ["腕带终端（温度传感器 + RFD）", "接触式/红外测温 · 绑定姓名床号"], "#fbbf24");
    s += box(386, 253, 216, 56, ["体温采集节点", "周期采集（1~5 min）自动上报"], "#fbbf24");
    s += box(626, 253, 220, 56, ["电池供电 / 低功耗休眠", "平时休眠 · 定时唤醒发送"], "#fbbf24");
    s += `</svg>`;
    return s;
  })();

  const levels = [
  {
    "id": 1,
    "short": "通信基础",
    "title": "第 1 关：通信地基：一条信息是怎么传过去的",
    "subtitle": "数字通信系统框图、性能指标、调制分类、模拟信号、LoRa 与物联网三层",
    "estMin": 12,
    "mantras": [
      "框图九块 + 噪声源",
      "信源编码→有效性，信道编码→可靠性",
      "模拟：带宽 + 信噪比",
      "数字：速率/频带利用率 + 差错率",
      "<strong>总口诀：</strong>框图：信源→信源编码→信道编码→调制→信道→解调→信道译码→信源译码→信宿（+噪声源）。模拟看带宽与信噪比，数字看速率/频带利用率与差错率。"
    ]
  },
  {
    "id": 2,
    "short": "短距三兄弟",
    "title": "第 2 关：短距离无线：蓝牙、ZigBee、WiFi 三兄弟",
    "subtitle": "蓝牙/ZigBee/WiFi 对比、蓝牙频道与跳频、Ad-Hoc 特点与对等关系、无线路由器与 AP",
    "estMin": 15,
    "mantras": [
      "距离：WiFi&gt;ZigBee&gt;蓝牙；功耗：WiFi&gt;蓝牙&gt;ZigBee；速率：WiFi&gt;ZigBee&gt;蓝牙",
      "标准：802.15.1 / 802.15.4 / 802.11；无线路由器内置无线 AP 功能",
      "蓝牙：跳频 79 频道 × 1MHz；蓝牙 4.0：40 频道 × 2MHz 间距",
      "Ad-Hoc：临时快速自组网、节点平等（既是终端又是路由），七条特点",
      "<strong>总口诀：</strong>距离、速率都是 WiFi 第一；功耗 ZigBee 最低（蓝牙中、WiFi 最高）；蓝牙 79×1MHz / 4.0 用 40×2MHz；Ad-Hoc 节点平等、无中心、动态拓扑、带宽/能量受限、多跳、自主性、安全差、单向信道。"
    ]
  },
  {
    "id": 3,
    "short": "蜂窝移动通信",
    "title": "第 3 关：蜂窝移动通信：小区制、CDMA 与 4G 制式",
    "subtitle": "六边形小区原理、大区制 vs 小区制、CDMA 扩频多址与 4G（TD-LTE / FDD-LTE）",
    "estMin": 10,
    "mantras": [
      "六边形：面积最大、无缝、基站最少、便于复用",
      "小区制：将整个服务区划为若干小无线区，负责本区移动通信联络与控制",
      "CDMA = 扩频多址数字式通信技术（可用于 2G/3G 任意协议）",
      "4G 两种制式：TD-LTE 和 FDD-LTE",
      "<strong>总口诀：</strong>六边形最接近圆且无缝拼接；大区制 1 基站大功率小容量（集群），小区制划整个服务区、多基站小功率大容量（蜂窝）；CDMA=扩频多址；4G=TD-LTE + FDD-LTE。"
    ]
  },
  {
    "id": 4,
    "short": "RFID 技术",
    "title": "第 4 关：RFID：系统组成、频段距离与耦合原理",
    "subtitle": "RFID 三组成、低/高频典型频率、超高频距离、变压器模型、谐振电路与二代证",
    "estMin": 16,
    "mantras": [
      "三组成（教材填空）：电子标签 + 读写器 + 系统高层",
      "典型频段与距离：低频 125KHz；高频 6.75 / 13.56 / 27.125MHz；超高频距离 3~5m",
      "电感耦合 = 变压器模型：初级=读写器一方天线，次级=射频标签一方天线",
      "读串标并（天线谐振）；反向散射=负载调制改反射波",
      "<strong>总口诀：</strong>组成=电子标签+读写器+系统高层；频段记 125KHz / 6.75·13.56·27.125MHz / UHF 3~5m；变压器初级读写器、次级标签；读串标并；二代证 13.56MHz / ISO 14443。"
    ]
  },
  {
    "id": 5,
    "short": "组网与 LPWAN",
    "title": "第 5 关：蓝牙组网、LoRa 与 NB-IoT 核心考点",
    "subtitle": "微微网/散射网、FFD vs RFD、LoRa 线性扩频与循环纠错、NB-IoT 特点/部署/MME",
    "estMin": 15,
    "mantras": [
      "微微网：1 主 + 7 从（教材填空官方答案 8 台活动设备）；多网互连 = 散射网",
      "FFD 能组网，RFD 只能当终端；LoRa = 线性扩频 + 循环纠错编码",
      "NB-IoT 四大特点：广覆盖、低功耗、低成本、大连接；MME 负责信令处理",
      "NB-IoT 三种部署（180kHz）：独立部署、保护频段部署、频段带内部署",
      "<strong>总口诀：</strong>微微网 1 主 7 从共 8 台活动设备；LoRa 线性扩频 + 循环纠错编码；NB-IoT 广覆盖/低功耗/低成本/大连接，三部署（独立/保护频段/频段带内），MME 管信令。"
    ]
  },
  {
    "id": 6,
    "short": "ZigBee 设计",
    "title": "第 6 关：ZigBee 协议栈、地址分配与系统设计",
    "subtitle": "四层协议栈、数据/管理实体、父节点动态分配 16 位地址、原语与两道设计大题",
    "estMin": 18,
    "mantras": [
      "四层次：物理层、数据链路层、网络层、应用层；每层有数据实体 + 管理实体",
      "802.15.4 定义物理层 + 数据链路层（MAC）；ZigBee 联盟制定网络层 + 应用层",
      "16 位网络地址由父节点动态分配；父节点给首个关联路由器分比自己大 1 的地址",
      "原语四步：请求→指示→响应→确认；设计题万能三层框架（感知/网络/应用）",
      "<strong>总口诀：</strong>四层=物/数链/网/应，每层数据+管理实体；802.15.4 管底两层，联盟管顶两层；16 位地址父节点分，首个路由器地址 +1；设计大题一律三层框图 + 协调器/路由器/终端。"
    ]
  }
];

  const questions = [
  {
    "id": "IOT-1-1",
    "level": 1,
    "type": "draw",
    "num": "简答①",
    "src": "原卷 · 数字通信系统框图",
    "stem": "画出典型的数字通信系统结构图，并简述各部件功能。",
    "tip": "信源、信源编码、信道编码、调制、信道、解调、信道译码、信源译码、信宿，信道头上加噪声源。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">九块方框一个都不能少</span><span class=\"pt-chip\">信源编码=有效性</span><span class=\"pt-chip\">信道编码=可靠性</span><span class=\"pt-chip\">调制=搬到高频</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>一条信息从发送到接收的流水线：先数字化并压缩（信源编码），再加纠错码（信道编码），搬到高频（调制）送上信道；接收端倒着拆一遍。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">信源→信源编码→信道编码→调制→信道→解调→信道译码→信源译码→信宿，信道旁加噪声源。</span></p><ol><li>画图：信源 → 信源编码 → 信道编码 → 调制 → 信道 → 解调 → 信道译码 → 信源译码 → 信宿，信道旁标「噪声源」。</li><li>信源：产生消息并转换成电信号（原始基带信号）。</li><li>信源编码：模数转换（抽样、量化、编码）并压缩冗余，提高有效性。</li><li>信道编码：加入冗余校验位（检错/纠错码），提高可靠性。</li><li>调制：把基带信号搬移到高频载波上，适合天线辐射和信道传输。</li><li>信道：信号传输的物理通道（有线/无线），伴随噪声和干扰（噪声源）。</li><li>解调：把已调信号还原为基带数字信号。</li><li>信道译码：检错、纠错，恢复信息序列。</li><li>信源译码：解压缩并还原原始信息。</li><li>信宿：接收信息的终端（人或设备）。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>信源、信源编码、信道编码、调制、信道、解调、信道译码、信源译码、信宿，信道头上加噪声源。</div><div class=\"explain-err\">⚠ 易错点：别漏「噪声源」；信源编码和信道编码作用别写反（信源=有效性，信道=可靠性）；加密/解密可加但不改顺序。</div>",
    "diagramId": "iot_digital_system"
  },
  {
    "id": "IOT-1-2",
    "level": 1,
    "type": "short",
    "num": "简答②",
    "src": "原卷 · 模拟/数字性能指标",
    "stem": "模拟通信系统和数字通信系统的性能指标分别有哪些？",
    "tip": "模拟看带宽与信噪比；数字看速率/频带利用率与差错率。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">模拟：带宽 + 信噪比</span><span class=\"pt-chip\">数字：速率/频带利用率 + 差错率</span><span class=\"pt-chip\">分「有效性/可靠性」作答</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>不管模拟还是数字，都看两件事：传得省不省（有效性）和传得准不准（可靠性），只是尺子不同。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">模拟：有效性=频带宽度，可靠性=信噪比；数字：有效性=传输速率/频带利用率，可靠性=差错率。</span></p><ol><li>模拟通信 —— 有效性：频带宽度（带宽越窄越有效）；可靠性：输出信噪比（信噪比越大越可靠）。</li><li>数字通信 —— 有效性：传输速率（码元速率 RB、信息速率 Rb）和频带利用率（Rb/B、RB/B）；可靠性：差错率（误码率 Pe、误信率 Pb，越小越可靠）。</li><li>答题模板：先分「模拟 / 数字」，每条再分「有效性 / 可靠性」各写一个指标。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>模拟看带宽与信噪比；数字看速率/频带利用率与差错率。</div><div class=\"explain-err\">⚠ 易错点：别把信噪比写到数字通信的可靠性里（数字是差错率）；数字有效性是「速率 + 频带利用率」两项，别只写速率。</div>"
  },
  {
    "id": "IOT-1-3",
    "level": 1,
    "type": "fill",
    "num": "填空 1",
    "src": "原卷 / 蓝笔 #2 · 广义调制",
    "parts": [
      "调制是指把信号转换成适合在信道中传输的形式的一种过程。广义调制分为",
      "基带调制",
      "和",
      "带通调制（频带/载波调制）",
      "。"
    ],
    "tip": "把信号「搬上车」的两种方式：不搬频率的基带调制，和搬到高频的带通（频带/载波）调制。",
    "answerHtml": "<ol><li>调制：把信号转换成适合信道传输的形式的过程。</li><li>广义调制分两类：基带调制、带通调制（教材官方答案写作「基带、频带（载波）」）。</li><li>基带调制：不搬频谱，只做码型变换（如基带传输中的码型编码）。</li><li>带通调制：把基带信号搬移到高频载波上（调幅/调频/调相、ASK/FSK/PSK 等）。</li></ol><div class=\"explain-err\">⚠ 易错点：若题干已印「____调制和____调制」，则填「基带」「频带（载波）」或「带通」均可；别写成「模拟调制/数字调制」。</div>"
  },
  {
    "id": "IOT-1-4",
    "level": 1,
    "type": "fill",
    "num": "填空 5",
    "src": "原卷 · 模拟信号",
    "parts": [
      "",
      "模拟",
      "信号代表消息的信号参量取值连续。"
    ],
    "tip": "信号参量连续（时间和幅度都连续）的就是模拟信号。",
    "answerHtml": "<ol><li>模拟信号：信号参量（幅度、频率、相位）取值连续。</li><li>数字信号：参量只取离散值（0/1、有限个电平）。</li><li>题目后半句「取值连续」是关键词 → 填「模拟」。</li></ol><div class=\"explain-err\">⚠ 易错点：填「模拟」即可；别填「数字」——数字的参量是离散的。</div>"
  },
  {
    "id": "IOT-1-5",
    "level": 1,
    "type": "fill",
    "num": "填空 6",
    "src": "原卷 · 物联网通信发展趋势",
    "parts": [
      "发展广泛的支持",
      "宽带",
      "和",
      "移动（通信）",
      "技术的物联网通信技术，解决因物联网规模扩大对通信速率、带宽等需求的增加问题。"
    ],
    "tip": "物联网设备越来越多，需要既宽（带宽大）又能移动的通信技术。",
    "answerHtml": "<ol><li>教材第一章的原文填空：「宽带」和「移动」通信技术。</li><li>背景：物联网规模扩大 → 对通信速率、带宽需求增加。</li><li>这里考的是原文记忆，按课件/教材写（常见写法「宽带、移动」）。</li></ol><div class=\"explain-err\">⚠ 易错点：此空按教材原文为「宽带 / 移动」；如果课件上写的是「高速 / 宽带」之类，以老师课件为准（这句是原文填空，理解即可）。</div>"
  },
  {
    "id": "IOT-1-6",
    "level": 1,
    "type": "fill",
    "num": "填空 10",
    "src": "原卷 · LoRa 调制",
    "parts": [
      "LoRa 调制解调器采用了",
      "扩频调制（线性调频扩频，CSS）",
      "和前向纠错技术。"
    ],
    "tip": "LoRa 的名字就来自「Long Range」，靠把信号摊到更宽频带（扩频）换来更远的距离。",
    "answerHtml": "<ol><li>LoRa 调制解调器采用 扩频调制（具体是线性调频扩频 CSS，Chirp Spread Spectrum）+ 前向纠错（FEC）。</li><li>扩频让信号带宽变宽，换来 抗干扰、远距离、低功耗。</li><li>LoRa 工作在免授权 ISM 频段（国内 470~510MHz 等）。</li></ol><div class=\"explain-err\">⚠ 易错点：填「扩频调制」或「线性调频扩频（CSS）」都得分；别写「窄带调制」。</div>"
  },
  {
    "id": "IOT-1-7",
    "level": 1,
    "type": "fill",
    "num": "填空 4/12",
    "src": "原卷 · 物联网三层次",
    "parts": [
      "物联网由三个层次构成，即信息的",
      "感知控制层",
      "、",
      "网络层",
      "和",
      "应用层",
      "。（原卷两次出现，写法略有不同）"
    ],
    "tip": "物联网 = 下面一堆传感器负责「感觉」，中间网络负责「传」，上面应用负责「用」。",
    "answerHtml": "<ol><li>三层：感知控制层（感知层）、网络层、应用层。</li><li>感知控制层：传感器、RFID、二维码、执行器等采集/控制，负责识别与信息采集。</li><li>网络层：负责把信息可靠传输（无线/有线网络、接入网、核心网）。</li><li>应用层：面向具体行业应用（仓储、医疗、家居等），处理数据并提供服务。</li><li>原卷另一处「即信息的感知控制层、网络层和应用层」同样按这三层作答。</li></ol><div class=\"explain-err\">⚠ 易错点：三层顺序按「感知控制层 → 网络层 → 应用层」写；别把「传输层」「交换层」当标准层名（标准说法是网络层）。</div>"
  },
  {
    "id": "IOT-2-1",
    "level": 2,
    "type": "short",
    "num": "简答③",
    "src": "原卷 · 蓝牙/ZigBee/WiFi",
    "stem": "简述蓝牙、ZigBee、WiFi 技术的主要区别。",
    "tip": "距离、速率 WiFi 第一；功耗 ZigBee 最低；蓝牙最近、ZigBee 最省电、WiFi 最快。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">距离 WiFi&gt;ZigBee&gt;蓝牙</span><span class=\"pt-chip\">功耗 WiFi&gt;蓝牙&gt;ZigBee</span><span class=\"pt-chip\">速率 WiFi&gt;ZigBee&gt;蓝牙</span><span class=\"pt-chip\">标准 802.15.1 / 802.15.4 / 802.11</span><span class=\"pt-chip\">组网方式各自一句</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>三个人分工不同：WiFi 是大力士（快、费电、传得远），ZigBee 是节能小蚂蚁（慢但省电、能自组网），蓝牙是贴身助手（十米内连耳机手环）。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">距离、功耗、速率、频段标准、组网方式、应用场景六个维度对比。</span></p><ol><li>传输距离：WiFi &gt; ZigBee &gt; 蓝牙。</li><li>功耗：WiFi &gt; 蓝牙 &gt; ZigBee（ZigBee 最低，靠电池可长期工作）。</li><li>传输速率：WiFi &gt; ZigBee &gt; 蓝牙。</li><li>频段与标准：都用 2.4GHz ISM（WiFi 还有 5GHz）；蓝牙 IEEE 802.15.1，ZigBee IEEE 802.15.4，WiFi IEEE 802.11。</li><li>组网：蓝牙 微微网/散射网（1 主 7 从）；ZigBee 星型/树型/网状，自组网、可带大量节点；WiFi 基础结构（AP）+ 自组网（Ad-Hoc）。</li><li>应用定位：蓝牙——耳机/手环等短距小数据；ZigBee——低功耗低速率传感网、智能家居、工业监测；WiFi——高速互联网接入。</li><li>总结：WiFi 优势是应用广泛、速率高；ZigBee 优势是低功耗、自组网；蓝牙优势是组网简单、短距点对点方便。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>距离、速率 WiFi 第一；功耗 ZigBee 最低；蓝牙最近、ZigBee 最省电、WiFi 最快。</div><div class=\"explain-err\">⚠ 易错点：「速率 WiFi&gt;ZigBee&gt;蓝牙」按老师答案写（经典蓝牙其实比 ZigBee 快，但考试按老师口径）；别写「蓝牙功耗最低」——最低是 ZigBee。</div>"
  },
  {
    "id": "IOT-2-2",
    "level": 2,
    "type": "short",
    "num": "简答④",
    "src": "原卷 · Ad-Hoc 网络特点",
    "stem": "简述 Ad-Hoc 网络的特点。",
    "tip": "无中心、动态拓扑、资源受限、多跳、自主局限、安全差扩展弱、单向信道。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">无中心自组织</span><span class=\"pt-chip\">动态拓扑</span><span class=\"pt-chip\">带宽/能量受限</span><span class=\"pt-chip\">多跳路由</span><span class=\"pt-chip\">自主性/局限性</span><span class=\"pt-chip\">安全差/扩展弱</span><span class=\"pt-chip\">单向无线信道</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>一群对讲机自己凑成一个网：没有指挥中心，谁走了网就变，远的话要一站站传，电量带宽都不够用。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">无中心自组织、动态拓扑、带宽与终端能量受限、多跳路由、移动终端自主性与局限性、安全性差扩展性不强、存在单向无线信道。</span></p><ol><li>① 无中心自组织：没有中心节点/基站，节点对等、自动组网。</li><li>② 动态拓扑：节点移动、加入、退出，网络拓扑随时变化。</li><li>③ 带宽及终端能量受限：无线链路带宽有限，节点靠电池供电、能量受限。</li><li>④ 多跳路由：超出通信范围的节点要经中间节点转发（多跳）。</li><li>⑤ 移动终端的自主性和局限性：节点既要当主机又要当路由器，自身能力有限。</li><li>⑥ 安全性差、扩展性不强：开放无线信道易被窃听攻击，节点增多性能下降。</li><li>⑦ 存在单向的无线信道：节点发射功率和干扰不同，链路可能只能单向通。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>无中心、动态拓扑、资源受限、多跳、自主局限、安全差扩展弱、单向信道。</div><div class=\"explain-err\">⚠ 易错点：共 7 条，别只写「无中心」；第 ⑦ 条「存在单向的无线信道」最容易漏。</div>"
  },
  {
    "id": "IOT-2-3",
    "level": 2,
    "type": "fill",
    "num": "填空 7",
    "src": "原卷 · 蓝牙频段与跳频",
    "parts": [
      "蓝牙工作在",
      "2.4GHz",
      "的 ISM 波段，采用跳频技术，跳频速率每秒可达",
      "1600",
      "次。"
    ],
    "tip": "蓝牙在 2.4GHz 的公共频段上「跳着走」，每秒换 1600 次频率，躲开干扰。",
    "answerHtml": "<ol><li>蓝牙工作频段：2.4GHz ISM（2.402~2.480GHz），共 79 个 1MHz 信道。</li><li>采用跳频扩频（FHSS），跳频速率 1600 跳/秒。</li><li>好处：抗干扰、抗多径、保密性较好。</li></ol><div class=\"explain-err\">⚠ 易错点：写「2.4GHz」不要写「2.4MHz」；跳频次数是 1600 次/秒。</div>"
  },
  {
    "id": "IOT-2-4",
    "level": 2,
    "type": "fill",
    "num": "填空 8",
    "src": "原卷 · WiFi 拓扑",
    "parts": [
      "WiFi 无线网络包括两种类型的拓扑形式：",
      "基础结构（Infrastructure，有 AP）",
      "和自组网。"
    ],
    "tip": "WiFi 组网就两条路：要么围着 AP 转（基础结构），要么大家平起平坐（自组网/Ad-Hoc）。",
    "answerHtml": "<ol><li>基础结构（Infrastructure）网络：以 AP 为中心，所有站点通过 AP 通信，可接入有线网。</li><li>自组网（Ad-Hoc）：无 AP，站点之间对等直连。</li><li>填空写「基础结构」「基础设施」「Infrastructure」都算对。</li></ol><div class=\"explain-err\">⚠ 易错点：写「基础结构」或「Infrastructure」；别写「星型」当填空答案（那是拓扑形状，不是 WiFi 术语）。</div>"
  },
  {
    "id": "IOT-2-5",
    "level": 2,
    "type": "fill",
    "num": "填空 9/16",
    "src": "原卷 · 无线 AP 工作模式",
    "parts": [
      "",
      "AP 模式（Access Point，接入点模式）",
      "是无线 AP 的基本工作模式（原卷出现两次：填空 9 与填空 16）。"
    ],
    "tip": "AP 的默认模式就是 AP 模式：当中心点，所有无线设备通过它转发。",
    "answerHtml": "<ol><li>AP 模式（Access Point，接入点模式）是无线 AP 的基本/默认工作模式。</li><li>作用：构建以 AP 为中心的集中控制式网络，像无线交换机/Hub，所有通信经 AP 转发。</li><li>其他模式（客户端、中继、WDS 桥接等）都是扩展用法。</li></ol><div class=\"explain-err\">⚠ 易错点：填「AP 模式」或「接入点模式」；原卷考两次，说明必背。</div>"
  },
  {
    "id": "IOT-2-6",
    "level": 2,
    "type": "fill",
    "num": "填空 11",
    "src": "原卷 · 蓝牙无线收发器",
    "parts": [
      "蓝牙无线收发器是蓝牙设备的核心，由锁相环、",
      "发送模块",
      "和",
      "接收模块",
      "等组成。"
    ],
    "tip": "蓝牙收发器 = 一个管频率的锁相环 + 一条发送腿 + 一条接收腿。",
    "answerHtml": "<ol><li>蓝牙无线收发器由锁相环、发送模块、接收模块等组成。</li><li>发送部分：倍频器 + 压控振荡器（VCO）直接调制；接收部分：低噪声放大器、混频器、中频放大、鉴频器等。</li><li>功能：调制/解调、帧定时恢复、跳频，收发分时（半双工）。</li></ol><div class=\"explain-err\">⚠ 易错点：填「发送模块、接收模块」（写「发送部分/接收部分」也算对）；不要填「天线、电池」。</div>"
  },
  {
    "id": "IOT-B10",
    "level": 2,
    "type": "fill",
    "num": "蓝笔 #10",
    "src": "教材第4章 · 原第1题",
    "parts": [
      "蓝牙使用",
      "跳频",
      "技术，将传输的数据分割成数据包，通过 79 个指定的蓝牙频道分别传输数据包。每个频道的频宽为",
      "1MHz",
      "。蓝牙 4.0 使用",
      "2MHz",
      "间距，可容纳 40 个频道。"
    ],
    "tip": "经典蓝牙：跳频 + 79 频道 × 1MHz；蓝牙 4.0（BLE）：40 频道 × 2MHz 间距（总宽约 80MHz）。",
    "answerHtml": "<ol><li>蓝牙在 2.4GHz ISM 频段采用跳频技术（FHSS）抵抗干扰。</li><li>经典蓝牙划分 79 个频道，每个频道频宽 1MHz（79 × 1MHz ≈ 79MHz）。</li><li>蓝牙 4.0（低功耗蓝牙 BLE）改为 2MHz 频道间距，可容纳 40 个频道（40 × 2MHz = 80MHz）。</li></ol><div class=\"explain-err\">⚠ 易错点：别把 1MHz 和 2MHz 写反——经典蓝牙 79 个窄道（1MHz），蓝牙 4.0 40 个宽道（2MHz）。</div>"
  },
  {
    "id": "IOT-B21",
    "level": 2,
    "type": "fill",
    "num": "蓝笔 #21",
    "src": "教材第6章 · 原第7题",
    "parts": [
      "在 Ad-Hoc 模式下，WLAN 设备具有",
      "平等",
      "的通信关系，每个设备既是数据交互的终端也作为数据传输的路由，不需要 AP 的支持。"
    ],
    "tip": "Ad-Hoc 没有中心 AP，所有设备平起平坐（平等关系），既是终端又是路由。",
    "answerHtml": "<ol><li>Ad-Hoc（自组网）为无中心分布式结构，所有 WLAN 站点地位平等、对等直连。</li><li>每个节点既充当数据终端，又承担路由转发功能，不依赖无线 AP。</li></ol><div class=\"explain-err\">⚠ 易错点：教材官方参考答案填「平等」，别写成「主从」。</div>"
  },
  {
    "id": "IOT-B22",
    "level": 2,
    "type": "fill",
    "num": "蓝笔 #22",
    "src": "教材第6章 · 原第8题",
    "parts": [
      "",
      "Ad Hoc",
      "是一种特殊场合下的能够临时快速自组网的移动通信技术。"
    ],
    "tip": "看到「特殊场合 + 临时快速自组网」就是 Ad Hoc。",
    "answerHtml": "<ol><li>Ad Hoc（自组织网络）无需预先架设基站/AP 等固定设施，可在救灾、军事、野外等特殊场合临时快速组网。</li><li>各移动节点自动发现邻居并多跳路由。</li></ol><div class=\"explain-err\">⚠ 易错点：注意拼写为「Ad Hoc」（或 Ad-Hoc）。</div>"
  },
  {
    "id": "IOT-B23",
    "level": 2,
    "type": "fill",
    "num": "蓝笔 #23",
    "src": "教材第6章 · 原第9题",
    "parts": [
      "",
      "无线路由器",
      "本身内置无线 AP 的功能。"
    ],
    "tip": "家用无线路由器 = 路由器 + 交换机 + 内置无线 AP。",
    "answerHtml": "<ol><li>无线路由器在普通路由器基础上集成了无线接入点（AP）功能，可直接为手机、电脑提供 Wi-Fi 接入。</li><li>单纯的无线 AP 只负责有线/无线桥接，不带路由拨号功能。</li></ol><div class=\"explain-err\">⚠ 易错点：填「无线路由器」，不要只写「路由器」或「交换机」。</div>"
  },
  {
    "id": "IOT-3-1",
    "level": 3,
    "type": "short",
    "num": "简答⑤",
    "src": "原卷 · 六边形小区",
    "stem": "蜂窝移动通信组网为什么采用六边形小区形状？",
    "tip": "六边形=最接近圆的「能拼起来」的图形：面积最大、无缝覆盖、基站最少、便于频率复用。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">面积最大（接近圆）</span><span class=\"pt-chip\">无缝拼接无盲区</span><span class=\"pt-chip\">所需基站数最少</span><span class=\"pt-chip\">便于频率复用/干扰可算</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>蜂窝网要像瓷砖一样铺满大地：圆形的砖铺起来有缝，正方形砖面积又小，六边形既像圆又能无缝拼接。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">面积最大（最接近圆）、无缝覆盖、基站数最少、便于频率复用。</span></p><ol><li>形状最优：在相同半径下，正六边形面积最大、最接近圆（圆形覆盖最好但不能无缝拼接）。</li><li>无缝覆盖：正六边形可以无缝无重叠地铺满整个平面，没有覆盖盲区。</li><li>基站最少：覆盖同样范围，用六边形需要的小区数（基站数）最少，成本最低。</li><li>便于频率复用：每个小区有 6 个相邻小区，几何规则对称，便于划分簇（如 7 小区簇）复用频率，同频干扰可预测。</li><li>工程方便：基站位置、越区切换、簇的划分计算简单。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>六边形=最接近圆的「能拼起来」的图形：面积最大、无缝覆盖、基站最少、便于频率复用。</div><div class=\"explain-err\">⚠ 易错点：原因要写 3 条以上：面积最大 / 无缝覆盖 / 基站最少 / 便于频率复用；不要写「用户最多」「好看」。</div>"
  },
  {
    "id": "IOT-3-2",
    "level": 3,
    "type": "short",
    "num": "补充⑪",
    "src": "补充高频 · 大区制 vs 小区制",
    "stem": "移动通信技术中，大区制和小区制有什么区别？",
    "tip": "大区一基站长天线大功率容量小（集群）；小区多基站小功率大容量（蜂窝）。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">基站数量：1 个 vs 每小区 1 个</span><span class=\"pt-chip\">容量：小（集群） vs 大（蜂窝）</span><span class=\"pt-chip\">天线/功率：高、大 vs 低、小</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>大区制是村里一个大喇叭喊全村；小区制是每栋楼一个小喇叭，不用喊那么大声，还能同时说不同的事。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">基站数量、容量、天线与功率三方面不同：大区制 1 个基站长天线大功率、容量小（集群）；小区制多基站小功率、容量大（蜂窝）。</span></p><ol><li>基站数量：大区制——一个服务区内只有一个基站，负责全区的移动通信联络和控制；小区制——把服务区划分为若干小无线区，每个小无线区各设一个基站，负责本小区。</li><li>容量：大区制容量比较小，也叫集群移动通信；小区制容量比较大，也叫蜂窝移动通信（频率可以复用）。</li><li>天线与功率：大区制要求基站天线架得高、发射功率大；小区制移动台和基站的发射功率减小，同时减小了相互干扰。</li><li>补充：大区制覆盖半径大（30~50km）；小区制半径小、支持越区切换和漫游。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>大区一基站长天线大功率容量小（集群）；小区多基站小功率大容量（蜂窝）。</div><div class=\"explain-err\">⚠ 易错点：「大区制=集群、小区制=蜂窝」要写上；功率关系别写反（大区大、小区小）。</div>"
  },
  {
    "id": "IOT-B30",
    "level": 3,
    "type": "fill",
    "num": "蓝笔 #30",
    "src": "教材第8章 · 原第3题",
    "parts": [
      "小区制是将",
      "整个服务区",
      "划分为若干小无线区，每个小无线区域分别设置一个基站，负责本区的",
      "移动通信",
      "的联络和控制。"
    ],
    "tip": "小区制定义原文：切分「整个服务区」→ 每小区设 1 基站 → 负责本区「移动通信」的联络与控制。",
    "answerHtml": "<ol><li>小区制（蜂窝移动通信）：将整个服务区划分为若干小无线区（小区），每个小区设一个基站。</li><li>各基站负责本小区内移动通信的联络和控制，支持频率复用与越区切换。</li></ol><div class=\"explain-err\">⚠ 易错点：按教材原文填「整个服务区」「移动通信」。</div>"
  },
  {
    "id": "IOT-B31",
    "level": 3,
    "type": "fill",
    "num": "蓝笔 #31",
    "src": "教材第8章 · 原第5题",
    "parts": [
      "CDMA 是指一种",
      "扩频多址",
      "数字式通信技术，通过独特的代码序列建立信道，可用于第二代和第三代移动通信技术中的任何一种协议。"
    ],
    "tip": "CDMA（码分多址）= 扩频 + 多址，用不同地址码区分用户信道。",
    "answerHtml": "<ol><li>CDMA（Code Division Multiple Access，码分多址）是一种基于扩频通信的扩频多址数字通信技术。</li><li>通过给不同用户分配相互正交的独特伪随机码序列区分信道，抗干扰强、保密性好，广泛应用于 2G（IS-95）和 3G（WCDMA、CDMA2000、TD-SCDMA）。</li></ol><div class=\"explain-err\">⚠ 易错点：教材官方参考答案填「扩频多址」，别漏「扩频」二字。</div>"
  },
  {
    "id": "IOT-B32",
    "level": 3,
    "type": "fill",
    "num": "蓝笔 #32",
    "src": "教材第8章 · 原第6题",
    "parts": [
      "第四代移动通信技术发展到今天，包括",
      "TD-LTE",
      "和",
      "FDD-LTE",
      "两种制式。"
    ],
    "tip": "4G LTE 两大制式：时分双工 TD-LTE + 频分双工 FDD-LTE。",
    "answerHtml": "<ol><li>TD-LTE（时分双工 LTE）：上下行在同一频段不同时隙传输，频谱利用灵活，适合非对称业务。</li><li>FDD-LTE（频分双工 LTE）：上下行使用对称的不同频段同时传输，覆盖广、适合高速移动。</li></ol><div class=\"explain-err\">⚠ 易错点：记清两个全称缩写「TD-LTE」「FDD-LTE」（顺序可互换）。</div>"
  },
  {
    "id": "IOT-4-1",
    "level": 4,
    "type": "short",
    "num": "简答⑥",
    "src": "原卷 · 电磁反向散射耦合",
    "stem": "简述电磁反向散射耦合的原理。",
    "tip": "读写器发载波，标签取能并靠「开关反光」（负载调制）把数据闪回去，读写器读反射光。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">读写器发载波</span><span class=\"pt-chip\">标签取能 + 部分反射</span><span class=\"pt-chip\">负载调制改反射波</span><span class=\"pt-chip\">读写器解调回波</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>像拿手电照反光牌：光照过去，牌子用它点亮自己，并且一闪一闪把信息闪回来。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">读写器发射射频载波 → 标签取能并靠改变负载阻抗调制反射波 → 读写器接收解调回波。</span></p><ol><li>读写器通过天线发射射频载波（连续波），向空间辐射能量。</li><li>标签进入场区后，天线接收一部分载波能量（无源标签整流后给自己供电），另一部分能量被反射回读写器。</li><li>标签通过切换天线负载阻抗（负载调制）改变反射波的幅度/相位，把自己的数据调制到反射波上。</li><li>读写器接收回波，经解调、解码恢复标签数据，送后台处理。</li><li>特点：能量由读写器提供，数据靠反射传回（读写器像雷达）；适用于 UHF/微波频段的远距离 RFID。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>读写器发载波，标签取能并靠「开关反光」（负载调制）把数据闪回去，读写器读反射光。</div><div class=\"explain-err\">⚠ 易错点：要写清「负载调制/改变天线阻抗」和「反射波携带数据」两步；别写成「标签自己发射载波」；和电感耦合（近场、变压器模型）区分。</div>"
  },
  {
    "id": "IOT-4-2",
    "level": 4,
    "type": "short",
    "num": "补充⑦",
    "src": "补充高频 · RFID 组成与原理",
    "stem": "简述 RFID 系统的基本组成及工作原理。",
    "tip": "标签（天线+芯片）、读写器（射频+控制+天线）、后台三件套；读写器发场、标签取能应答、后台处理。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">电子标签（天线+芯片）</span><span class=\"pt-chip\">读写器（射频+控制+天线）</span><span class=\"pt-chip\">后端应用系统/数据库</span><span class=\"pt-chip\">取能→回传→解码→应用</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>超市防盗门和商品小标签：门框是读写器，标签没电池靠门框发的电工作，被问就报自己的编号。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">三部分组成：电子标签、读写器、后端应用系统；读写器发场→标签取能应答→读写器解调→后台处理。</span></p><ol><li>组成①：电子标签（Tag）= 天线 + IC 芯片（存储器、调制解调、控制逻辑），分无源/半有源/有源。</li><li>组成②：读写器（Reader）= 射频模块（收发前端）+ 控制处理单元 + 天线。</li><li>组成③：后端应用系统（计算机/服务器、中间件、数据库）。</li><li>工作原理：读写器发射射频信号建立场区 → 标签进入场区获能激活 → 读写器发命令 → 标签读写内部数据并回传 → 读写器解调解码 → 送后台数据库处理。</li><li>耦合方式：电感耦合（低频/高频，13.56MHz，近场）；电磁反向散射耦合（UHF/微波，远场）。</li><li>作用：非接触自动识别、唯一编码（EPC）、可读写、可多目标识别。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>标签（天线+芯片）、读写器（射频+控制+天线）、后台三件套；读写器发场、标签取能应答、后台处理。</div><div class=\"explain-err\">⚠ 易错点：别漏「后端系统」；无源标签靠读写器能量，有源标签才自带电池；读写器也叫阅读器/识读器。</div>"
  },
  {
    "id": "IOT-4-3",
    "level": 4,
    "type": "fill",
    "num": "填空 3",
    "src": "原卷 / 蓝笔 #13 · RFID 耦合方式",
    "parts": [
      "在 RFID 系统中，读写器与电子标签之间能量与数据的传递都是利用耦合元件实现的，RFID 系统中的耦合方式有两种：",
      "电感耦合",
      "、",
      "电磁反向散射耦合",
      "。"
    ],
    "tip": "低频/高频用「线圈变压器」式的电感耦合（近场），超高频/微波用「照光反射」式的反向散射耦合（远场）。",
    "answerHtml": "<ol><li>电感耦合：类似变压器模型，靠交变磁场耦合，工作于低频/高频（典型 13.56MHz），距离近（cm 级）。</li><li>电磁反向散射耦合（教材官方参考答案亦写作「电磁散射反向耦合」）：靠电磁波反射，工作于 UHF/微波（860~960MHz、2.45GHz 等），距离远（m 级）。</li><li>顺序可互换，两个都要写。</li></ol><div class=\"explain-err\">⚠ 易错点：写「电感耦合」「电磁反向散射耦合」（或「电磁散射反向耦合」）；别写成「电容耦合/电阻耦合」。</div>"
  },
  {
    "id": "IOT-4-4",
    "level": 4,
    "type": "fill",
    "num": "填空 15",
    "src": "原卷 / 蓝笔 #17·18 · RFID 天线电路",
    "parts": [
      "RFID 读写器天线电路一般采用",
      "串联谐振",
      "电路，电子标签天线电路一般采用",
      "并联谐振",
      "电路。"
    ],
    "tip": "读写器天线要「电流大」→ 串联谐振；标签天线要「电压高」→ 并联谐振。",
    "answerHtml": "<ol><li>读写器天线电路：一般采用串联谐振电路（回路电流最大，辐射强）。</li><li>电子标签天线电路：一般采用并联谐振电路（谐振时阻抗高、电压大，便于取能）。</li><li>记忆：读=串（要电流），标签=并（要电压）。</li></ol><div class=\"explain-err\">⚠ 易错点：两个别写反；写「串联谐振电路/并联谐振电路」都算对。</div>"
  },
  {
    "id": "IOT-4-5",
    "level": 4,
    "type": "fill",
    "num": "填空 17",
    "src": "原卷 · 二代身份证",
    "parts": [
      "我国第二代身份证内含 RFID 芯片，工作频率是",
      "13.56MHz",
      "，使用的标准是",
      "ISO/IEC 14443（Type B）",
      "。"
    ],
    "tip": "二代身份证是高频（13.56MHz）非接触 IC 卡，标准 ISO/IEC 14443（Type B）。",
    "answerHtml": "<ol><li>工作频率：13.56MHz（高频 HF）。</li><li>标准：ISO/IEC 14443（Type B），也叫非接触式 IC 卡标准。</li><li>同频段的还有公交卡、校园卡（M1 卡用 ISO/IEC 14443 Type A）。</li></ol><div class=\"explain-err\">⚠ 易错点：频率写 13.56MHz；标准写 ISO/IEC 14443（写 14443-B / Type B 更完整）。</div>"
  },
  {
    "id": "IOT-B12",
    "level": 4,
    "type": "fill",
    "num": "蓝笔 #12",
    "src": "教材第5章 · 原第4题",
    "parts": [
      "RFID 系统通常由",
      "电子标签",
      "、",
      "读写器",
      "和",
      "系统高层",
      "三部分组成。"
    ],
    "tip": "RFID 系统三大件（教材填空原文）：电子标签 + 读写器 + 系统高层。",
    "answerHtml": "<ol><li>电子标签（射频标签）：附着在被识别物体上，存放唯一标识和属性数据。</li><li>读写器：通过射频信号读取或写入标签信息。</li><li>系统高层（后端应用系统/中间件与数据库）：对采集的数据进行管理与业务处理。</li></ol><div class=\"explain-err\">⚠ 易错点：教材官方参考答案第 3 空明确写作「系统高层」，填空题优先写「系统高层」。</div>"
  },
  {
    "id": "IOT-B14",
    "level": 4,
    "type": "fill",
    "num": "蓝笔 #14",
    "src": "教材第5章 · 原第12题",
    "parts": [
      "低频 RFID 系统典型的工作频率是",
      "125KHz",
      "。"
    ],
    "tip": "低频 RFID 最典型频率 = 125KHz（近距离、可穿透水/金属以外的液体与动物组织）。",
    "answerHtml": "<ol><li>低频（LF，30~300KHz）RFID 系统最典型的工作频率为 125KHz（另常见 134.2KHz）。</li><li>采用电感耦合，识别距离短，常用于动物识别、门禁钥匙扣。</li></ol><div class=\"explain-err\">⚠ 易错点：注意单位是 KHz（不是 MHz），教材官方答案直接写「125KHz」。</div>"
  },
  {
    "id": "IOT-B15",
    "level": 4,
    "type": "fill",
    "num": "蓝笔 #15",
    "src": "教材第5章 · 原第13题",
    "parts": [
      "高频 RFID 系统典型的工作频率是",
      "6.75MHz、13.56MHz 和 27.125MHz",
      "。"
    ],
    "tip": "高频 RFID 三个典型频点（以 13.56 为中心翻倍/折半）：6.75MHz、13.56MHz 和 27.125MHz。",
    "answerHtml": "<ol><li>高频（HF，3~30MHz）RFID 系统典型工作频率包括 6.75MHz、13.56MHz 和 27.125MHz。</li><li>其中 13.56MHz 应用最广（二代身份证、公交卡、校园卡），6.75MHz 约其一半，27.125MHz 约其两倍。</li></ol><div class=\"explain-err\">⚠ 易错点：教材官方参考答案给全了 3 个频点「6.75MHz、13.56MHz 和 27.125MHz」，不要只记 13.56MHz 而漏掉另外两个！</div>"
  },
  {
    "id": "IOT-B16",
    "level": 4,
    "type": "fill",
    "num": "蓝笔 #16",
    "src": "教材第5章 · 原第14题",
    "parts": [
      "超高频 RFID 系统的识别距离一般为",
      "3~5m",
      "。"
    ],
    "tip": "超高频（UHF）RFID 一般识别距离：3~5m（远场电磁反向散射耦合）。",
    "answerHtml": "<ol><li>超高频（UHF，860~960MHz）采用电磁反向散射耦合，读取速度快、支持多标签群读。</li><li>按教材标准口径，其一般识别距离为 3~5m（适用于仓储物流、供应链管理）。</li></ol><div class=\"explain-err\">⚠ 易错点：记住教材数字「3~5m」，别写成 cm 级。</div>"
  },
  {
    "id": "IOT-B19",
    "level": 4,
    "type": "fill",
    "num": "蓝笔 #19",
    "src": "教材第5章 · 原第25题",
    "parts": [
      "电感耦合式系统的工作模型类似于变压器模型。其中变压器的初级和次级线圈分别是",
      "读写器一方的天线",
      "和",
      "射频标签一方的天线",
      "。"
    ],
    "tip": "变压器模型：主动发能量的初级 = 读写器一方的天线；感应取能的次级 = 射频标签一方的天线。",
    "answerHtml": "<ol><li>初级线圈：读写器一方的天线（通入交变电流，产生高频交变磁场）。</li><li>次级线圈：射频标签一方的天线（在交变磁场中感应出电动势，供标签芯片工作）。</li><li>两者通过互感 M 实现能量与数据的近场耦合。</li></ol><div class=\"explain-err\">⚠ 易错点：初级/次级顺序千万别写反：初级是读写器天线，次级是射频标签天线。</div>"
  },
  {
    "id": "IOT-5-1",
    "level": 5,
    "type": "short",
    "num": "补充⑧",
    "src": "补充高频 · 微微网与散射网",
    "stem": "什么是微微网和散射网？它们的作用分别是什么？",
    "tip": "一主七从成微微网（共 8 台活动设备，主设备给时钟和跳频）；多网互连成散射网（扩覆盖、增容量）。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">微微网=1 主 + 7 活动从（共 8 台）</span><span class=\"pt-chip\">主设备给时钟/跳频</span><span class=\"pt-chip\">散射网=多个微微网互连（共享设备）</span><span class=\"pt-chip\">作用：扩覆盖/增容量</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>一个主人带 7 个跟班是一个微微网；几个这样的群互相连起来、有人身兼两群成员，就是散射网。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">微微网=1 个主设备+最多 7 个活动从设备的蓝牙基本网；散射网=多个微微网通过共享设备互连。</span></p><ol><li>微微网（Piconet）：蓝牙的基本组网单元，由 1 个主设备（Master）和最多 7 个活动从设备（Slave）组成（合计最多 8 台活动设备）；主设备提供时钟和跳频序列，所有通信经主设备转发。</li><li>微微网的作用：在约 10m 范围内把手机、耳机、传感器等连成无线个域网（WPAN），实现点对多点通信。</li><li>散射网（Scatternet）：多个微微网通过共享（桥接）设备互连而成；桥接设备可在一个微微网中作主设备、在另一个中作从设备；各微微网有独立的跳频序列。</li><li>散射网的作用：扩展覆盖范围、增加节点数量与总带宽，实现跨微微网通信。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>一主七从成微微网（主设备给时钟和跳频）；多网互连成散射网（扩覆盖、增容量）。</div><div class=\"explain-err\">⚠ 易错点：区分「7 台活动从设备」与「含主设备共 8 台活动设备」（教材第 4 章填空官方答案为 8）；散射网是多个微微网互连的组网方式。</div>"
  },
  {
    "id": "IOT-5-2",
    "level": 5,
    "type": "short",
    "num": "简答②",
    "src": "原卷 · FFD 与 RFD",
    "stem": "FFD 和 RFD 的区别是什么？",
    "tip": "FFD 全功能、和谁都能聊、能当协调器/路由器；RFD 精简功能、只能找 FFD、只能当终端。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">FFD：全功能、任何设备可通信、可做协调器/路由器</span><span class=\"pt-chip\">RFD：精简功能、只能与 FFD 通信、只能作终端</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>FFD 是班长（能组织、能传话），RFD 只管汇报，而且只能向班长汇报。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">FFD 全功能设备：可与任何设备通信、可做协调器/路由器；RFD 精简功能设备：只能与 FFD 通信、只能作终端。</span></p><ol><li>FFD（Full Function Device，全功能设备）：实现 IEEE 802.15.4 全部功能；可与网络内任何设备通信；可担任协调器（Coordinator）或路由器（Router）；资源多，常由市电供电。</li><li>RFD（Reduced Function Device，精简功能设备）：只实现部分功能；只能与 FFD 通信，不能与其他 RFD 直接通信；只能作终端设备（End Device）；资源少、成本低、功耗低。</li><li>一句话：FFD = 组网骨干（能管、能转发）；RFD = 末端小节点（只能被管、上报）。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>FFD 全功能、和谁都能聊、能当协调器/路由器；RFD 精简功能、只能找 FFD、只能当终端。</div><div class=\"explain-err\">⚠ 易错点：RFD 不能做协调器或路由器；RFD 与 RFD 不能直连；这两条最爱考。</div>"
  },
  {
    "id": "IOT-5-3",
    "level": 5,
    "type": "short",
    "num": "补充⑩",
    "src": "补充高频 · NB-IoT 三种部署模式",
    "stem": "简述 NB-IoT 网络部署的三种模式。",
    "tip": "独立用旧频、保护带用缝、带内借 LTE 一格——都是 180kHz。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">独立部署=重耕 GSM 频段</span><span class=\"pt-chip\">保护带=用 LTE 保护带</span><span class=\"pt-chip\">带内=占用 LTE 载波内一个 PRB</span><span class=\"pt-chip\">带宽均 180kHz</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>给 NB-IoT 找房子：独立部署是买一套新房（重耕旧频段），保护带是住楼道夹缝，带内是跟 LTE 合租一间只占一格。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">独立部署（重耕 GSM 频段）、保护带部署（用 LTE 保护带）、带内部署（占 LTE 载波内一个 PRB），带宽均为 180kHz。</span></p><ol><li>独立部署（Standalone）：用独立的（重耕 GSM）频段，替换一个 200kHz 的 GSM 载波，与 LTE 不共存，性能最好，适合 GSM 退网重耕。</li><li>保护带部署（Guard-band，教材亦称保护频段部署）：利用 LTE 载波边缘保护带中未使用的资源块（180kHz），不占额外频谱，需避免干扰 LTE。</li><li>带内部署（In-band，教材亦称频段带内部署）：在 LTE 载波内部占用一个资源块（PRB，180kHz），与 LTE 共享频谱，需与 LTE 协调调度。</li><li>三种模式的载波带宽都是 180kHz（与 LTE 一个 PRB 同宽）；NB-IoT 部署在授权频段。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>独立用旧频、保护带用缝、带内借 LTE 一格——都是 180kHz。</div><div class=\"explain-err\">⚠ 易错点：独立部署不是「新建运营商」而是重耕 GSM 频段；三种模式名称别写成「室内/室外/增强」。</div>"
  },
  {
    "id": "IOT-5-4",
    "level": 5,
    "type": "fill",
    "num": "填空 14 / 蓝笔 #11",
    "src": "教材第4章 · 原第5题（已按官方答案校正）",
    "parts": [
      "一个蓝牙微微网可以连接",
      "8",
      "台处于活动模式的设备。"
    ],
    "tip": "教材官方参考答案为 8（含 1 台主设备 + 最多 7 台活动从设备）；若题干专指「从设备」则是 7 台。",
    "answerHtml": "<ol><li>微微网：由 1 台主设备（Master）+ 最多 7 台处于活动（active）模式的从设备（Slave）组成，合计最多 8 台活动设备。</li><li>《物联网通信技术及应用（第2版）》第 4 章原第 5 题官方参考答案明确为「8」。</li><li>更多从设备可处于休眠/停泊（park/sniff）等低功耗状态。</li></ol><div class=\"explain-err\">⚠ 易错点：本题问「处于活动模式的设备」而非「从设备」，按教材官方参考答案填 8（1 主 + 7 从）；若题目明确问「活动从设备数」则填 7。</div>"
  },
  {
    "id": "IOT-B24",
    "level": 5,
    "type": "fill",
    "num": "蓝笔 #24",
    "src": "教材第7章 · 原第3题",
    "parts": [
      "LoRa 提供了一种基于",
      "线性扩频",
      "技术的超远距离无线传输方案。"
    ],
    "tip": "LoRa 核心物理层技术 = 线性扩频（CSS，Chirp Spread Spectrum），换取超远距离与抗干扰。",
    "answerHtml": "<ol><li>LoRa 采用线性调频扩频（线性扩频，CSS）技术，将窄带信号展宽到较宽频带发送。</li><li>线性扩频具备高接收灵敏度、抗多径衰落与抗干扰能力，实现公里级超远距离低功耗通信。</li></ol><div class=\"explain-err\">⚠ 易错点：区分两道 LoRa 填空——「基于____技术的超远距离无线传输方案」填「线性扩频」；「调制解调器采用了____和前向纠错技术」填「扩频调制」。</div>"
  },
  {
    "id": "IOT-B26",
    "level": 5,
    "type": "fill",
    "num": "蓝笔 #26",
    "src": "教材第7章 · 原第7题",
    "parts": [
      "LoRa 采用",
      "循环纠错编码",
      "进行前向错误检测与纠错。"
    ],
    "tip": "LoRa 的前向纠错（FEC）实现方式 = 循环纠错编码。",
    "answerHtml": "<ol><li>LoRa 在物理层帧结构中引入循环纠错编码（Cyclic Error Correction Coding），实现前向错误检测与纠错（FEC）。</li><li>接收端可直接纠正突发干扰导致的误码，减少重传、降低终端功耗。</li></ol><div class=\"explain-err\">⚠ 易错点：牢记教材标准术语「循环纠错编码」，别只写「纠错码」或「奇偶校验」。</div>"
  },
  {
    "id": "IOT-B27",
    "level": 5,
    "type": "fill",
    "num": "蓝笔 #27",
    "src": "教材第7章 · 原第11题",
    "parts": [
      "NB-IoT 的特点包括",
      "广覆盖",
      "、",
      "低功耗",
      "、",
      "低成本",
      "和",
      "大连接",
      "（注：原题印 5 空，教材官方参考答案原文为以上 4 项）。"
    ],
    "tip": "NB-IoT 四大核心特点（一广两低一大）：广覆盖、低功耗、低成本、大连接。",
    "answerHtml": "<ol><li>广覆盖：比 GSM 提升约 20dB 增益，室内与地下室穿透能力强。</li><li>低功耗：引入 PSM/eDRX 节电模式，电池寿命可达数年至 10 年。</li><li>低成本：180kHz 窄带、半双工、单天线，模组成本低。</li><li>大连接：单扇区可支持数万级海量物联网终端接入。</li></ol><div class=\"explain-err\">⚠ 易错点：原题印了 5 条横线但教材官方参考答案原文只给这 4 项（广覆盖、低功耗、低成本、大连接）；若考场遇 5 空可补充「优架构 / 低速率」。</div>"
  },
  {
    "id": "IOT-B28",
    "level": 5,
    "type": "fill",
    "num": "蓝笔 #28",
    "src": "教材第7章 · 原第12题",
    "parts": [
      "NB-IoT 支持",
      "独立部署",
      "、",
      "保护频段部署",
      "和",
      "频段带内部署",
      "三种部署方式。"
    ],
    "tip": "NB-IoT 三种部署（教材填空准确全称）：独立部署、保护频段部署、频段带内部署。",
    "answerHtml": "<ol><li>独立部署（Standalone）：利用独立频段（如重耕 GSM 频谱）部署。</li><li>保护频段部署（Guard-band）：利用 LTE 载波边缘未使用的保护频段部署。</li><li>频段带内部署（In-band）：占用 LTE 载波内部的 1 个资源块（180kHz）部署。</li></ol><div class=\"explain-err\">⚠ 易错点：填空题优先按教材官方答案写全称「独立部署、保护频段部署、频段带内部署」。</div>"
  },
  {
    "id": "IOT-B29",
    "level": 5,
    "type": "fill",
    "num": "蓝笔 #29",
    "src": "教材第7章 · 原第18题",
    "parts": [
      "NB-IoT 的 MME 主要负责",
      "信令",
      "处理部分。"
    ],
    "tip": "MME（移动性管理实体）管控制面 → 主要负责「信令」处理。",
    "answerHtml": "<ol><li>MME（Mobility Management Entity，移动性管理实体）是 LTE/NB-IoT 核心网（EPC）的控制面核心网元。</li><li>主要负责终端接入鉴权、移动性管理、寻呼、承载建立等信令处理；用户面数据转发由 SGW/PGW 负责。</li></ol><div class=\"explain-err\">⚠ 易错点：MME 管「信令」（控制面），不要写成「数据」或「射频」。</div>"
  },
  {
    "id": "IOT-6-1",
    "level": 6,
    "type": "draw",
    "num": "简答⑫",
    "src": "原卷 · ZigBee 智能仓储系统设计",
    "stem": "设计一个基于 ZigBee 技术组建的应用于仓库的智能仓储系统：能够对仓库中现有货物进行管理，并可准确快速地找到目标货物，还可对进出的货物进行调配及对仓库的环境进行检测，如发现异常可以及时反映到上位机。请画出系统的总体框图，并给出具体的设计方案。",
    "tip": "感知（标签/传感器/LED）+ ZigBee Mesh（协调器/路由/网关）+ 上位机 WMS；进出读标签、找货亮灯、环境越限报警。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">三层总体框图</span><span class=\"pt-chip\">ZigBee 协调器 + 路由器 + 终端</span><span class=\"pt-chip\">RFID 标签 + 读写器</span><span class=\"pt-chip\">货位 LED 找货</span><span class=\"pt-chip\">环境传感器 + 阈值报警</span><span class=\"pt-chip\">上位机 / WMS 数据库</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>仓库里三件事：进出货由 RFID 扫码记账，找货让货架亮灯，环境超标让传感器报警——全部走 ZigBee 传给上位机。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">感知层（传感器/标签/指示灯）+ 网络层（ZigBee 协调器/路由器/网关）+ 应用层（上位机 WMS/数据库/报警）；RFID 管进出、LED 管找货、传感器管环境。</span></p><ol><li>总体架构（画三层框图）：感知层——温湿度/烟雾传感器节点、货位 LED 指示灯、RFID 读写器与电子标签、门禁读卡器；网络层——ZigBee 协调器 + 路由器（Mesh 组网）+ 网关；应用层——上位机/仓储管理系统 WMS、数据库、报警装置。</li><li>组网：协调器装在监控室，仓库按区域布置路由器，形成网状（Mesh）网络，终端节点自动入网；协调器经串口/以太网接网关，再接到上位机。</li><li>货物管理：每件/每托盘贴 RFID 标签（唯一编码），出入库口装读写器；入库读标签登记货位，出库核对销账，WMS 实时更新库存台账。</li><li>快速找货：货架装 ZigBee 节点 + LED 指示灯；上位机按货位号/标签检索后下发点亮命令，目标货架灯亮/蜂鸣，引导人员找货。</li><li>进出调配：门禁读卡器和读写器记录进出，数据上传上位机；WMS 生成入库/出库/调拨单，可对接 ERP，叉车/AGV 终端接收任务。</li><li>环境监测与报警：温湿度、烟雾节点周期采集 → ZigBee → 协调器 → 网关 → 上位机；超阈值声光报警并联动通风/除湿，异常及时反映到上位机。</li><li>低功耗与可靠性：终端节点周期唤醒、电池供电；路由器常电；Mesh 多路径自愈；ZigBee 网络容量大、成本低。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>感知（标签/传感器/LED）+ ZigBee Mesh（协调器/路由/网关）+ 上位机 WMS；进出读标签、找货亮灯、环境越限报警。</div><div class=\"explain-err\">⚠ 易错点：框图要画三层并标出「协调器、路由器、终端节点」；ZigBee 中终端可以是 RFD，协调器/路由器必须是 FFD；别忘「上位机」和报警。</div>",
    "diagramId": "iot_warehouse"
  },
  {
    "id": "IOT-6-2",
    "level": 6,
    "type": "draw",
    "num": "简答⑬",
    "src": "原卷 · ZigBee 体温监测系统设计",
    "stem": "设计一个基于 ZigBee 技术组建的体温监测系统，该系统能够对群体体温大规模、快速、准确地监测，及时发现患者体温异常情况。要求在病房区布置 ZigBee 无线体温监测网络，通过腕带终端实现对佩戴人员体温的测量，体温相关数据的通信通过 ZigBee 无线网络来完成。请画出系统的总体框图，并给出具体的设计方案。",
    "tip": "腕带测、ZigBee 传（路由器→协调器）、网关进护士站、超阈值报警；RFD 终端、FFD 组网。",
    "answerHtml": "<div class=\"pts-row\"><span class=\"pt-chip\">腕带=温度传感器 + RFD</span><span class=\"pt-chip\">协调器 + 路由器 Mesh</span><span class=\"pt-chip\">网关到护士站 / 上位机</span><span class=\"pt-chip\">阈值报警 + 床位定位</span></div><p style=\"margin-bottom:6px;\"><strong>一句话读懂：</strong>每个病人戴一个会量体温的手环，手环把数据经病房路由器传给护士站电脑，发烧就自动报警并显示床位。</p><p style=\"margin-bottom:8px;\"><strong>参考结论：</strong><span style=\"color:var(--green);font-weight:700;\">腕带（温度传感器+RFD）→ 病房路由器 → 协调器（护士站）→ 网关 → 上位机/数据库 → 超阈值报警。</span></p><ol><li>总体架构（画三层框图）：感知层——腕带终端（温度传感器 + 信号调理 + ZigBee RFD + 电池）、体温采集节点；网络层——病区 ZigBee 协调器 + 病房/走廊路由器（Mesh）+ 网关；应用层——护士站主机/服务器数据库、报警装置、移动查房 APP。</li><li>腕带终端：接触式/红外测温，按设定周期（如 1~5min）采集体温，经 ZigBee 发送；低功耗休眠，电池供电；地址绑定病人信息（姓名、床号）。</li><li>组网：每个病区护士站放 1 个协调器，各病房布置路由器，腕带作为 RFD 终端自动入网，支持多跳与断线重连；协调器经网关把数据送到护士站/医院局域网。</li><li>数据流：腕带测温 → ZigBee 路由 → 协调器 → 网关 → 上位机数据库 → 界面显示体温列表/曲线。</li><li>异常报警：设体温阈值（如 36.0~37.3℃，可设变化率），超限即声光/短信/APP 提醒并定位到床位。</li><li>优势：大规模（一个网络可管理大量节点）、快速自动（免人工逐人测量）、准确（定时连续）、低功耗（纽扣电池可用数周）、降低医护工作量。</li></ol><div class=\"memo-box\"><strong>🧠 背诵版：</strong>腕带测、ZigBee 传（路由器→协调器）、网关进护士站、超阈值报警；RFD 终端、FFD 组网。</div><div class=\"explain-err\">⚠ 易错点：腕带是 RFD（终端）；协调器放护士站；必须写「网关/上位机」和「报警阈值」；框图分感知/网络/应用三层。</div>",
    "diagramId": "iot_temperature"
  },
  {
    "id": "IOT-6-3",
    "level": 6,
    "type": "fill",
    "num": "填空 2",
    "src": "原卷 / 蓝笔 #8 · ZigBee 原语",
    "parts": [
      "ZigBee 原语有四种类型，分别是",
      "请求原语",
      "、指示原语、",
      "响应原语",
      "和确认原语。"
    ],
    "tip": "四类原语像打电话：请求（我说）→ 指示（通知对方）→ 响应（对方回）→ 确认（收到回执）。",
    "answerHtml": "<ol><li>ZigBee（IEEE 802.15.4）原语四种：请求（request）、指示（indication）、响应（response）、确认（confirm）。</li><li>空白处依次填「请求原语」「响应原语」。</li><li>用途：层与层之间通过服务访问点（SAP）用原语交互。</li></ol><div class=\"explain-err\">⚠ 易错点：四种原语顺序：请求 → 指示 → 响应 → 确认；别把「响应」写成「应答」。</div>"
  },
  {
    "id": "IOT-6-4",
    "level": 6,
    "type": "fill",
    "num": "填空 13/18",
    "src": "原卷 · ZigBee 联盟定义的层",
    "parts": [
      "ZigBee 联盟定义了",
      "网络层",
      "层和",
      "应用层",
      "层（原卷两次出现：填空 13 与填空 18）。"
    ],
    "tip": "IEEE 802.15.4 只规定了最底下两层（物理层+数据链路层/MAC），上面两层（网络层+应用层）是 ZigBee 联盟定的。",
    "answerHtml": "<ol><li>IEEE 802.15.4 定义：物理层（PHY）和数据链路层（MAC 层）。</li><li>ZigBee 联盟定义：网络层（NWK）和应用层（APL，含 APS、ZDO、AF）。</li><li>每层通过 SAP 为上层提供服务。</li></ol><div class=\"explain-err\">⚠ 易错点：填「网络层、应用层」；别填「物理层、MAC 层」（那是 IEEE 802.15.4 定义的）。</div>"
  },
  {
    "id": "IOT-B03",
    "level": 6,
    "type": "fill",
    "num": "蓝笔 #3",
    "src": "教材第3章 · 原第8题",
    "parts": [
      "ZigBee 协议栈共包括四个层次，分别为",
      "物理层",
      "、",
      "数据链路层",
      "、",
      "网络层",
      "和应用层。"
    ],
    "tip": "ZigBee 协议栈四层自下而上：物理层 → 数据链路层 → 网络层 → 应用层。",
    "answerHtml": "<ol><li>自下而上四个层次：物理层（PHY）、数据链路层（MAC）、网络层（NWK）、应用层（APL）。</li><li>底层两层（物理层、数据链路层）由 IEEE 802.15.4 定义；上层两层（网络层、应用层）由 ZigBee 联盟制定。</li></ol><div class=\"explain-err\">⚠ 易错点：按教材官方答案第 2 空写「数据链路层」（不要漏掉或写成传输层）。</div>"
  },
  {
    "id": "IOT-B04",
    "level": 6,
    "type": "fill",
    "num": "蓝笔 #4",
    "src": "教材第3章 · 原第9题",
    "parts": [
      "ZigBee 协议栈的物理层和",
      "数据链路层",
      "由 IEEE 802.15.4 标准定义。"
    ],
    "tip": "IEEE 802.15.4 定义底层两层：物理层 + 数据链路层（含 MAC 子层）。",
    "answerHtml": "<ol><li>IEEE 802.15.4 负责制定 ZigBee 协议栈的底层标准：物理层和数据链路层（媒体访问控制 MAC 层）。</li><li>网络层和应用层则由 ZigBee 联盟制定。</li></ol><div class=\"explain-err\">⚠ 易错点：教材官方参考答案填「数据链路层」。</div>"
  },
  {
    "id": "IOT-B05",
    "level": 6,
    "type": "fill",
    "num": "蓝笔 #5",
    "src": "教材第3章 · 原第10题",
    "parts": [
      "ZigBee 协议栈的网络层和应用层标准由",
      "ZigBee 联盟",
      "制定。"
    ],
    "tip": "底两层找 IEEE 802.15.4，顶两层（网络层 + 应用层）找 ZigBee 联盟。",
    "answerHtml": "<ol><li>ZigBee 联盟在 IEEE 802.15.4 之上制定了网络层（组网与路由）和应用层规范。</li><li>与「填空 13/18」互为正反考题，务必双向记牢。</li></ol><div class=\"explain-err\">⚠ 易错点：别写成「IEEE」——IEEE 802.15.4 只制定底两层。</div>"
  },
  {
    "id": "IOT-B06",
    "level": 6,
    "type": "fill",
    "num": "蓝笔 #6",
    "src": "教材第3章 · 原第11题",
    "parts": [
      "ZigBee 协议栈的每个协议层都有一个",
      "数据实体",
      "和管理实体。"
    ],
    "tip": "ZigBee 每层标配两个实体：数据实体（传数据）+ 管理实体（管控制与配置）。",
    "answerHtml": "<ol><li>ZigBee 协议栈每一层都包含数据实体（Data Entity，提供数据传输服务）和管理实体（Management Entity，提供层管理服务）。</li><li>两个实体分别通过各自的服务访问点（SAP）向上层提供服务。</li></ol><div class=\"explain-err\">⚠ 易错点：填「数据实体」，不要写成「控制实体」或「应用实体」。</div>"
  },
  {
    "id": "IOT-B07",
    "level": 6,
    "type": "fill",
    "num": "蓝笔 #7",
    "src": "教材第3章 · 原第15题",
    "parts": [
      "父节点会为第一个与它关联的路由器节点分配比自己大",
      "1",
      "的地址。"
    ],
    "tip": "ZigBee 分布式树形地址分配（Cskip）：父节点给第 1 个关联路由器分「父地址 + 1」。",
    "answerHtml": "<ol><li>在 ZigBee 分布式地址分配机制中，协调器地址为 0，第一个与其关联的路由器地址为 0 + 1 = 1。</li><li>一般地，父节点为第 1 个关联的子路由器分配比自身网络地址大 1 的地址，后续子路由器按间隔 Cskip(d) 递增。</li></ol><div class=\"explain-err\">⚠ 易错点：记住是「大 1」，且注意对象是「第一个与它关联的路由器节点」。</div>"
  },
  {
    "id": "IOT-B09",
    "level": 6,
    "type": "fill",
    "num": "蓝笔 #9",
    "src": "教材第3章 · 原第30题",
    "parts": [
      "ZigBee 网络中 16 位网络地址是在节点加入网络时由",
      "父节点",
      "动态分配，仅用于路由机制和网络中的数据传输。"
    ],
    "tip": "64 位 IEEE 地址出厂全球唯一；16 位网络短地址入网时由「父节点」动态分配。",
    "answerHtml": "<ol><li>ZigBee 设备有两种地址：出厂固化的 64 位扩展（MAC）地址，以及入网时由父节点动态分配的 16 位网络短地址。</li><li>16 位网络地址长度短、开销小，仅用于网络内部路由机制与数据传输。</li></ol><div class=\"explain-err\">⚠ 易错点：16 位短地址由「父节点」动态分配（协调器或路由器都可能作为父节点），别只写「终端节点」。</div>"
  }
];

  window.SUBJECT_IOT = {
    id: "iot",
    shortName: "物联网通信",
    icon: "IoT",
    iconBg: "linear-gradient(135deg, #10b981, #0ea5e9)",
    brandTitle: "物联网通信道场",
    brandSub: "物联网通信技术",
    heroTag: "iot-quest 原卷 28 题 + 教材蓝笔圈出填空新增 23 题 · 6 大主题共 51 题",
    heroTitle: "物联网通信道场 ·",
    heroDesc: (summary, xp) => `整合 iot-quest 核心考题与教材第 2~8 章蓝笔圈出填空题（共 6 个闯关主题：${summary}）。填空题支持「📖 背题/核对 ↔ 🎯 自测/遮罩」切换与分步解析；简答与系统设计题附采分点、背诵版、易错点及三层矢量框图，刷满 ${xp} XP。`,
    stat3: (qs) => ({ val: qs.filter(q => q.type === "draw").length, lbl: "框图 / 系统设计矢量图" }),
    ranks: ["还没出发", "信号新兵", "调制学徒", "短距技师", "组网专家", "系统架构师", "物联网通信宗师"],
    examModes: [
      { id: "mix", label: "🎲 随机 15 题（混合）", count: 15 },
      { id: "fill", label: "⚡ 20 题填空速刷", count: 20, types: ["fill"] },
      { id: "big", label: "🔥 6 题简答/设计专练", count: 6, types: ["short", "draw"] }
    ],
    strategies: [
      { h: "🎯 保及格突击路线（约 45 分钟）", p: "先拿下 <strong>第 6 关两道 ZigBee 设计大题</strong>（共用感知层—网络层—应用层万能三层框图）和 <strong>第 1 关数字通信系统框图 + 性能指标</strong>，再速刷全部蓝笔高频填空（尤其是第 3~8 章数字与术语）。" },
      { h: "🔥 冲高分完整路线（约 100 分钟）", p: "按 1→6 关顺序先用<strong>「📖 背题/核对模式」</strong>过一遍红字填空，再切<strong>「🎯 自测/遮罩模式」</strong>逐空默背；简答重点记三兄弟对比、Ad-Hoc 7 条特点、大区制 vs 小区制、微微网与散射网、NB-IoT 三部署。" },
      { h: "🖨️ 考前 10 分钟速查", p: "打开<strong>「考前速查表」</strong>，集中核对蓝笔易混数字：蓝牙 79×1MHz / 4.0 用 40×2MHz / 微微网 8 台（官方答案）、RFID 低频 125KHz / 高频 6.75·13.56·27.125MHz / UHF 3~5m、LoRa 线性扩频+循环纠错编码、NB-IoT 四特点与 MME 信令、4G TD-LTE/FDD-LTE。" }
    ],
    cheatHtml: `
    <div class="formula-grid">
      <div class="formula-card">
        <h4>📶 通信基础与短距无线</h4>
        <ul>
          <li>数字通信框图（9 块 + 噪声源）：信源 → 信源编码 → 信道编码 → 调制 → <strong>信道（噪声源）</strong> → 解调 → 信道译码 → 信源译码 → 信宿</li>
          <li>模拟指标：有效性 = <strong>频带宽度</strong>，可靠性 = <strong>输出信噪比</strong>；数字：<strong>传输速率 / 频带利用率</strong> + <strong>差错率</strong></li>
          <li>广义调制 = <strong>基带 + 频带（载波/带通）</strong>；物联网三层：<strong>感知控制层 → 网络层 → 应用层</strong>；趋势：<strong>宽带 + 移动</strong></li>
          <li>短距三兄弟：距离/速率 <strong>WiFi &gt; ZigBee &gt; 蓝牙</strong>，功耗 <strong>WiFi &gt; 蓝牙 &gt; ZigBee</strong>；标准 802.15.1 / 802.15.4 / 802.11</li>
          <li>蓝牙：2.4GHz ISM、跳频 <strong>1600 次/秒</strong>、<strong>79 频道 × 1MHz</strong>（蓝牙 4.0：<strong>40 频道 × 2MHz</strong>）；收发器 = 锁相环 + 发送/接收模块</li>
          <li>Wi-Fi：拓扑 = <strong>基础结构 + 自组网</strong>；AP 基本模式 = <strong>接入点模式</strong>；<strong>无线路由器</strong>内置 AP；Ad-Hoc 节点<strong>平等</strong>、临时快速自组网</li>
        </ul>
      </div>
      <div class="formula-card">
        <h4>🐝 蜂窝移动通信与 4G</h4>
        <ul>
          <li>六边形小区：面积最大（近圆）、无缝覆盖、基站最少、便于频率复用</li>
          <li>大区制 = 集群（1 基站、天线高功率大、容量小）；小区制 = 蜂窝（划<strong>整个服务区</strong>为若干小无线区，负责本区<strong>移动通信</strong>联络控制）</li>
          <li>CDMA：一种<strong>扩频多址</strong>数字式通信技术，可用于 2G 和 3G 任意协议</li>
          <li>4G 两种制式：<strong>TD-LTE</strong> 和 <strong>FDD-LTE</strong></li>
        </ul>
      </div>
      <div class="formula-card">
        <h4>🏷️ RFID、蓝牙组网与 LPWAN</h4>
        <ul>
          <li>RFID 三组成（教材填空）：<strong>电子标签 + 读写器 + 系统高层</strong>；二代证 = <strong>13.56MHz / ISO/IEC 14443（Type B）</strong></li>
          <li>频段与距离：低频 <strong>125KHz</strong>；高频 <strong>6.75MHz、13.56MHz、27.125MHz</strong>；超高频距离 <strong>3~5m</strong></li>
          <li>耦合与谐振：<strong>电感耦合</strong>（变压器初级 = <strong>读写器一方天线</strong>、次级 = <strong>射频标签一方天线</strong>）+ <strong>电磁（反向）散射耦合</strong>；读<strong>串联</strong>、标<strong>并联</strong></li>
          <li>微微网 = <strong>1 主 + 7 从（教材填空官方答案 8 台活动设备）</strong>；多网互连 = <strong>散射网</strong></li>
          <li>LoRa：<strong>线性扩频（扩频调制）</strong>+ <strong>循环纠错编码</strong>（前向纠错）</li>
          <li>NB-IoT：四特点 <strong>广覆盖、低功耗、低成本、大连接</strong>；三部署（180kHz）<strong>独立部署、保护频段部署、频段带内部署</strong>；MME 负责<strong>信令</strong>处理</li>
        </ul>
      </div>
      <div class="formula-card">
        <h4>🟢 ZigBee 协议栈与系统设计</h4>
        <ul>
          <li>四层次：<strong>物理层、数据链路层、网络层、应用层</strong>；每层含<strong>数据实体</strong> + 管理实体</li>
          <li>分层归属：IEEE 802.15.4 定义<strong>物理层 + 数据链路层</strong>；<strong>ZigBee 联盟</strong>制定<strong>网络层 + 应用层</strong></li>
          <li>地址分配：16 位网络地址由<strong>父节点</strong>动态分配；首个关联路由器地址比父节点大 <strong>1</strong></li>
          <li>四种原语：<strong>请求 → 指示 → 响应 → 确认</strong>；FFD 全功能（协调器/路由）vs RFD 精简功能（只能当终端、只找 FFD）</li>
          <li>设计题万能三层：<strong>感知层</strong>（传感器/标签/LED/腕带 RFD）→ <strong>网络层</strong>（ZigBee 协调器 + 路由器 Mesh + 网关）→ <strong>应用层</strong>（上位机/数据库/阈值报警）</li>
        </ul>
      </div>
    </div>`,
    diagrams: {
      iot_digital_system: svgDigital,
      iot_warehouse: svgWarehouse,
      iot_temperature: svgTemperature
    },
    levels,
    questions
  };
})();
