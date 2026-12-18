(() => {
  "use strict";

  const root = document.documentElement;
  const navbar = document.getElementById("navbar");
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  // theme
  function setTheme(theme) {
    root.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      // ignore
    }
  }
  let theme = "light";
  try {
    theme = localStorage.getItem("theme") || "light";
  } catch (error) {
    theme = "light";
  }
  setTheme(theme);
  themeToggle?.addEventListener("click", () => {
    setTheme(root.classList.contains("dark") ? "light" : "dark");
  });

  // navbar scroll state
  const syncNavbar = () => {
    navbar?.classList.toggle("scrolled", window.scrollY > 48);
  };
  syncNavbar();
  window.addEventListener("scroll", syncNavbar, { passive: true });

  // mobile menu
  const closeMenu = () => {
    mobileMenu?.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  };
  menuToggle?.addEventListener("click", () => {
    const open = !mobileMenu?.classList.contains("open");
    mobileMenu?.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menuToggle?.setAttribute("aria-expanded", String(open));
  });
  mobileMenu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("hashchange", closeMenu);

  // banner slideshow
  const slides = Array.from(document.querySelectorAll(".banner-slide"));
  if (slides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let index = 0;
    window.setInterval(() => {
      slides[index].classList.remove("active");
      index = (index + 1) % slides.length;
      slides[index].classList.add("active");
    }, 4200);
  }

  // typewriter subtitle
  const lines = [
    "把星露谷搬到服务器上，让农场全天候运转",
    "无头服务端 · 多实例面板 · WebUI 与 TUI",
    "插件系统 · SMAPI mod · 社区市场",
    "永久开源免费，喜欢游戏请支持正版"
  ];
  const target = document.getElementById("typewriterText");
  if (target) {
    let lineIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer = 0;
    const tick = () => {
      const line = lines[lineIndex];
      if (!deleting) {
        charIndex++;
        target.textContent = line.slice(0, charIndex);
        if (charIndex >= line.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1800);
          return;
        }
        timer = window.setTimeout(tick, 70);
      } else {
        charIndex--;
        target.textContent = line.slice(0, charIndex);
        if (charIndex <= 0) {
          deleting = false;
          lineIndex = (lineIndex + 1) % lines.length;
          timer = window.setTimeout(tick, 320);
          return;
        }
        timer = window.setTimeout(tick, 32);
      }
    };
    window.setTimeout(tick, 500);
  }

  // smooth anchor scroll offset for sticky navbar
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const section = document.querySelector(id);
      if (!section) return;
      event.preventDefault();
      const top = section.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: "smooth" });
      history.replaceState(null, "", id);
    });
  });
})();
