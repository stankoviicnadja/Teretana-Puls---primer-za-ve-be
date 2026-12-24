const lista= document.querySelector("#lista-treninga")
const brojac=document.querySelector("#brojac")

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
    brojac.textContent=`Prikazano ${niz.length} treninga od ${treninzi.length}`;
}
prikaziTreninge(treninzi)

const dugmad= document.querySelectorAll("#filter button")

//console.log(dugmad)

dugmad.forEach((dugme) => {
  dugme.addEventListener("click", ()=> { 
    //console.log("Kliknuto", dugme.textContent);
    dugmad.forEach((d)=> d.classList.remove("aktivan"));
    dugme.classList.add("aktivan");

    const kategorija = dugme.dataset.kategorija;
   // console.log(kategorija);
   if(kategorija==="sve")
    {prikaziTreninge(treninzi);}
   else
    { const izabrani= treninzi.filter
      ((t)=>t.kategorija === kategorija)
      prikaziTreninge(izabrani)
    }

  })
})