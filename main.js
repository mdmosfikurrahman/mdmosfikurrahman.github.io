(function () {
  var stored = localStorage.getItem("theme");
  var dark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.classList.toggle("dark", dark);

  window.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = document.documentElement.classList.contains("dark") ? "Light" : "Dark";
      btn.addEventListener("click", function () {
        var nowDark = !document.documentElement.classList.contains("dark");
        document.documentElement.classList.toggle("dark", nowDark);
        localStorage.setItem("theme", nowDark ? "dark" : "light");
        btn.textContent = nowDark ? "Light" : "Dark";
      });
    }

    var path = window.location.pathname.replace(/index\.html$/, "");
    document.querySelectorAll("nav.main a[data-path]").forEach(function (a) {
      if (a.getAttribute("data-path") === path) a.setAttribute("aria-current", "page");
    });
  });
})();
