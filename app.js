// app.js — Hub : génère la galerie de tuiles depuis tools.js + gère le thème.
// Vanilla ES module, zéro dépendance. Ajouter un site = éditer tools.js (rien ici).
import { TOOLS } from "./tools.js";

const $ = (id) => document.getElementById(id);

function renderTiles() {
  const gallery = $("gallery");
  if (!gallery) return;
  gallery.innerHTML = TOOLS.map((t, i) => `
    <a class="tile" data-key="${t.key}" href="${t.href}">
      <div class="tile-band" style="background:${t.band}" aria-hidden="true"></div>
      <div class="tile-top">
        <span class="tile-glyph" aria-hidden="true">${t.glyph}</span>
        <span class="tile-index">${String(i + 1).padStart(2, "0")}</span>
      </div>
      <div class="tile-title">${t.title}</div>
      <p class="tile-desc">${t.desc}</p>
      <div class="tile-foot">
        <span class="tile-tag">${t.tag}</span>
        <span class="tile-go" aria-hidden="true">Ouvrir →</span>
      </div>
    </a>`).join("");
}

function setupTheme() {
  const icon = $("themeIcon");
  const apply = (t) => {
    if (t === "light") { document.documentElement.setAttribute("data-theme", "light"); icon.textContent = "☀"; }
    else { document.documentElement.removeAttribute("data-theme"); icon.textContent = "☾"; }
  };
  apply(localStorage.getItem("hub-theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
  $("themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    localStorage.setItem("hub-theme", next);
    apply(next);
  });
}

renderTiles();
setupTheme();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
