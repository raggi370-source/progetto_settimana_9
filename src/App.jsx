import { useState } from 'react';
import './App.css';
import Navbar from './sezioni/navbar';
import Heder from './sezioni/heder';
import Footer from './sezioni/footer';
import Carusel from './sezioni/carusel';
import MovieRow from './sezioni/MovieRow';
import RisultatiRicerca from './sezioni/RisultatiRicerca';

const SAGHE = ['Harry Potter', 'Avengers', 'Star Wars'];

const App = () => {
  const [valore, setValore] = useState('');
  const staCercando = valore.trim().length > 0;

  return (
    <div>
      <Navbar valore={valore} onCerca={setValore} />

      {staCercando ? (
        <RisultatiRicerca valore={valore} />
      ) : (
        <>
          <Heder />
          <Carusel />
          <div className="movies-page">
            {SAGHE.map((saga) => (
              <MovieRow key={saga} titolo={saga} />
            ))}
          </div>
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;