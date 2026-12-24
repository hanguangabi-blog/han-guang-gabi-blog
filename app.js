(() => {
  "use strict";
  const main = document.getElementById("main-content");
  const cards = [...document.querySelectorAll("#post-grid .post-card")];
  const grid = document.getElementById("post-grid");
  const params = new URLSearchParams(location.search);
  // A legacy link may only navigate to an actual, same-origin article anchor.
  const legacySlug = params.get("post");
  if (grid && legacySlug) {
    const card = cards.find(item => item.dataset.slug === legacySlug);
    if (card) {
      const target = new URL(card.href, location.href);
      if (target.origin === location.origin) {
        target.hash = location.hash;
        location.replace(target.href);
        return;
      }
    }
    for (const section of main.querySelectorAll(":scope > section")) section.hidden = true;
    document.getElementById("legacy-not-found").hidden = false;
    document.title = "文章不存在｜寒光嘎逼";
  }

  document.documentElement.classList.add("js");
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menu-toggle");
  const backdrop = document.getElementById("drawer-backdrop");
  if (sidebar && menuToggle && backdrop) {
    const mobile = matchMedia("(max-width: 700px)");
    function closeDrawer(restoreFocus = false) {
      const wasOpen = sidebar.classList.contains("is-open");
      sidebar.classList.remove("is-open");
      document.body.classList.remove("drawer-open");
      backdrop.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "開啟分類選單");
      sidebar.inert = mobile.matches;
      if (restoreFocus && wasOpen && mobile.matches) menuToggle.focus();
    }
    function openDrawer() {
      sidebar.classList.add("is-open");
      document.body.classList.add("drawer-open");
      backdrop.hidden = false;
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "關閉分類選單");
      sidebar.inert = false;
      sidebar.querySelector("a")?.focus();
    }
    menuToggle.addEventListener("click", () => {
      if (sidebar.classList.contains("is-open")) closeDrawer(true);
      else openDrawer();
    });
    backdrop.addEventListener("click", () => closeDrawer(true));
    sidebar.addEventListener("click", event => {
      if (event.target.closest("a")) closeDrawer();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && sidebar.classList.contains("is-open")) closeDrawer(true);
    });
    mobile.addEventListener("change", () => closeDrawer());
    closeDrawer();
  }

  // Donation remains a normal hyperlink if configured and works without JS.
  const donate = document.getElementById("donate-button");
  const dialog = document.getElementById("donate-dialog");
  if (donate && dialog) {
    donate.addEventListener("click", () => {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else window.alert("贊助功能尚未啟用。");
    });
    for (const id of ["close-dialog", "dialog-confirm"]) {
      document.getElementById(id)?.addEventListener("click", () => dialog.close());
    }
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
  }

  if (grid && !legacySlug) {
    const nav = [...document.querySelectorAll("#category-list a[data-category]")];
    const selected = nav.find(a => a.dataset.category === params.get("category")) || nav[0];
    const category = selected?.dataset.category || "all";
    for (const link of nav) {
      const active = link === selected;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    const title = selected?.dataset.name || "所有文章";
    document.getElementById("category-title").textContent = title;
    document.getElementById("category-english").textContent = selected?.dataset.english || "ALL POSTS";
    if (category !== "all") document.title = title + "｜寒光嘎逼";

    const search = document.getElementById("post-search");
    const empty = document.getElementById("empty-state");
    const count = document.querySelector(".section-count");
    function draw() {
      const term = search.value.trim().toLocaleLowerCase();
      let visible = 0;
      for (const card of cards) {
        const match = (category === "all" || card.dataset.category === category)
          && (card.dataset.search || "").toLocaleLowerCase().includes(term);
        card.hidden = !match;
        if (match) visible++;
      }
      empty.hidden = visible !== 0;
      count.textContent = String(visible).padStart(2, "0");
    }
    search.closest("label").hidden = false;
    search.addEventListener("input", draw);
    draw();
  }

  const copy = document.getElementById("copy-article-link");
  if (copy) {
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      const url = document.querySelector('link[rel="canonical"]')?.href || location.href;
      try {
        await navigator.clipboard.writeText(url);
        copy.textContent = "已複製連結 ✓";
      } catch {
        copy.textContent = "請從瀏覽器網址列複製";
      }
    });
  }
})();
