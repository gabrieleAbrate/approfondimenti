/* Filtri e ricerca dell'indice.
   Nessuna libreria, nessuna richiesta di rete: legge quello che è già scritto
   nell'HTML. Senza JavaScript la pagina resta un elenco completo e leggibile —
   è solo il filtro a mancare. */

(() => {
  const elenco = document.getElementById("elenco");
  if (!elenco) return;

  const lezioni = [...elenco.querySelectorAll("li.lezione")];
  const pillole = [...document.querySelectorAll(".pillola")];
  const ricerca = document.getElementById("ricerca");
  const conteggio = document.getElementById("conteggio");
  const nessunRisultato = document.querySelector(".vuoto--ricerca");

  /* Il testo su cui si cerca viene indicizzato una volta sola, all'avvio:
     titolo, sommario, tag e area, senza accenti e in minuscolo, così
     «però» si trova digitando «pero». */
  const indice = new Map(
    lezioni.map((li) => [
      li,
      normalizza([li.dataset.area, li.dataset.tag, li.textContent].join(" ")),
    ]),
  );

  function normalizza(s) {
    return s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  let area = "tutte";

  function applica() {
    /* Ogni parola digitata deve comparire da qualche parte: cercare
       "git rebase" trova la lezione anche se le due parole sono lontane. */
    const parole = normalizza(ricerca ? ricerca.value : "")
      .split(" ")
      .filter(Boolean);

    let visibili = 0;

    for (const li of lezioni) {
      const testo = indice.get(li);
      const passaArea = area === "tutte" || li.dataset.area === area;
      const passaTesto = parole.every((p) => testo.includes(p));
      const mostra = passaArea && passaTesto;

      li.hidden = !mostra;
      if (mostra) visibili++;
    }

    if (conteggio) {
      conteggio.textContent =
        visibili + (visibili === 1 ? " lezione" : " lezioni");
    }

    if (nessunRisultato) {
      /* Il messaggio compare solo se la collana non è vuota in partenza:
         a zero lezioni parla già l'altro messaggio. */
      if (visibili === 0 && lezioni.length > 0) {
        nessunRisultato.setAttribute("data-mostra", "");
      } else {
        nessunRisultato.removeAttribute("data-mostra");
      }
    }
  }

  for (const p of pillole) {
    p.addEventListener("click", () => {
      area = p.dataset.area;
      for (const q of pillole) {
        q.setAttribute("aria-pressed", String(q === p));
      }
      applica();
    });
  }

  if (ricerca) {
    ricerca.addEventListener("input", applica);
    /* Esc svuota il campo senza toccare il mouse. */
    ricerca.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ricerca.value = "";
        applica();
      }
    });
  }

  applica();
})();
