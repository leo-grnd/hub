// tools.js — LA LISTE DES OUTILS DU HUB. Seul point d'édition.
// Pour ajouter un site : copiez un objet, changez les champs. L'ordre du tableau
// = l'ordre d'affichage, et le numéro (01, 02, …) est calculé automatiquement.
//
// Champs :
//   key   : identifiant court (sert d'attribut data-key)
//   href  : URL absolue du site
//   title : titre HTML (la lettre d'accent est enveloppée dans <span>…</span>)
//   desc  : une phrase de description
//   tag   : catégorie (chip)
//   band  : couleur d'identité de la bande haute (couleur unie OU dégradé CSS)
//   glyph : markup SVG de l'icône (réutilise le favicon du site)

export const TOOLS = [
  {
    key: "octane",
    href: "https://leo-grnd.github.io/Octane/",
    title: 'O<span>CTANE</span>',
    desc: "Le carburant le moins cher autour de vous, en temps réel.",
    tag: "Carburant",
    band: "#ff6b00",
    glyph: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="12" fill="#0d0d0d"/>
      <circle cx="32" cy="32" r="18" fill="none" stroke="#ff6b00" stroke-width="7"/>
      <circle cx="49" cy="18" r="4" fill="#ffb800"/>
    </svg>`,
  },
  {
    key: "pantone",
    href: "https://leo-grnd.github.io/Pantone-colors/",
    title: 'P<span>ANTONE</span>',
    desc: "La correspondance Pantone d'une couleur, à partir d'une photo.",
    tag: "Couleur",
    band: "linear-gradient(90deg, #ef4444, #f7d100 25%, #4ade80 50%, #3b82f6 75%, #a855f7)",
    glyph: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="12" fill="#0d0d0d"/>
      <rect x="13" y="13" width="17" height="17" rx="3" fill="#ef4444"/>
      <rect x="34" y="13" width="17" height="17" rx="3" fill="#f7d100"/>
      <rect x="13" y="34" width="17" height="17" rx="3" fill="#3b82f6"/>
      <rect x="34" y="34" width="17" height="17" rx="3" fill="#4ade80"/>
    </svg>`,
  },
  {
    key: "tempo",
    href: "https://leo-grnd.github.io/EDF-tempo/",
    title: 'TEMP<span>O</span>',
    desc: "La couleur EDF Tempo du jour et le prix du kWh en direct.",
    tag: "Énergie",
    band: "linear-gradient(90deg, #3b82f6 33.33%, #d9d3c4 33.33% 66.66%, #ef4444 66.66%)",
    glyph: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="12" fill="#0d0d0d"/>
      <rect x="14" y="16" width="10" height="32" rx="3" fill="#3b82f6"/>
      <rect x="27" y="16" width="10" height="32" rx="3" fill="#d9d3c4"/>
      <rect x="40" y="16" width="10" height="32" rx="3" fill="#ef4444"/>
    </svg>`,
  },
  {
    key: "atmo",
    href: "https://leo-grnd.github.io/Atmo/",
    title: 'ATM<span>O</span>',
    desc: "Qualité de l'air, indice UV et pollens près de chez vous.",
    tag: "Air",
    band: "linear-gradient(90deg, #50f0e6, #84ce4f, #f7d100, #ff5050, #7d2181)",
    glyph: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="12" fill="#0d0d0d"/>
      <g fill="none" stroke="#ff6b00" stroke-width="5" stroke-linecap="round">
        <path d="M14 23 H38 a7 7 0 1 0 -7 -7"/>
        <path d="M14 33 H46 a6 6 0 1 1 -6 6"/>
        <path d="M14 43 H30 a5 5 0 1 1 -5 5"/>
      </g>
    </svg>`,
  },
  {
    key: "zephyr",
    href: "https://leo-grnd.github.io/Zephyr/",
    title: 'ZÉPHY<span>R</span>',
    desc: "Météo ultra-précise : radar animé, prévision 14 jours, modèles et vigilance.",
    tag: "Météo",
    band: "linear-gradient(90deg, #3b82f6, #50f0e6, #f7d100, #ff6b00)",
    glyph: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="12" fill="#0d0d0d"/>
      <circle cx="26" cy="24" r="10" fill="#ff6b00"/>
      <g fill="#f5f1e8">
        <circle cx="28" cy="42" r="9"/>
        <circle cx="40" cy="41" r="12"/>
        <circle cx="49" cy="44" r="7"/>
        <rect x="24" y="44" width="28" height="10" rx="5"/>
      </g>
    </svg>`,
  },
];
