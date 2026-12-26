const input = document.getElementById("cautare");
const buton = document.getElementById("buton");
const mesaj = document.getElementById("mesaj");
const rezultate = document.getElementById("rezultate");

let ultimaCerere = 0;

// Pornește sau oprește starea de Loading
function seteazaLoading(seIncarca) {
  buton.disabled = seIncarca;
  buton.textContent = seIncarca ? "Se încarcă..." : "Caută";
  if (seIncarca) mesaj.textContent = "Se încarcă...";
}

async function cautaPersonaje() {
  const cerere = ++ultimaCerere; // ignorăm răspunsurile cererilor mai vechi
  const nume = input.value.trim();

  console.log("Pornire: caut personaje", nume || "(toate)");
  seteazaLoading(true);
  rezultate.replaceChildren();

  try {
    const url = "https://rickandmortyapi.com/api/character/?name=" + encodeURIComponent(nume);
    const raspuns = await fetch(url);

    // API-ul răspunde cu 404 când nu există niciun rezultat
    if (raspuns.status === 404) throw new Error("NEGASIT");
    if (!raspuns.ok) throw new Error("Eroare HTTP " + raspuns.status);

    const date = await raspuns.json();
    if (cerere !== ultimaCerere) return;

    date.results.forEach(afiseazaPersonaj);
    mesaj.textContent = `Afișate ${date.results.length} din ${date.info.count} personaje.`;
    console.log("Succes: am primit", date.results.length, "personaje");
  } catch (eroare) {
    if (cerere !== ultimaCerere) return;

    console.log("Eroare:", eroare.message);
    mesaj.textContent = eroare.message === "NEGASIT"
      ? "Nu am găsit niciun personaj. Încearcă alt nume."
      : "Nu s-au putut încărca datele. Verifică internetul și încearcă din nou.";
  } finally {
    if (cerere === ultimaCerere) seteazaLoading(false);
  }
}

function afiseazaPersonaj(p) {
  const card = document.createElement("article");

  const img = document.createElement("img");
  img.src = p.image;
  img.alt = p.name;

  const titlu = document.createElement("h2");
  titlu.textContent = p.name;

  const detalii = document.createElement("p");
  detalii.textContent = `${p.species}, status: ${p.status}`;

  card.append(img, titlu, detalii);
  rezultate.append(card);
}

buton.addEventListener("click", cautaPersonaje);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") cautaPersonaje();
});

cautaPersonaje(); // încarcă personaje la deschiderea paginii
