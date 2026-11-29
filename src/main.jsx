import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { ReviewsProvider } from './context/ReviewsContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* future flags: adelantan el comportamiento de React Router v7 y silencian sus warnings de consola */}
    <BrowserRouter basename="/" future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <CartProvider>
        <ReviewsProvider>
          <App />
        </ReviewsProvider>
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
