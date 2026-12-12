(() => {
  document.querySelectorAll("[data-bibtex-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const box = document.getElementById(btn.dataset.bibtexToggle);
      if (!box) return;
      const willOpen = box.hidden;
      box.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const box = document.getElementById(btn.dataset.copyTarget);
      const code = box && box.querySelector("code");
      if (!code) return;
      const text = code.textContent || "";
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        btn.textContent = "已复制";
        btn.classList.add("is-copied");
        clearTimeout(btn._timer);
        btn._timer = setTimeout(() => {
          btn.textContent = "复制";
          btn.classList.remove("is-copied");
        }, 1800);
      } catch (_) {
        btn.textContent = "请手动复制";
      }
    });
  });
})();
