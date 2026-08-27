---
name: lezione
description: Conduce una lezione di approfondimento, dalla proposta degli argomenti alla pagina HTML finale, fino a domande di chiarimento ed esercizi. Da usare quando Gabriele dice di voler iniziare una lezione, chiede degli argomenti da approfondire, o invoca /lezione.
disable-model-invocation: true
---

# Una lezione di approfondimento

Tre fasi. Le prime due sono sempre; la terza parte solo se Gabriele la chiede. La pratica — domande ed esercizi — sta nella skill a parte `test` (`/test`): qui si fa la teoria.

## 1. Proposta

Proponi **tre argomenti**, variandoli fra loro (non tutti e tre dallo stesso campo) e tenendo conto di cosa è già stato trattato: guarda le cartelle esistenti prima di proporre. Le aree del `CLAUDE.md` sono un punto di partenza, non un menù chiuso: almeno una proposta dovrebbe nascere da una ricerca su cosa si muove adesso nel settore, non dalla lista.

Vincolo fisso: **almeno una delle tre** si aggancia a un corso del terzo anno (la tabella in `CLAUDE.md`); possono essere due, ma non tutte e tre. Può stargli accanto o essere in pieno programma — le due cose valgono uguale, la sovrapposizione col professore è voluta. Dillo esplicitamente in quella proposta: quale corso tocca, e se lo prende di petto o di fianco.

Per ognuno scrivi:

- **titolo** e una **introduzione di 2–3 frasi** che faccia capire di cosa si tratta;
- **perché vale la pena**: che divario colma fra l'università e la pratica;
- **i collegamenti**: con quali argomenti già visti si lega, o quali apre.

Poi fermati e lascia scegliere.

## 2. La lezione

Costruisci la pagina HTML seguendo i criteri del `CLAUDE.md` (5–8 sezioni, il perché dietro il come, compromessi, un esempio concreto per concetto, le trappole).

Prima di scrivere:

- se l'argomento tocca librerie, tool o versioni, **verifica sulla documentazione aggiornata** invece di andare a memoria — il rischio è insegnare la versione di due anni fa;
- guarda il CSS condiviso e le lezioni già scritte, per restare nella stessa collana.

Salva la pagina nella cartella dell'area, aggiorna l'`index.html`, e in chat dì solo dove trovarla e cosa contiene, in poche righe: la lezione si legge lì, non in chat.

Chiudi il messaggio proponendo il comando per archiviare la conversazione, già compilato col numero e il titolo della lezione — es. «Per archiviare questa chat prima del /clear: `/rename 07 · consistent hashing`». **Senza virgolette attorno al titolo**: il client se le prende come parte del nome. È un promemoria da incollare: `/rename` è un comando del client, non posso eseguirlo io.

## 3. Dettagli (a richiesta)

Dopo la lettura Gabriele può chiedere chiarimenti. Rispondi in chat, senza rifare la lezione da capo. Se emerge un buco vero nella pagina, proponi di integrarla — non lasciare la spiegazione buona solo nella conversazione, che poi si perde.

Per gli esercizi non serve fare nulla qui: quando Gabriele vuole mettersi alla prova usa `/test`.
