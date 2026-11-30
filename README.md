# 墨迹 · 个人博客

参考 yustia.com/collections 风格的极简个人博客，纯静态零依赖，可直接部署到 Cloudflare Pages。

## 目录结构

```
blog/
├── index.html      # 首页：文章卡片网格 + 标签筛选
├── post.html       # 文章详情页（?id=xxx）
├── about.html     # 关于页
├── css/style.css   # 全部样式
└── js/
    ├── posts.js    # 文章数据（写文章只改这里）
    ├── main.js     # 列表页渲染逻辑
    └── post.js     # 详情页渲染逻辑
```

## 如何写新文章

编辑 `js/posts.js`，在 `POSTS` 数组开头添加：

```js
{
  id: "my-new-post",          // URL 中的标识，唯一即可
  title: "文章标题",
  date: "2025-07-01",
  tag: "随笔",                 // 会自动生成筛选按钮
  cover: "https://...jpg",    // 可留空，留空用渐变占位
  excerpt: "摘要，列表页显示",
  content: `<p>正文，支持 HTML。</p>` // 支持 p/h2/blockquote/pre/code
}
```

## 部署到 Cloudflare Pages

### 方式一：命令行（最快）

```bash
cd blog
npx wrangler pages deploy . --project-name=moji-blog
```

首次会引导浏览器登录 Cloudflare 授权，之后每次执行即发布新版本。

### 方式二：Git 自动部署（推荐长期使用）

1. 把 `blog/` 目录推到 GitHub 仓库
2. Cloudflare 控制台 → Workers & Pages → Create → Pages → Connect to Git
3. 构建命令：**留空**；输出目录：**/**（根目录）
4. 之后每次 `git push` 自动部署，且每次提交都有独立预览 URL

### 自定义域名

Pages 项目 → Custom domains → 添加你的域名，按提示加一条 CNAME 即可，自动开启 HTTPS。

## 本地预览

直接双击 `index.html` 即可，无需构建步骤。若想要本地服务器：

```bash
cd blog && python3 -m http.server 8080
# 打开 http://localhost:8080
```
