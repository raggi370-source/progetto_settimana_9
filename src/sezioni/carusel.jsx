import { useEffect, useState } from 'react';
import { cercaFilm, dettagliFilm } from './api';
import CommentModal from './CommentModal';
import logoN from '../imagg/1280px-Netflix_2016_N_logo.svg.png';
import "../css/carusel.css"

const SAGHE = ['Harry Potter', 'Avengers', 'Star Wars', 'Lord of the Rings'];
const QUANTI = 6;          // quanti film entrano nel carosello
const INTERVALLO = 5000;   // millisecondi tra una slide e l'altra




// Mescola un array (Fisher-Yates con Math.random)
function mescola(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

// Indice casuale diverso da quello attuale
function indiceCasuale(max, escluso) {
    if (max <= 1) return 0;
    let n;
    do {
        n = Math.floor(Math.random() * max);
    } while (n === escluso);
    return n;
}

function Carusel() {
    const [slides, setSlides] = useState([]);
    const [indice, setIndice] = useState(0);

    const [loading, setLoading] = useState(true);
    const [errore, setErrore] = useState(null);
    const [pausa, setPausa] = useState(false);
    const [selezionato, setSelezionato] = useState(null);
    const [tentativo, setTentativo] = useState(0);
    const vaiAvanti = () => setIndice((i) => (i + 1) % slides.length);
    const vaiIndietro = () => setIndice((i) => (i - 1 + slides.length) % slides.length);


    // Carica film casuali e i loro dettagli
    useEffect(() => {
        let annullato = false;
        setLoading(true);
        setErrore(null);

        async function carica() {
            try {
                const risultati = await Promise.all(SAGHE.map((s) => cercaFilm(s)));
                const tutti = risultati.flat();

                // niente doppioni
                const unici = [...new Map(tutti.map((f) => [f.imdbID, f])).values()];
                const scelti = mescola(unici).slice(0, QUANTI);



                const dettagli = await Promise.allSettled(
                    scelti.map((f) => dettagliFilm(f.imdbID))
                );
               

                const ok = dettagli
                    .filter((d) => d.status === 'fulfilled' && d.value.Poster !== 'N/A')
                    .map((d) => d.value);

                if (!annullato) {
                    setSlides(ok);
                    setIndice(Math.floor(Math.random() * ok.length) || 0);
                }
            } catch (err) {
                if (!annullato) setErrore(err.message);
            } finally {
                if (!annullato) setLoading(false);
            }
        }

        carica();
        return () => {
            annullato = true;
        };
    }, [tentativo]);

    // Timer: ogni 3 secondi passa a una slide casuale
    useEffect(() => {
        if (slides.length < 2 || pausa || selezionato) return;

        const timer = setTimeout(() => {
            setIndice((attuale) => indiceCasuale(slides.length, attuale));
        }, INTERVALLO);

        return () => clearTimeout(timer);
    }, [indice, slides.length, pausa, selezionato]);

  
    if (loading) {
        return (
            <div className="hero hero-stato">
                <div className="loader" aria-label="Caricamento" />
            </div>
        );
    }

    if (errore) {
        return (
            <div className="hero hero-stato">
                <div className="row-error" role="alert">
                    <span>{errore}</span>
                    <button onClick={() => setTentativo((n) => n + 1)}>Riprova</button>
                </div>
            </div>
        );
    }

    if (slides.length === 0) return null;

    return (
        <section
            className="hero"
            onMouseEnter={() => setPausa(true)}
            onMouseLeave={() => setPausa(false)}
        >
            {slides.map((f, i) => (
                <article
                    key={f.imdbID}
                    className={`hero-slide ${i === indice ? 'attiva' : ''}`}
                    aria-hidden={i !== indice}
                >
                    <div
                        className="hero-bg"
                        style={{ backgroundImage: `url(${f.Poster})` }}
                    />
                    <div className="hero-overlay" />

                    <img className="hero-logo" src={logoN} alt="Netflix" />

                    <div className="hero-testo">
                        <h2>{f.Title}</h2>
                        <p className="hero-meta">
                            Film
                            {f.Genre && f.Genre !== 'N/A' && <> • {f.Genre.split(',')[0]}</>}
                            {' '}• {f.Year}
                            {f.Runtime && f.Runtime !== 'N/A' && <> • {f.Runtime}</>}
                            {f.Rated && f.Rated !== 'N/A' && <> • {f.Rated}</>}
                        </p>
                        <p className="hero-trama">
                            {f.Plot && f.Plot !== 'N/A' ? f.Plot : 'Trama non disponibile.'}
                        </p>

                        <div className="hero-bottoni">
                            <button className="btn-play">▶ Riproduci</button>
                            <button className="btn-info" onClick={() => setSelezionato(f)}>
                                Altre info
                            </button>
                        </div>
                    </div>


                </article>
            ))}


            {slides.length > 1 && (
                <>
                    <button
                        className="hero-freccia sinistra"
                        onClick={vaiIndietro}
                        aria-label="Film precedente"
                    >
                        ‹
                    </button>
                    <button
                        className="hero-freccia destra"
                        onClick={vaiAvanti}
                        aria-label="Film successivo"
                    >
                        ›
                    </button>
                </>
            )}
            <div className="hero-dots">
                {slides.map((f, i) => (
                    <button
                        key={f.imdbID}
                        className={i === indice ? 'attivo' : ''}
                        onClick={() => setIndice(i)}
                        aria-label={`Vai a ${f.Title}`}
                    />
                ))}
            </div>

            {selezionato && (
                <CommentModal film={selezionato} onClose={() => setSelezionato(null)} />
            )}
        </section>
    );
}

export default Carusel;