import { useEffect, useState } from 'react';
import { getCommenti, inviaCommento, eliminaCommento } from './api';
import "../css/modale.css"
function CommentModal({ film, onClose }) {
    const [commenti, setCommenti] = useState([]);
    const [testo, setTesto] = useState('');
    const [voto, setVoto] = useState('1');
    const [messaggio, setMessaggio] = useState(null); // { tipo, testo }
    const [loading, setLoading] = useState(true);
    const [refresh, setRefresh] = useState(0);
    const [erroreCarico, setErroreCarico] = useState(null);

    // Carica le recensioni del film
    useEffect(() => {
        let annullato = false;
        setLoading(true);
        setErroreCarico(null);

        getCommenti(film.imdbID)
            .then((dati) => {
                if (!annullato) setCommenti(dati);
            })
            .catch((err) => {
                if (!annullato) setErroreCarico(err.message);
            })
            .finally(() => {
                if (!annullato) setLoading(false);
            });

        return () => {
            annullato = true;
        };
    }, [film.imdbID, refresh]);

    // Chiudi con ESC e blocca lo scroll della pagina
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!testo.trim()) return;

        try {
            await inviaCommento(film.imdbID, testo.trim(), voto);
            setMessaggio({ tipo: 'ok', testo: 'Recensione inviata!' });
            setTesto('');
            setVoto('1');
            setRefresh((n) => n + 1);
        } catch (err) {
            setMessaggio({ tipo: 'errore', testo: err.message });
        }
    };

    const handleDelete = async (id) => {
        try {
            await eliminaCommento(id);
            setMessaggio({ tipo: 'ok', testo: 'Recensione eliminata.' });
            setRefresh((n) => n + 1);
        } catch (err) {
            setMessaggio({ tipo: 'errore', testo: err.message });
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal-box"
                role="dialog"
                aria-modal="true"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-header">
                    <h4>
                        {film.Title} ({film.Year})
                    </h4>
                    <button className="modal-close" onClick={onClose} aria-label="Chiudi">
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="recensione">Recensione</label>
                    <input
                        id="recensione"
                        type="text"
                        placeholder="Inserisci qui il testo"
                        value={testo}
                        onChange={(e) => setTesto(e.target.value)}
                    />

                    <label htmlFor="valutazione">Valutazione</label>
                    <select
                        id="valutazione"
                        value={voto}
                        onChange={(e) => setVoto(e.target.value)}
                    >
                        {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n}>
                                {n}
                            </option>
                        ))}
                    </select>

                    <button type="submit" className="btn-invia">
                        Invia
                    </button>
                </form>

                {messaggio && (
                    <div className={`modal-alert ${messaggio.tipo}`}>{messaggio.testo}</div>
                )}

                {loading ? (
                    <div className="loader" aria-label="Caricamento recensioni" />
                ) : erroreCarico ? (
                    <div className="modal-alert errore" role="alert">
                        {erroreCarico}{' '}
                        <button className="btn-retry" onClick={() => setRefresh((n) => n + 1)}>
                            Riprova
                        </button>
                    </div>
                ) : commenti.length === 0 ? (
                    <p className="modal-info">Nessuna recensione per questo film.</p>
                ) : (
                    <ul className="modal-comments">
                        {commenti.map((c) => (
                            <li key={c._id}>
                                <span className="badge-rate">{c.rate}</span>
                                <span className="comment-text">{c.comment}</span>
                                <button className="btn-elimina" onClick={() => handleDelete(c._id)}>
                                    Elimina
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );

}
export default CommentModal;