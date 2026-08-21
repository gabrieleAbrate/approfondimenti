/* Il segno di lettura: quali lezioni sono lette e quali da rileggere.

   Unico punto del progetto che tocca localStorage, condiviso dall'indice e
   dalle pagine di lezione. La chiave di una lezione è il suo numero
   progressivo globale: è già unico, stabile, e stampato in pagina.

   Il segno vive nel browser, quindi è per dispositivo: telefono e computer
   tengono liste separate. Senza backend non c'è altro posto dove metterlo.

   Se lo storage non è disponibile — Safari in navigazione privata, Chrome
   aperto da file:// — si lavora in memoria: i bottoni rispondono lo stesso,
   semplicemente il segno non sopravvive alla chiusura della pagina. */

window.Segno = (() => {
  const CHIAVE = "approfondimenti:segno:v1";
  const STATI = ["letta", "rileggere"];

  /* { "8": "letta" } — uno stato per lezione, e niente altro: quello che non
     si mostra da nessuna parte non vale la pena salvarlo. */
  let dati = carica();

  /* Quello che c'è nello storage è testo qualunque, non un formato garantito:
     può essere invalido, riscritto a mano, o rimasto da una versione che
     accanto allo stato teneva anche la data. Si ripulisce tutto qui, una volta
     sola, così il resto del file lavora su dati di cui può fidarsi. */
  function carica() {
    let grezzo = null;
    try {
      grezzo = JSON.parse(localStorage.getItem(CHIAVE) || "null");
    } catch {
      /* Storage negato, oppure dentro c'è qualcosa che non è JSON. */
    }
    if (!grezzo || typeof grezzo !== "object") return {};

    const pulito = {};
    for (const [numero, voce] of Object.entries(grezzo)) {
      const k = chiave(numero);
      const s = typeof voce === "string" ? voce : voce?.s;
      if (k !== null && STATI.includes(s)) pulito[k] = s;
    }
    return pulito;
  }

  function salva() {
    try {
      localStorage.setItem(CHIAVE, JSON.stringify(dati));
    } catch {
      /* Nessun posto dove scrivere: `dati` resta valido per questa pagina. */
    }
  }

  /* L'indice legge il numero come è stampato («08»), la lezione lo prende dal
     suo blocco meta (8): senza passare per l'intero sarebbero due lezioni
     diverse. La normalizzazione sta qui, così nessun chiamante può sbagliarla. */
  function chiave(numero) {
    const n = parseInt(numero, 10);
    return Number.isInteger(n) ? String(n) : null;
  }

  return {
    /* "letta" | "rileggere" | "" — la stringa vuota è «non letta». */
    stato(numero) {
      return dati[chiave(numero)] ?? "";
    },

    /* Uno stato vuoto (o sconosciuto) cancella la voce invece di salvarla:
       il magazzino contiene solo ciò che è stato davvero segnato. */
    imposta(numero, stato) {
      const k = chiave(numero);
      if (k === null) return;
      if (STATI.includes(stato)) {
        dati[k] = stato;
      } else {
        delete dati[k];
      }
      salva();
    },

    azzera() {
      dati = {};
      try {
        localStorage.removeItem(CHIAVE);
      } catch {
        /* Già svuotato in memoria: non c'è altro da fare. */
      }
    },

    /* Da chiamare quando un'altra scheda ha scritto (evento `storage`). */
    ricarica() {
      dati = carica();
    },
  };
})();
