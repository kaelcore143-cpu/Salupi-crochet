import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import WhatsAppBubble from './components/WhatsAppBubble'
import ErrorBoundary from './components/ErrorBoundary'
import Seo from './components/Seo'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Search from './pages/Search'
import ProductDetail from './pages/ProductDetail'
import Offers from './pages/Offers'
import CartPage from './pages/CartPage'
import About from './pages/About'
import Contact from './pages/Contact'
import Works from './pages/Works'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

function App() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-screen flex-col bg-salupi-bg text-salupi-brown">
        <Seo />
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<Catalog />} />
              <Route path="/categoria/:categoryId" element={<Catalog />} />
              <Route path="/buscar" element={<Search />} />
              <Route path="/producto/:slug" element={<ProductDetail />} />
              <Route path="/ofertas" element={<Offers />} />
              <Route path="/carrito" element={<CartPage />} />
              <Route path="/nosotros" element={<About />} />
              <Route path="/trabajos" element={<Works />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="/terminos" element={<Legal tipo="terminos" />} />
              <Route path="/privacidad" element={<Legal tipo="privacidad" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
        </main>
        <Footer />
        <WhatsAppBubble />
      </div>
    </ErrorBoundary>
  )
}

export default App
