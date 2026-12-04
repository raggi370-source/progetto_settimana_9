const OMDB_URL = 'https://www.omdbapi.com/';
const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/';

const commentHeaders = () => ({
  Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
  'Content-Type': 'application/json',
});

function messaggioHttp(status, servizio) {
  if (status === 401) {
    return servizio === 'OMDb'
      ? 'Chiave OMDb non valida o non ancora attivata (401).'
      : 'Accesso negato: token non valido o scaduto (401).';
  }
  if (status === 404) return 'Risorsa non trovata (404).';
  if (status === 429) return 'Troppe richieste, riprova tra poco (429).';
  if (status >= 500) return `Il server non risponde, riprova più tardi (${status}).`;
  return `Errore imprevisto (${status}).`;
}

async function chiamata(url, options, servizio) {
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error('Impossibile connettersi. Controlla la connessione a internet.');
  }
  if (!response.ok) throw new Error(messaggioHttp(response.status, servizio));
  return response;
}

/* ---------- OMDb ---------- */
export async function cercaFilm(titolo) {
  const key = import.meta.env.VITE_OMDB_KEY;
  if (!key) throw new Error('Chiave OMDb mancante: controlla il file .env.');

  const response = await chiamata(
    `${OMDB_URL}?apikey=${key}&s=${encodeURIComponent(titolo)}&type=movie`,
    undefined,
    'OMDb'
  );
  const data = await response.json();

  if (data.Response === 'False') {
    if (data.Error === 'Movie not found!' || data.Error === 'Too many results.') return [];
    throw new Error(data.Error || 'Errore nel caricamento dei film.');
  }

  return data.Search.filter((film) => film.Poster !== 'N/A');
}

/* ---------- Recensioni ---------- */
export async function getCommenti(elementId) {
  const response = await chiamata(
    COMMENTS_URL + elementId,
    { headers: commentHeaders() },
    'recensioni'
  );
  return response.json();
}

export async function inviaCommento(elementId, comment, rate) {
  const response = await chiamata(
    COMMENTS_URL,
    {
      method: 'POST',
      headers: commentHeaders(),
      body: JSON.stringify({ comment, rate, elementId }),
    },
    'recensioni'
  );
  return response.json();
}

export async function eliminaCommento(id) {
  await chiamata(
    COMMENTS_URL + id,
    { method: 'DELETE', headers: commentHeaders() },
    'recensioni'
  );
}


/*Serve per recuperare trama, 
genere e durata, che la ricerca per 
titolo non restituisce*/ 
export async function dettagliFilm(imdbID) {
  const key = import.meta.env.VITE_OMDB_KEY;
  const response = await chiamata(
    `${OMDB_URL}?apikey=${key}&i=${imdbID}&plot=short`,
    undefined,
    'OMDb'
  );
  const data = await response.json();
  if (data.Response === 'False') throw new Error(data.Error || 'Film non trovato.');
  return data;
}
