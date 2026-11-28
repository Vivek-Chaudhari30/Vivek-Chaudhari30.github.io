/* Light / dark toggle. Follows the system until clicked, then remembers the choice
   (same "theme" key as the main site). The <head> snippet applies it before paint. */
(function () {
  "use strict";
  var root = document.documentElement;
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  var current = function () { return root.dataset.theme || (systemDark.matches ? "dark" : "light"); };
  var sync = function () {
    var next = current() === "dark" ? "light" : "dark";
    document.querySelectorAll(".theme-toggle").forEach(function (b) {
      b.textContent = next === "dark" ? "Dark" : "Light";
      b.setAttribute("aria-label", "Switch to " + next + " mode");
    });
  };
  document.querySelectorAll(".theme-toggle").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
      sync();
    });
  });
  if (systemDark.addEventListener) systemDark.addEventListener("change", sync);
  sync();
})();
