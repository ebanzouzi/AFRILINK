import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AppProvider } from './context/CartContext.jsx' // 👈 Assure-toi que le chemin est correct !

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppProvider> {/* 👈 Enveloppe toute l'application ici */}
      <App />
    </AppProvider>
  </React.StrictMode>,
)