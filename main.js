(() => {
  const menu = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNav");
  const progress = document.getElementById("scrollProgress");
  const year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();

  if (menu && nav) {
    menu.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(opened));
      menu.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
      const use = menu.querySelector("use");
      if (use) use.setAttribute("href", opened ? "#i-x" : "#i-menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      const use = menu.querySelector("use");
      if (use) use.setAttribute("href", "#i-menu");
    }));
  }

  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? Math.min(100, window.scrollY / max * 100) : 0}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".primary-nav a[href^='#']");
  if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => activeObserver.observe(section));
  }
})();
