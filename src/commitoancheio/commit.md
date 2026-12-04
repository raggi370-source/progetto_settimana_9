# Netflix in React

Applicazione web realizzata con React e Vite, ispirata all’interfaccia di Netflix. La home raccoglie film in gallerie tematiche e consente di esplorare i contenuti, visualizzare recensioni e cercare titoli. Le informazioni sui film vengono recuperate tramite l’API OMDb.

## Gallerie di film

La home organizza i film in gallerie dedicate a saghe diverse. Il componente `MovieRow` carica i dati da OMDb quando viene visualizzato e mostra le locandine in un layout responsive, adattabile a desktop, tablet e smartphone.

<img src="../imagg/sezioni.jpg" alt="Gallerie di film" width="600">

## Recensioni

Selezionando la locandina di un film si apre una modale dedicata. Da qui è possibile consultare le recensioni associate al film, aggiungerne di nuove ed eliminare quelle esistenti.

## Caricamento

Durante il recupero dei contenuti viene mostrato un loader animato, che segnala all’utente che i dati sono in fase di caricamento.

## Gestione degli errori

Gli errori di rete e le risposte non valide delle API vengono presentati con messaggi chiari. Quando possibile, l’utente può ripetere la richiesta tramite il pulsante **Riprova**.

## Carosello dei film

Nella parte superiore della home, un carosello presenta una selezione casuale di film. Le slide avanzano automaticamente ogni cinque secondi e possono essere cambiate manualmente tramite le frecce di navigazione.

<img src="../imagg/carusel.jpg" alt="Carosello dei film" width="600">

## Ricerca live

La barra di ricerca aggiorna i risultati mentre l’utente digita e mostra i film con un titolo che inizia con il testo inserito. Se la ricerca non restituisce corrispondenze, viene visualizzato un messaggio dedicato.

<img src="../imagg/ricerca.jpg" alt="Risultati della ricerca" width="600">

<img src="../imagg/ricercanone.jpg" alt="Nessun film trovato" width="600">


# EXTRA 
- Loder
- Gestione Errori 
- Carusel