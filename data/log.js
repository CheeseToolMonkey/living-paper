/* 学习记录。用 write.html 写好后导出，覆盖这个文件即可；也可以直接改。papers 只放已经读完的论文。 */
window.LOG={
  "rev": "2026-12-23T06:50",
  "papers": [],
  "notes": [
    {
      "id": "20261223-1",
      "date": "2026-12-23",
      "type": "节点",
      "title": "开始公开记录学习",
      "paper": null,
      "topics": [],
      "body": "读完的论文、学习笔记和阶段性的想法，从这一天开始记在这里。"
    },
    {
      "id": "20261223-2",
      "date": "2026-12-23",
      "type": "论文笔记",
      "title": "信息越旧越需要更新，等越久越需要发送",
      "paper": "whittle-index-approach-age-of-information",
      "topics": [
        "aoi"
      ],
      "body": "读这篇论文时，我把信息年龄（AoI）和高铁上可以推迟的 HVFT 业务放在一起比较。信息越旧，越需要更新；HVFT 等得越久，越需要发送。\n\n![手写笔记：左边列出 AoI 和 HVFT 的更新公式，结论是发送之后 AoI 回到 1，HVFT 回到 0，所以公式 6 略有区别](figs/notes/aoi-hvft.jpg)\n\n## AoI\n$A_i(t)$ 是第 $i$ 个源的信息年龄。没有发送，年龄加 1；发送了，年龄回到 1。\n\n$$A_i(t+1)=\\begin{cases}A_i(t)+1,&\\text{not send}\\\\1,&\\text{send}\\end{cases}$$\n\n## HVFT\n$r_i(t)$ 是 HVFT 已经等待的轮数。继续等，加 1；发送了，回到 0。\n\n$$r_i(t+1)=\\begin{cases}r_i(t)+1,&\\text{hold}\\\\0,&\\text{send}\\end{cases}$$\n\n## 差别在哪里\n发送之后，AoI 是 $A_i(t+1)=1$，HVFT 是 $r_i(t+1)=0$，所以论文的公式 6 用在 HVFT 上时略有区别。"
    },
    {
      "id": "20261223-3",
      "date": "2026-12-23",
      "type": "论文笔记",
      "title": "读网络切片论文：HSR 到底改变了什么？",
      "paper": "network-slicing-strategy-for-moving",
      "topics": [
        "mix",
        "w1"
      ],
      "body": "别人研究了 5G public service，我研究 HSR，so what？这是我读引言时写在旁边的问题。下面整理自我在论文前四页上的批注。\n\n![手写批注：研究对象是网络切片策略，应用场景是移动网络，关键是不完美链路](figs/notes/slicing-1-topic.jpg)\n\n## HSR 到底改变了什么\n引言的第三段、第四段应该回答这个问题。我记下的是 two-hop + two QoS + moving：两跳的结构，两种 QoS，再加上移动。\n\n## 为什么需要两跳结构\n![手写批注：为什么需要两跳结构？一，train body penetration loss；二，reduce spectrum resource consumption](figs/notes/slicing-2-two-hop.jpg)\n\n- 减少信号穿过车体的损耗。\n- 减少频谱资源的消耗。\n\n网络是双跳系统，那么信道模型也必须分开建立。假设内外链路频率一致，会导致干扰。\n\n## 两类业务怎么共用资源\n- VDS 是用户娱乐，需要较高的吞吐量。\n- DAS 是列车安全。它和 HVFT 不同，传的是及时数据。\n- 两类业务希望共享有限的无线资源，但是对资源的使用要求不同。DAS 会抢占 VDS 的资源进行传输。\n\n![手写批注：一个时隙 1 ms，每个时隙 7 个小时隙，每个小时隙约 0.1429 ms；DAS 使用 mini-slot 调度；旧信息](figs/notes/slicing-3-slot.jpg)\n\n一个时隙是 1 ms，分成 7 个小时隙，$T_{ms}=\\frac{1}{7}\\ \\text{ms}\\approx 0.1429\\ \\text{ms}$。DAS 用 mini-slot 调度。\n\n## 从写法上学到的\n- 引言快速建立故事，相关工作给故事充分的支撑。\n- 贡献的顺序是：研究需求 → 研究动作与产出 → 研究意义 → 证据支持。\n\n## 带着往下读的问题\n怎么通信，服务什么？资源如何共享？怎么演变为 Rate？"
    }
  ]
};
