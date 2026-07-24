/**
 * Case study interactions:
 * - theme sync
 * - prefer WebP images when available
 * - filmstrip / portal showcase
 * - optional demo video auto-detect
 * - light EN/VI from portfolio-lang
 */
(function () {
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");

  function toWebp(src) {
    return String(src || "").replace(/\.(png|jpe?g)(?=$|[?#])/i, ".webp");
  }

  // Prefer WebP for local project images (fallback stays original if 404)
  document.querySelectorAll("img[src*='images/projects/'], img[src*='images/about-me/']").forEach((img) => {
    const original = img.getAttribute("src");
    const webp = toWebp(original);
    if (!original || webp === original) return;
    const probe = new Image();
    probe.onload = () => {
      img.src = webp;
    };
    probe.src = webp;
  });
  document.querySelectorAll("[data-src*='images/projects/']").forEach((el) => {
    const original = el.getAttribute("data-src");
    const webp = toWebp(original);
    if (original && webp !== original) el.setAttribute("data-src", webp);
  });

  const i18n = {
    en: {
      back: "Back",
      liveOpen: "Open site",
      walkthrough: "Product walkthrough",
      walkthroughSub:
        "UI captures from the hosted project. Switch portals or click the filmstrip — or watch the recorded walkthrough when available.",
      demoReel: "Walkthrough video",
      demoReelSub: "Recorded walkthrough of the project UI.",
      stickyPlatform: "Want to open the marketplace?",
      stickyRestaurant: "Want to open the restaurant site?",
      visitPlatform: "Open siupo.pro.vn",
      visitRestaurant: "Open siupo.id.vn",
    },
    vi: {
      back: "Quay lại",
      liveOpen: "Mở site",
      walkthrough: "Xem sản phẩm",
      walkthroughSub:
        "Ảnh UI từ dự án đã host. Đổi portal hoặc chọn filmstrip — hoặc xem video walkthrough nếu có.",
      demoReel: "Video walkthrough",
      demoReelSub: "Video ghi lại luồng UI của dự án.",
      stickyPlatform: "Muốn mở marketplace?",
      stickyRestaurant: "Muốn mở site nhà hàng?",
      visitPlatform: "Mở siupo.pro.vn",
      visitRestaurant: "Mở siupo.id.vn",
    },
  };

  function applyCaseLang(lang) {
    const dict = i18n[lang] || i18n.en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-cs-i18n]").forEach((el) => {
      const key = el.getAttribute("data-cs-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    if (langToggle) langToggle.textContent = lang === "en" ? "VI" : "EN";
  }

  let currentLang = localStorage.getItem("portfolio-lang") || "en";
  applyCaseLang(currentLang);

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "vi" : "en";
      localStorage.setItem("portfolio-lang", currentLang);
      applyCaseLang(currentLang);
    });
  }

  function resolveTheme(stored) {
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(stored) {
    const resolved = resolveTheme(stored);
    document.documentElement.setAttribute("data-theme", resolved);
    if (themeToggle) {
      themeToggle.innerHTML = resolved === "dark" ? '<i class="bx bx-sun"></i>' : '<i class="bx bx-moon"></i>';
      themeToggle.setAttribute(
        "aria-label",
        resolved === "dark" ? "Switch to light theme" : "Switch to dark theme",
      );
    }
  }

  let currentTheme = localStorage.getItem("portfolio-theme") || "system";
  applyTheme(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const resolved = resolveTheme(currentTheme);
      currentTheme = resolved === "dark" ? "light" : "dark";
      localStorage.setItem("portfolio-theme", currentTheme);
      applyTheme(currentTheme);
    });
  }

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if ((localStorage.getItem("portfolio-theme") || "system") === "system") applyTheme("system");
  });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function setupShowcase(root) {
    const main = root.querySelector("[data-showcase-main]");
    const img = root.querySelector("[data-showcase-image]");
    const caption = root.querySelector("[data-showcase-caption]");
    const film = root.querySelector("[data-filmstrip]");
    const tabs = root.querySelectorAll("[data-portal-tab]");
    if (!main || !img || !film) return;

    const slides = [...film.querySelectorAll("button")];
    if (!slides.length) return;

    let index = 0;
    let timer = null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function go(next) {
      index = next;
      const btn = slides[index];
      if (!btn) return;
      const src = btn.getAttribute("data-src");
      const label = btn.getAttribute("data-label") || btn.getAttribute("aria-label") || "";
      if (src) {
        img.src = src;
        img.alt = label;
      }
      slides.forEach((s, i) => s.classList.toggle("is-active", i === index));
      if (caption) caption.textContent = label;

      const portal = btn.getAttribute("data-portal");
      if (tabs.length && portal) {
        tabs.forEach((t) => t.classList.toggle("is-active", t.getAttribute("data-portal-tab") === portal));
      }
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function play() {
      stop();
      if (reduce || slides.length < 2 || document.hidden) return;
      timer = window.setInterval(() => go((index + 1) % slides.length), 3400);
    }

    slides.forEach((btn, i) => {
      btn.addEventListener("click", () => {
        go(i);
        play();
      });
    });

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const portal = tab.getAttribute("data-portal-tab");
        const target = slides.findIndex((s) => s.getAttribute("data-portal") === portal);
        if (target >= 0) {
          go(target);
          play();
        }
      });
    });

    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", play);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else play();
    });

    go(0);
    play();
  }

  document.querySelectorAll("[data-showcase]").forEach(setupShowcase);

  // Optional WebM/MP4 demos — keep poster/fallback until video can play
  document.querySelectorAll("[data-optional-video]").forEach((video) => {
    const src = video.getAttribute("data-optional-video");
    if (!src) return;
    const host = video.closest(".cs-hero-frame");
    const reel = video.closest("[data-demo-reel]");
    fetch(src, { method: "HEAD" })
      .then((res) => {
        if (!res.ok) return;
        video.style.display = "block";
        if (reel) reel.hidden = false;
        if (video.hasAttribute("data-autoplay-loop")) {
          video.muted = true;
          video.playsInline = true;
          video.loop = true;
          const reveal = () => {
            if (host) host.classList.add("has-video");
          };
          video.addEventListener("playing", reveal, { once: true });
          video.addEventListener("loadeddata", () => {
            video.play().then(reveal).catch(() => {});
          });
          video.play().then(reveal).catch(() => {});
        } else if (host) {
          host.classList.add("has-video");
        }
      })
      .catch(() => {});
  });
})();
