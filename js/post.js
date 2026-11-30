/* 文章详情页：解析 ?id= 参数并渲染正文 */

function renderPost() {
  const body = document.getElementById("articleBody");
  if (!body) return;

  const id = new URLSearchParams(location.search).get("id");
  const post = POSTS.find((p) => p.id === id) || POSTS[0];

  document.title = `${post.title} · 墨迹`;

  document.getElementById("postTitle").textContent = post.title;
  document.getElementById("postDate").textContent = post.date;
  document.getElementById("postTag").textContent = post.tag;
  document.getElementById("postContent").innerHTML = post.content;

  // 上一篇 / 下一篇导航
  const idx = POSTS.findIndex((p) => p.id === post.id);
  const prev = POSTS[idx - 1];
  const next = POSTS[idx + 1];
  document.getElementById("prevLink").innerHTML = prev
    ? `<a href="post.html?id=${prev.id}">← ${prev.title}</a>`
    : "";
  document.getElementById("nextLink").innerHTML = next
    ? `<a href="post.html?id=${next.id}">${next.title} →</a>`
    : "";
}

renderPost();
