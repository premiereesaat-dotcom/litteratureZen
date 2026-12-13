/* Dessins au trait, écrits à la main en SVG (aucune image générée).
   Chaque dessin tient dans une grille 64 x 64. Le trait prend la couleur du texte.
   Classe "f" : forme remplie de la couleur du fond ; classe "s" : surligneur jaune ; classe "r" : rouge. */
window.DESSINS = {
  loupe: '<circle cx="26" cy="26" r="16"/><path d="M38 38l18 18"/><path d="M18 22c2-4 6-6 10-6"/>',
  phrase: '<path d="M6 22h14M24 22h8M36 22h22"/><path d="M6 40h20M30 40h28"/><path d="M6 26c0 4 14 4 14 0M36 26c0 4 22 4 22 0"/><path d="M13 30v4M47 30v4"/>',
  livre: '<path d="M32 16c-6-4-16-5-24-4v36c8-1 18 0 24 4 6-4 16-5 24-4V12c-8-1-18 0-24 4z"/><path d="M32 16v36"/><path d="M14 22h12M14 28h12M14 34h8M38 22h12M38 28h12"/>',
  rideau: '<path d="M6 8h52"/><path d="M8 8c0 20 4 34 14 44M56 8c0 20-4 34-14 44"/><path d="M8 52h48"/><path d="M14 8c0 14 2 26 8 36M50 8c0 14-2 26-8 36"/><circle cx="32" cy="38" r="4"/><path d="M32 42v8M28 46h8"/>',
  plume: '<path d="M50 6C30 10 18 26 14 50"/><path d="M50 6c2 14-8 28-24 32"/><path d="M50 6C40 8 26 16 20 34"/><path d="M14 50l-4 8"/>',
  balance: '<path d="M32 8v46M18 56h28"/><path d="M12 16h40"/><path d="M12 16l-7 16h14zM52 16l-7 16h14z"/><path d="M5 32c0 5 14 5 14 0M45 32c0 5 14 5 14 0"/><circle cx="32" cy="10" r="2"/>',
  micro: '<rect x="24" y="6" width="16" height="28" rx="8"/><path d="M16 28c0 10 7 16 16 16s16-6 16-16"/><path d="M32 44v12M22 56h20"/><path d="M24 16h6M24 22h6"/>',
  dialogue: '<path d="M6 12h30a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H20l-8 7v-7H6"/><path d="M6 12a4 4 0 0 0-4 4v12a4 4 0 0 0 4 4"/><path d="M44 26h12a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-2v7l-7-7H32a4 4 0 0 1-4-4v-6"/><path d="M11 20h22M11 25h14"/>',
  surligneur: '<path d="M30 40L50 8l8 5-20 32z"/><path d="M30 40l-2 10 10-5"/><path d="M28 50l-4 6"/><path class="s" d="M4 58h44"/>',
  ciseaux: '<circle cx="13" cy="20" r="7"/><circle cx="13" cy="44" r="7"/><path d="M19 24l38 14M19 40l38-14"/><path d="M40 52h4M48 52h4M56 52h4M32 52h4" />',
  echelle: '<path d="M20 6v52M44 6v52"/><path d="M20 14h24M20 26h24M20 38h24M20 50h24"/><path d="M50 20l6-6 6 6M56 14v14"/>',
  calendrier: '<rect x="8" y="12" width="48" height="44" rx="3"/><path d="M8 24h48M20 6v12M44 6v12"/><path d="M18 34h6M30 34h6M42 34h6M18 44h6M30 44h6"/><circle class="r" cx="45" cy="45" r="5"/>',
  test: '<rect x="12" y="6" width="40" height="52" rx="3"/><path d="M20 20l4 4 8-8M20 36l4 4 8-8M38 20h8M38 36h8M20 50h26"/>',
  respire: '<circle cx="32" cy="32" r="8"/><circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="24" stroke-dasharray="3 5"/>',
  telephone: '<rect x="18" y="4" width="28" height="56" rx="5"/><path d="M28 10h8"/><rect x="24" y="18" width="7" height="7" rx="2"/><rect x="33" y="18" width="7" height="7" rx="2"/><rect x="24" y="28" width="7" height="7" rx="2"/><circle cx="32" cy="52" r="2"/>',
  oeuvres: '<path d="M10 56V14h10v42M22 56V8h10v48M34 56V18h8v38"/><path d="M44 20l8-2 8 38-8 2z"/><path d="M6 56h52"/>'
};

/* Grand dessin de l'accueil : une copie, une plume qui écrit, une ligne surlignée. */
window.DESSIN_ACCUEIL = `<svg viewBox="0 0 420 280" class="dessin-accueil" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
  <path class="f" d="M60 40h250l40 40v180H60z"/>
  <path d="M310 40v40h40"/>
  <path class="s" d="M88 120h160" stroke-width="16"/>
  <path d="M88 84h120M88 102h200M88 120h150M88 138h210M88 156h180M88 192h90M88 210h190M88 228h140"/>
  <path class="r" d="M300 108c14-6 26 2 24 14s-18 14-26 6"/>
  <path class="r" d="M70 150l8 8 14-16"/>
  <g transform="rotate(35 300 190)">
    <path class="f" d="M290 70h22v130l-11 22-11-22z"/>
    <path d="M290 186h22M301 200v12"/>
    <path d="M290 70h22v-14a11 11 0 0 0-22 0z"/>
  </g>
  <path d="M232 246c10-6 20 4 30-2s16-8 26 0"/>
  <path d="M30 40v220M380 120l20-10M384 146h22M380 172l20 10" stroke-width="2.5"/>
</svg>`;
