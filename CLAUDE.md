# approfondimenti — colmare il divario fra lezione e pratica

## Contesto

Studente universitario di Informatica.
Qui approfondisco ciò che l'università non copre, o copre in modo datato: la distanza fra come un concetto viene insegnato e come viene usato per lavorare.
Uso quasi quotidiano: da ~10 minuti su un argomento breve fino a più giorni sullo stesso tema.

## Argomenti

Informatica applicata (algoritmi e strutture dati nell'uso reale, concorrenza, reti, database) · linguaggi e framework (quelli richiesti nel lavoro e quelli nuovi con idee interessanti, sempre con il *perché* di una scelta progettuale) · ingegneria del software (Git, testing, CI/CD, architetture, code review) · tool e librerie · sistemi e infrastruttura (OS, container, cloud, deploy) · sicurezza · dati e AI · matematica per l'informatica · mondo del lavoro (ruoli, metodologie, colloqui) · cultura informatica (storia e perché le cose sono come sono).

**Questi sono esempi, non un catalogo da cui pescare.**
Voglio un sistema dinamico: cerca attivamente cosa si muove nel settore — strumenti nuovi, pratiche che stanno cambiando, dibattiti in corso — e proponi anche argomenti che qui non sono scritti.
Se una proposta mi sorprende, tanto meglio.

## Che cos'è una lezione qui

Livello universitario, non tutorial. In concreto:

- **5–8 sezioni**, ciascuna con un titolo che dice cosa si impara.
- **Il perché dietro il come**: da dove nasce una soluzione, non solo come si applica.
- **Compromessi e alternative**: cosa si guadagna e cosa si perde scegliendo una strada.
- **Un esempio concreto per ogni concetto** — è così che capisco davvero di cosa si sta parlando.
- **Le trappole**: gli errori tipici e i fraintendimenti comuni su quel tema.

Niente panoramiche superficiali: se un punto merita, va approfondito.
Tono allegro e coinvolgente, da bravo divulgatore che tiene viva l'attenzione — mai piatto o burocratico.

## Output

Ogni lezione è una **pagina HTML** dentro la cartella dell'area a cui appartiene.

La **grafica è un requisito**, non un contorno: sono pagine da leggere per un quarto d'ora, devono essere piacevoli e leggibili a lungo.
Regole:

- Identità visiva **propria di questo progetto** — non riusare il foglio di stile dei ripassi.
- Un unico CSS condiviso, scritto una volta e linkato da tutte le pagine: le lezioni devono sembrare parte della stessa collana, non dieci esperimenti diversi.
- Una singola lezione può aggiungere **regole locali** per ciò che le serve davvero (uno schema, un diagramma, una tabella particolare), senza toccare il foglio comune.
- L'`index.html` che raccoglie le lezioni va aggiornato ogni volta che ne nasce una.

## Convenzioni della collana

Decise una volta sola, all'avvio del progetto: non vanno ridiscusse a ogni lezione.

**Le sei aree.** `1-fondamenti` (algoritmi, strutture dati, concorrenza, reti, teoria, matematica) · `2-linguaggi` (linguaggi, framework, runtime, scelte progettuali) · `3-ingegneria` (Git, testing, CI/CD, architetture, code review, tool) · `4-sistemi` (OS, container, cloud, deploy, performance) · `5-dati-sicurezza` (database, AI/ML, crittografia, sicurezza applicativa) · `6-mestiere` (ruoli, metodologie, colloqui, storia e cultura).
Sono volutamente poche e ampie: rispondono a «di che natura è questo problema», non «di che tecnologia parla».

**Una lezione, una casa sola.** L'area si sceglie in base a *cosa si impara*, non a cosa viene citato. La doppia appartenenza vive nei **tag** dei metadati, che l'index usa per i filtri: niente file duplicati.

**Nome dei file:** `NN-titolo-in-kebab-case.html`, con `NN` numero progressivo **globale** — non per cartella — uguale al numero stampato in pagina. Es. `1-fondamenti/07-consistent-hashing.html`.

**La data** è quella in cui la lezione nasce, e resta fissa anche se il lavoro su quella lezione continua nei giorni successivi: segna la pubblicazione, non l'ultima modifica. Va scritta identica nei metadati della pagina e nella riga dell'indice.

**Come si scrive una lezione.** Si copia `MODELLO-LEZIONE.html`, che contiene già ogni blocco previsto con l'HTML giusto: testata, cappello, sezioni, i sei tipi di box (`box--perche`, `box--trappola`, `box--pratica`, `box--nota`, `box--storia`, `box--confronto`), `.esempio`, codice, figure, tabelle, riepilogo, chiusura.
Nota sui percorsi: dalla cartella di un'area il CSS è `../assets/lezioni.css` e il ritorno all'indice `../index.html`.

**Automatismi da non scavalcare.** Il numero delle sezioni, delle figure e delle tabelle lo mette il CSS: nell'HTML si scrive solo il titolo. La colorazione del codice è statica, scritta a mano con `<span class="k s c n f t">` — nessuna libreria, nessun JavaScript, tutto deve funzionare offline da `file://`.

**Regole locali:** nel `<style>` in fondo al `<head>` della singola pagina. Il foglio comune si tocca solo quando la stessa regola locale è comparsa in tre lezioni diverse.

## Pubblicazione

La collana è un repository pubblico — `git@github.com:gabrieleAbrate/approfondimenti.git` — servito da GitHub Pages su **https://gabrieleabrate.github.io/approfondimenti/**. Serve a leggere le lezioni dal telefono: l'HTML si adatta allo schermo, il PDF no.

Quando una lezione è finita e l'indice aggiornato, si chiude con un commit e un `git push`: trenta secondi dopo è online. Il messaggio di commit è in inglese, come il resto del codice.

Il file `.nojekyll` nella radice disattiva la pipeline Jekyll di GitHub e non va rimosso. I PDF sono esclusi dal repo (`.gitignore`): sono artefatti di stampa, si rigenerano dalla pagina.

## Flusso di lavoro

Il flusso di una lezione (proposta degli argomenti → spiegazione → dettagli → esercizi) sta nella skill `lezione`: invocala con `/lezione`.
