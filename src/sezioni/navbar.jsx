import logoGrande from '../imagg/logo_intero1280px-Netflix.svg.png';
import "../css/navbar.css"

export default function Navbar({ logo, valore, onCerca }) {
  return <nav className="netflix-navbar" aria-label="Navigazione principale">
    <div className="navbar-inner">
      <a href="#home" className="netflix-logo" aria-label="Netflix home">
        <img src={logoGrande} alt="Netflix" />
      </a>
      <div className="navbar-links">
        <a href="#home">Home</a><a href="#tv-shows" className="selected">TV Shows</a><a href="#movies">Movies</a><a href="#recently-added">Recently Added</a><a href="#my-list">My List</a>
      </div>
      <div className="navbar-right">
        <div className="ricerca">
          <input
            type="search"
            placeholder="Cerca un film"
            aria-label="Cerca un film"
            value={valore}
            onChange={(e) => onCerca(e.target.value)}
          />
        </div>
        <span className="navbar-kids">KIDS</span>
        <button className="nav-icon bell" aria-label="Notifiche"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></svg></button>
        <button className="nav-icon profile" aria-label="Profilo"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0z"/></svg></button>
      </div>
    </div>
  </nav>;
}

