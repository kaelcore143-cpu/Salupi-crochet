import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { ReviewsProvider } from './context/ReviewsContext.jsx'

export { paginas, tituloCompleto } from './data/seo'
export { SITE_URL, REDES } from './data/negocio'
export { WA_NUMBER } from './utils/whatsapp'

export const render = (url) =>
  renderToString(
    <StaticRouter location={url} future={{ v7_relativeSplatPath: true }}>
      <CartProvider>
        <ReviewsProvider>
          <App />
        </ReviewsProvider>
      </CartProvider>
    </StaticRouter>,
  )
