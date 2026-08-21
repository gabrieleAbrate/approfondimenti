# Approfondimenti

Il divario fra come un concetto viene insegnato all'università e come lo si usa per lavorare. Una lezione per volta.

Sono pagine HTML statiche, pensate per una lettura di un quarto d'ora: niente framework, niente richieste di rete. Funzionano aprendo il file con un doppio clic, anche senza connessione. Il poco JavaScript che c'è — filtri, ricerca, segno di lettura — è scritto a mano, senza librerie, e serve solo ad aggiungere: senza, le pagine restano leggibili e complete.

## Come si legge

Apri `index.html` — è l'indice della collana, raggruppato per area, con filtri e ricerca. Le lezioni sono nelle sei cartelle numerate: `1-fondamenti`, `2-linguaggi`, `3-ingegneria`, `4-sistemi`, `5-dati-sicurezza`, `6-mestiere`.

Ogni lezione si può segnare come **letta** o **da rileggere**, dai bottoni in fondo alla pagina o dalla spunta sulla riga dell'indice; il pannello «filtri», in cima, filtra anche per stato — e «lette» comprende anche quelle da rileggere, che restano lezioni che hai già letto. Il segno vive nel browser che stai usando, quindi telefono e computer tengono liste separate: senza un server non c'è dove metterlo in comune. «Azzera i segni», in fondo all'indice, dimentica tutto.

## Com'è fatto

`assets/lezioni.css` è il foglio di stile comune a tutta la collana, scritto a mano una volta sola. `MODELLO-LEZIONE.html` è il calco da cui nasce ogni nuova lezione: contiene tutti i blocchi previsti già scritti correttamente. Le convenzioni della collana — aree, numerazione, box, automatismi — stanno in `CLAUDE.md`.

I caratteri sono Source Serif 4 (testo), Inter (titoli) e JetBrains Mono (codice), inclusi in `assets/fonts/` in formato variabile. Sono distribuiti sotto SIL Open Font License 1.1: il testo della licenza è in `assets/fonts/OFL.txt`.

## Licenza

I testi delle lezioni sono di Gabriele Abrate. I font hanno la propria licenza, indicata sopra.
