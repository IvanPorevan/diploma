(() => {
  // ===== Mobile menu =====
  const snapRoot = document.querySelector(".snap-root");
  const burger = document.querySelector(".burger");
  const mobileMenu = document.getElementById("mobile-menu");

  const navLinks = Array.from(document.querySelectorAll(".nav__link[data-link]"));
  const sections = Array.from(document.querySelectorAll(".section.snap[id]"));

  const setMobileMenu = (open) => {
    if (!burger || !mobileMenu) return;
    burger.setAttribute("aria-expanded", String(open));
    mobileMenu.hidden = !open;
  };

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const isOpen = burger.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileMenu.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (link) setMobileMenu(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMobileMenu(false);
    });
  }

  // ===== Smooth scroll =====
  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target || !snapRoot) return;

    const headerH =
      parseInt(
        getComputedStyle(document.documentElement).getPropertyValue("--header-h"),
        10
      ) || 102;

    snapRoot.scrollTo({
      top: target.offsetTop - headerH,
      behavior: "smooth",
    });
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;

    const hash = a.getAttribute("href");
    const id = hash ? hash.slice(1) : "";
    if (!id) return;

    e.preventDefault();
    scrollToSection(id);
    setMobileMenu(false);
  });

  // ===== Active link =====
  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("data-link") === id);
    });
  };

  if (snapRoot && sections.length) {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((x) => x.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) setActive(visible.target.id);
      },
      {
        root: snapRoot,
        threshold: [0.35, 0.55, 0.75],
      }
    );

    sections.forEach((s) => io.observe(s));
  }

  // ===== Prices =====
  const pricesGrid = document.getElementById("pricesGrid");

  const escapeHtml = (str) =>
    String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const renderPriceCards = (items) => {
    if (!pricesGrid) return;

    pricesGrid.innerHTML = items
      .map(
        (x) => `
          <article class="price-card" aria-label="Тариф ${escapeHtml(x.tag)}">
            <div class="inner-container">
              <div class="border-outer">
                <div class="main-card"></div>
              </div>
              <div class="glow-layer-1"></div>
              <div class="glow-layer-2"></div>
            </div>

            <div class="overlay-1"></div>
            <div class="overlay-2"></div>
            <div class="background-glow"></div>

            <div class="content-container">
              <div class="content-top">
                <div class="scrollbar-glass">${escapeHtml(x.tag)}</div>
                <p class="title">${escapeHtml(x.title)}</p>
              </div>

              <hr class="divider" />

              <div class="content-bottom">
                <p class="description">${escapeHtml(x.desc)}</p>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  };

  const demoPrices = [
    { tag: "1 ЧАС — 24/7", title: "250₽", desc: "Оптимально для быстрого визита." },
    { tag: "3 ЧАСА", title: "650₽", desc: "Хорошо для длинной сессии." },
    { tag: "5 ЧАСОВ", title: "950₽", desc: "Для вечернего марафона." },
    { tag: "СУТКИ", title: "1900₽", desc: "Максимум времени и комфорта." },
  ];

  renderPriceCards(demoPrices);

  // ===== Counter =====
  document.addEventListener("click", (e) => {
    const wrap = e.target.closest("[data-counter]");
    if (!wrap) return;

    const input = wrap.querySelector(".counter__input");
    if (!input) return;

    const min = Number(input.min || 1);
    const max = Number(input.max || 999);
    const value = Number(input.value || min);

    if (e.target.matches("[data-inc]")) {
      input.value = Math.min(max, value + 1);
      input.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (e.target.matches("[data-dec]")) {
      input.value = Math.max(min, value - 1);
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });
})();
