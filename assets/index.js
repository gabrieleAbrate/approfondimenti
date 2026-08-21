/* Filtri, ricerca e segno di lettura dell'indice.
   Nessuna libreria, nessuna richiesta di rete: legge quello che è già scritto
   nell'HTML. Senza JavaScript la pagina resta un elenco completo e leggibile —
   sono solo il filtro e il segno a mancare. */

(() => {
  const elenco = document.getElementById("elenco");
  if (!elenco) return;

  const lezioni = [...elenco.querySelectorAll("li.lezione")];
  const pillole = [...document.querySelectorAll(".pillole--area .pillola")];
  const pilloleStato = [
    ...document.querySelectorAll(".pillole--stato .pillola"),
  ];
  const ricerca = document.getElementById("ricerca");
  const conteggio = document.getElementById("conteggio");
  const nessunRisultato = document.querySelector(".vuoto--ricerca");
  const azzera = document.querySelector(".azzera");
  const gruppi = document.querySelector(".gruppi");
  const riassunto = document.querySelector(".riassunto");

  /* L'etichetta di ogni pillola, presa adesso: fra poco quelle di stato si
     ritrovano un conteggio attaccato accanto, e `textContent` direbbe
     «da leggere9». Serve al riassunto del pannello chiuso. */
  const etichette = new Map(
    [...pillole, ...pilloleStato].map((p) => [p, p.textContent.trim()]),
  );

  /* Il testo su cui si cerca viene indicizzato una volta sola, all'avvio:
     titolo, sommario, tag e area, senza accenti e in minuscolo, così
     «però» si trova digitando «pero». */
  const indice = new Map(
    lezioni.map((li) => [
      li,
      normalizza([li.dataset.area, li.dataset.tag, li.textContent].join(" ")),
    ]),
  );

  /* Il numero progressivo è già stampato nella riga: è la chiave con cui la
     lezione si riconosce nel magazzino del segno, la stessa che la sua pagina
     legge dal proprio blocco "meta". Lo zero davanti («04») non conta: a
     normalizzare ci pensa segno.js. */
  const numeri = new Map(
    lezioni.map((li) => [li, li.querySelector(".numero")?.textContent ?? ""]),
  );

  function normalizza(s) {
    return s
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Mn}/gu, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  const premuta = (bottoni) =>
    bottoni.find((p) => p.getAttribute("aria-pressed") === "true");

  let area = "tutte";
  let stato = "tutte";
  let pillolaArea = premuta(pillole);
  let pillolaStato = premuta(pilloleStato);

  /* --- Il segno ----------------------------------------------------------- */

  const ETICHETTE = {
    "": "Non letta. Tocca per segnarla come letta.",
    letta: "Letta. Tocca per segnarla da rileggere.",
    rileggere: "Da rileggere. Tocca per togliere il segno.",
  };

  /* Un solo bersaglio, tre stati in ciclo: il pollice non deve scegliere fra
     due bottoni vicini su uno schermo stretto. */
  const CICLO = { "": "letta", letta: "rileggere", rileggere: "" };

  const spunte = new Map();
  const contatori = new Map();

  if (!window.Segno) {
    /* Senza magazzino non c'è niente da segnare né da filtrare: meglio
       togliere le pillole che lasciarle rispondere «nessuna lezione». */
    document.querySelector(".pillole--stato")?.remove();
  } else {
    for (const li of lezioni) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "spunta";
      /* Fratello di <a class="riga">, mai dentro: un bottone in un link è
         HTML non valido, e il click finirebbe comunque nella lezione. */
      b.addEventListener("click", () => {
        const n = numeri.get(li);
        window.Segno.imposta(n, CICLO[window.Segno.stato(n)]);
        disegnaSegno();
        applica();
      });
      li.append(b);
      spunte.set(li, b);
    }

    /* Il numero accanto all'etichetta lo aggiunge il JavaScript: senza di lui
       la pillola resta la parola sola che sta scritta nell'HTML. */
    for (const p of pilloleStato) {
      const n = document.createElement("span");
      n.className = "pillola-n";
      p.append(n);
      contatori.set(p, n);
    }
  }

  function disegnaSegno() {
    if (!window.Segno) return;
    for (const li of lezioni) {
      const s = window.Segno.stato(numeri.get(li));
      /* Lo stato sta sul <li> e il resto lo fa il CSS: niente markup da
         rimaneggiare a ogni tocco. */
      if (s) li.dataset.stato = s;
      else delete li.dataset.stato;

      const b = spunte.get(li);
      if (b) {
        b.setAttribute("aria-label", ETICHETTE[s]);
        b.title = ETICHETTE[s];
      }
    }
  }

  /* --- Filtri ------------------------------------------------------------- */

  /* Che cosa raccoglie ciascuna pillola di stato. Una lezione da rileggere è
     comunque una lezione che hai letto, quindi «lette» la comprende: i due
     insiemi si sovrappongono di proposito, e «da rileggere» è il modo di
     guardare solo quel sottoinsieme.

     È l'unica definizione degli insiemi in tutto il file: la usano sia il
     filtro sia i conteggi, così non possono raccontare due storie diverse. */
  const INSIEMI = {
    tutte: () => true,
    "da-leggere": (s) => s === "",
    letta: (s) => s !== "",
    rileggere: (s) => s === "rileggere",
  };

  function applica() {
    /* Ogni parola digitata deve comparire da qualche parte: cercare
       "git rebase" trova la lezione anche se le due parole sono lontane. */
    const parole = normalizza(ricerca ? ricerca.value : "")
      .split(" ")
      .filter(Boolean);

    const dentro = INSIEMI[stato] || INSIEMI.tutte;
    const conteggi = { tutte: 0, "da-leggere": 0, letta: 0, rileggere: 0 };
    let visibili = 0;

    for (const li of lezioni) {
      const testo = indice.get(li);
      const passaArea = area === "tutte" || li.dataset.area === area;
      const passaTesto = parole.every((p) => testo.includes(p));
      const s = li.dataset.stato || "";

      /* I conteggi delle pillole ignorano la pillola scelta ma non gli altri
         filtri: se stai guardando l'area «sistemi», dicono a che punto sei lì
         dentro, non nell'intera collana. */
      if (passaArea && passaTesto) {
        for (const nome of Object.keys(conteggi)) {
          if (INSIEMI[nome](s)) conteggi[nome]++;
        }
      }

      const mostra = passaArea && passaTesto && dentro(s);
      li.hidden = !mostra;
      if (mostra) visibili++;
    }

    for (const [p, n] of contatori) {
      n.textContent = conteggi[p.dataset.stato] ?? "";
    }

    if (conteggio) {
      conteggio.textContent =
        visibili + (visibili === 1 ? " lezione" : " lezioni");
    }

    /* Col pannello chiuso il riassunto è l'unico posto dove si vede che un
       filtro è acceso: la ricerca ce l'ha il suo campo, questi no. */
    if (riassunto) {
      const scelte = [];
      if (area !== "tutte") scelte.push(etichette.get(pillolaArea));
      if (stato !== "tutte") scelte.push(etichette.get(pillolaStato));
      riassunto.textContent = scelte.length ? `· ${scelte.join(" · ")}` : "";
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

  function gruppo(bottoni, scegli) {
    for (const p of bottoni) {
      p.addEventListener("click", () => {
        scegli(p);
        for (const q of bottoni) {
          q.setAttribute("aria-pressed", String(q === p));
        }
        applica();
      });
    }
  }

  gruppo(pillole, (p) => {
    area = p.dataset.area;
    pillolaArea = p;
  });
  gruppo(pilloleStato, (p) => {
    stato = p.dataset.stato;
    pillolaStato = p;
  });

  /* Nell'HTML il pannello è aperto, ed è così che resta senza JavaScript.
     Sullo schermo stretto lo chiudiamo qui: aprendo l'indice dal telefono i
     filtri coprivano quasi tutto, e nove volte su dieci lo si apre per
     leggere. La soglia è la stessa del foglio di stile. */
  if (gruppi && window.matchMedia("(max-width: 720px)").matches) {
    gruppi.open = false;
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

  if (azzera && window.Segno) {
    azzera.hidden = false;
    azzera.addEventListener("click", () => {
      if (!confirm("Dimentico quali lezioni hai già letto. Procedo?")) return;
      window.Segno.azzera();
      disegnaSegno();
      applica();
    });
  }

  /* Una lezione segnata in un'altra scheda si vede qui senza ricaricare. */
  window.addEventListener("storage", () => {
    if (!window.Segno) return;
    window.Segno.ricarica();
    disegnaSegno();
    applica();
  });

  disegnaSegno();
  applica();
})();
