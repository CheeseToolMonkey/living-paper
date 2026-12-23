/* 知识主题。g 分组，t 名称，q 想弄懂的问题；写作主题的 b 是参考书和章节，p 是要点，x 是修改前后的例句 */
window.TOPICS=[
{"id": "scale", "g": "无线信道", "t": "无线信道的三个尺度", "q": "路径损耗、阴影、小尺度衰落各自变化多快，分别影响什么决策？"},
{"id": "doppler", "g": "无线信道", "t": "多普勒、相干时间与过时 CSI", "q": "列车跑得越快，刚测到的信道多久就不能再用？"},
{"id": "sinr", "g": "无线信道", "t": "SINR、同频干扰与速率", "q": "同一频段上的用户怎样互相拖累，多基站协作能换回多少？"},
{"id": "map", "g": "无线信道", "t": "无线电地图与链路预测", "q": "位置已知时，能提前多久、多准地知道前方的链路质量？"},
{"id": "otfs", "g": "无线信道", "t": "导频、信道估计与 OTFS", "q": "高移动性下，怎样用更少的导频得到当前的信道？"},
{"id": "leo", "g": "卫星与移动网络", "t": "LEO 卫星链路：可见时间、时延与损耗", "q": "一颗低轨卫星能服务多久，仰角变化带来多少差别？"},
{"id": "ho", "g": "卫星与移动网络", "t": "切换：为什么会中断", "q": "切换在什么时刻触发，失败的原因是什么，能否提前避开？"},
{"id": "mix", "g": "卫星与移动网络", "t": "混合业务：RT、HVFT、URLLC、eMBB", "q": "要求不同的业务共用资源时，谁先发，谁可以等？"},
{"id": "mp", "g": "卫星与移动网络", "t": "多径传输", "q": "同时使用多条不稳定的链路时，数据该走哪一条？"},
{"id": "mec", "g": "卫星与移动网络", "t": "边缘计算与缓存", "q": "任务在哪里算、内容放在哪里，端到端时延最低？"},
{"id": "lya", "g": "优化与学习方法", "t": "队列稳定性与 Lyapunov 优化", "q": "长期约束怎样变成每个时隙都能求解的小问题？"},
{"id": "two", "g": "优化与学习方法", "t": "双时间尺度决策", "q": "变化快慢不同的变量，怎样分层决策又互相配合？"},
{"id": "aoi", "g": "优化与学习方法", "t": "AoI 与 Whittle 指数", "q": "怎样衡量信息的新鲜程度，又怎样给等待定价？"},
{"id": "rl", "g": "优化与学习方法", "t": "强化学习方法怎样选", "q": "动作离散还是连续、有没有约束，对应哪一类算法？"},
{"id": "gnn", "g": "优化与学习方法", "t": "GNN 为什么适合无线资源分配", "q": "把干扰画成图以后，模型为什么能适应不同的用户规模？"}
];

/* 学术写作参考书。e 是我用的版本，n 表示链接指向出版社的新版 */
window.BOOKS=[
{"id": "sf", "s": "Swales & Feak", "t": "Academic Writing for Graduate Students", "a": "John M. Swales, Christine B. Feak", "e": "第 3 版，University of Michigan Press，2012", "use": "主教材，讲论文各部分怎么写", "u": "https://press.umich.edu/Books/A/Academic-Writing-for-Graduate-Students-3rd-Edition"},
{"id": "ts", "s": "They Say / I Say", "t": "They Say / I Say: The Moves That Matter in Academic Writing", "a": "Gerald Graff, Cathy Birkenstein", "e": "第 3 版，W. W. Norton，2017", "use": "引出并回应他人工作的句型", "u": "https://wwnorton.com/books/9781324070030", "n": 1},
{"id": "cr", "s": "The Craft of Research", "t": "The Craft of Research", "a": "Wayne C. Booth, Gregory G. Colomb, Joseph M. Williams, Joseph Bizup, William T. FitzGerald", "e": "第 4 版，University of Chicago Press，2016", "use": "提出研究问题，组织论证", "u": "https://press.uchicago.edu/ucp/books/book/chicago/C/bo215874008.html", "n": 1},
{"id": "st", "s": "Style", "t": "Style: Lessons in Clarity and Grace", "a": "Joseph M. Williams", "e": "第 9 版，Pearson Longman", "use": "逐句修改，让句子清楚", "u": "https://www.pearson.com/en-ca/subject-catalog/p/style-lessons-in-clarity-and-grace/P200000002140/9780137536603", "n": 1},
{"id": "be", "s": "Belcher", "t": "Writing Your Journal Article in Twelve Weeks", "a": "Wendy Laura Belcher", "e": "第 1 版，SAGE，2009", "use": "投稿流程与修改计划", "u": "https://www.press.uchicago.edu/ucp/books/book/chicago/W/bo26985005.html", "n": 1},
{"id": "ba", "s": "Bailey", "t": "Academic Writing: A Handbook for International Students", "a": "Stephen Bailey", "e": "第 4 版，Routledge，2015", "use": "语法和表达工具书，随用随查", "u": "https://www.routledge.com/Academic-Writing-A-Handbook-for-International-Students/Bailey/p/book/9781032834177", "n": 1}
];

window.WRITING=[
{"id": "w1", "t": "引言的三个步骤", "b": "Swales & Feak 第 8 单元；They Say / I Say 第 1、7 章", "p": ["引言分三步：建立研究领域，指出空白，填补空白。", "先说清别人的观点，再说自己的。读者还想知道：谁会在乎？不解决会怎样？", "好的空白会指出已有工作依赖的具体假设，以及它让什么问题无法回答。只说“很少有人研究”不够有力。"], "x": [["Few studies have considered changing user numbers.", "Existing schedulers are trained for a fixed number of users, so they cannot be applied directly when passengers board or leave."]]},
{"id": "w2", "t": "从题目到研究问题", "b": "The Craft of Research 第 3、4 章", "p": ["用三句话把题目变成问题：I am studying … because I want to find out … in order to help readers understand …", "分清实际问题和概念问题。“时延太大”是实际问题，“什么条件下等待比立即发送更好”是概念问题，期刊论文需要回答后一种。", "检验一个研究问题：答案有没有可能是“否”？能不能用实验或证明回答？答案会不会改变别人的做法？"]},
{"id": "w3", "t": "概括他人工作并表态", "b": "They Say / I Say 第 2、4 章；Swales & Feak 第 5、6 单元", "p": ["概括要站在作者的角度，说清目标和做法，不为了突出自己而歪曲。", "概括之后要表态：同意并推进，同意但指出边界，或者不同意。", "相关工作按问题分组，不逐篇罗列。每组写共同目标、代表工作和共同缺口。", "转述动词会透露态度：show 表示有证据，argue 表示主张，assume 往往暗示有待商榷。"]},
{"id": "w4", "t": "提出并限定论点", "b": "The Craft of Research 第 7、8 章", "p": ["一个论证包含论点、理由、证据、对质疑的回应，以及把理由和论点连起来的依据。", "限定范围是为了准确，不是示弱。"], "x": [["Our method always outperforms existing schedulers.", "Our method achieves the lowest mean delay among the evaluated schedulers in all tested settings."]]},
{"id": "w5", "t": "系统模型：问题、过程与方案", "b": "Swales & Feak 第 3 单元", "p": ["系统模型是在描述一个过程，按时间顺序写：每个时隙先发生什么，再发生什么。", "每个符号第一次出现就解释。先写清每个假设，再写它为什么合理。", "描述通用过程用现在时，说明自己做过的实验用过去时。"], "x": [["The SINR is given by (3), where the parameters are defined as usual.", "At the start of each slot, the scheduler observes the serving SNR of each user and selects a path. The resulting SINR is given by (3)."]]},
{"id": "w6", "t": "让句子有清楚的主语和动作", "b": "Style 第 3、4 课", "p": ["让真正的行动者作主语，让真正的动作作动词。", "修改时看每句开头的主语是不是具体的人或事物，再找出 -tion、-ment、-ance 结尾的名词，看能否改回动词。", "读者更关心对象，或者需要承接上一句时，可以用被动句。"], "x": [["The implementation of the evaluation of the scheduler was conducted under different speeds.", "We evaluated the scheduler at different speeds."]]},
{"id": "w7", "t": "衔接与强调", "b": "Style 第 5、6 课", "p": ["旧信息在前，新信息在后。每句开头承接上一句，结尾引出新内容。", "重要的词放在句末，那是读者最注意的位置。"], "x": [["Data packets wait in a queue. The scheduler computes a priority from the waiting time.", "Data packets wait in a queue. Their waiting time determines a priority, which tells the scheduler whom to serve first."]]},
{"id": "w8", "t": "方法部分怎么写", "b": "Swales & Feak 第 7 单元", "p": ["方法部分要让别人能复现，也要让人明白每一步为什么需要。", "每个小节用同一结构：困难、做法、公式、作用。", "先给总体框图，再讲模块。伪代码只写关键步骤，超参数放表格。", "写清训练和执行各需要哪些信息，并给出计算复杂度和推理时间。"]},
{"id": "w9", "t": "描述图表和数据", "b": "Swales & Feak 第 4 单元；Belcher 第 7 周；Bailey 第 2.14 节", "p": ["分三步写：指出看哪张图，说出最重要的发现，解释原因或意义。不逐个复述数字。", "报告百分比时写清相对哪个基线、哪个指标、什么条件，是平均值还是最大值。", "语气要和证据相称：shows 强于 suggests，suggests 强于 may。"], "x": [["As shown in Fig. 5, the delay of method A is 1.2 s, B is 1.5 s, and C is 1.9 s.", "Fig. 5 shows that the gap widens as the number of users increases."]]},
{"id": "w10", "t": "预想并回应质疑", "b": "They Say / I Say 第 6 章；The Craft of Research 第 10 章", "p": ["主动写出合理的质疑，比等审稿人提出更有说服力。", "回应有三种方式：用证据反驳，承认并限定范围，说明它为什么不影响主要结论。", "常用句型：One might argue that … However, … / Although this assumption simplifies …, it does not affect … because …"]},
{"id": "w11", "t": "摘要、开头、结尾与精简", "b": "Belcher 第 8 周；Style 第 7 课", "p": ["摘要可以用五句话：背景、困难、方法、结果、意义。结果要写清条件和对比对象。", "结论不重复摘要，写主要发现、适用条件和下一步。", "删掉不增加信息的词，把短语换成单词。"], "x": [["due to the fact that", "because"], ["has the ability to", "can"], ["a large number of", "many"]]}
];
