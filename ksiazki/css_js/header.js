(function () {
  const LATA = [2023, 2024, 2025];

  function aktywnyRok() {
    const m = location.pathname.match(/ksiazki-(\d{4})\.html/);
    return m ? parseInt(m[1], 10) : null;
  }

  // Czy jesteśmy na stronie tematycznej? Zwraca nazwę pliku (np. "wyroznione-wzruszajace.html") albo null
  function aktywnaStronaTematyczna() {
    const m = location.pathname.match(/(wyroznione-[a-z-]+\.html)/);
    return m ? m[1] : null;
  }

  function zbudujHeader() {
    const el = document.getElementById("naglowek");
    if (!el) return;

    const aktywny = aktywnyRok();
    const temat = aktywnaStronaTematyczna();

    const linkiLat = LATA.map(rok => {
      const cls = rok === aktywny ? ' class="active"' : '';
      return `<a href="ksiazki-${rok}.html"${cls}>${rok}</a>`;
    }).join("");

    // "Strona główna" — aktywna, gdy nie jesteśmy na stronie rocznej ani tematycznej
    const homeCls = (aktywny === null && temat === null) ? ' class="active"' : '';

    // Etykieta w <summary> dla lat — pokazuje aktywny rok albo "Wybierz rok"
    const etykietaRok = aktywny ? `Rok: ${aktywny}` : "Wybierz rok";

    // Strony tematyczne (Wyróżnione)
    const TEMATY = [
      { href: "wyroznione-wzruszajace.html", label: "wzruszające" },
      { href: "wyroznione-przezabawne.html", label: "przezabawne" },
      { href: "wyroznione-imponujace.html", label: "imponujące" },
    ];
    const linkiTematow = TEMATY.map(t => {
      const cls = t.href === temat ? ' class="active"' : '';
      return `<a href="${t.href}"${cls}>${t.label}</a>`;
    }).join("");

    // Etykieta w <summary> dla "Wyróżnione" — pokazuje wybrany temat albo "Wyróżnione"
    const wybranyTemat = TEMATY.find(t => t.href === temat);
    const etykietaTemat = wybranyTemat ? `Wyróżnione: ${wybranyTemat.label}` : "Wyróżnione";

    el.innerHTML = `
      <div class="naglowek-logo">
        <img src="img/reading.jpg" alt="Logo">
      </div>
      <nav>
        <a href="index.html"${homeCls}>Strona główna</a>

        <details class="naglowek-lata">
          <summary>${etykietaTemat} ▾</summary>
          <div class="naglowek-lata-lista">
            ${linkiTematow}
          </div>
        </details>

        <details class="naglowek-lata">
          <summary>${etykietaRok} ▾</summary>
          <div class="naglowek-lata-lista">
            ${linkiLat}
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
