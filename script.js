const API = "https://rickandmortyapi.com/api/character";
const buton = document.getElementById("buton");
const imagine = document.getElementById("imagine");
const nume = document.getElementById("nume");
const detalii = document.getElementById("detalii");
const statusuri = { Alive: "În viață", Dead: "Mort", unknown: "Necunoscut" };
let total = 0; // numărul de personaje, cerut o singură dată

async function cere(url) {
  console.log("Trimit cererea:", url);
  const raspuns = await fetch(url);
  console.log("Răspuns primit:", raspuns.status, "ok:", raspuns.ok);
  // fetch nu aruncă eroare la 404 sau 500, de aceea verificăm response.ok
  if (!raspuns.ok) throw new Error("Eroare HTTP " + raspuns.status);
  const date = await raspuns.json();
  console.log("Date JSON:", date);
  return date;
}

async function afiseazaPersonaj() {
  console.log("Buton apăsat");
  buton.disabled = true;
  buton.textContent = "Se încarcă...";
  try {
    if (!total) total = (await cere(API)).info.count;
    const id = Math.floor(Math.random() * total) + 1;
    console.log("ID ales:", id, "din", total);
    const p = await cere(`${API}/${id}`);

    imagine.src = p.image;
    imagine.alt = p.name;
    imagine.hidden = false;
    nume.textContent = p.name;
    detalii.innerText =
      `Status: ${statusuri[p.status] ?? p.status}\n` +
      `Specie: ${p.species}\n` +
      `Locație: ${p.location.name}`;
    console.log("Personaj afișat:", p.name);
  } catch (eroare) {
    console.error(eroare);
    imagine.hidden = true;
    nume.textContent = "Portalul nu s-a deschis";
    detalii.textContent = "Verifică conexiunea la internet și încearcă din nou.";
  } finally {
    console.log("Cerere încheiată");
    buton.disabled = false;
    buton.textContent = "Arată alt personaj";
  }
}

buton.addEventListener("click", afiseazaPersonaj);
