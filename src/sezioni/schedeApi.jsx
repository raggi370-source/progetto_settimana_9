import { useEffect, useState } from 'react';
import '../css/schedeApi.css';


const API_KEY = import.meta.env.VITE_OMDB_KEY;

export default function SchedeApi() {
  const [query, setQuery] = useState('Harry Potter');
  const [film, setFilm] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errore, setErrore] = useState('');

  useEffect(() => {
    if (!API_KEY) {
      setFilm([]);
      setErrore('La chiave OMDb non è ancora configurata.');
      return;
    }
    if (!query.trim()) {
      setFilm([]);
      setErrore('Scrivi il titolo di un film da cercare.');
      return;
    }

    const controller = new AbortController();
    const cercaFilm = async () => {
      setLoading(true);
      setErrore('');
      try {
        const params = new URLSearchParams({ apikey: API_KEY, s: query, type: 'movie' });
        const response = await fetch(`https://www.omdbapi.com/?${params}`, { signal: controller.signal });
        const data = await response.json();
        if (data.Response === 'False') throw new Error(data.Error || 'Nessun risultato trovato.');
        setFilm(data.Search || []);
      } catch (error) {
        if (error.name !== 'AbortError') setErrore(error.message || 'Errore durante la ricerca.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    cercaFilm();
    return () => controller.abort();
  }, [query]);

  return (
    <main className="catalogo-film">
      <div className="catalogo-titolo">
        <h1>Film</h1>
        <form onSubmit={event => event.preventDefault()}>
          <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Cerca un film" aria-label="Cerca un film" />
        </form>
      </div>
      <h2>{query ? `Risultati per ${query}` : 'Cerca un film'}</h2>
      {loading && <p className="messaggio-film">Caricamento…</p>}
      {!loading && errore && <p className="messaggio-film">{errore}</p>}
      <div className="schede-film">
        {film.map(item => (
          <article className="scheda-film" key={item.imdbID}>
            {item.Poster && item.Poster !== 'N/A'
              ? <img src={item.Poster} alt={`Locandina di ${item.Title}`} />
              : <div className="locandina-mancante">Locandina non disponibile</div>}
            <h3>{item.Title}</h3>
            <p>{item.Year}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
