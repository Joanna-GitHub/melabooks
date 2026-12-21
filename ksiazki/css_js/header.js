(function () {
  const LATA = [2023, 2024, 2025];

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

    const homeCls = aktywny === null ? ' class="active"' : '';

    // Etykieta w <summary> — pokazuje aktywny rok albo "Wybierz rok"
    const etykieta = aktywny ? `Zmień rok: ${aktywny}` : "Wybierz rok";

    el.innerHTML = `
      <div class="naglowek-logo">
        <img src="img/reading.jpg" alt="Logo">
      </div>
      <nav>
        <a href="index.html"${homeCls}>Strona główna</a>
        <details class="naglowek-lata">
          <summary>${etykieta} ▾</summary>
          <div class="naglowek-lata-lista">
            ${linki}
          </div>
        </details>
      </nav>
    `;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", zbudujHeader);
  } else {
    zbudujHeader();
  }
})();
