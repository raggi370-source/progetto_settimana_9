# 1. Base: gallerie con fetch OMDb
git add src/sezioni/MovieRow.jsx src/sezioni/api.jsx src/App.jsx src/App.css
git commit -m "feat: gallerie film con fetch da OMDb API"

# 2. Modale recensioni
git add src/sezioni/CommentModal.jsx
git commit -m "feat: modale recensioni film"

# 3. Extra: Loader
git add -p src/sezioni/MovieRow.jsx src/App.css
git commit -m "feat(extra): loader di caricamento"

# 4. Extra: Gestione errori
git add -p src/sezioni/api.jsx src/sezioni/MovieRow.jsx src/App.css
git commit -m "feat(extra): gestione errori con messaggi chiari e pulsante Riprova"

# 5. Extra: Carosello
git add src/sezioni/carusel.jsx
git add -p src/App.jsx src/App.css src/sezioni/api.jsx
git commit -m "feat(extra): carosello casuale con frecce e cambio ogni 5 secondi"

# 6. Ricerca live
git add src/sezioni/RicercaLive.jsx src/sezioni/navbar.jsx
git add -p src/App.css src/sezioni/api.jsx
git commit -m "feat: ricerca live con filtro sui titoli che iniziano con il testo"








