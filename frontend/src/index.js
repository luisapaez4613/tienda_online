/**
 * index.js - Punto de entrada de la aplicación React
 * Monta el componente App dentro de #root y envuelve la app en StrictMode
 * para detectar prácticas no recomendadas durante el desarrollo.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Obtener el contenedor HTML con id="root" (definido en public/index.html)
const root = ReactDOM.createRoot(document.getElementById('root'));

// Renderizar la app: StrictMode ayuda a detectar efectos secundarios y código obsoleto
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

