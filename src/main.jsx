import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';
import './styles/theme.css';
import { resetRandomSeed } from './utils/random.js';

// Il generatore pseudo-casuale usato dai generatori di esercizi parte da un seed
// fisso: senza questo reset, ogni ricarica della pagina produrrebbe la stessa
// identica sequenza di esercizi "casuali".
resetRandomSeed();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
