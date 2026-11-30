/**
 * 文章数据 —— 新增/修改文章只需编辑这个文件
 * cover: 填图片 URL；留空则使用渐变占位
 * content: 支持 HTML 片段（p / h2 / blockquote / pre / code）
 */
const POSTS = [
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
