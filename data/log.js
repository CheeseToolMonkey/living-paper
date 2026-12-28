/* 学习记录。用 write.html 写好后导出，覆盖这个文件即可；也可以直接改。papers 只放已经读完的论文。 */
window.LOG={
  "rev": "2026-12-28T16:50",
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
    },
    {
      "id": "20261228-1",
      "date": "2026-12-28",
      "type": "论文笔记",
      "title": "读网络切片论文：资源如何共享，怎么变成 Rate？",
      "paper": "network-slicing-strategy-for-moving",
      "topics": [
        "mix",
        "doppler",
        "w5"
      ],
      "body": "上一篇[切片笔记](record.html#n-20261223-3)留下两个问题：资源如何共享？怎么演变为 Rate？读到系统模型和求解部分，可以回答了。下面整理自第 2067 到 2071 页的批注。\n\n## 信道分两段建立\n- 车外（基站到车顶中继）：大尺度增益按列车的长期轨迹估计，再乘一个随机误差 $S_{\\text{tot}}$。它的均值是 1，所以误差不会改变均值。小尺度衰落受高速移动影响，基站只有旧的 CSI。\n- 车内（中继到终端）：信道基本是平稳的，可以认为 CSI 是完美的。\n\n车外的小尺度衰落写成旧信息加上新的随机误差：\n\n$$\\mathbf h^{o}=\\rho[\\tau]\\,\\hat{\\mathbf h}^{o}[-\\tau]+\\sqrt{1-\\rho[\\tau]^2}\\,\\mathbf e^{o}$$\n\n其中 $\\rho[\\tau]=J_0(2\\pi f_D\\tau)$，由车速、载频和反馈时延 $\\tau$ 决定。\n\n## 资源如何共享，怎么变成 Rate\nDAS 抢占 VDS 的小时隙，VDS 的速率损失和被抢占的资源量成正比。设 VDS 终端 $m$ 分到 $x_m$ 个 RB，其中 $z_m$ 个小时隙被 DAS 抢占，每个时隙有 $N_s$ 个小时隙：\n\n![手写公式：VDS 的速率用剩下的资源计算，DAS 的速率用抢占来的全部小时隙计算](figs/notes/slicing-8-rate.jpg)\n\n- VDS 用剩下的资源：$r_m^j=B_{unit}\\left(x_m^j-\\frac{z_m^j}{N_s}\\right)\\log_2(1+\\gamma_m^j)$\n- DAS 用抢来的资源：$r_n^j=\\frac{B_{unit}}{N_s}\\sum_{m\\in\\mathcal M}z_m^j\\log_2(1+\\gamma_n^j)$\n\n$j$ 表示车外或车内。$z_m=0$ 时，VDS 回到没有抢占的速率。车外的 CSI 不完美，所以车外还要按真实信道的条件分布求平均速率。\n\n## DAS 的时延\nDAS 直接抢占，没有排队时延，只剩两跳的传输时延：\n\n$$D_n=\\frac{F_n}{r_n^{o}}+\\frac{F_n}{r_n^{i}}$$\n\n![手写批注：车外快，Delay 下降；车内快，Delay 下降；某条路慢，Delay 上升。公式旁边写着双跳的时延](figs/notes/slicing-9-delay.jpg)\n\n车外快或者车内快，时延都会下降；某一条路慢，时延就上升。所以两跳的资源要一起考虑。\n\n时延约束看的是尾部：\n\n- VaR 是时延分布的分位阈值：DAS 包的时延不超过 $\\delta$ 的概率至少为 $\\alpha$。\n- CVaR 是超过这个阈值之后，高时延尾部的平均值。论文把它作为 DAS 的 QoS 约束。\n\n## 优化问题\n目标是节省 RB 和功率，$\\eta$ 调节两者的权衡：\n\n$$\\mathcal F=\\sum_{m\\in\\mathcal M}(B_m^{o}+B_m^{i})+\\eta\\sum_{m\\in\\mathcal M}(P_m^{o}+P_m^{i})$$\n\n约束条件是 VDS 在每一跳都达到最低吞吐量，DAS 满足 CVaR 约束，$x$ 和 $z$ 取整数，功率不超过上限。\n\n## 怎么求解\n这是混合整数非线性规划，论文把它拆成三个子问题：\n\n- P1：VDS 的车外分配。\n- P2：VDS 的车内分配，思路与 P1 一致。\n- P3：DAS 的抢占策略。时延由两跳共同决定，所以不再拆开。\n\nP1 和 P2 问的是：在 DAS 抢占数量已知的情况下，如何为 VDS 分配尽可能少的 RB 和功率？\n\n![手写批注：交替优化，功率固定，求 RB；RB 固定，求功率；最优更新不等于全局最优](figs/notes/slicing-10-alternate.jpg)\n\n做法是交替优化：$P^o$ 固定，求 $x^o$；$x^o$ 固定，求 $P^o$。每一步都是最优更新，但最优更新 ≠ 全局最优。\n\n## 整篇论文的层次\nParadigm → Mechanism → Formulation → Solver，对应这篇论文就是 network slicing → puncturing → QoS-constrained optimization → bisection / GA。"
    },
    {
      "id": "20261228-2",
      "date": "2026-12-28",
      "type": "写作练习",
      "title": "拆一篇网络切片论文的摘要和引言：每一句在做什么？",
      "paper": "network-slicing-strategy-for-moving",
      "topics": [
        "w1",
        "w2",
        "w11"
      ],
      "body": "背景怎么导向需求，需求又怎么导向方法？这次把网络切片论文的摘要和引言开头一句一句拆开，看每一句承担什么作用。\n\n## 摘要的十二句\n- S1 需求来源：交代背景，引出安全运行和乘客体验两类目标。\n- S2 候选技术：网络切片有潜力，用 via 说明它为什么与问题有关。\n- S3 建立问题：在高铁场景里，满足 QoS 很难，难在 CSI 不完美。\n- S4 研究内容：范围从 network slicing 收窄到 slicing puncture，两类服务在这里收敛。\n- S5 架构：车外和车内两段链路。\n- S6 建模：刻画 CSI，建立平均速率模型。\n- S7 目标：满足 QoS 的方案可能有很多，选资源最少的。\n- S8 求解：说明问题的数学结构，再拆成三个子问题。\n- S9 命名：给出算法的名字。\n- S10、S11 具体机制：RB、功率、抢占策略各用什么方法得到。\n- S12 结果。\n\n## 六个可以复用的句式\n![手写总结：摘要前几句的六个句式，方括号里是可以替换的内容](figs/notes/slicing-4-templates.jpg)\n\n- [领域] 的 [发展趋势] necessitates support for [对象] to ensure [硬指标] while providing [软指标].\n- [技术] presents a promising solution via [属性 1] and [属性 2] [方法/手段].\n- However, [V-ing] in [场景] is particularly challenging due to [核心问题] caused by [根因].\n- In this work, we investigate a [具体方法] in [架构] with [约束条件], supporting [业务 1] and [业务 2].\n- Given the impact of [xxx], we characterize [A] and model [B] in [范围].\n- We aim to minimize [目标] in [范围] while satisfying [约束].\n\n## 为什么先写困难，后写原因\n![手写笔记：因果关系是高速移动、CSI 不完美、满足要求困难；英文顺序是困难、CSI、high mobility。红字写着：应该关注的是 CSI 不完美如何影响 QoS，而非 CSI 本身](figs/notes/slicing-5-order.jpg)\n\n因果关系是高速移动 → CSI 不完美 → 满足要求困难，英文的顺序正好相反。如果从 High mobility makes CSI estimation … 写起，重点就偏了：应该关注的是 CSI 不完美如何影响 QoS，而不是 CSI 本身。\n\n用 Meeting heterogeneous QoS requirements 开头，先出现的是任务，也能更好地承接上一句。\n\n## 用词\n- while 比 and 更合适，有并列的感觉。\n- 只说网络切片是一种方案，读者只得到一个名称。via 后面要写出它和问题的关系。\n- 表达式用 derived，算法用 designed。\n- S4 到 S8 的主语一直是 we，讲我们做了什么；S9 换成被动，讲成果是什么。从研究活动转到研究产出。\n- demonstrate 比 show 正式，比 prove 谦逊。\n- 结果句最好写明指标：提高的是什么性能？\n\n## 引言第一段：一句回答一个问题\n![手写笔记：引言第一段六句话的问题链，从这个领域为什么值得关注，到具体挑战是什么](figs/notes/slicing-6-p1-chain.jpg)\n\n- 这个领域为什么值得关注？HSR 正在智能化。\n- 智能化要求通信系统做什么？支持安全可靠运行的相关业务。\n- 还有什么服务？乘客的娱乐服务。\n- 什么技术可以同时解决两类服务？Network slicing。\n- 有技术，为什么还继续研究？HSR 场景有 unique 挑战。\n- 具体挑战是什么？QoS 差异、两跳资源协调、高速移动。\n\n整段从 HSR 智能化，收窄到 HSR network slicing 的三类设计挑战。\n\n第二段接着写已有研究：需要 heterogeneous QoS → 技术是 network slicing → 方案有 puncturing、orthogonal、superposition → 研究范围主要是 public telecom → HSR 场景的研究有限。先承认已有研究丰富，再说明它们主要在哪个范围内。\n\n## 研究问题 = condition + consequence\n![手写笔记：research problem = condition + consequence；只有 condition，读者会问 so what](figs/notes/slicing-7-problem.jpg)\n\n- Condition：我们不知道什么？什么还做不好？哪里存在错误理解？\n- Consequence：如果这个问题不解决，会妨碍我们知道什么、做到什么？\n- Response：作者选择做什么？\n- Warrant：为什么做这件事与这个问题有关？用它检查方法有没有资格回应问题。\n\n只写“不知道”或“存在困难”，读者会问 so what。所以 challenge ≠ research gap，problem condition ≠ full research problem。"
    }
  ]
};
