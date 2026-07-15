(function () {
  const STORAGE_KEY = "key-investments-lang";
  const root = document.documentElement;

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.lv;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    function renderList(id, source) {
      const list = document.getElementById(id);
      if (!list) return;
      list.innerHTML = "";
      (source[lang] || source.lv).forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });
    }
    renderList("criteria-list", criteriaList);
    renderList("philosophy-list", philosophyList);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    root.setAttribute("lang", lang);
    localStorage.setItem(STORAGE_KEY, lang);
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  const savedLang = localStorage.getItem(STORAGE_KEY);
  const browserLang = navigator.language && navigator.language.startsWith("en") ? "en" : "lv";
  applyLanguage(savedLang || browserLang);

  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Sticky header shadow on scroll
  const header = document.getElementById("site-header");
  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  });
})();
