---
name: test
description: La pratica della collana approfondimenti. Genera domande aperte sulle lezioni già fatte, le salva in una banca persistente, e poi corregge le risposte di Gabriele. Da usare quando dice /test, chiede di essere interrogato, vuole domande o esercizi su una lezione, o dice di voler rispondere a delle domande.
---

# La pratica: /test

La lezione è la teoria, il test è la pratica.
Le domande vivono in **`_domande.md`** nella radice del progetto: un unico file, diviso per lezione. Serve solo a non rigenerare tutto da zero ogni volta, quindi è escluso dal repo pubblico (`.gitignore`) — è materiale di studio, non una pagina da leggere.

Per mappare un numero alla sua lezione: il **numero** è il prefisso `NN` del nome file, il **titolo** è l'`<h1>` della pagina, l'**area** è la cartella.

## Panoramica — `/test` senza numeri

Elenca tutte le lezioni fatte (leggi le cartelle delle aree) e, per ciascuna, se in `_domande.md` ci sono già domande o no.
Una riga per lezione: numero, titolo, area, e lo stato — *con domande* / *nessuna domanda*. Serve a decidere su cosa esercitarsi.

## Generazione — `/test <numeri>`

Per ogni numero indicato (es. `test 1 3`):

- **cita la lezione** (numero e titolo), così è chiaro di cosa si tratta;
- **prima di scrivere, leggi le domande già presenti** per quella lezione in `_domande.md`;
- genera **~3 domande aperte nuove**, diverse dalle esistenti, e **accodale** sotto le vecchie nella sezione della lezione — mai sovrascrivere.

Richiamare `test 1` una seconda volta serve proprio a questo: aggiungere altre domande quando ne senti il bisogno.

Struttura del file: una sezione `## NN — titolo` per lezione, le domande come lista sotto. Se il file o la sezione non esistono ancora, creali.
Nel file va **solo la domanda**: la risposta-modello la genero al momento della correzione, non la salvo (appesantirebbe il file senza servire a nulla).

Le domande sono da ragionamento, non da memoria: «cosa succede se…», «perché si è scelto…», un errore da individuare, un confronto fra due approcci.

## Correzione — «rispondo alle seguenti domande, correggimi»

Quando Gabriele risponde, per ogni domanda genero la mia risposta sul momento e la confronto con la sua.
Spiego **perché** la sua è giusta o sbagliata, non mi fermo al verdetto; se è incompleta, dico cosa manca. Mai la soluzione prima che abbia provato lui.
