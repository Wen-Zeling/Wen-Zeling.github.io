(() => {
  // Card carousels (supports independent multi-photo cards & touch swipe)
  document.querySelectorAll("[data-carousel]").forEach((card) => {
    const track = card.querySelector(".photo-track");
    const slides = Array.from(track.querySelectorAll(".photo-trigger"));
    const prevBtn = card.querySelector("[data-carousel-prev]");
    const nextBtn = card.querySelector("[data-carousel-next]");
    const counter = card.querySelector("[data-carousel-counter]");
    const label = card.querySelector("[data-carousel-label]");
    const dotsWrap = card.querySelector("[data-carousel-dots]");
    let idx = 0;

    const dots = slides.map((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", `查看第 ${i + 1} 张`);
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        goTo(i);
      });
      dotsWrap.appendChild(dot);
      return dot;
    });

    const goTo = (nextIdx) => {
      idx = (nextIdx + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
      if (counter) counter.textContent = `${idx + 1} / ${slides.length}`;
      if (label && slides[idx].dataset.slideLabel) {
        label.textContent = slides[idx].dataset.slideLabel;
      }
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    };

    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      goTo(idx - 1);
    });
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      goTo(idx + 1);
    });

    let startX = 0;
    const stage = card.querySelector(".photo-stage");
    stage.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) goTo(dx < 0 ? idx + 1 : idx - 1);
    }, { passive: true });
  });

  // Fullscreen lightbox
  const lightbox = document.getElementById("photo-lightbox");
  if (!lightbox) return;

  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const lbPrev = lightbox.querySelector("[data-lightbox-prev]");
  const lbNext = lightbox.querySelector("[data-lightbox-next]");
  const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
  let currentIndex = -1;
  let lastTrigger = null;

  const showAt = (index) => {
    currentIndex = (index + triggers.length) % triggers.length;
    const trigger = triggers[currentIndex];
    img.src = trigger.dataset.lightboxSrc;
    img.alt = trigger.dataset.lightboxCaption || "";
    caption.textContent = trigger.dataset.lightboxCaption || "";
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    img.src = "";
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  };

  triggers.forEach((trigger, i) => {
    trigger.addEventListener("click", () => {
      lastTrigger = trigger;
      showAt(i);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => showAt(currentIndex - 1));
  if (lbNext) lbNext.addEventListener("click", () => showAt(currentIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") showAt(currentIndex + 1);
    else if (e.key === "ArrowLeft") showAt(currentIndex - 1);
  });
})();
