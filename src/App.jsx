import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './sezioni/navbar'
import Heder  from './sezioni/heder'
import Footer from './sezioni/footer'
import SchedeApp from './sezioni/schedeApi'
import MovieRow from './sezioni/MovieRow';
import Carusel from './sezioni/carusel'

console.log('lunghezza token:', import.meta.env.VITE_API_TOKEN?.length);


const App = () => {
  return (
    <div>
      <Navbar/>
      <Heder/>
      <Carusel />
      <div className="movies-page">
        <MovieRow titolo="Harry Potter" />
        <MovieRow titolo="Avengers" />
        <MovieRow titolo="Star Wars" />
      </div>
      
      <Footer/>
    </div>
  )
}
export default App


