import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cercaFilm } from './api';
import CommentModal from './CommentModal';

const MIN_CARATTERI = 3; // OMDb risponde "Too many results" con meno lettere
const RITARDO = 400;     // ms di attesa dopo l'ultimo tasto (debounce)

// Restituisce l'array dei film il cui titolo INIZIA con il valore scritto
export function filtraPerInizio(film, valore) {
  const v = valore.trim().toLowerCase();
  if (!v) return [];
  return film.filter((f) => f.Title.toLowerCase().startsWith(v));
}

function RicercaLive() {
  const [valore, setValore] = useState('');
  const [risultati, setRisultati] = useState([]); // <-- l'array filtrato
  const [loading, setLoading] = useState(false);
  const [errore, setErrore] = useState(null);
  const [aperto, setAperto] = useState(false);
  const [selezionato, setSelezionato] = useState(null);
  const box = useRef(null);

  const testo = valore.trim();
  const abbastanzaLungo = testo.length >= MIN_CARATTERI;

  // Ricerca mentre si scrive (con debounce)
  useEffect(() => {
    if (!abbastanzaLungo) {
      setRisultati([]);
      setErrore(null);
      setLoading(false);
      return;
    }

    let annullato = false;
    setLoading(true);

    const timer = setTimeout(async () => {
      try {
        const trovati = await cercaFilm(testo);
        if (!annullato) {
          setRisultati(filtraPerInizio(trovati, testo));
          setErrore(null);
        }
      } catch (err) {
        if (!annullato) {
          setErrore(err.message);
          setRisultati([]);
        }
      } finally {
        if (!annullato) setLoading(false);
      }
    }, RITARDO);

    return () => {
      annullato = true;
      clearTimeout(timer);
    };
  }, [testo, abbastanzaLungo]);

  // Chiudi il menu cliccando fuori
  useEffect(() => {
    const fuori = (e) => {
      if (box.current && !box.current.contains(e.target)) setAperto(false);
    };
    document.addEventListener('mousedown', fuori);
    return () => document.removeEventListener('mousedown', fuori);
  }, []);

  const scegli = (film) => {
    setSelezionato(film);
    setAperto(false);
  };

  return (
    <div className="ricerca" ref={box}>
      <input
        type="search"
        placeholder="Cerca un film"
        aria-label="Cerca un film"
        value={valore}
        onChange={(e) => {
          setValore(e.target.value);
          setAperto(true);
        }}
        onFocus={() => setAperto(true)}
      />

      {aperto && testo.length > 0 && (
        <ul className="ricerca-risultati">
          {!abbastanzaLungo && (
            <li className="ricerca-info">
              Scrivi almeno {MIN_CARATTERI} lettere
            </li>
          )}

          {abbastanzaLungo && loading && (
            <li className="ricerca-info">Ricerca in corso...</li>
          )}

          {abbastanzaLungo && !loading && errore && (
            <li className="ricerca-info ricerca-errore">{errore}</li>
          )}

          {abbastanzaLungo && !loading && !errore && risultati.length === 0 && (
            <li className="ricerca-info">
              Nessun film che inizia con "{testo}"
            </li>
          )}

          {!loading &&
            risultati.map((f) => (
              <li key={f.imdbID}>
                <button onClick={() => scegli(f)}>
                  <img src={f.Poster} alt="" />
                  <span>
                    {f.Title} <small>({f.Year})</small>
                  </span>
                </button>
              </li>
            ))}
        </ul>
      )}

      {/* Portal: la modale resta fuori dalla navbar e copre tutta la pagina */}
      {selezionato &&
        createPortal(
          <CommentModal film={selezionato} onClose={() => setSelezionato(null)} />,
          document.body
        )}
    </div>
  );
}

export default RicercaLive;