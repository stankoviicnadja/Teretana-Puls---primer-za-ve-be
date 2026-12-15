const lista= document.querySelector("#lista-treninga")

function prikaziTreninge (niz)
{
    lista.innerHTML="";
    niz.forEach((t) => {
        lista.innerHTML+=`<article class="kartica">
          <span class="oznaka">${t.kategorija}</span>
          <h3>${t.naziv}</h3>
          <ul class="detalji">
            <li>${t.dan} ${t.vreme}</li>
            <li>Trener: ${t.trener}</li>
            <li>Trajanje: ${t.trajanje}</li>
          </ul>
          <div class="kartica-dno">
            <span class="cena">${t.cena}</span>
            <span class="mesta">${t.mesta}</span>
          </div>
          <a href="rezervacija.html" class="dugme">Rezerviši</a>
        </article>`
    });
}

prikaziTreninge(treninzi)