// ==================== 物联网通信技术练习题（来源：《物联网通信技术练习题（空白卷）》） ====================
// 原卷没有附答案，以下答案按教材常规答案整理；带 doubt 字段的为待核对答案
(function () {
  const L = (id, short, subtitle, estMin, mantras) => ({ id, short, title: `第 ${id} 关：${short}`, subtitle, estMin, mantras });

  const levels = [
    L(1, "通信系统基础", "调制分类、模拟/数字信号、数字通信系统模型与性能指标", 12, [
      "广义调制分两类：<strong>基带调制</strong> + <strong>带通调制（载波调制）</strong>。",
      "信号参量取值<strong>连续</strong> = 模拟信号；取值<strong>离散</strong> = 数字信号。",
      "性能指标看两件事：<strong>有效性</strong>（带宽 / 传输速率）+ <strong>可靠性</strong>（输出信噪比 / 误码率）。"
    ]),
    L(2, "物联网架构与 RFID 通信", "三层架构、IPv6、RFID 耦合方式、谐振电路、二代身份证", 10, [
      "物联网三层：<strong>感知控制层 → 网络传输层 → 应用层</strong>。",
      "RFID 两种耦合：近场<strong>电感耦合</strong>（变压器原理）、远场<strong>电磁反向散射耦合</strong>（雷达原理）。",
      "读写器天线 = <strong>串联谐振</strong>；标签天线 = <strong>并联谐振</strong>；二代证 = <strong>13.56 MHz / ISO 14443（Type B）</strong>。"
    ]),
    L(3, "蓝牙与 WiFi", "蓝牙频段/跳频/微微网、WiFi 拓扑、AP 工作模式、Ad-Hoc 特点", 10, [
      "蓝牙：<strong>2.4 GHz ISM</strong> 频段，跳频 <strong>1600 次/秒</strong>，一个微微网最多 <strong>7 台</strong>活动从设备。",
      "WiFi 两种拓扑：<strong>基础网（有 AP）</strong> + <strong>自组网（Ad-Hoc）</strong>；AP 基本工作模式 = <strong>AP（接入点）模式</strong>。",
      "Ad-Hoc 特点：无中心自组织、多跳路由、拓扑动态、带宽有限、能量受限、安全性差。"
    ]),
    L(4, "ZigBee 与 LoRa", "ZigBee 原语与协议分层、FFD / RFD、三种短距技术对比、LoRa 扩频", 12, [
      "ZigBee 四种原语：<strong>请求、指示、响应、确认</strong>。",
      "IEEE 802.15.4 定义 <strong>PHY + MAC</strong>；ZigBee 联盟定义 <strong>网络层 + 应用层</strong>。",
      "FFD 全功能（可当协调器 / 路由器）；RFD 精简功能（只能当终端，只和 FFD 通信）。LoRa = <strong>扩频调制 + 前向纠错</strong>。"
    ]),
    L(5, "蜂窝组网与 ZigBee 系统设计", "六边形小区、ZigBee 仓库智能系统、ZigBee 体温监测系统", 20, [
      "六边形小区：在无空隙覆盖的前提下<strong>重叠面积最小、小区数最少、最接近圆形</strong>。",
      "ZigBee 系统大题统一四层框图：<strong>终端节点 → 路由节点 → 协调器（网关）→ 上位机</strong>。",
      "设计方案答题套路：<strong>总体结构 → 节点硬件 → 组网通信 → 上位机软件 → 异常报警</strong>。"
    ])
  ];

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

  const svgDigital = (() => {
    const mk = "iotArrA";
    const top = ["信源", "信源编码", "加密", "信道编码", "数字调制"];
    const bottom = ["信宿", "信源译码", "解密", "信道译码", "数字解调"];
    let s = `<svg viewBox="0 0 900 250" xmlns="http://www.w3.org/2000/svg">${arrowDefs(mk, "#38bdf8")}`;
    top.forEach((t, i) => {
      s += box(10 + i * 128, 30, 100, 46, [t], i === 0 ? "#34d399" : "#64748b");
      s += line(110 + i * 128, 53, 136 + i * 128, 53, mk);
    });
    bottom.forEach((t, i) => {
      s += box(10 + i * 128, 160, 100, 46, [t], i === 0 ? "#34d399" : "#64748b");
      if (i < 4) s += line(136 + i * 128, 183, 112 + i * 128, 183, mk);
    });
    s += box(650, 30, 100, 176, ["信 道"], "#22d3ee", "#0f2942");
    s += line(650, 183, 624, 183, mk);
    s += box(790, 95, 96, 46, ["噪声源"], "#fb7185");
    s += line(790, 118, 752, 118, mk, "#fb7185");
    s += `<text x="330" y="18" text-anchor="middle" fill="#94a3b8" font-size="12">发送端</text>`;
    s += `<text x="330" y="232" text-anchor="middle" fill="#94a3b8" font-size="12">接收端</text>`;
    s += `</svg>`;
    return s;
  })();

  const svgWarehouse = (() => {
    const mk = "iotArrW";
    let s = `<svg viewBox="0 0 900 400" xmlns="http://www.w3.org/2000/svg">${arrowDefs(mk, "#38bdf8")}`;
    s += box(250, 12, 400, 54, ["上位机仓库管理系统（PC + 数据库）", "货物管理 · 定位查询 · 出入库调配 · 环境监测 · 报警"], "#34d399", "rgba(52,211,153,0.12)");
    s += line(450, 66, 450, 96, mk, "#38bdf8", true);
    s += `<text x="462" y="86" fill="#94a3b8" font-size="11">RS-232 / USB / 以太网</text>`;
    s += box(310, 98, 280, 48, ["ZigBee 协调器 + 网关", "（建网、汇聚数据、上传/下发指令）"], "#22d3ee", "#0f2942");
    s += line(380, 146, 200, 186, mk, "#38bdf8", true);
    s += line(450, 146, 450, 186, mk, "#38bdf8", true);
    s += line(520, 146, 700, 186, mk, "#38bdf8", true);
    [[110, "路由节点 A（货架区）"], [360, "路由节点 B（出入口）"], [610, "路由节点 C（环境区）"]].forEach(([x, t]) => { s += box(x, 188, 180, 40, [t], "#818cf8"); });
    s += `<text x="450" y="250" text-anchor="middle" fill="#94a3b8" font-size="11">ZigBee 无线网络（网状 / 树状拓扑，多跳中继）</text>`;
    const terms = [
      [10, ["货物标签节点", "（RFID + ZigBee）"]],
      [158, ["手持查询终端", "（快速找货）"]],
      [306, ["出入库读写器", "（扫描登记）"]],
      [454, ["温湿度传感节点"]],
      [602, ["烟雾/光照节点"]],
      [750, ["执行器节点", "（风扇/除湿/报警）"]]
    ];
    const parentX = [200, 200, 450, 450, 700, 700];
    terms.forEach(([x, lines], i) => {
      s += box(x, 290, 138, 52, lines, "#fbbf24");
      s += line(parentX[i], 228, x + 69, 288, mk, "#64748b", true);
    });
    s += `<text x="450" y="370" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">终端节点层：采集货物 ID / 位置 / 环境数据，执行控制命令</text>`;
    s += `</svg>`;
    return s;
  })();

  const svgTemperature = (() => {
    const mk = "iotArrT";
    let s = `<svg viewBox="0 0 900 400" xmlns="http://www.w3.org/2000/svg">${arrowDefs(mk, "#38bdf8")}`;
    s += box(200, 12, 300, 54, ["监护中心上位机（PC + 数据库）", "实时显示 · 历史曲线 · 超温报警"], "#34d399", "rgba(52,211,153,0.12)");
    s += box(560, 12, 220, 54, ["护士站 / 医护手机", "（报警通知）"], "#fb7185");
    s += line(500, 39, 558, 39, mk, "#fb7185");
    s += line(350, 66, 350, 96, mk, "#38bdf8", true);
    s += `<text x="362" y="86" fill="#94a3b8" font-size="11">串口 / 以太网</text>`;
    s += box(210, 98, 280, 48, ["ZigBee 协调器 + 网关", "（组网、汇聚体温数据）"], "#22d3ee", "#0f2942");
    s += line(290, 146, 170, 186, mk, "#38bdf8", true);
    s += line(410, 146, 530, 186, mk, "#38bdf8", true);
    s += box(80, 188, 180, 40, ["路由节点（病房 1~N）"], "#818cf8");
    s += box(440, 188, 180, 40, ["路由节点（走廊 / 楼层）"], "#818cf8");
    const bands = [30, 230, 430, 630];
    bands.forEach((x, i) => {
      s += box(x, 270, 180, 82, ["腕带终端节点 " + (i + 1), "温度传感器（DS18B20 等）", "CC2530 ZigBee 单片机", "锂电池 · LED / 蜂鸣器"], "#fbbf24");
      s += line(i < 2 ? 170 : 530, 228, x + 90, 268, mk, "#64748b", true);
    });
    s += `<text x="450" y="380" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">佩戴人员腕带定时测温 → ZigBee 多跳上传 → 上位机判断是否超出阈值</text>`;
    s += `</svg>`;
    return s;
  })();

  const F = (n, lv, parts, tip, extra) => Object.assign({ id: `IOT-F${String(n).padStart(2, "0")}`, level: lv, type: "fill", num: `填空 ${n}`, src: `练习题 · 填空 ${n}`, parts, tip }, extra || {});
  const Q = (n, lv, type, stem, tip, answerHtml, extra) => Object.assign({ id: `IOT-Q${n}`, level: lv, type, num: `大题 ${n}`, src: `练习题 · 简答画图 ${n}`, stem, tip, answerHtml }, extra || {});

  const questions = [
    // ===== 第 1 关：通信系统基础 =====
    F(1, 1, ["调制是指把信号转换成适合在信道中传输的形式的一种过程。广义调制分为 ", "基带调制", " 和 ", "带通调制（载波调制）", " 。"], "广义调制 = 基带调制 + 带通调制（也叫载波调制）。"),
    F(5, 1, ["", "模拟", " 信号代表消息的信号参量取值连续。"], "取值连续 = 模拟信号；取值离散 = 数字信号。"),
    Q(1, 1, "draw", "画出典型的数字通信系统结构图，并简述各部件功能。",
      "上排：信源 → 信源编码 → 加密 → 信道编码 → 数字调制 → 信道（+ 噪声源）；下排倒过来：数字解调 → 信道译码 → 解密 → 信源译码 → 信宿。",
      `<p><strong>画图要点</strong>：发送端和接收端<strong>一一对称</strong>，噪声源画在信道旁边。</p>
      <ol>
        <li><strong>信源 / 信宿</strong>：信源产生原始消息并转换成电信号；信宿是信息的接收者，把电信号还原成消息。</li>
        <li><strong>信源编码 / 译码</strong>：压缩冗余、提高<strong>有效性</strong>；模拟信号还要完成 A/D 转换。译码是其逆过程。</li>
        <li><strong>加密 / 解密</strong>：对数字信号进行加密处理，保证传输的<strong>安全性</strong>。</li>
        <li><strong>信道编码 / 译码</strong>：加入监督码元，实现差错控制（检错、纠错），提高<strong>可靠性</strong>。</li>
        <li><strong>数字调制 / 解调</strong>：把数字基带信号的频谱搬移到适合信道传输的频带上；解调是其逆过程。</li>
        <li><strong>信道</strong>：传输信号的物理媒介（有线或无线）；<strong>噪声源</strong>是信道中及设备中各种噪声与干扰的集中表示。</li>
      </ol>`, { diagramId: "iot_digital_system" }),
    Q(7, 1, "short", "模拟通信系统和数字通信系统的性能指标分别有哪些？",
      "都看「有效性 + 可靠性」：模拟 = 有效传输频带 + 输出信噪比；数字 = 传输速率/频带利用率 + 误码率/误信率。",
      `<p><strong>模拟通信系统</strong></p>
      <ol>
        <li><strong>有效性</strong>：用<strong>有效传输频带（信号带宽）</strong>衡量，带宽越窄有效性越好。</li>
        <li><strong>可靠性</strong>：用接收端<strong>最终输出信噪比</strong>衡量，信噪比越高可靠性越好。</li>
      </ol>
      <p style="margin-top:6px;"><strong>数字通信系统</strong></p>
      <ol>
        <li><strong>有效性</strong>：用<strong>传输速率</strong>（码元传输速率 R<sub>B</sub>、信息传输速率 R<sub>b</sub>）和<strong>频带利用率</strong> η 衡量。</li>
        <li><strong>可靠性</strong>：用<strong>误码率 P<sub>e</sub></strong> 和<strong>误信率（误比特率）P<sub>b</sub></strong> 衡量。</li>
      </ol>`),

    // ===== 第 2 关：物联网架构与 RFID 通信 =====
    F(3, 2, ["在 RFID 系统中，读写器与电子标签之间能量与数据的传递都是利用耦合元件实现的，RFID 系统中的耦合方式有两种：", "电感耦合", " 、 ", "电磁反向散射耦合", " 。"], "近场电感耦合（变压器模型）；远场电磁反向散射耦合（雷达模型）。"),
    F(4, 2, ["物联网由三个层次构成，即信息的感知控制层、", "数据传输处理层（网络传输层）", " 和 ", "应用决策层（应用层）", " 。"], "三层：感知控制层 → 数据传输处理层（网络层）→ 应用决策层（应用层）。",
      { doubt: "不同教材叫法不同：有的写「网络传输层 / 应用层」，有的写「数据传输处理层 / 应用决策层」，请按你们教材原文核对。" }),
    F(6, 2, ["发展广泛的支持 ", "IPv6", " 和 ", "宽带移动通信（5G）", " 技术的物联网通信技术，解决因物联网规模扩大对通信速率、带宽等需求的增加问题。"], "海量设备要地址 → IPv6；要更高速率和带宽 → 宽带移动通信（5G）。",
      { doubt: "这题网上找不到原文出处，两个空是按「规模扩大 → 地址和带宽需求增加」推断的，请务必对照教材核对。" }),
    F(12, 2, ["物联网由三个层次构成，即信息的 ", "感知控制层（感知层）", " 、 ", "数据传输处理层（网络层）", " 和应用层。"], "与填空 4 同一知识点：感知层 → 网络层 → 应用层。",
      { doubt: "与填空 4 相同，层名请按教材原文核对。" }),
    F(15, 2, ["RFID 读写器天线电路一般采用 ", "串联谐振", " 电路，电子标签天线电路一般采用 ", "并联谐振", " 电路。"], "读写器串联谐振（电流最大、磁场最强）；标签并联谐振（端电压最大）。"),
    F(17, 2, ["我国第二代身份证内含 RFID 芯片，工作频率是 ", "13.56 MHz", " ，使用的标准是 ", "ISO/IEC 14443（Type B）", " 。"], "二代证 = 13.56 MHz 高频 + ISO 14443 Type B。"),
    Q(6, 2, "short", "简述电磁反向散射耦合的原理。",
      "雷达原理：读写器发电磁波 → 碰到标签被反射 → 标签改变天线负载调制反射波 → 读写器接收反射波解调出数据。用于 UHF / 微波远距离。",
      `<ol>
        <li>电磁反向散射耦合基于<strong>雷达原理模型</strong>：发射出去的电磁波碰到目标后会发生反射，反射波携带了目标的信息。</li>
        <li>读写器天线向空间发射电磁波，电子标签天线接收电磁波并从中<strong>获取能量</strong>（无源标签靠它工作）。</li>
        <li>标签根据要发送的数据<strong>改变天线的负载阻抗（反射系数）</strong>，使反射回去的电磁波被调制，即<strong>反向散射调制</strong>。</li>
        <li>读写器接收标签反射回来的电磁波，经解调、解码后得到标签数据。</li>
        <li>这种方式工作在<strong>远场区</strong>，适用于<strong>超高频（UHF）和微波</strong> RFID 系统，识别距离较远（一般大于 1 m）。</li>
      </ol>`),

    // ===== 第 3 关：蓝牙与 WiFi =====
    F(7, 3, ["蓝牙工作在 ", "2.4 GHz", " 的 ISM 波段，采用跳频技术，跳频速率每秒可达 ", "1600", " 次。"], "蓝牙 = 2.4 GHz ISM + 跳频 1600 跳/秒（79 个信道）。"),
    F(8, 3, ["WiFi 无线网络包括两种类型的拓扑形式：", "基础网（Infrastructure，有 AP 的基础结构网络）", " 和自组网。"], "有 AP 的基础网 + 无 AP 的自组网（Ad-Hoc）。"),
    F(9, 3, ["", "AP 模式（接入点模式）", " 是无线 AP 的基本工作模式。"], "AP 最基本的工作模式就是 AP（Access Point，接入点）模式，又叫根模式。",
      { doubt: "部分教材写作「根模式（Root 模式）」，意思相同，请按教材原文核对。" }),
    F(11, 3, ["蓝牙无线收发器是蓝牙设备的核心，由锁相环、", "发射模块", " 和 ", "接收模块", " 等组成。"], "蓝牙收发器三件套：锁相环 + 发射模块 + 接收模块。"),
    F(14, 3, ["一个蓝牙微微网可以连接 ", "7", " 台处于活动模式的设备。"], "1 个主设备 + 最多 7 个活动从设备。"),
    F(16, 3, ["", "AP 模式（接入点模式）", " 是无线 AP 的基本工作模式。"], "与填空 9 相同：AP（接入点）模式。",
      { doubt: "与填空 9 相同，请按教材原文核对。" }),
    Q(4, 3, "short", "简述 Ad-Hoc 网络的特点。",
      "6 点：无中心自组织、多跳路由、拓扑动态变化、无线带宽有限、终端能量和能力受限、安全性差。",
      `<ol>
        <li><strong>无中心、自组织</strong>：没有固定基础设施和控制中心，所有节点地位平等，可随时加入或离开网络，节点开机后自动组网。</li>
        <li><strong>多跳路由</strong>：节点通信范围有限，与覆盖范围外的节点通信需要中间节点<strong>转发</strong>，每个节点既是终端又是路由器。</li>
        <li><strong>动态拓扑</strong>：节点可随意移动、开关机，网络拓扑结构随时变化。</li>
        <li><strong>无线传输带宽有限</strong>：无线信道容量低，且受干扰、衰落影响，实际带宽更小。</li>
        <li><strong>移动终端能力有限</strong>：节点多靠电池供电，能量、处理能力和存储容量都有限。</li>
        <li><strong>安全性较差</strong>：采用无线信道、分布式控制，容易被窃听、伪装和攻击。</li>
      </ol>`),

    // ===== 第 4 关：ZigBee 与 LoRa =====
    F(2, 4, ["ZigBee 原语有四种类型，分别是 ", "请求原语", " 、指示原语、", "响应原语", " 和确认原语。"], "四种原语：Request 请求、Indication 指示、Response 响应、Confirm 确认。"),
    F(10, 4, ["LoRa 调制解调器采用了 ", "扩频调制技术（线性调频扩频 CSS）", " 和前向纠错技术。"], "LoRa = 扩频调制（CSS）+ 前向纠错（FEC），所以远距离、抗干扰、低功耗。"),
    F(13, 4, ["ZigBee 联盟定义了 ", "网络层", " 层和 ", "应用层", " 层。"], "IEEE 802.15.4 定义物理层 + MAC 层；ZigBee 联盟定义网络层 + 应用层。"),
    F(18, 4, ["ZigBee 联盟定义了 ", "网络层", " 层和 ", "应用层", " 层。"], "与填空 13 相同：网络层 + 应用层。"),
    Q(2, 4, "short", "FFD 和 RFD 的区别是什么？",
      "FFD 全功能：可当协调器/路由器/终端，能和任何设备通信、能转发；RFD 精简功能：只能当终端，只能和 FFD 通信，结构简单、省电便宜。",
      `<table class="data-table">
        <thead><tr><th style="width:22%;">对比项</th><th>FFD（全功能设备）</th><th>RFD（精简功能设备）</th></tr></thead>
        <tbody>
          <tr><td>网络角色</td><td>可以作为<strong>协调器、路由器</strong>或终端设备</td><td>只能作为<strong>终端设备</strong>（叶节点）</td></tr>
          <tr><td>通信对象</td><td>可以和<strong>任何设备</strong>（FFD 或 RFD）通信</td><td>只能和 <strong>FFD</strong> 通信，RFD 之间不能直接通信</td></tr>
          <tr><td>路由转发</td><td>具备路由和数据<strong>转发</strong>功能</td><td><strong>不能</strong>转发数据</td></tr>
          <tr><td>支持拓扑</td><td>支持星型、树型、网状等所有拓扑</td><td>只能用于星型网络或作为树/网的末端</td></tr>
          <tr><td>硬件资源</td><td>存储、计算能力强，功耗和成本较高</td><td>结构简单、资源少、<strong>功耗低、成本低</strong></td></tr>
        </tbody>
      </table>`),
    Q(3, 4, "short", "简述蓝牙、ZigBee、WiFi 技术的主要区别。",
      "从频段、速率、距离、功耗、组网规模、应用 6 个方面对比：WiFi 最快最耗电；ZigBee 最省电、节点最多；蓝牙居中、点对点。",
      `<table class="data-table">
        <thead><tr><th style="width:16%;">对比项</th><th>蓝牙</th><th>ZigBee</th><th>WiFi</th></tr></thead>
        <tbody>
          <tr><td>标准</td><td>IEEE 802.15.1</td><td>IEEE 802.15.4</td><td>IEEE 802.11 系列</td></tr>
          <tr><td>工作频段</td><td>2.4 GHz</td><td>868 MHz / 915 MHz / 2.4 GHz</td><td>2.4 GHz / 5 GHz</td></tr>
          <tr><td>传输速率</td><td>约 1～3 Mb/s（中）</td><td>20～250 kb/s（<strong>最低</strong>）</td><td>11 Mb/s ～ Gb/s 级（<strong>最高</strong>）</td></tr>
          <tr><td>传输距离</td><td>约 10 m</td><td>10～100 m（可多跳扩展）</td><td>约 100 m</td></tr>
          <tr><td>功耗</td><td>较低</td><td><strong>最低</strong>（电池可用数月～数年）</td><td><strong>最高</strong></td></tr>
          <tr><td>组网规模</td><td>微微网最多 8 台（1 主 7 从）</td><td>最多约 <strong>65000</strong> 个节点</td><td>一个 AP 约几十台</td></tr>
          <tr><td>典型应用</td><td>耳机、手机、穿戴设备等点对点连接</td><td>传感网、智能家居、工业监控</td><td>无线上网、视频等大流量传输</td></tr>
        </tbody>
      </table>`),

    // ===== 第 5 关：蜂窝组网与 ZigBee 系统设计 =====
    Q(5, 5, "short", "蜂窝移动通信组网为什么采用六边形小区形状？",
      "能无缝覆盖的只有三角形、正方形、正六边形；其中六边形重叠面积最小、中心间距最大、所需小区（基站）最少、最接近圆形，所以最经济。",
      `<ol>
        <li>基站天线是全向辐射，理想覆盖区是<strong>圆形</strong>；但圆形相互拼接会出现空隙或重叠，因此要用内接正多边形近似。</li>
        <li>能够<strong>无空隙、无重叠</strong>地铺满整个平面的正多边形只有三种：<strong>正三角形、正方形、正六边形</strong>。</li>
        <li>在相同的覆盖半径下，<strong>正六边形</strong>的相邻小区中心间距最大，每个小区的有效覆盖面积最大，<strong>重叠区域面积最小</strong>。</li>
        <li>覆盖同样的面积，采用正六边形所需的<strong>小区数（基站数）最少</strong>，建网成本最低，频率复用也最方便。</li>
        <li>正六边形最接近圆形，与基站实际辐射范围最吻合，所以蜂窝网采用六边形小区（形似蜂窝，因此得名）。</li>
      </ol>`),
    Q(8, 5, "draw", "设计一个基于 ZigBee 技术组建的应用于仓库的智能系统：能够对仓库中现有的货物进行管理，并可准确快速地找到目标货物，还可对进出的货物进行调配及对仓库的环境进行检测，如发现异常可以及时反映到上位机。请画出该系统的总体框图，并给出具体的设计方案。",
      "四层框图：货物标签/环境传感/执行器终端节点 → 路由节点 → ZigBee 协调器 + 网关 → 上位机管理系统；方案按「结构—节点—通信—软件—报警」五段写。",
      `<p><strong>画图要点</strong>：自下而上画 <strong>终端节点层 → 路由层 → 协调器/网关 → 上位机</strong>，终端节点要体现「货物 + 环境 + 执行」三类。</p>
      <p style="margin-top:8px;"><strong>具体设计方案：</strong></p>
      <ol>
        <li><strong>总体结构</strong>：系统由 ZigBee 无线传感网络和上位机管理系统两部分组成，网络采用<strong>网状（Mesh）/ 树状拓扑</strong>，包括协调器、路由节点和终端节点。</li>
        <li><strong>货物管理与定位</strong>：每件（每批）货物贴上带唯一 ID 的 <strong>RFID / ZigBee 标签节点</strong>；货架区布置路由节点作为参考节点，利用接收信号强度（RSSI）对货物定位；管理员用<strong>手持终端</strong>输入货物编号即可快速找到目标货物。</li>
        <li><strong>出入库调配</strong>：出入口布置读写节点，货物进出时自动识别标签并上传，上位机实时更新库存数据库，并根据库存情况生成调配方案。</li>
        <li><strong>环境监测</strong>：在仓库各区域布置<strong>温湿度、烟雾、光照</strong>等传感节点，定时采集环境数据，经路由节点多跳传给协调器。</li>
        <li><strong>数据通信</strong>：终端节点 → 路由节点 → <strong>协调器</strong>（选用 CC2530 等芯片）汇聚数据，协调器通过<strong>串口 / USB / 以太网网关</strong>与上位机通信，并下发上位机的控制指令。</li>
        <li><strong>上位机与报警</strong>：上位机软件 + 数据库负责货物信息管理、库存统计、定位查询、环境曲线显示；数据超过阈值时<strong>声光报警</strong>，并通过执行器节点自动开启风扇、除湿机等设备。</li>
      </ol>`, { diagramId: "iot_warehouse" }),
    Q(9, 5, "draw", "设计一个基于 ZigBee 技术组建的体温监测系统，该系统能够对群体体温大规模、快速、准确地监测，及时发现患者体温异常情况。要求在病房区布置 ZigBee 无线体温监测网络，通过腕带终端实现对佩戴人员体温的测量，体温相关数据的通信通过 ZigBee 无线网络来完成。请画出该系统的总体框图，并给出具体的设计方案。",
      "四层框图：腕带终端（温度传感器 + CC2530 + 电池）→ 病房/走廊路由节点 → 协调器 + 网关 → 监护中心上位机（+ 护士站报警）。",
      `<p><strong>画图要点</strong>：自下而上画 <strong>腕带终端节点 → 路由节点 → 协调器/网关 → 监护中心上位机</strong>，旁边画出护士站 / 医护手机报警。</p>
      <p style="margin-top:8px;"><strong>具体设计方案：</strong></p>
      <ol>
        <li><strong>总体结构</strong>：系统由<strong>腕带终端节点、路由节点、协调器（网关）和监护中心上位机</strong>组成，在病房区组建 ZigBee 无线体温监测网络（树状 / 网状拓扑）。</li>
        <li><strong>腕带终端节点</strong>：由<strong>温度传感器</strong>（如 DS18B20 / 数字体温传感器）、<strong>CC2530 ZigBee 单片机</strong>、锂电池和 LED / 蜂鸣器组成；每个腕带有唯一 ID，与佩戴人员绑定，定时测量体温，平时休眠以降低功耗。</li>
        <li><strong>路由节点</strong>：布置在每间病房和走廊，负责中继转发腕带数据，扩大网络覆盖范围，保证大规模人员同时监测。</li>
        <li><strong>协调器与网关</strong>：负责建立和管理网络、汇聚所有体温数据，经<strong>串口 / 以太网</strong>上传到监护中心上位机。</li>
        <li><strong>上位机软件</strong>：建立人员体温数据库，实时显示每个人的体温和历史曲线，支持按病房、人员查询统计。</li>
        <li><strong>异常报警</strong>：体温超过设定阈值（如 37.3 ℃）时，上位机立即<strong>声光报警</strong>并显示患者姓名和位置，同时通知护士站 / 医护人员手机，腕带本地也可以亮灯提示。</li>
      </ol>`, { diagramId: "iot_temperature" })
  ];

  window.SUBJECT_IOT = {
    id: "iot",
    shortName: "物联网通信",
    icon: "IoT",
    iconBg: "linear-gradient(135deg, #10b981, #0ea5e9)",
    brandTitle: "物联网通信道场",
    brandSub: "物联网通信技术",
    heroTag: "配套《物联网通信技术练习题》· 原卷 27 题题号 1:1 保留",
    heroTitle: "物联网通信道场 ·",
    heroDesc: (summary, xp) => `把 ${summary} 拆成 5 个闯关主题。填空题可开「遮罩背诵模式」逐空默背；简答和设计大题先自己写，再展开标准答案与矢量框图对照，点亮掌握攒满 ${xp} XP。`,
    stat3: (qs) => ({ val: qs.filter(q => q.type === "draw").length, lbl: "画图 / 设计大题矢量框图" }),
    ranks: ["还没出发", "信号新兵", "调制学徒", "组网技师", "协议专家", "系统架构师", "物联网通信宗师"],
    examModes: [
      { id: "mix", label: "🎲 随机 10 题（混合）", count: 10 },
      { id: "fill", label: "⚡ 15 题填空速刷", count: 15, types: ["fill"] },
      { id: "big", label: "🔥 4 题简答/画图专练", count: 4, types: ["short", "draw"] }
    ],
    strategies: [
      { h: "🎯 保及格突击路线（约 40 分钟）", p: "先拿下 <strong>第 5 关的两道 ZigBee 设计大题</strong>（套同一个四层框图）和 <strong>第 1 关数字通信系统图</strong>，分值最高；再背第 4 关 FFD/RFD 对比表。" },
      { h: "🔥 冲高分完整路线（约 90 分钟）", p: "按 1→5 关顺序通关，填空题开<strong>「背诵模式」</strong>逐空默背；简答题重点记蓝牙 / ZigBee / WiFi 对比表和 Ad-Hoc 六个特点。" },
      { h: "🖨️ 考前 10 分钟速查", p: "打开<strong>「考前速查表」</strong>，核对易混数字：蓝牙 2.4 GHz / 1600 跳 / 7 台、二代证 13.56 MHz、ZigBee 联盟定义网络层 + 应用层。" }
    ],
    cheatHtml: `
    <div class="formula-grid">
      <div class="formula-card">
        <h4>📶 通信基础</h4>
        <ul>
          <li>广义调制：<strong>基带调制 + 带通（载波）调制</strong></li>
          <li>数字通信系统：信源 → 信源编码 → 加密 → 信道编码 → 调制 → <strong>信道（噪声）</strong> → 逆过程 → 信宿</li>
          <li>模拟系统：有效性 = <strong>带宽</strong>，可靠性 = <strong>输出信噪比</strong></li>
          <li>数字系统：有效性 = <strong>传输速率 / 频带利用率</strong>，可靠性 = <strong>误码率 / 误信率</strong></li>
        </ul>
      </div>
      <div class="formula-card">
        <h4>🔵 蓝牙 / WiFi</h4>
        <ul>
          <li>蓝牙：<strong>2.4 GHz ISM</strong>，跳频 <strong>1600 次/秒</strong>，微微网 <strong>7 台</strong>活动从设备</li>
          <li>蓝牙收发器：锁相环 + <strong>发射模块 + 接收模块</strong></li>
          <li>WiFi 拓扑：<strong>基础网 + 自组网</strong>；AP 基本模式 = <strong>AP（接入点）模式</strong></li>
          <li>Ad-Hoc：无中心、多跳、动态拓扑、带宽有限、能量受限、安全差</li>
        </ul>
      </div>
      <div class="formula-card">
        <h4>🟢 ZigBee / LoRa</h4>
        <ul>
          <li>四种原语：<strong>请求、指示、响应、确认</strong></li>
          <li>802.15.4 定义 PHY + MAC；ZigBee 联盟定义 <strong>网络层 + 应用层</strong></li>
          <li>FFD 可当协调器 / 路由；RFD 只能当终端、只和 FFD 通信</li>
          <li>LoRa：<strong>扩频调制 + 前向纠错</strong></li>
        </ul>
      </div>
      <div class="formula-card">
        <h4>🏷️ RFID 与系统设计</h4>
        <ul>
          <li>耦合：<strong>电感耦合 + 电磁反向散射耦合</strong>；读写器<strong>串联</strong>谐振、标签<strong>并联</strong>谐振</li>
          <li>二代证：<strong>13.56 MHz，ISO/IEC 14443（Type B）</strong></li>
          <li>六边形小区：重叠最小、小区数最少、最接近圆</li>
          <li>ZigBee 大题框图：<strong>终端 → 路由 → 协调器/网关 → 上位机</strong></li>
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
