import { useEffect, useState } from 'react';
import { cercaFilm } from './api';
import CommentModal from './CommentModal';

function MovieRow({ titolo }) {
  const [film, setFilm] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errore, setErrore] = useState(null);
  const [selezionato, setSelezionato] = useState(null);
  const [tentativo, setTentativo] = useState(0);

  useEffect(() => {
    let annullato = false;
    setLoading(true);
    setErrore(null);

    cercaFilm(titolo)
      .then((risultati) => {
        if (!annullato) setFilm(risultati.slice(0, 6));
      })
      .catch((err) => {
        if (!annullato) setErrore(err.message);
      })
      .finally(() => {
        if (!annullato) setLoading(false);
      });

    return () => {
      annullato = true;
    };
  }, [titolo, tentativo]);

  return (
    <section className="movie-row">
      <h3>{titolo}</h3>

      {loading && <div className="loader" aria-label="Caricamento" />}

      {errore && !loading && (
        <div className="row-error" role="alert">
          <span>{errore}</span>
          <button onClick={() => setTentativo((n) => n + 1)}>Riprova</button>
        </div>
      )}

      {!loading && !errore && film.length === 0 && (
        <p className="row-empty">Nessun film trovato per "{titolo}".</p>
      )}

      <div className="movie-list">
        {film.map((f) => (
          <img
            key={f.imdbID}
            src={f.Poster}
            alt={f.Title}
            title={f.Title}
            onClick={() => setSelezionato(f)}
          />
        ))}
      </div>

      {selezionato && (
        <CommentModal film={selezionato} onClose={() => setSelezionato(null)} />
      )}
    </section>
  );
}

export default MovieRow;