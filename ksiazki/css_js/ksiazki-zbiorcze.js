// "Dec 29, 2025" -> timestamp (ms) lub 0
function parseDate(s) {
  if (!s) return 0;
  const t = Date.parse(s);
  return isNaN(t) ? 0 : t;
}

function formatDate(s) {
  if (!s) return "";
  const t = Date.parse(s);
  if (isNaN(t)) return s;
  const d = new Date(t);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}.${mm}.${d.getFullYear()}`;
}

function gwiazdki(rating) {
  const r = Number(rating) || 0;
  return "★".repeat(r) + '<span class="pusta">' + "★".repeat(5 - r) + "</span>";
}

// === KONFIGURACJA ===
const LATA = [2023, 2024, 2025];     // lata — dodawaj kolejne, jeśli tworzysz nowe pliki
const ILE_Z_ROKU = 5;          // ile książek losować z każdego roku

// === STAN ===
let wszystkie = [];            // aktualna próbka (po losowaniu)
let pelnaLista = [];           // pełna lista (do ponownego losowania)
let aktualnyFiltr = "all";
let aktualnyTag = null;

function zbierzTagi() {
  const set = new Set();
  wszystkie.forEach(k => {
    if (Array.isArray(k.shelves)) {
      k.shelves.forEach(t => { if (t) set.add(t); });
    }
  });
  return [...set].sort((a, b) => a.localeCompare(b, "pl"));
}

// Fisher-Yates — tasuje kopię tablicy
function tasuj(arr) {
  const kopia = arr.slice();
  for (let i = kopia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopia[i], kopia[j]] = [kopia[j], kopia[i]];
  }
  return kopia;
}

// Zwraca nową tablicę: po ILE_Z_ROKU losowych książek z każdego roku
function losujPoLatach(lista) {
  const poRoku = {};
  lista.forEach(k => {
    const r = k._rok;
    if (!poRoku[r]) poRoku[r] = [];
    poRoku[r].push(k);
  });

  const wynik = [];
  Object.keys(poRoku).forEach(rok => {
    wynik.push(...tasuj(poRoku[rok]).slice(0, ILE_Z_ROKU));
  });
  return wynik;
}

// Sortowanie: rating malejąco, potem dateRead malejąco, potem rok
function posortuj(lista) {
  return lista.sort((a, b) => {
    const ra = a.rating ?? -1;
    const rb = b.rating ?? -1;
    if (rb !== ra) return rb - ra;
    const da = parseDate(a.dateRead);
    const db = parseDate(b.dateRead);
    if (db !== da) return db - da;
    return (b._rok || 0) - (a._rok || 0);
  });
}

function renderuj() {
  const kontener = document.getElementById('kontener-okladek');
  kontener.innerHTML = '';
  let lista = wszystkie;

  if (aktualnyFiltr !== "all") {
    lista = lista.filter(k => Number(k.rating) === Number(aktualnyFiltr));
  }
  if (aktualnyTag) {
    lista = lista.filter(k => Array.isArray(k.shelves) && k.shelves.includes(aktualnyTag));
  }

  lista.forEach(k => {
    if (!k.cover && !k.src) return;

    const a = document.createElement('a');
    a.href = "#";
    a.title = `${k.title || ''} — ${k.author || ''}${k.rating ? ` (${k.rating}★)` : ''}`;
    if (k.rating != null) a.dataset.rating = String(k.rating);

    const img = document.createElement('img');
    img.src = k.cover || k.src;
    img.alt = `${k.title || ''} by ${k.author || ''}`;
    img.loading = 'lazy';

    if (k._rok) {
      const r = document.createElement('span');
      r.className = 'rok-etykieta';
      r.textContent = k._rok;
      a.appendChild(r);
    }

    a.appendChild(img);
    a.addEventListener('click', (e) => {
      e.preventDefault();
      otworzModal(k);
    });
    kontener.appendChild(a);
  });

  const info = document.getElementById('info-filtr');
  if (info) {
    const czesci = [];
    if (aktualnyFiltr !== "all") czesci.push(`${aktualnyFiltr}★`);
    if (aktualnyTag) czesci.push(`tag: ${aktualnyTag}`);
    info.textContent = czesci.length
      ? `Filtr: ${czesci.join(" + ")} — ${lista.length} książek`
      : `Wylosowane książki — ${lista.length} (${ILE_Z_ROKU} z każdego roku)`;
  }
}

function zbudujFiltry() {
  const pasek = document.getElementById('filtry');
  const opcje = [
    { label: "Wszystkie", wartosc: "all" },
    { label: "5★", wartosc: "5" },
    { label: "4★", wartosc: "4" },
    { label: "3★", wartosc: "3" },
    { label: "2★", wartosc: "2" },
    { label: "1★", wartosc: "1" },
  ];
  pasek.innerHTML = '';
  opcje.forEach(o => {
    const b = document.createElement('button');
    b.textContent = o.label;
    b.dataset.wartosc = o.wartosc;
    if (o.wartosc === aktualnyFiltr) b.classList.add('active');
    b.addEventListener('click', () => {
      aktualnyFiltr = o.wartosc;
      [...pasek.children].forEach(c => c.classList.remove('active'));
      b.classList.add('active');
      renderuj();
    });
    pasek.appendChild(b);
  });
}

function zbudujFiltryTagow() {
  const pasek = document.getElementById('filtry-tagow');
  if (!pasek) return;
  const tagi = zbierzTagi();
  pasek.innerHTML = '';

  const bAll = document.createElement('button');
  bAll.textContent = "Wszystkie tagi";
  bAll.dataset.tag = "";
  if (aktualnyTag === null) bAll.classList.add('active');
  bAll.addEventListener('click', () => {
    aktualnyTag = null;
    [...pasek.children].forEach(c => c.classList.remove('active'));
    bAll.classList.add('active');
    renderuj();
  });
  pasek.appendChild(bAll);

  tagi.forEach(tag => {
    const b = document.createElement('button');
    b.textContent = tag;
    b.dataset.tag = tag;
    if (aktualnyTag === tag) b.classList.add('active');
    b.addEventListener('click', () => {
      aktualnyTag = tag;
      [...pasek.children].forEach(c => c.classList.remove('active'));
      b.classList.add('active');
      renderuj();
    });
    pasek.appendChild(b);
  });
}

function otworzModal(k) {
  const tresc = document.getElementById('modalTresc');
  const rating = Number(k.rating) || 0;

  const polaDane = [];
  if (k._rok) polaDane.push(`<strong>Rok:</strong> ${k._rok}`);
  if (k.dateRead) polaDane.push(`<strong>Przeczytałam:</strong> ${formatDate(k.dateRead)}`);
  if (k.numPages) polaDane.push(`<strong>Liczba stron:</strong> ${k.numPages}`);
  if (k.datePub) polaDane.push(`<strong>Wydano:</strong> ${k.datePub}`);
  if (k.avgRating) polaDane.push(`<strong>Średnia ocena na Goodreads:</strong> ${k.avgRating} (${k.numRatings || 0} ocen)`);

  const polki = (k.shelves && k.shelves.length)
    ? `<div style="margin-top:8px;"><strong>Moje tagi:</strong><div class="modal-półki">${k.shelves.map(s =>
        `<span class="tag-klik" data-tag="${s}" title="Pokaż książki z tym tagiem">${s}</span>`
      ).join('')}</div></div>`
    : '';

  const recenzja = k.reviewHtml
    ? `<div class="modal-recenzja"><h3>Moja recenzja</h3>${k.reviewHtml}</div>`
    : '';

  const link = k.url
    ? `<a class="modal-link" href="${k.url}" target="_blank" rel="noopener noreferrer">Zobacz książkę na Goodreads →</a>`
    : '';

  tresc.innerHTML = `
    <div class="modal-naglowek">
      <div class="modal-okladka">
        <img src="${k.cover || k.src}" alt="${k.title || ''}">
      </div>
      <div class="modal-meta">
        <h2>${k.title || ''}</h2>
        <p class="autor">${k.author || ''}</p>
        <div class="ocena" title="${rating} z 5">${gwiazdki(rating)}</div>
      </div>
    </div>
    <div class="modal-dane">
      ${polaDane.join('<br>')}
      ${polki}
    </div>
    ${recenzja}
    ${link}
  `;

  tresc.querySelectorAll('.tag-klik').forEach(el => {
    el.addEventListener('click', () => {
      aktualnyTag = el.dataset.tag;
      zamknijModal();
      const pasek = document.getElementById('filtry-tagow');
      if (pasek) {
        [...pasek.children].forEach(c => {
          c.classList.toggle('active', c.dataset.tag === aktualnyTag);
        });
      }
      renderuj();
    });
  });

  document.getElementById('modalTlo').classList.add('otwarty');
}

function zamknijModal() {
  document.getElementById('modalTlo').classList.remove('otwarty');
}

document.getElementById('modalZamknij').addEventListener('click', zamknijModal);
document.getElementById('modalTlo').addEventListener('click', (e) => {
  if (e.target.id === 'modalTlo') zamknijModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') zamknijModal();
});

// Ponowne losowanie z pełnej listy
function losujPonownie() {
  if (!pelnaLista.length) return;
  wszystkie = posortuj(losujPoLatach(pelnaLista));
  renderuj();
}

async function wczytajWszystkie() {
  const kontener = document.getElementById('kontener-okladek');
  try {
    const wyniki = await Promise.all(
      LATA.map(async (rok) => {
        const res = await fetch(`ksiazki-${rok}.json`);
        if (!res.ok) {
          console.warn(`Nie udało się wczytać ksiazki-${rok}.json`);
          return [];
        }
        const dane = await res.json();
        return dane.map(k => ({ ...k, _rok: rok }));
      })
    );
    pelnaLista = wyniki.flat();
    wszystkie = posortuj(losujPoLatach(pelnaLista));

    zbudujFiltry();
    zbudujFiltryTagow();
    renderuj();

    // przycisk "Losuj ponownie"
    const btn = document.getElementById('losuj');
    if (btn) btn.addEventListener('click', losujPonownie);
  } catch (e) {
    kontener.innerHTML = `<p>Błąd: ${e.message}</p>`;
  }
}

document.addEventListener('DOMContentLoaded', wczytajWszystkie);
