/**
 * 文章数据 —— 新增/修改文章只需编辑这个文件
 * cover: 填图片 URL；留空则使用渐变占位
 * content: 支持 HTML 片段（p / h2 / blockquote / pre / code）
 */
const POSTS = [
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
