// Site-wide behaviour: theme toggle and keyboard access to scrollable blocks.
// The initial theme is applied inline in <head> (_includes/theme-init.js).
(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");
  var label = document.querySelector("[data-theme-toggle-label]");
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function savedTheme() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    if (label) {
      label.textContent = "Switch to " + (theme === "dark" ? "light" : "dark") + " theme";
    }
  }

  apply(root.getAttribute("data-theme") || "light");

  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      try { localStorage.setItem("theme", next); } catch (e) { /* private mode: not persisted */ }
    });
  }

  // Follow the system setting until the visitor makes an explicit choice.
  systemDark.addEventListener("change", function (event) {
    if (!savedTheme()) apply(event.matches ? "dark" : "light");
  });
})();

// Code blocks and tables that overflow scroll horizontally; make those (and
// only those) focusable so keyboard users can scroll them (WCAG 2.1.1).
(function () {
  "use strict";

  var blocks = document.querySelectorAll(".prose pre, .prose table");
  if (!blocks.length) return;

  function update() {
    Array.prototype.forEach.call(blocks, function (el) {
      if (el.scrollWidth > el.clientWidth) {
        el.setAttribute("tabindex", "0");
      } else {
        el.removeAttribute("tabindex");
      }
    });
  }

  var timer;
  window.addEventListener("resize", function () {
    clearTimeout(timer);
    timer = setTimeout(update, 150);
  });
  window.addEventListener("load", update);
  update();
})();
