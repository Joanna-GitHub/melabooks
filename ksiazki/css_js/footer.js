(function () {
  function zbudujStopke() {
    const el = document.getElementById("stopka");
    if (!el) return;

    const rok = new Date().getFullYear();

    el.innerHTML = `
      <div class="stopka-lewa">
        <a href="https://www.goodreads.com/user/show/41757430-mela" target="_blank" rel="noopener noreferrer">
          Mój profil na Goodreads
        </a>
      </div>
      <div class="stopka-prawa">
        © ${rok} Mela. Wszelkie prawa zastrzeżone.
      </div>
    `;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", zbudujStopke);
  } else {
    zbudujStopke();
  }
})();
