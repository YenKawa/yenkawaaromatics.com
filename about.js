(() => {
  const header = document.querySelector(".page-about > .site-header");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = matchMedia("(min-width: 1200px) and (min-height: 501px)");
  const fallback = CSS.supports("(animation-timeline: view()) and (animation-range: entry 0% entry 100%)")
    ? [] : [...document.querySelectorAll(".about-image picture")];
  let frame = 0;
  let lastProgress;

  function update() {
    frame = 0;
    const progress = Math.min(1, Math.max(0, window.scrollY / 200));
    const collapse = reduce.matches ? Math.floor(progress) : progress;

    // Browsers without view timelines use the same 90% counter-motion.
    const offsets = fallback.map(picture => {
      if (reduce.matches || !desktop.matches) return "";
      const box = picture.parentElement.getBoundingClientRect();
      const distance = picture.parentElement.classList.contains("about-finale")
        ? Math.max(0, box.bottom - window.innerHeight) : box.top;
      return `translateY(${-0.9 * distance}px)`;
    });

    if (collapse !== lastProgress) {
      header.style.setProperty("--collapse", collapse);
      lastProgress = collapse;
    }
    fallback.forEach((picture, index) => {
      picture.style.transform = offsets[index];
    });
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  document.querySelector(".about").classList.add("has-scroll-effects");
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  reduce.addEventListener("change", schedule);
  update();
})();
