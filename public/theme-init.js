// Posé avant la première peinture : sans ça la page s'affiche en clair
// une fraction de seconde avant de basculer, et le clignotement se voit.
(function () {
  try {
    var v = localStorage.getItem("wura:theme");
    if (v === "light" || v === "dark") document.documentElement.setAttribute("data-theme", v);
    var dark = v === "dark" || (!v && matchMedia("(prefers-color-scheme: dark)").matches);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", dark ? "#0b0f2e" : "#f6f7fb");
  } catch {
    // sans stockage, le thème suit simplement le système
  }
})();
