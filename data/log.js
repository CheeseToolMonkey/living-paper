/* 学习记录。用 write.html 写好后导出，覆盖这个文件即可；也可以直接改。papers 只放已经读完的论文。 */
window.LOG={
  "rev": "2026-12-27T11:30",
  "papers": [
    {
      "id": "reinforcement-learning-based-resource-allocation",
      "date": "2026-12-27"
    }
  ],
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
    },
    {
      "id": "20261227-1",
      "date": "2026-12-27",
      "type": "论文笔记",
      "title": "读无人机资源分配论文：测不准、用时变，怎么换成可解决的问题？",
      "paper": "reinforcement-learning-based-resource-allocation",
      "topics": [
        "doppler",
        "rl"
      ],
      "body": "imperfect CSI 是测不准，outdated CSI 是用时变。怎么把它们换成可解决的问题？这是我读引言时写在页边的问题，下面按这个问题整理前六页的批注。\n\n![手写批注：imperfect CSI，outdated CSI；测不准，用时变；怎么换成可解决的问题？箭头指向 coverage discontinuity](figs/notes/uav-csi-1-question.jpg)\n\n## 测不准，用时变\n无人机基站（ABS）一直在移动。我在旁边记的是：High mobility → difficult to … steady and continuous，再加上多普勒效应等。\n\n- 测不准：CSI 有量化噪声，高速移动又带来估计误差。\n- 用时变：决策（decision）和执行（implementation）是两个时刻，执行时信道已经变了。\n\n## 换成“覆盖不连续”\n按旧信道选出的方案和执行时的信道对不上，用户速率在相邻时隙之间忽高忽低，这就是 coverage discontinuity。论文用两个量来衡量它：连续 $T$ 个时隙的平均频谱效率 $S^T$，和速率方差 $V^T$。方差小，且频谱效率高，就连续。\n\n![手写批注：在优化目标 max (S − V) 旁边写着“方差小，且频谱效率高，就连续”](figs/notes/uav-csi-3-objective.jpg)\n\n## 执行时的信道从哪里来\n![手写批注：用决策时的信道，加上其时–空相关性，可以估计执行时信道](figs/notes/uav-csi-2-estimate.jpg)\n\n论文用一阶高斯–马尔可夫过程描述小尺度衰落：\n\n$$h^{t+1}=\\rho h^{t}+\\sqrt{1-\\rho^{2}}\\,\\delta$$\n\n$\\rho$ 是相邻两个时隙的信道相关系数，$\\delta\\sim\\mathcal{CN}(0,1)$ 是新加入的随机变化。$\\rho$ 越接近 1，旧信道越可信；越接近 0，旧信道能提供的信息越少。\n\n引言说执行时的信道可以估计，方法部分没有单独的估计步骤，而是让神经网络直接学习从旧 CSI 到分配决策的映射。\n\n## 状态、动作和奖励\n每个 ABS 是一个智能体。\n\n![手写批注：在状态的公式旁边写着 Location、power、CSI](figs/notes/uav-csi-4-state.jpg)\n\n- 状态 $s^t=\\{L^t,P^t,\\mathrm{CSI}_n^t\\}$：各 ABS 的位置、分配给用户的功率、当前时隙的 CSI。\n- 动作 $a^t=\\{ca^t,pa^t\\}$：子信道和功率。两个动作各用一个 DQN，功率是连续量，要先离散化。\n- 奖励 $r^t=S^t-V^t$：频谱效率减去速率方差，和优化目标一致。\n\n奖励公式里没有单独的 $\\rho$。信道的变化先影响速率，再通过 $S^t$ 和 $V^t$ 进入奖励。\n\n## 网络分浅、中、深\nABS 的计算能力有限，所以先用浅的子网络。它的频谱效率如果没有比 max SINR 算法提高，就换更深的，直到满足要求或者用到最后一个子网络。\n\n## 结果\n论文报告，频谱效率比 TSMF（DQN 加 DDPG）高 24%，比 MAQL（多智能体 Q 学习）高 34.7%。信道相关性越弱，差距越大。\n\n## 和我的研究有什么关系\n这和我在做的[信息时效](index.html#tappo)是同一类问题：列车上的一次决策要管下一整秒，信道在这一秒里也会变。"
    }
  ]
};
