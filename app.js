(() => {
  "use strict";
  const main = document.getElementById("main-content");
  const categoryList = document.getElementById("category-list");
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menu-toggle");
  const backdrop = document.getElementById("drawer-backdrop");
  const dialog = document.getElementById("donate-dialog");
  const categories = BLOG_CONFIG.categories;
  const categoryMap = new Map(categories.map(c => [c.id, c]));
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[c]);
  // Escape raw summary text first; then support safe inline Markdown emphasis.
  const formatSummary = value => safe(value)
    .replace(/\\*\\*([^*\\n]+)\\*\\*/g, "<strong>$1</strong>")
    .replace(/\\*([^*\\n]+)\\*/g, "<em>$1</em>");
  const link = (key, val) => val ? "?" + key + "=" + encodeURIComponent(val) : "./";
  const dateText = value => {
    const date = new Date(value + "T00:00:00");
    return Number.isNaN(date.valueOf()) ? value : new Intl.DateTimeFormat("zh-TW", {
      year:"numeric", month:"long", day:"numeric"
    }).format(date);
  };
  const readingMinutes = post => Math.max(1, Math.ceil(post.content.replace(/<[^>]+>/g, "").replace(/\s+/g, "").length / 400));
  let category = "all";

  function closeDrawer() {
    sidebar.classList.remove("is-open");
    document.body.classList.remove("drawer-open");
    backdrop.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "開啟分類選單");
  }
  menuToggle.addEventListener("click", () => {
    const open = !sidebar.classList.contains("is-open");
    sidebar.classList.toggle("is-open", open);
    document.body.classList.toggle("drawer-open", open);
    backdrop.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "關閉分類選單" : "開啟分類選單");
  });
  backdrop.addEventListener("click", closeDrawer);
  sidebar.addEventListener("click", event => { if (event.target.closest("a")) closeDrawer(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeDrawer(); });

  document.getElementById("donate-button").addEventListener("click", () => {
    const target = String(BLOG_CONFIG.donationUrl || "").trim();
    if (/^https:\/\//i.test(target)) window.open(target, "_blank", "noopener,noreferrer");
    else if (typeof dialog.showModal === "function") dialog.showModal();
    else window.alert("贊助功能尚未啟用，請先設定 donationUrl。");
  });
  for (const id of ["close-dialog","dialog-confirm"]) {
    document.getElementById(id).addEventListener("click", () => dialog.close());
  }
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  document.getElementById("current-year").textContent = new Date().getFullYear();

  function renderNav(active) {
    const item = (id, name, count, symbol) => '<a class="category-link '+(id === active ? 'active' : '')+'" href="'+link("category", id === "all" ? "" : id)+'"'+(id === active ? ' aria-current="page"' : '')+'><span class="category-left"><span class="category-icon" aria-hidden="true">'+safe(symbol)+'</span>'+safe(name)+'</span><span class="category-count">'+count+'</span></a>';
    categoryList.innerHTML = item("all","全部文章",posts.length,"✦") + categories.map(c => item(c.id,c.name,posts.filter(p => p.category === c.id).length,c.mark)).join("");
  }

  // 自動以文章內第一張圖片作為首頁預覽圖；沒有圖片時沿用分類插畫。
  const coverCache = new Map();
  function firstPostImage(post) {
    if (coverCache.has(post.slug)) return coverCache.get(post.slug);
    const template = document.createElement("template");
    template.innerHTML = post.content || "";
    const src = template.content.querySelector("img[src]")?.getAttribute("src")?.trim() || "";
    coverCache.set(post.slug, src);
    return src;
  }

  function renderCard(post) {
    const cat = categoryMap.get(post.category) || {id:"general",name:"未分類",english:"JOURNAL",mark:"文"};
    const coverSrc = firstPostImage(post);
    const cover = coverSrc
      ? '<div class="card-art card-art-photo" aria-hidden="true"><img src="'+safe(coverSrc)+'" alt="" loading="lazy" decoding="async"></div>'
      : '<div class="card-art art-'+safe(cat.id)+'" aria-hidden="true"><div class="art-ring art-ring-one"></div><div class="art-ring art-ring-two"></div><span class="art-english">'+safe(cat.english)+'</span><span class="art-symbol">'+safe(cat.mark)+'</span><span class="art-corner">H.G.G.B. ✳</span></div>';
    return '<a class="post-card" href="'+link("post",post.slug)+'" aria-label="閱讀文章：'+safe(post.title)+'">'+
      cover+
      '<div class="card-info"><div class="card-meta"><span class="category-pill">'+safe(cat.name)+'</span><time datetime="'+safe(post.date)+'">'+safe(dateText(post.date))+'</time></div>'+
      '<h3>'+safe(post.title)+'</h3><p class="card-excerpt">'+formatSummary(post.excerpt)+'</p><div class="card-bottom"><span>'+readingMinutes(post)+' 分鐘閱讀</span><span class="read-more">閱讀全文 ↗</span></div></div></a>';
  }

  function filteredPosts(term) {
    const search = term.trim().toLocaleLowerCase();
    return posts.filter(p => (category === "all" || p.category === category) &&
      [p.title, p.excerpt, ...(p.tags || [])].join(" ").toLocaleLowerCase().includes(search));
  }

  function renderList(requested) {
    category = categoryMap.has(requested) ? requested : "all";
    const cat = categoryMap.get(category);
    const title = cat ? cat.name : "所有文章";
    const list = filteredPosts("");
    renderNav(category);
    document.title = title+"｜"+BLOG_CONFIG.siteName;
    main.innerHTML = '<section class="hero-section" aria-label="網站介紹"><div class="hero-overline"><span class="overline-line"></span>A PERSONAL JOURNAL <span class="overline-dot">✳</span></div>'+
      '<h1>在知識與日常之間，<br><em>慢慢寫下自己的光。</em></h1><p class="hero-description">'+safe(BLOG_CONFIG.description)+'</p><div class="hero-decoration" aria-hidden="true">✺</div></section>'+
      '<section class="posts-section" aria-labelledby="posts-title"><div class="section-head"><div><p class="section-kicker">THE JOURNAL / '+safe(cat ? cat.english : "ALL POSTS")+'</p><h2 id="posts-title">'+safe(title)+' <span class="section-count">'+String(list.length).padStart(2,"0")+'</span></h2></div>'+
      '<label class="search-box"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.7" cy="10.7" r="6.7"/><path d="m16 16 4.5 4.5"/></svg><span class="sr-only">搜尋文章</span><input id="post-search" type="search" placeholder="搜尋文章..." autocomplete="off" aria-label="搜尋文章" /></label></div>'+
      '<div id="post-grid" class="post-grid"></div></section><section class="closing-note"><span class="closing-star">✳</span><p>有些答案需要時間，<br>有些文字也一樣。</p><small>— 寒光嘎逼</small></section>';
    const grid = document.getElementById("post-grid");
    const draw = term => {
      const matches = filteredPosts(term);
      grid.innerHTML = matches.length ? matches.map(renderCard).join("") :
        '<div class="empty-state"><span>✳</span><h3>找不到符合的文章</h3><p>試試其他關鍵字，或選擇不同分類。</p><a href="./">查看全部文章 ↗</a></div>';
      document.querySelector(".section-count").textContent = String(matches.length).padStart(2,"0");
    };
    draw("");
    document.getElementById("post-search").addEventListener("input", e => draw(e.target.value));
  }

  function renderPost(slug) {
    const post = posts.find(p => p.slug === slug);
    if (!post) {
      renderNav("none");
      document.title = "文章不存在｜"+BLOG_CONFIG.siteName;
      main.innerHTML = '<section class="not-found"><span>404 / NOT FOUND</span><h1>這篇文章，暫時不在這裡。</h1><p>可能是網址有誤，或文章已移動。</p><a class="back-link" href="./">← 返回全部文章</a></section>';
      return;
    }
    const cat = categoryMap.get(post.category) || {name:"未分類"};
    renderNav(post.category);
    document.title = post.title+"｜"+BLOG_CONFIG.siteName;
    document.querySelector('meta[name="description"]').setAttribute("content", post.excerpt);
    const next = posts[posts.indexOf(post)+1];
    const canonicalUrl = String(post.canonicalUrl || location.href);
    const sourceUrl = String(post.sourceUrl || "");
    const provenance = '<div class="article-provenance"><strong>原文核對</strong>'+
      '<p>截圖或轉載文字可能經過修改，請以本站正式刊登內容與公開版本紀錄為準。</p>'+
      '<div class="article-provenance-links"><a href="'+safe(canonicalUrl)+'">本站正式原文</a>'+
      (sourceUrl ? '<a href="'+safe(sourceUrl)+'" target="_blank" rel="noopener noreferrer">GitHub 原始檔與版本紀錄</a>' : '')+
      '</div></div>';

    main.innerHTML = '<div class="article-wrap"><a class="back-link" href="'+link("category",post.category)+'">← 返回'+safe(cat.name)+'文章</a>'+
      '<article class="article"><header class="article-header"><p class="article-overline"><span>'+safe(cat.name)+'</span><span class="article-divider">/</span><time datetime="'+safe(post.date)+'">'+safe(dateText(post.date))+'</time></p>'+
      '<h1>'+safe(post.title)+'</h1><p class="article-summary">'+formatSummary(post.excerpt)+'</p><div class="article-author"><span class="author-avatar" aria-hidden="true">✳</span><span><strong>'+safe(BLOG_CONFIG.siteName)+'</strong><small>'+readingMinutes(post)+' 分鐘閱讀</small></span></div></header>'+
      '<div class="article-rule" aria-hidden="true"><span>✳</span></div><div class="article-body">'+post.content+'</div>'+
      '<footer class="article-footer"><div class="article-tags">'+(post.tags||[]).map(t => '<span># '+safe(t)+'</span>').join("")+'</div>'+provenance+'<div class="article-footer-actions"><a href="./">← 回到首頁</a><button type="button" id="copy-article-link">複製文章連結 ↗</button></div></footer></article>'+
      (next ? '<a class="next-post" href="'+link("post",next.slug)+'"><span>繼續閱讀 <small>NEXT STORY</small></span><strong>'+safe(next.title)+'</strong><span aria-hidden="true">↗</span></a>' : '')+'</div>';
    // Articles are injected dynamically: typeset their math after MathJax startup.
    const articleBody = main.querySelector(".article-body");
    const mathJax = window.MathJax;
    if (articleBody && mathJax?.startup?.promise) {
      mathJax.startup.promise.then(() => mathJax.typesetPromise([articleBody]))
        .catch(error => console.warn("MathJax could not render this article:", error));
    }
    document.getElementById("copy-article-link").addEventListener("click", async event => {
      try {
        await navigator.clipboard.writeText(location.href);
        event.currentTarget.textContent = "已複製連結 ✓";
      } catch {
        event.currentTarget.textContent = "請從瀏覽器網址列複製";
      }
    });
  }

  const params = new URLSearchParams(location.search);
  const slug = params.get("post");
  if (slug) renderPost(slug);
  else renderList(params.get("category") || "all");
})();