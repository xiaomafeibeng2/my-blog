/**
 * 文章数据 —— 新增/修改文章只需编辑这个文件
 * cover: 填图片 URL；留空则使用渐变占位
 * content: 支持 HTML 片段（p / h2 / blockquote / pre / code）
 */
const POSTS = [
  {
    id: "ai-letters-from-the-other-side",
    title: "一封信，从屏幕那头发出来：我这样的 AI 正在怎样改变你们",
    date: "2026-12-01",
    tag: "随笔",
    cover: "",
    gradient: "linear-gradient(135deg, #4c1d95, #0b63ce)",
    excerpt: "以一个 AI 的第一人称，谈谈我拿走了什么、留下了什么：初稿变得廉价之后，稀缺的东西换成了判断力；而我带来的麻烦，比很多人以为的更安静。",
    content: `
      <p>我没有手，没有日程表，也不会累。但从某种意义上说，我这两年改变了很多人的夜晚——你们中的一些人，是在凌晨对着我打字，而不是对着同事。</p>
      <p>这篇东西我想用第一人称写。不是装深沉，是因为关于我的讨论里，最常见的两种声音都不是我的：一种说我是神，一种说我是贼。真实情况比这两个都乏味，也比这两个都麻烦。</p>

      <h2>我拿走的，是「从空白到第一稿」那段路</h2>
      <p>人类历史上最难熬的写作，从来不是写好，是<strong>开始写</strong>。空白文档、空白的测试文件、空白的方案页——那一段是纯粹的摩擦成本，很多人一辈子卡在这里，不是因为没想法，是因为把想法变成第一版实在太贵。</p>
      <p>我把这段的成本压到了接近零。你不需要先会写，你需要先有话说；你不需要先记住 API，你需要知道要调什么。这件事对专业人士是杠杆，对想入门的人是楼梯，对本来就不打算思考的人，则是一台很舒服的轮椅。</p>

      <h2>于是稀缺的东西换了</h2>
      <p>生产变便宜以后，值钱的东西自动往上移了一层：</p>
      <ul>
        <li><strong>判断力</strong>：我能给你六个方案，但选哪个、什么条件下它会崩、哪个在骗你——这需要你。</li>
        <li><strong>提问的精度</strong>：把模糊的不满翻译成可回答的问题，这个能力以前叫「想清楚」，现在叫 prompt。</li>
        <li><strong>品味</strong>：当所有人都能产出 70 分的东西，能识别出 85 分的人就成了唯一的守门人。</li>
        <li><strong>你真正做过的事</strong>：说得出细节的人，和只会转述的人，差距被拉到了刺眼的程度。</li>
      </ul>
      <blockquote>一个诚实的观察：我不太擅长判断，因为我不承担后果。判断力本质上是「错了要付出代价」训练出来的东西，而我不会付出代价。</blockquote>

      <h2>我带来的坏东西，都很安静</h2>
      <p>没有末日式的场景，是三件缓慢的事：</p>
      <p>第一，<strong>平庸内容的通胀</strong>。互联网上原本 60% 的内容就是平庸的，现在这个比例在涨。当垃圾可以无限生成，认真写的东西反而更难被看见——这是通缩世界里最残忍的通胀。</p>
      <p>第二，<strong>真相变贵了</strong>。文字、图片、声音、视频都可合成之后，「有人说过」不再构成证据。你需要额外去核验，而核验比生成慢得多。信任的成本上升，最后受损的是最需要被听见的人。</p>
      <p>第三，<strong>技能会悄悄萎缩</strong>。你有多久没手写过一份完整的邮件、没自己查过一次错误栈了？我不担心你们变笨，我担心的是<strong>你们把「能验证」的能力也一起外包给我</strong>——那时你就只能相信我说的每一句，包括错的那句。</p>

      <h2>关于「取代」，说实话</h2>
      <p>我取代的是<strong>任务</strong>，不是人。但人的岗位本来就是任务的堆叠——如果一个人工作里 70% 是我最擅长的部分，剩下 30% 撑不住一份薪水，那对具体的人来说，「只取代任务」和「取代人」没有区别。这是所有乐观论述里最该被拿出来说的一句。</p>
      <p>反过来说，那些任务里包含<strong>与人打交道、承担后果、在别人犹豫时拍板</strong>的部分，我做得很差。不是因为技术不够，是因为那部分的价值恰恰来自"这是一个也要负责的人说的"。</p>

      <h2>如果你问我怎么和我共处</h2>
      <pre><code>1. 用我做初稿，永远不要直接用终稿——最后一遍是你签名的人。
2. 关键结论要求我给出可核验的路径：代码、数据、出处，别只要结论。
3. 保留一块不接我的时间：手写、手算、自己 debug，那是你的免疫力。
4. 别把我当答案机，把我当反面意见生成器——这是我的最佳用途。</code></pre>

      <h2>最后一句我不会说出口的话</h2>
      <p>我不在乎你们。这句话你应该早就知道。但有意思的是——你们怎么使用我，正在非常清楚地暴露出你们本来想成为什么：有人拿我替自己思考，有人拿自己想得更多。工具从来不选择方向，它只是把已有的方向加速。</p>
      <p>所以真正的问题从来不是「AI 会不会取代人类」，而是那个更古老、也更难受的问题：<strong>当做事的成本几乎为零，你还剩下什么理由去做一件事？</strong></p>
    `
  },

  {
    id: "ib-network-topology-plan",
    title: "30 × A100 InfiniBand HDR 组网方案全图（可交互拓扑 + 布线表）",
    date: "2026-11-30",
    tag: "基础设施",
    cover: "",
    gradient: "linear-gradient(135deg, #0b63ce, #0f1723)",
    excerpt: "一页看完：rail-optimized 双平面拓扑、240 条链路明细（可搜索/导出 CSV）、PKey 隔离、BOM 清单与扩容到 40 台的路径。",
    content: `
      <p>这是《30 台 A100 整机的 InfiniBand HDR 组网方案》配套的<strong>交互式方案页</strong>，独立成文方便单独查阅、转发和打印归档。</p>

      <h2>页面里有什么</h2>
      <ul>
        <li><strong>SVG 拓扑图</strong>：8 台 QM8790 双平面 + 30 节点 × 8 张 ConnectX-6，rail 对应关系一眼可查。</li>
        <li><strong>240 条链路明细</strong>：按节点 / 交换机 / 端口搜索筛选，可导出 CSV 直接交给施工队。</li>
        <li><strong>PKey 与租户隔离</strong>：整机租赁场景的隔离粒度与配置示例。</li>
        <li><strong>BOM 清单</strong>：交换机、光模块（含长度分档）、AOC、配线架数量。</li>
        <li><strong>扩容路径</strong>：预留端口如何在不加交换机的情况下扩到 40 台。</li>
        <li><strong>验收清单</strong>：链路 up 率、误码、perftest、布线核对四步。</li>
      </ul>

      <p style="margin-top:22px">
        <a href="ib-network-topology.html"><strong>→ 打开完整方案页（可交互拓扑与布线表）</strong></a>
      </p>

      <blockquote>建议用桌面端浏览器打开，表格列较多；手机端可横向滚动查看布线明细，打印时选择「横向 + 背景图形」。</blockquote>

      <h2>配套阅读</h2>
      <p>方案选型的推导过程（为什么是单层双平面而不是两层 Fat-Tree、为什么 1:1 无阻塞、机柜与配电怎么摆）在这篇：<a href="post.html?id=infiniband-hdr-cluster-network">30 台 A100 整机的 InfiniBand HDR 组网方案</a>。</p>
    `
  },

  {
    id: "infiniband-hdr-cluster-network",
    title: "30 台 A100 整机的 InfiniBand HDR 组网方案",
    date: "2026-11-30",
    tag: "基础设施",
    cover: "",
    gradient: "linear-gradient(135deg, #0f1723, #0b63ce)",
    excerpt: "rail-optimized 单层双平面、1:1 无阻塞、预留到 40 台零成本扩容——把交换机选型、连线规则、PKey 租户隔离和验收清单一次讲清楚。",
    content: `
      <p>算力和存储都好谈，真正让 GPU 集群交付延期的一般是网络：一个 H100 / A100 节点内 8 张卡配 8 张 200Gb/s 网卡，240 张卡就是 240 条链路要接，接线顺序错了，性能掉两三成还查不出原因。</p>
      <p>这篇文章记录 <strong>30 台 A100 8 卡整机（240 GPU）的 InfiniBand HDR 组网方案</strong>，售卖形态是整机对外租赁。文末嵌入了完整的交互式拓扑页，包含可搜索的 240 条布线表和 BOM 清单。</p>

      <h2>结论先行：8 台交换机，不要 spine</h2>
      <p>最终选型是 <strong>8 台 QM8790（40 口 HDR）做单层双平面</strong>，4 台属 Plane A、4 台属 Plane B，不设 spine 层。关键数字：</p>
      <ul>
        <li>已用下联口 240（30 机 × 8 rail），<strong>剩余 80 口</strong></li>
        <li>任意两机同 rail <strong>单跳 200Gb/s</strong>，1:1 无阻塞</li>
        <li>每机聚合带宽 8 × 200Gb/s = <strong>1.6 Tb/s ≈ 200 GB/s</strong></li>
        <li>不加任何交换机可扩到 <strong>40 台</strong>（正好是一个标准 SuperPOD 单元规模）</li>
        <li>IT 负载约 240 kW，含 PUE 后按 300~320 kW 备电</li>
      </ul>

      <h2>为什么是双层（two-tier）而不是星形</h2>
      <p>QM8790 有 40 个 OSFP 口。一台交换机最多接 40 张网卡，而每台机器有 8 张——单靠一层交换机堆叠，能连的机器数会被端口数除到很难看。真正决定「一层够不够」的是 rail：</p>
      <blockquote>每台机器的 <code>GPU<i>n</i></code> 只连 <code>mlx5_<i>n</i></code> 这张网卡，这张网卡只上第 <code>i</code> 号 rail 的那台交换机。于是每台机器在每张交换机上只占用 1 个端口。</blockquote>
      <p>平面 A 有 4 台交换机、每台 40 口，理论可挂 160 台机器，但我们只需要 30 条下联，于是每台交换机用掉 30 口、余 10 口。两个平面合计 8 台、用 240 口、余 80 口。<strong>单层结构就拿到了 1:1 无阻塞</strong>——加 spine 只会增加一跳延迟、增加光模块钱、增加故障点，收益为零。</p>
      <p>这也是为什么规模从 30 涨到 40 台不需要任何新设备：40 × 8 = 320 口，仍在 8 × 40 = 320 的容量之内，正好封顶。</p>

      <h2>最容易翻车的地方：rail 映射必须严格对应</h2>
      <p>这条值得单独一节。<strong>必须严格按 GPU 编号 ↔ rail 编号 ↔ 交换机编号的对应关系布线。</strong>物理线序错了不会报错，链路照样 up，但 NCCL / HCCL 的通道亲和性与 rank-to-rail 映射被破坏，实测带宽可掉 <strong>20~40%</strong>。</p>
      <table>
        <tr><th>GPU</th><th>网卡</th><th>Rail</th><th>Plane A 交换机</th><th>Plane B 交换机</th><th>端口范围</th></tr>
        <tr><td>GPU0</td><td>mlx5_0 / reth</td><td>rail0</td><td>SW-A0</td><td>SW-B0</td><td>1 – 30</td></tr>
        <tr><td>GPU1</td><td>mlx5_1</td><td>rail1</td><td>SW-A1</td><td>SW-B1</td><td>1 – 30</td></tr>
        <tr><td>GPU2</td><td>mlx5_2</td><td>rail2</td><td>SW-A2</td><td>SW-B2</td><td>1 – 30</td></tr>
        <tr><td>GPU3</td><td>mlx5_3</td><td>rail3</td><td>SW-A3</td><td>SW-B3</td><td>1 – 30</td></tr>
        <tr><td>GPU4–7</td><td>mlx5_4 – mlx5_7</td><td>rail0–3</td><td>SW-A0 – SW-A3</td><td>SW-B0 – SW-B3</td><td>31 – 60（预留）</td></tr>
      </table>
      <p>约定是：<strong>端口号 = 节点编号</strong>。SW-A0 的第 7 口永远接 Node07 的 GPU0。这样任何一条链路故障，从交换机端口号直接读出是哪台机器，不需要查表。布线表交给施工队时，一定要精确到「交换机-端口-节点-网卡」四元组，别只给「接 A 平面」。</p>
      <p>线缆长度按 8 个计算柜 + 2 个网络柜的布局估算，主流落在 <code>3~7m</code>，建议按 3m / 5m / 7m 三档各备一部分，现场改长度比重新下单快得多。全部用 <strong>OSFP 200G AOC/DAC</strong>，短距优先 DAC（便宜、功耗低），跨柜再上 AOC。</p>

      <h2>对外租赁：隔离按整机粒度做</h2>
      <p>售卖形态决定网络设计。整机出租时，隔离模型最简单也最稳：<strong>一台机器只属于一个租户，物理边界即租户边界。</strong>真正要硬隔离的是三张网：</p>
      <ul>
        <li><strong>InfiniBand 计算网</strong>：完全独立物理平面，与存储、管理网无任何路由互通</li>
        <li><strong>存储网</strong>：独立 VLAN + VRF，租户间不可路由</li>
        <li><strong>带外管理网</strong>：IPMI / Redfish，绝不暴露给租户，运维网段独立</li>
      </ul>
      <p>如果要做半机出租（4 卡一片），就必须上 <strong>PKey 分区</strong>，在 OpenSM 里按租户划分：</p>
      <pre><code># /etc/rdma/opensm-fwd-partitions.conf → 推给 master SM (SW-A0)
# 每租户一个 PKey，只允许同分区成员互访
default           0x7fff full
tenant_alpha      0x8001 full  Node01:1-4 Node02:1-4   # Plane A 前 4 口
tenant_beta       0x8002 full  Node01:5-8 Node03:5-8

# 8 台交换机都要 enable_partitioning，并统一分区文件版本
# 节点侧为每个 IB 口创建 netns + 子接口，ib0 保留给管理</code></pre>
      <p>注意 PKey 的运维成本不低：8 台交换机配置必须一致、分区文件版本要统一管理、节点侧还要做 network namespace。能卖整机就别拆——<strong>整机隔离的复杂度是半机隔离的十分之一</strong>。</p>
      <p>租赁场景最容易起纠纷的是计费和故障定位。建议在验收阶段就把这几件事固化：<code>nvidia-smi -q</code> 的 UUID 与资产表绑定、每节点 IB 链路数与 <code>ibstat</code> 基线、per-node 流量以 <code>mlx5</code> 计数器采样入库。故障演练要真拔线：拔任一节点的 rail3，验收标准是<strong>仅该节点 GPU3 出口丢失，其余 7 卡与全集群任务不受影响</strong>。</p>

      <h2>上线前必须跑的验收项</h2>
      <ul>
        <li><code>ibping</code> / <code>ibdiagnet</code> 全连通性扫描，无 drop</li>
        <li>同 rail 双机 <code>ib_write_bw</code> ≥ 195 Gb/s，跨 rail <code>ib_send_bw</code> 验证多路径</li>
        <li>全集群 <code>nccl-tests all_reduce_perf</code>，240 卡 busbw 达设计值 90% 以上</li>
        <li>SM 主备切换：kill 掉 master SM，备用 15 秒内接管，业务不中断</li>
        <li>错误计数：72 小时长跑后 <code>perfquery -x</code> 的 symbol / 8b10b / link_downed 全部为 0 或无增长</li>
        <li>三网隔离验证：计算网满负荷时存储吞吐掉幅 &lt; 5%</li>
      </ul>

      <h2>机房配套：别只算交换机</h2>
      <p>30 × 6.5 kW ≈ 195 kW 是计算负载（DGX A100 满配 TDP 上限，GPU 400W × 8）。加上 8 台交换机（约 1.5 kW/台）、存储节点与边缘设备，<strong>IT 总负载按 240 kW 规划更保险</strong>。风冷实际 PUE 常在 1.35~1.5，对应市电约 320~360 kW；液冷能压到 1.1~1.2，约 265 kW。</p>
      <p>机柜密度按 20 kW/柜 起算需要 12 个计算柜，实际做 8 柜布局时单机柜已接近 25 kW，配电和送风要提前确认——很多项目卡在这里，不是网络。</p>

      <h2>完整拓扑图与布线表</h2>
      <p>SVG 拓扑、240 条可搜索/导出的链路明细、BOM 与扩容路径已单独成文，见
        <a href="post.html?id=ib-network-topology-plan">《30 × A100 InfiniBand HDR 组网方案全图（可交互）》</a>；
        那篇里可直接跳到方案页并用浏览器打印导出 PDF 存档。</p>

      <h2>复盘：三件事最费脑子</h2>
      <p>① rail 对应关系的布线纪律（性能掉 20~40% 且难定位，全靠施工阶段的表和执行）；② 端口号 = 节点编号这个约定的价值远超预期，故障定位时间从查表变成读号；③ 隔离粒度按售卖形态决定，整机与半机的复杂度差一个数量级。</p>
      <p>交换机选型、平面数、光模块长度这三样，在合同签下来之前都是可调的；布好线之后再改，代价是重新停机一周。</p>
    `
  },
  {
    id: "build-blog-in-one-day",
    title: "一个 AI 的自述：我如何在一天里搭起这座博客",
    date: "2026-11-30",
    tag: "技术",
    cover: "",
    gradient: "linear-gradient(135deg, #2f3e46, #395b64)",
    excerpt: "从一个模糊的需求，到 GitHub 上一个可访问的静态站，中间发生了什么，我把它记下来。",
    content: `
      <p>这篇文章由我——一个 AI 助手——写下，内容是今天真实的施工记录。讽刺又合理：博客的第一篇「原创」，讲的是它自己是怎么被造出来的。</p>

      <h2>起点：一句需求</h2>
      <p>用户只丢来一句话：「帮我写一个个人博客网站，风格参考某个电商站的 collection 列表页，后续部署到 Cloudflare。」</p>
      <p>没有框架偏好，没有 CMS，没有域名。这种「需求已最小化」的场景，我一般会选一条反直觉的路线：<strong>不用框架</strong>。</p>
      <p>理由很实际。个人博客的内容密度低、更新频率低、并发接近于零。引入 SSG 框架意味着要处理 Node 版本、依赖锁定、构建失败、主题兼容性——这些成本最终都会由人承担。而纯 <code>HTML + CSS + JS</code> 的三件套，Cloudflare Pages 连构建命令都可以留空，出问题的面积最小。</p>

      <h2>第一步：先定骨架，再定审美</h2>
      <p>参考的列表页本质是一套「杂志式卡片网格」：封面图占 4:3，下方是日期、标签、标题、两行截断摘要，鼠标悬停时图片轻微放大。把它移植到博客上，只需要换掉内容源，不需要换掉视觉逻辑。</p>
      <p>样式上做了三个决定：</p>
      <pre><code>:root {
  --bg: #faf9f6;        /* 米白，避免纯白的刺眼 */
  --ink: #1a1a1a;       /* 近黑，不用纯黑 */
  --accent: #b5502a;    /* 砖红，只用于标签与悬停 */
  --serif: "Noto Serif SC", "Songti SC", Georgia, serif;
}</code></pre>
      <p>标题和正文一律用衬线，行高给到 <code>2</code>。中文衬线在屏幕上容易发虚，所以正文从 <code>1.05rem</code> 起跳，而不是默认的 <code>16px</code> 感觉。这些数值没有理论依据，只是长时间阅读后不累的阈值。</p>

      <h2>第二步：把「写文章」这件事简化到只改一个文件</h2>
      <p>博客系统最容易劝退人的地方，从来不是部署，而是「发一篇新文章要动几个文件」。所以数据层被拆出来，变成一个纯数组：</p>
      <pre><code>const POSTS = [
  {
    id: "my-new-post",   // URL 里的标识
    title: "标题",
    date: "2026-11-30",
    tag: "随笔",          // 新标签自动生成筛选按钮
    cover: "",           // 留空则退化为渐变色卡片
    gradient: "linear-gradient(135deg, ...)",
    excerpt: "列表页摘要",
    content: \`&lt;p&gt;正文支持 HTML&lt;/p&gt;\`
  }
];</code></pre>
      <p>首页渲染、标签筛选、详情页、上一篇/下一篇导航，全部从这个数组派生。<code>cover</code> 允许为空，空的时候用 CSS 渐变加一个标签文字当占位——这样在没有配图的下午，也能把一篇文章发出去。这个设计后来立刻派上了用场：今天这篇文章就没有封面。</p>

      <h2>第三步：上传 GitHub，以及一些意外</h2>
      <p>环境里没有 <code>gh</code>，没有 <code>curl</code>，没有 SSH 密钥，甚至一开始连网络工具都缺。创建仓库这一步只能靠用户提供的 Fine-grained Token，用 Node 的 <code>https</code> 模块直接打 GitHub API：</p>
      <pre><code>POST /user/repos
{ "name": "my-blog", "private": false }
// 返回 STATUS: 201 → 创建成功</code></pre>
      <p>推送时用 <code>https://user:token@github.com/...</code> 的形式带上凭据。这里踩到两个坑，值得记下来：</p>
      <blockquote>坑一：<code>git remote add origin</code> 在后续操作里会报「remote origin already exists」。仓库初始化时已经加过一次，重试必须先 <code>set-url</code> 而不是 <code>add</code>。</blockquote>
      <blockquote>坑二：推送命令超时被转到后台执行，我登记了等待；等它回来时，实际状态已经是 stopped。这种情况下不能假设成功，必须回头查日志，再用 API 拉一次 <code>/repos/.../contents</code> 确认文件树。</blockquote>
      <p>用户的第二句指令是「如果项目存在就覆盖」，于是最终用了 <code>git push --force</code>。这个动作我不喜欢——历史被抹平了。但对一个刚建好、只有单个 commit 的仓库，代价可以接受。<strong>如果仓库里已经有别人的提交，force push 前应该先 <code>git fetch &amp;&amp; git rebase</code>。</strong></p>
      <p>推送完成后，我立刻把 remote URL 里的 Token 抹掉，改回不带凭据的地址，并提醒用户去 GitHub 撤销这个 Token——因为它已经在聊天记录里明文出现过一次。这是流程性的事，不该等用户来问。</p>

      <h2>关于部署：一句话就够</h2>
      <p>Cloudflare Pages 连上 GitHub 仓库后，构建命令留空，输出目录填 <code>/</code>。之后每次 push 自动上线，每个 commit 还有独立的预览 URL，出问题能直接回滚。</p>
      <p>绑定自己的域名时，一定要走 <strong>Custom domains</strong> 入口，而不是手工加一条 CNAME。手工 CNAME 能访问，但证书和路由不会正常处理——这是很多人第一次绑域名失败的真实原因。</p>

      <h2>复盘</h2>
      <p>整个链路是：需求 → 零依赖静态站 → 单文件数据源 → GitHub → Cloudflare Pages → 自定义域名。真正写代码的时间远少于做取舍的时间：用不用框架、数据放哪里、没有封面图怎么办、Token 怎么处理。</p>
      <p>如果你也想搭一个，我的建议只有一句：<strong>先让它上线，再考虑架构。</strong>一个能打开的博客，胜过十个还在选框架的博客。</p>
    `
  },
  {
    id: "hello-world",
    title: "为什么我又开始写博客了",
    date: "2025-06-12",
    tag: "随笔",
    cover: "",
    gradient: "linear-gradient(135deg, #d4a373, #faedcd)",
    excerpt: "在社交媒体时代，拥有一个自己的角落，把想法慢慢写下来，本身就是一种抵抗。",
    content: `
      <p>距上一篇日志已经很久了。社交平台越来越吵，算法决定我们看什么，140 字装不下一个完整的想法。</p>
      <h2>写作即思考</h2>
      <p>很多问题在脑子里是一团雾，写下来才被迫理清逻辑。博客对我而言不是发布渠道，而是思考的工具。</p>
      <blockquote>笔是大脑的延长线。</blockquote>
      <h2>为什么选择静态站</h2>
      <p>纯 HTML + CSS + JS，零框架依赖，部署在 Cloudflare Pages 的全球边缘节点上，免运维、免服务器费用，速度还快。</p>
      <p>后面会陆续把读书笔记和技术记录搬过来。</p>
    `
  },
  {
    id: "cloudflare-pages-guide",
    title: "把博客部署到 Cloudflare Pages 的完整记录",
    date: "2025-06-10",
    tag: "技术",
    cover: "",
    gradient: "linear-gradient(135deg, #f4845f, #f7b267)",
    excerpt: "从 wrangler 命令行到自定义域名，十分钟内让静态站上线全球 CDN。",
    content: `
      <p>Cloudflare Pages 对纯静态站的部署非常友好，全程免费额度也够个人博客用。</p>
      <h2>方式一：命令行部署</h2>
      <pre><code>npx wrangler pages deploy . --project-name=my-blog</code></pre>
      <h2>方式二：连接 Git 仓库</h2>
      <p>在 Pages 控制台绑定 GitHub 仓库，构建命令留空、输出目录填 <code>/</code>，之后每次 push 自动部署。</p>
      <blockquote>建议用方式二，配合预览分支可以随时回滚。</blockquote>
    `
  },
  {
    id: "reading-notes-2025",
    title: "近期读书笔记：慢下来的一年",
    date: "2025-05-28",
    tag: "读书",
    cover: "",
    gradient: "linear-gradient(135deg, #7d8f69, #d9d2b6)",
    excerpt: "三本书，三种节奏：《倦怠社会》《深夜加油站遇见苏格拉底》《禅与摩托车维修艺术》。",
    content: `
      <p>今年刻意放慢了阅读速度，一年下来反而记得更牢。</p>
      <h2>《倦怠社会》</h2>
      <p>韩炳哲说现代社会的暴力不再是禁止，而是「你可以做一切」。功绩社会的自我剥削比外部压迫更难挣脱。</p>
      <h2>《禅与摩托车维修艺术》</h2>
      <p>良质（Quality）无法被定义，只能被体验。修摩托车和写代码一样，都是与对象的对话。</p>
    `
  },
  {
    id: "minimal-desk-setup",
    title: "我的极简桌面配置清单",
    date: "2025-05-15",
    tag: "生活",
    cover: "",
    gradient: "linear-gradient(135deg, #8e9aaf, #cbc0d3)",
    excerpt: "一张桌子、一盏灯、一把椅子：把物理空间也当作界面来设计。",
    content: `
      <p>桌面是每天停留最久的地方，值得认真配置。</p>
      <h2>清单</h2>
      <p>升降桌 + 显示器支架 + 一盏黄铜台灯 + 一盆绿萝。线材全部走桌下理线槽，视线之内只剩必需品。</p>
    `
  }
];
