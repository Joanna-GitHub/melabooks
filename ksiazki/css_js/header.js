(function () {
  const LATA = [2024, 2025];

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

    // "Strona główna" — aktywna, gdy nie jesteśmy na stronie rocznej (np. index.html)
    const homeCls = aktywny === null ? ' class="active"' : '';

    el.innerHTML = `
      <div class="naglowek-logo">
        <img src="ksiazki/img/reading.jpg" alt="Logo">
      </div>
      <nav>
        <a href="index.html"${homeCls}>Strona główna</a>
        <span class="naglowek-etykieta">Wybierz rok:</span>
        ${linki}
      </nav>
    `;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", zbudujHeader);
  } else {
    zbudujHeader();
  }
})();
