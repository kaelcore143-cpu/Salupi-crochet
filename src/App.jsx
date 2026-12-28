import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import WhatsAppBubble from './components/WhatsAppBubble'
import ErrorBoundary from './components/ErrorBoundary'
import { SkeletonPage } from './components/Skeleton'

// code-splitting por ruta: mientras carga el chunk se ve skeleton (no spinner, no vacío)
const Home = lazy(() => import('./pages/Home'))
const Catalog = lazy(() => import('./pages/Catalog'))
const Search = lazy(() => import('./pages/Search'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const Offers = lazy(() => import('./pages/Offers'))
const CartPage = lazy(() => import('./pages/CartPage'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))

function App() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-screen flex-col bg-salupi-bg text-salupi-brown">
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<SkeletonPage />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<Catalog />} />
              <Route path="/categoria/:categoryId" element={<Catalog />} />
              <Route path="/buscar" element={<Search />} />
              <Route path="/producto/:slug" element={<ProductDetail />} />
              <Route path="/ofertas" element={<Offers />} />
              <Route path="/carrito" element={<CartPage />} />
              <Route path="/nosotros" element={<About />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="/terminos" element={<Legal tipo="terminos" />} />
              <Route path="/privacidad" element={<Legal tipo="privacidad" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <WhatsAppBubble />
      </div>
    </ErrorBoundary>
  )
}

export default App
