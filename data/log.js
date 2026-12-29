/* 学习记录。用 write.html 写好后导出，覆盖这个文件即可；也可以直接改。papers 只放已经完成学习的论文。 */
window.LOG={
  "rev": "2026-12-29T17:20",
  "papers": [
    {
      "id": "reinforcement-learning-based-resource-allocation",
      "date": "2026-12-27"
    },
    {
      "id": "whittle-index-approach-age-of-information",
      "date": "2026-12-23"
    },
    {
      "id": "network-slicing-strategy-for-moving",
      "date": "2026-12-28"
    },
    {
      "id": "multi-agent-deep-reinforcement-learning",
      "date": "2026-12-29"
    },
    {
      "id": "distributed-deep-reinforcement-learning-based",
      "date": "2026-12-29"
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
      "body": "完成学习的论文、学习笔记和阶段性的想法，从这一天开始记在这里。"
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
    },
    {
      "id": "20261229-1",
      "date": "2026-12-29",
      "type": "论文笔记",
      "title": "从 SINR 到反事实奖励：动态功率控制的公式推导",
      "paper": "multi-agent-deep-reinforcement-learning",
      "topics": [
        "sinr",
        "rl",
        "doppler"
      ],
      "body": "这次把两篇论文放在一起整理。2019 年的 JSAC（Nasir 与 Guo）讨论蜂窝网络里每条链路用多大功率，2025 年的 [TCOM](record.html#p-distributed-deep-reinforcement-learning-based) 讨论高铁共生无线电里的功率与接入。TCOM 的参考文献 [37] 就是这篇 JSAC，两篇的状态都分成本地、干扰我的、我干扰的三组，奖励都要减去“我让别人损失了多少”。这里先把 JSAC 的公式从头推一遍，再看 TCOM 改了什么。\n\n## 从 SINR 到速率\n\n第 $i$ 条链路的 SINR 和频谱效率是式 (3) 和 (4)：\n\n$$\\gamma_i=\\frac{g_{i\\to i}\\,p_i}{\\sum_{j\\ne i}g_{j\\to i}\\,p_j+\\sigma^2}$$\n\n$$C_i=\\log(1+\\gamma_i)$$\n\n记干扰加噪声为 $I_i=\\sum_{j\\ne i}g_{j\\to i}p_j+\\sigma^2$。取自然对数，对 $p_i$ 求导：\n\n$$\\frac{\\partial C_i}{\\partial p_i}=\\frac{g_{i\\to i}}{I_i+g_{i\\to i}p_i}>0$$\n\n$$\\frac{\\partial C_j}{\\partial p_i}=-\\frac{g_{i\\to j}\\,g_{j\\to j}\\,p_j}{I_j\\,(I_j+g_{j\\to j}p_j)}\\le 0$$\n\n自己的功率变大，自己的速率上升，别人的速率下降。引言第一段用文字讲的矛盾，就是这两个符号相反的导数。\n\n![手写：引言第二句相当于描述了 SINR 公式，以及“个体收益与对他人的负面影响”句型](figs/notes/power-1-conflict.jpg)\n\n## 问题 (5) 为什么难\n\n$$\\max_{p}\\ \\sum_{i=1}^{n}w_i^{(t)}C_i^{(t)}(p)\\qquad \\text{s.t.}\\ 0\\le p_i\\le P_{\\max}$$\n\n把速率拆成两项：\n\n$$C_i=\\log\\Big(\\sum_{j}g_{j\\to i}p_j+\\sigma^2\\Big)$$\n\n$$-\\log\\Big(\\sum_{j\\ne i}g_{j\\to i}p_j+\\sigma^2\\Big)$$\n\n两项各自都是 $p$ 的凹函数，相减之后一般不再是凹函数。所以 (5) 一般是非凸问题，论文引用已有结果指出它是 NP-hard。\n\n用两条链路算一个例子：$g_{1\\to1}=7$，$g_{2\\to2}=3$，两个交叉增益都是 9，$\\sigma^2=1$，功率只取 0 或 1，对数以 2 为底。\n\n- 两条都发：$\\log_2 1.7+\\log_2 1.3=0.766+0.379=1.144$\n- 只有链路 1 发：$\\log_2 8=3$\n- 只有链路 2 发：$\\log_2 4=2$\n\n干扰强的时候，让一条链路安静，总速率反而更高。\n\n## (6) 平均速率怎么更新\n\n$$\\bar C_i^{(t)}=\\beta\\,C_i^{(t)}+(1-\\beta)\\,\\bar C_i^{(t-1)}$$\n\n移项以后更容易看懂，新的平均等于旧的平均加上一小步修正：\n\n$$\\bar C_i^{(t)}=\\bar C_i^{(t-1)}+\\beta\\big(C_i^{(t)}-\\bar C_i^{(t-1)}\\big)$$\n\n![手写：把式 (6) 改写成旧平均加修正量](figs/notes/power-2-average.jpg)\n\n再一层层代回去：\n\n$$\\bar C_i^{(t)}=\\beta\\sum_{k=0}^{t-1}(1-\\beta)^k\\,C_i^{(t-k)}+(1-\\beta)^t\\,\\bar C_i^{(0)}$$\n\n越早的速率权重越小，按指数衰减。论文取 $\\beta=0.01$，记忆长度大约是 $1/\\beta=100$ 个时隙。每个时隙 20 ms，也就是大约 2 秒。\n\n## (7) 和 (8)：权重为什么是平均速率的倒数\n\n比例公平的目标是式 (8)：\n\n$$U^{(t)}=\\sum_i\\log\\bar C_i^{(t)}$$\n\n对它求导，正好得到式 (7) 的权重：\n\n$$\\frac{\\partial U}{\\partial \\bar C_i}=\\frac{1}{\\bar C_i}\\quad\\Rightarrow\\quad w_i^{(t+1)}=\\frac{1}{\\bar C_i^{(t)}}$$\n\n再看一个时隙里 $U$ 增加多少。$\\beta$ 很小时，每一步的变化也很小，做一阶泰勒展开，再代入 (6) 的改写式：\n\n$$U^{(t)}-U^{(t-1)}\\approx\\sum_i\\frac{\\bar C_i^{(t)}-\\bar C_i^{(t-1)}}{\\bar C_i^{(t-1)}}$$\n\n$$=\\beta\\sum_i\\frac{C_i^{(t)}}{\\bar C_i^{(t-1)}}-\\beta n$$\n\n最后一项 $-\\beta n$ 与功率无关。让 $U$ 在这一步增加最多，就等于最大化\n\n$$\\sum_i w_i^{(t)}C_i^{(t)},\\qquad w_i^{(t)}=\\frac{1}{\\bar C_i^{(t-1)}}$$\n\n这就是问题 (5)。长期的公平目标，变成了每个时隙做一次加权和速率优化。这个推导用的是一阶近似，要求平均速率为正、步长较小。它说明每一步的方向是对的，并没有证明每个时隙的非凸问题都能解到全局最优。\n\n举个例子：用户 1 现在能传 8，平均是 10；用户 2 现在只能传 4，平均是 2。加权以后是 $8/10=0.8$ 和 $4/2=2$，应该先照顾用户 2。如果只看总速率，每次都会选用户 1。\n\n我把这条线索记成：历史系统状态 → 动态决策权重 → 当前时隙优化。\n\n## (9) 和 (10)：谁干扰我，我干扰谁\n\n$$I_i^{(t)}=\\{j\\ne i\\mid g_{j\\to i}^{(t-1)}p_j^{(t-1)}>\\eta\\sigma^2\\}$$\n\n$$O_i^{(t)}=\\{k\\ne i\\mid g_{i\\to k}^{(t-1)}p_i^{(t-1)}>\\eta\\sigma^2\\}$$\n\n（这里的 $I_i^{(t)}$ 是集合，和前面的干扰加噪声 $I_i$ 不是一回事。）\n\n![论文式 (9) 和 (10)，旁边手写“干扰我的”和“我干扰别的”](figs/notes/power-4-neighbors.jpg)\n\n- $I_i$ 是干扰我的发射机，回答“我现在的环境有多差”。\n- $O_i$ 是被我干扰的接收机，回答“我加大功率会伤到谁”。\n- 两者是同一件事的两面：$j\\in I_i$ 等价于 $i\\in O_j$。\n- 论文取 $\\eta=5$，约 7 dB，太弱的干扰不进入集合，要交换的信息就少了。\n- 论文 (10) 的增益下标印作 $i\\to j$，按上下文应为 $i\\to k$，上面按 $i\\to k$ 写。\n\n## 信息是哪个时刻的\n\n时隙 $t$ 开始时，发射机 $i$ 手里的信息新旧不一：\n\n- 自己的直连增益 $g_{i\\to i}^{(t)}$ 是新的。\n- 收到的干扰是 $g_{j\\to i}^{(t)}p_j^{(t-1)}$：信道已经是新的，功率还是旧的，因为大家还没有更新功率。\n- 邻居发来的权重、速率、增益和干扰都是 $t-1$ 时隙的，回传需要时间，晚一个时隙。\n\n信道按 $h^{(t)}=\\rho h^{(t-1)}+\\sqrt{1-\\rho^2}\\,e^{(t)}$ 变化，$\\rho=J_0(2\\pi f_dT)$。移动越快，$\\rho$ 越小，晚一个时隙的信息就越不可靠。\n\n## 只看得到局部，怎么学会顾全大局\n\n第四节把上面的量放进强化学习，每个发射机是一个智能体。\n\n- **状态**：本地信息、干扰我的邻居、我干扰的邻居，每组邻居最多取 5 个，一共 57 个输入。\n- **动作**：从 0 到 $P_{\\max}$ 的 10 档离散功率。\n- **奖励**：自己的加权速率，减去给别人造成的损失。\n\n损失要靠一次反事实比较。先算“如果没有 $i$ 的干扰，$k$ 能有多少速率”，即式 (20)：\n\n$$C_{k\\setminus i}^{(t)}=\\log\\Big(1+\\frac{g_{k\\to k}^{(t)}p_k^{(t)}}{\\sum_{j\\ne i,k}g_{j\\to k}^{(t)}p_j^{(t)}+\\sigma^2}\\Big)$$\n\n再算 $i$ 应该付的代价和它的奖励，即式 (21) 和 (22)：\n\n$$\\pi_{i\\to k}^{(t)}=w_k^{(t)}\\big(C_{k\\setminus i}^{(t)}-C_k^{(t)}\\big)$$\n\n$$r_i^{(t)}=w_i^{(t)}C_i^{(t)}-\\sum_{k\\in O_i^{(t+1)}}\\pi_{i\\to k}^{(t)}$$\n\n这个奖励为什么合理？假设 $O_i$ 包含了所有受影响的链路，把上式展开：\n\n$$r_i=\\Big(w_iC_i+\\sum_{k\\ne i}w_kC_k\\Big)-\\sum_{k\\ne i}w_kC_{k\\setminus i}$$\n\n前一项是全网的加权和速率，后一项是链路 $i$ 关掉以后的全网加权和速率。所以 $r_i$ 就是“有我”和“没我”的差值。后一项与 $p_i$ 无关，别人的功率不变时，提高自己的奖励就是提高全网的目标。实际的 $O_i$ 只留下超过门限的邻居，这个等式就变成近似。\n\n代回上面的例子，权重都取 1，两条链路都发射，链路 1 的奖励是 $0.766-(2-0.379)=-0.856$，正好等于 $1.144-2$。奖励是负的，说明这时链路 1 不该发射。如果它不发射，奖励就是 0。\n\n训练时集中进行，所有智能体共用一个 DQN；执行时每个发射机只用自己手里的信息做决定。\n\n## 2025 年的 TCOM 与它有哪些相同，改了什么\n\n- **场景**：JSAC 是多条蜂窝链路互相干扰；TCOM 是高铁共生无线电，基站服务车上的中继，IoT 设备借同一个信号做反向散射。\n- **目标**：JSAC 是加权和速率，权重可以带来比例公平；TCOM 最大化主链路和 IoT 链路的总速率。\n- **决策**：JSAC 只选功率；TCOM 同时决定基站功率和每个 IoT 设备占用哪个时隙。\n- **邻居**：JSAC 的邻居是附近的链路；TCOM 的邻居是选了同一个时隙的 IoT 设备。\n- **过时信息**：两篇都用一阶高斯马尔可夫信道，相关系数都是 $J_0(2\\pi f_dT)$ 的形式。\n- **多个设备选了同一时隙**：基站只能有一个功率，TCOM 取各设备所选功率的最大值，即式 (14)。\n- **奖励**：TCOM 式 (16) 是总速率减去对同时隙设备的损失，式 (17) 的损失同样是反事实比较：\n\n$$\\varphi_{j\\setminus k,t}=\\min_{m}\\tilde R_{m,j\\setminus k,t}-\\min_{m}\\tilde R_{m,j,t}$$\n\nIoT 设备的信号要让每个中继都能解出来，所以先在所有中继 $m$ 里取最小速率，再比较有没有设备 $k$ 的差别。\n\n## 学到了什么\n\n- 长期目标可以变成每个时隙的动态权重，权重来自目标函数的导数。\n- 干扰有两个方向，状态里两个方向都要写。\n- 只看得到局部的智能体，可以靠反事实的奖励知道自己对全网的影响。"
    },
    {
      "id": "20261229-2",
      "date": "2026-12-29",
      "type": "写作练习",
      "title": "题目、摘要和引言：每句话在做什么",
      "paper": "multi-agent-deep-reinforcement-learning",
      "topics": [
        "w1",
        "w3",
        "w6",
        "w11"
      ],
      "body": "这篇 JSAC 的公式之外，写作也值得拆开学。我按题目、摘要、引言的顺序，记下每句话在做什么，以及可以借用的句型。\n\n## 题目：先决定突出什么\n\n题目要同时看语法结构和信息结构。常用的几种写法：\n\n- **方法主导**：[Method] for [Problem] in [Scenario]。适合方法本身有辨识度，这篇论文就是这一种。\n- **问题主导**：[Problem] in [Scenario] via [Method]。适合新的系统模型、问题定义或网络场景。\n- **特性主导**：[Defining Property] + [Problem] in [Scenario]，例如 Queue-Aware、Delay-Constrained。\n- **联合优化**：Joint [Task A] and [Task B] in [Scenario]。正文要说明两个决策为什么必须一起考虑。\n- **条件主导**：[Problem] under [Constraint or Uncertainty]，例如 under imperfect CSI。\n- **主标题加副标题**：[Research Problem]: [Proposed Solution]。\n\n多一个修饰语，就多一个需要兑现的承诺。写了 Queue-Aware，就要讲清队列怎样参与决策；写了 Delay-Constrained，就要讲清时延约束在哪里定义、怎样处理。\n\n![手写：方法主导型和问题主导型题目的结构与适用情况](figs/notes/power-5-title.jpg)\n\n## 摘要：九句话，九个任务\n\n![手写：摘要九句话的功能顺序](figs/notes/power-6-abstract.jpg)\n\n研究主张 → 已有方法 → 研究缺口 → 本文方案 → 工作机制 → 目标 → 技术能力 → 结果 → 意义。\n\n第一句直接说研究主张，没有先铺背景：\n\n> This work demonstrates the potential of deep reinforcement learning techniques for transmit power control in wireless networks.\n\n主语、动词、宾语之后，用 of → for → in 依次交代方法、任务和场景。如果改成 “A demonstration of the potential … is presented in this paper”，真正的内容就藏进了很长的主语里。名词化不要隐藏重要的动作。the potential of 也控制了语气，说的是潜力，没有把话说满。\n\n讲机制和结果的两句，可以这样借用：\n\n- Each [agent] collects [information] from [sources] and adjusts [decision variable] accordingly.\n- Under [experimental conditions], the proposed algorithm achieves [performance] within [time budget] using [limited information].\n\n## 开头有六种策略\n\n![手写：六种开篇策略、典型句型和信息重点](figs/notes/power-7-opening.jpg)\n\n选哪一种，要看读者已经知道什么。读者熟悉功率控制，就可以直接给出研究主张；读者不熟悉场景，就先交代背景或重要性。\n\n## 引言前两段：每句话有自己的任务\n\n![手写：引言第一段和第二段各句的任务与可用结构](figs/notes/power-8-intro.jpg)\n\n第一段建立研究问题。先用应用趋势引出场景，第二句就落到物理矛盾：提高功率对自己有利，对别人有害。接着概括已有研究，引入代表性方法 WMMSE 和 FP，指出它们共同需要的技术条件，最后说明这个条件在实际网络里的后果。讨论范围一句比一句小。\n\n第二段建立更具体的缺口。先介绍新的技术路线和最接近的工作，肯定它的成果，再从它的工作机制、系统规模和环境变化三个方面指出还没有解决的问题。\n\n## 怎样写出具体的批评\n\n![手写：让步句型，以及高质量文献批评要回答的问题](figs/notes/power-9-critique.jpg)\n\n> Although [existing method] reduces [cost A], it still relies on [restrictive condition B].\n\n好的文献批评要能回答：已有方法中的哪一项设计，在什么条件下，通过什么机制，产生了什么局限？\n\n照这个要求，我练习写了一句：\n\n> In large time-varying networks, collecting such information introduces substantial signaling overhead and may render the CSI outdated before power allocation decisions are made.\n\n它按“技术条件 → 实现困难 → 实际后果”往前走。\n\n## 我的仿写\n\n原句型：A [decision maker] may [action] to [individual benefits], but at the same time it may [negative impact on others].\n\n> A relay may increase its transmit power to reduce its queue backlog, but doing so may increase interference to other relays sharing the same spectrum.\n\n## 学到了什么\n\n- 摘要里的研究缺口和本文方案要前后呼应，缺口说缺什么，方案就补什么。\n- 引言从物理矛盾出发，比从宏大背景出发更容易让读者明白为什么要研究。\n- 前后两句怎样衔接，要判断哪些信息需要重复，哪些可以交给上下文。"
    }
  ]
};
