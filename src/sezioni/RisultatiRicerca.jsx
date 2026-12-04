import { useEffect, useMemo, useState } from 'react';
import { cercaFilm } from './api';
import CommentModal from './CommentModal';
import logoGrande from '../imagg/logo_intero1280px-Netflix.svg.png';

const QUANTI = 6;
const RITARDO = 300;
const MIN_REMOTO = 3; // OMDb vuole almeno 3 lettere
const ARCHIVIO = [
    'Harry Potter',
    'Avengers',
    'Star Wars',
    'Lord of the Rings',
    'Batman',
    'Spider-Man',
    'Matrix',
    'Toy Story',
    'Jurassic',
    'Fast',
];

const filtraPerInizio = (film, valore) => {
    const v = valore.trim().toLowerCase();
    return v ? film.filter((f) => f.Title.toLowerCase().startsWith(v)) : [];
};

const unici = (lista) => [...new Map(lista.map((f) => [f.imdbID, f])).values()];

function RisultatiRicerca({ valore }) {
    const [archivio, setArchivio] = useState([]);
    const [archivioPronto, setArchivioPronto] = useState(false);
    const [remoti, setRemoti] = useState([]);
    const [ultimoCercato, setUltimoCercato] = useState('');
    const [errore, setErrore] = useState(null);
    const [selezionato, setSelezionato] = useState(null);

    const testo = valore.trim();
    const ricercaRemota = testo.length >= MIN_REMOTO;

    // Archivio locale: caricato una sola volta
    useEffect(() => {
        let annullato = false;
        Promise.allSettled(ARCHIVIO.map((s) => cercaFilm(s))).then((res) => {
            if (annullato) return;
            const tutti = res.filter((r) => r.status === 'fulfilled').flatMap((r) => r.value);
            setArchivio(unici(tutti));
            setArchivioPronto(true);
        });
        return () => {
            annullato = true;
        };
    }, []);

    // Ricerca su OMDb da 3 lettere (con debounce)
    useEffect(() => {
        if (!ricercaRemota) {
            setRemoti([]);
            setErrore(null);
            return;
        }

        let annullato = false;
        const timer = setTimeout(async () => {
            try {
                const trovati = await cercaFilm(testo);
                if (!annullato) {
                    setRemoti(filtraPerInizio(trovati, testo));
                    setErrore(null);
                }
            } catch (err) {
                if (!annullato) setErrore(err.message);
            } finally {
                if (!annullato) setUltimoCercato(testo);
            }
        }, RITARDO);

        return () => {
            annullato = true;
            clearTimeout(timer);
        };
    }, [testo, ricercaRemota]);

    // Array finale: massimo 6 film che iniziano con il testo scritto
    const risultati = useMemo(
        () => unici([...remoti, ...filtraPerInizio(archivio, testo)]).slice(0, QUANTI),
        [remoti, archivio, testo]
    );

    if (!testo) return null;

    const inAttesa = ricercaRemota ? ultimoCercato !== testo : !archivioPronto;
    const nessunRisultato = !inAttesa && !errore && risultati.length === 0;

    if (nessunRisultato) {
        return (
            <div className="nessun-film" role="status">
                <p>Nessun film trovato</p>
                <img src={logoGrande} alt="Netflix" className="nessun-film-logo" />
            </div>
        );
    }

    return (
        <div className="movies-page risultati-ricerca">
            <section className="movie-row">
                <h3>Risultati per "{testo}"</h3>

                {inAttesa && risultati.length === 0 && (
                    <div className="loader" aria-label="Ricerca in corso" />
                )}

                {errore && (
                    <div className="row-error" role="alert">
                        <span>{errore}</span>
                    </div>
                )}

                <div className="movie-list">
                    {risultati.map((f) => (
                        <img
                            key={f.imdbID}
                            src={f.Poster}
                            alt={f.Title}
                            title={`${f.Title} (${f.Year})`}
                            onClick={() => setSelezionato(f)}
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                    ))}
                </div>
            </section>

            {selezionato && (
                <CommentModal film={selezionato} onClose={() => setSelezionato(null)} />
            )}
        </div>
    );
}

export default RisultatiRicerca;