import { useEffect, useMemo, useState } from 'react';
import { cercaFilm } from './api';
import CommentModal from './CommentModal';
import logoGrande from '../imagg/logo_intero1280px-Netflix.svg.png';
import "../css/RisultatRricerca.css"

const QUANTI = 6;
const RITARDO = 300;
const MIN_CARATTERI = 2;

const unici = (lista) =>
    [...new Map(lista.map((film) => [film.imdbID, film])).values()];

function RisultatiRicerca({ valore }) {
    const [film, setFilm] = useState([]);
    const [ultimoCercato, setUltimoCercato] = useState('');
    const [errore, setErrore] = useState(null);
    const [selezionato, setSelezionato] = useState(null);

    const testo = valore.trim();
    const ricercaAttiva = testo.length >= MIN_CARATTERI;

    useEffect(() => {
        if (!ricercaAttiva) {
            setFilm([]);
            setErrore(null);
            setUltimoCercato('');
            return;
        }

        let annullato = false;

        const timer = setTimeout(async () => {
            try {
                const risultatiApi = await cercaFilm(testo);

                if (!annullato) {
                    setFilm(Array.isArray(risultatiApi) ? risultatiApi : []);
                    setErrore(null);
                }
            } catch (err) {
                if (!annullato) {
                    setFilm([]);
                    setErrore(err.message || 'Impossibile completare la ricerca.');
                }
            } finally {
                if (!annullato) {
                    setUltimoCercato(testo);
                }
            }
        }, RITARDO);

        return () => {
            annullato = true;
            clearTimeout(timer);
        };
    }, [testo, ricercaAttiva]);

    const risultati = useMemo(
        () => unici(film).slice(0, QUANTI),
        [film]
    );

    if (!testo) return null;

    const inAttesa =
        ricercaAttiva && ultimoCercato !== testo;

    const nessunRisultato =
        ricercaAttiva &&
        !inAttesa &&
        !errore &&
        risultati.length === 0;

    if (nessunRisultato) {
        return (
            <div className="nessun-film" role="status">
                <p>Nessun film trovato</p>
                <img
                    src={logoGrande}
                    alt="Netflix"
                    className="nessun-film-logo"
                />
            </div>
        );
    }

    return (
        <div className="movies-page risultati-ricerca">
            <section className="movie-row">
                <h3>Risultati per “{testo}”</h3>

                {inAttesa && (
                    <div
                        className="loader"
                        aria-label="Ricerca in corso"
                    />
                )}

                {errore && (
                    <div className="row-error" role="alert">
                        <span>{errore}</span>
                    </div>
                )}

                <div className="movie-list">
                    {risultati.map((film) => (
                        <img
                            key={film.imdbID}
                            src={film.Poster}
                            alt={film.Title}
                            title={`${film.Title} (${film.Year})`}
                            onClick={() => setSelezionato(film)}
                            onError={(event) => {
                                event.currentTarget.style.display = 'none';
                            }}
                        />
                    ))}
                </div>
            </section>

            {selezionato && (
                <CommentModal
                    film={selezionato}
                    onClose={() => setSelezionato(null)}
                />
            )}
        </div>
    );
}

export default RisultatiRicerca;