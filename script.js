const API = "https://rickandmortyapi.com/api/character/";
const statusuri = { Alive: "În viață", Dead: "Mort", unknown: "Necunoscut" };
const $ = (id) => document.getElementById(id);

// Face cererea, verifică response.ok și întoarce datele JSON
async function cere(url) {
  console.log("[API] Pornire cerere către:", url);
  const response = await fetch(url);
  if (!response.ok) {
    if (response.status === 404) throw new Error("Niciun personaj nu corespunde căutării.");
    throw new Error("Eroare HTTP " + response.status);
  }
  const data = await response.json();
  console.log("[API] Date primite cu succes:", data);
  return data;
}

function aleator(numar) {
  return Math.floor(Math.random() * numar);
}

function seteazaIncarcare(activa) {
  $("incarcare").hidden = !activa;
  $("buton").disabled = activa;
  $("status").disabled = activa;
  $("cautare").disabled = activa;
}

function adaugaRand(eticheta, valoare) {
  const rand = $("metadate").insertRow();
  const th = document.createElement("th");
  th.textContent = eticheta;
  rand.append(th);
  rand.insertCell().append(valoare);
}

function afiseaza(p) {
  const status = statusuri[p.status] ?? p.status;

  $("titlu").textContent = p.name;
  $("subtitlu").textContent = `${p.species}, văzut ultima dată în: ${p.location.name}`;
  $("imagine").src = p.image;
  $("imagine").alt = `Portretul personajului ${p.name}`;
  $("nume").textContent = p.name;
  $("badge").textContent = status;
  $("badge").className = "badge " + p.status.toLowerCase();
  $("descriere").textContent =
    `${p.name} provine din „${p.origin.name}” și apare în ${p.episode.length} episod(e).`;

  const sursa = document.createElement("a");
  sursa.href = p.url;
  sursa.textContent = p.url;

  $("metadate").replaceChildren();
  adaugaRand("ID", p.id);
  adaugaRand("Specie", p.species);
  adaugaRand("Gen", p.gender);
  adaugaRand("Status", status);
  adaugaRand("Data creării", new Date(p.created).toLocaleDateString("ro-RO"));
  adaugaRand("Sursă", sursa);

  $("card").hidden = false;
}

async function genereaza() {
  const filtre = new URLSearchParams({
    name: $("cautare").value.trim(),
    status: $("status").value,
  });

  $("eroare").hidden = true;
  $("cautare").classList.remove("invalid");

  // Fără nume nu trimitem nicio cerere
  if (!$("cautare").value.trim()) {
    const mesaj = "Introdu numele unui personaj.";
    console.error("[API] Eroare la preluare:", new Error(mesaj));
    $("cautare").classList.add("invalid");
    $("cautare").focus();
    $("card").hidden = true;
    $("titlu").textContent = "Lipsește numele";
    $("subtitlu").textContent = "Scrie un nume și încearcă din nou.";
    $("eroare").textContent = mesaj;
    $("eroare").hidden = false;
    return;
  }

  seteazaIncarcare(true);

  try {
    // 1. Prima cerere spune câte pagini de rezultate există
    const prima = await cere(`${API}?${filtre}`);
    // 2. Alegem o pagină aleatoare, apoi un personaj din ea
    filtre.set("page", aleator(prima.info.pages) + 1);
    const pagina = await cere(`${API}?${filtre}`);
    afiseaza(pagina.results[aleator(pagina.results.length)]);
  } catch (error) {
    console.error("[API] Eroare la preluare:", error);
    $("card").hidden = true;
    $("titlu").textContent = "Portalul nu s-a deschis";
    $("subtitlu").textContent = "Încearcă din nou.";
    // TypeError înseamnă că cererea nu a ajuns la server (ex. Offline)
    $("eroare").textContent = error instanceof TypeError
      ? "Nu mă pot conecta la server. Verifică internetul. (" + error.message + ")"
      : error.message;
    $("eroare").hidden = false;
  } finally {
    seteazaIncarcare(false);
  }
}

$("formular").addEventListener("submit", (event) => {
  event.preventDefault(); // pagina nu se reîncarcă
  genereaza();
});
$("status").addEventListener("change", genereaza);
