/* I due bottoni del segno, in fondo a una lezione.

   Il blocco non è scritto nell'HTML ma costruito qui: senza JavaScript non
   compare un bottone morto, e le lezioni già pubblicate non vanno riscritte
   nel corpo — bastano i due <script> in fondo alla pagina.

   Il numero della lezione arriva dal blocco "meta" in <head>, che è l'unica
   fonte di verità dei suoi metadati. */

(() => {
  const chiusura = document.querySelector(".chiusura");
  const meta = document.getElementById("meta");
  if (!chiusura || !meta || !window.Segno) return;

  let numero;
  try {
    numero = JSON.parse(meta.textContent).numero;
  } catch {
    return;
  }
  if (typeof numero !== "number") return;

  const blocco = document.createElement("div");
  blocco.className = "segno";

  /* Due bottoni per tre stati: premere quello già attivo torna a «non letta».
     Sono mutuamente esclusivi — una lezione da rileggere è comunque una
     lezione che hai già visto, e il filtro dell'indice la tratta come tale. */
  const bottoni = [
    { stato: "letta", spento: "Segna come letta", acceso: "✓ Letta" },
    { stato: "rileggere", spento: "Da rileggere", acceso: "✓ Da rileggere" },
  ].map((def) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "segno-bottone";
    b.addEventListener("click", () => {
      const attuale = window.Segno.stato(numero);
      window.Segno.imposta(numero, attuale === def.stato ? "" : def.stato);
      disegna();
    });
    blocco.append(b);
    return { ...def, b };
  });

  function disegna() {
    const attuale = window.Segno.stato(numero);
    for (const { stato, spento, acceso, b } of bottoni) {
      const attivo = attuale === stato;
      b.textContent = attivo ? acceso : spento;
      b.setAttribute("aria-pressed", String(attivo));
    }
  }

  disegna();

  /* Sopra il ritorno all'indice: prima decidi che farne, poi te ne vai. */
  const ritorno = chiusura.querySelector(".ritorno");
  if (ritorno) {
    chiusura.insertBefore(blocco, ritorno);
  } else {
    chiusura.append(blocco);
  }
})();
