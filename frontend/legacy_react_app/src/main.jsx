import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// L'IMPORTATION ESSENTIELLE : 
// Ceci charge les styles globaux et initialise Tailwind CSS
import './index.css'; 

// Récupération de l'élément racine du DOM
const container = document.getElementById('root');
if (!container) {
    throw new Error("L'élément racine avec l'ID 'root' est manquant dans index.html.");
}

// Création de la racine React et rendu du composant principal
createRoot(container).render(
    // StrictMode aide à repérer les problèmes potentiels
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
