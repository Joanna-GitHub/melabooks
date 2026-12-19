// Lista lat — dodawaj kolejne, jeśli tworzysz nowe strony
(function() {
  const LATA = [2024, 2025];

// Który rok jest aktywny? Bierzemy z nazwy pliku (np. "ksiazki-2025.html" → 2025)
function aktywnyRok() {
  const m = location.pathname.match(/ksiazki-(\d{4})\.html/);
  return m ? parseInt(m[1], 10) : null;
}

function zbudujHeader() {
  const el = document.getElementById("naglowek");
  if (!el) return;

  const aktywny = aktywnyRok();
  const linki = LATA.map(rok => {
    const cls = rok === aktywny ? ' class="active"' : '';
    return `<a href="ksiazki-${rok}.html"${cls}>${rok}</a>`;
  }).join("");

  // "Wszystkie" — link do index.html (strona zbiorcza)
  const wszystkieCls = aktywny === null ? ' class="active"' : '';

  el.innerHTML = `
    <nav>
      <p>Wybierz rok:</p>
      <a href="index.html"${wszystkieCls}>Wszystkie</a>
      ${linki}
    </nav>
  `;
}
  })();

document.addEventListener("DOMContentLoaded", zbudujHeader);

  
