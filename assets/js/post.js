(() => {
  const tocToggle = document.querySelector(".post-toc-toggle");
  const toc = document.querySelector(".post-toc");

  if (!tocToggle || !toc) return;

  tocToggle.addEventListener("click", () => {
    const isCollapsed = toc.classList.toggle("is-collapsed");
    tocToggle.setAttribute("aria-expanded", String(!isCollapsed));
    tocToggle.textContent = isCollapsed ? "展开" : "收起";
  });
})();
