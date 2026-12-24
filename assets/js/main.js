/* ==========================================================================
   András Eipl — Minimal Vanilla JS (Theme + EN/HU Language Toggle)
   Zero dependencies, persists cleanly in localStorage.
   ========================================================================== */

(function () {
  const THEME_KEY = "ae_theme";
  const LANG_KEY = "ae_lang";

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    return "dark";
  }

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "hu") return saved;
    } catch (_) {}
    return "en";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.setAttribute(
        "title",
        theme === "dark" ? "Light mode" : "Dark mode"
      );
    }
  }

  function applyLang(lang) {
    document.documentElement.setAttribute("lang", lang);

    // Swap innerHTML for elements that define data-en and data-hu
    document.querySelectorAll("[data-en][data-hu]").forEach(function (el) {
      el.innerHTML = el.getAttribute("data-" + lang);
    });

    // Update page title if body specifies data-title-en / data-title-hu
    const body = document.body;
    if (body) {
      const t = body.getAttribute("data-title-" + lang);
      if (t) document.title = t;
    }

    // Highlight active language indicator in button
    const enSpan = document.getElementById("lang-en");
    const huSpan = document.getElementById("lang-hu");
    if (enSpan && huSpan) {
      enSpan.classList.toggle("lang-active", lang === "en");
      huSpan.classList.toggle("lang-active", lang === "hu");
    }
  }

  let currentTheme = getInitialTheme();
  let currentLang = getInitialLang();

  // Apply immediately when DOM is ready
  function init() {
    applyTheme(currentTheme);
    applyLang(currentLang);

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(THEME_KEY, currentTheme);
        } catch (_) {}
        applyTheme(currentTheme);
      });
    }

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        currentLang = currentLang === "en" ? "hu" : "en";
        try {
          localStorage.setItem(LANG_KEY, currentLang);
        } catch (_) {}
        applyLang(currentLang);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
