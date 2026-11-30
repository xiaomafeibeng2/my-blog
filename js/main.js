/* 列表页渲染 + 标签筛选 */

function renderCards(posts) {
  const grid = document.getElementById("postGrid");
  if (!grid) return;

  grid.innerHTML = posts
    .map(
      (p, i) => `
    <a class="post-card" href="post.html?id=${p.id}" style="animation-delay:${i * 0.06}s">
      <div class="cover">
        ${
          p.cover
            ? `<img src="${p.cover}" alt="${p.title}" loading="lazy">`
            : `<div class="cover-ph" style="background:${p.gradient || "linear-gradient(135deg,#d4a373,#faedcd)"}">${p.tag}</div>`
        }
      </div>
      <div class="post-meta">
        <time>${p.date}</time>
        <span class="post-tag">${p.tag}</span>
      </div>
      <h2 class="post-title">${p.title}</h2>
      <p class="post-excerpt">${p.excerpt}</p>
    </a>`
    )
    .join("");
}

function renderFilters() {
  const bar = document.getElementById("filterBar");
  if (!bar) return;

  const tags = [...new Set(POSTS.map((p) => p.tag))];

  tags.forEach((tag) => {
    const btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.textContent = tag;
    btn.dataset.tag = tag;
    btn.addEventListener("click", () => {
      bar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCards(POSTS.filter((p) => p.tag === tag));
    });
    bar.appendChild(btn);
  });

  const allBtn = bar.querySelector('[data-tag="all"]');
  allBtn.addEventListener("click", () => {
    bar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    allBtn.classList.add("active");
    renderCards(POSTS);
  });
}

renderFilters();
renderCards(POSTS);
