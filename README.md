# Aplicatie web - Rick and Morty API

Aplicatie web care cauta un personaj dupa nume (si optional dupa status) si afiseaza dinamic informatii preluate din Rick and Morty API.

## API ales

- Nume: Rick and Morty API
- Documentatie: https://rickandmortyapi.com/documentation
- Endpoint folosit: https://rickandmortyapi.com/api/character/

## Functionalitati

- Titlu, subtitlu si descriere populate din JSON
- Imaginea personajului, cu text alternativ (`alt`) si badge colorat de status
- Tabel cu ID, specie, gen, status, data crearii si sursa
- Cautare dupa nume (obligatoriu) si filtru de status
- Alegere aleatoare dintre personajele care se potrivesc cautarii
- Mesaj "Se incarca datele..." si controale dezactivate in timpul cererii
- Erori afisate in pagina (nume lipsa, niciun rezultat, fara internet)
- Mesaje `[API]` in consola browserului

## Tehnologii

HTML, CSS, JavaScript (`fetch`, `async/await`, `try/catch`)

## Pasi de utilizare

1. Cloneaza repository-ul: `git clone https://github.com/sopiiStefan/ina-tema2-api-Sopirtoc-Stefan.git`
2. Intra in folder si comuta pe ramura `Exersare`: `git checkout Exersare`
3. Deschide `index.html` in browser (este nevoie de internet).
4. Scrie un nume (ex. `Rick`) si apasa **Genereaza / Actualizeaza**.
5. Pentru log-uri, apasa `F12` si deschide tabul **Console**.

## Autor si API integrat

- Nume: Sopirtoc Stefan
- Grupa: 3112B
- API: https://rickandmortyapi.com
