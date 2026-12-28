import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { ReviewsProvider } from './context/ReviewsContext.jsx'
import '@fontsource/norican/latin-400.css'
import '@fontsource-variable/figtree/wght.css'
import './index.css'

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    {/* future flags: adelantan el comportamiento de React Router v7 y silencian sus warnings de consola */}
    <BrowserRouter basename="/" future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <CartProvider>
        <ReviewsProvider>
          <App />
        </ReviewsProvider>
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
)

// En producción el HTML ya viene generado; /buscar depende de ?q= y se pinta en el navegador.
if (root.firstElementChild && !window.location.pathname.startsWith('/buscar')) ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
