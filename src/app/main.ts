// Coquille de navigation : 6 rubriques. Les écrans réels arrivent en Phase 2+.
const TABS = ["Accueil", "Nutrition", "Entraînement", "Activité", "Progression", "Profil"] as const;

const root = document.getElementById("app")!;
root.innerHTML = `
  <main id="view" style="padding:16px;font-family:system-ui"></main>
  <nav style="position:fixed;bottom:0;left:0;right:0;display:flex;justify-content:space-around;padding:8px 0 calc(8px + env(safe-area-inset-bottom));border-top:1px solid #8884">
    ${TABS.map((t) => `<button data-tab="${t}" style="background:none;border:0;font-size:11px;color:inherit">${t}</button>`).join("")}
  </nav>`;

function show(tab: string) {
  document.getElementById("view")!.innerHTML = `<h1>${tab}</h1><p>Module à venir (phase suivante).</p>`;
}
root.querySelectorAll<HTMLButtonElement>("button[data-tab]").forEach((b) =>
  b.addEventListener("click", () => show(b.dataset.tab!))
);
show("Accueil");
