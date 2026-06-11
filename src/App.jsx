import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import BrandStory from './components/BrandStory.jsx'
import Products from './components/Products.jsx'
import HowToUse from './components/HowToUse.jsx'
import DeliveryNotice from './components/DeliveryNotice.jsx'
import Testimonials from './components/Testimonials.jsx'
import FAQ from './components/FAQ.jsx'
import Footer from './components/Footer.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import CheckoutModal from './components/CheckoutModal.jsx'
import NotFound from './components/NotFound.jsx'

// The admin (with the heavy TipTap editor) is code-split so it never ships
// in the public site bundle — it loads only when visiting /admin.
const AdminDashboard = lazy(() => import('./admin/AdminDashboard.jsx'))

// Minimal path routing (no router dependency). vercel.json rewrites every
// path to index.html so deep links and the 404 view work in production.
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/admin') {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center text-gold">
            Loading…
          </div>
        }
      >
        <AdminDashboard />
      </Suspense>
    )
  }
  if (path !== '/') return <NotFound />

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandStory />
        <Products />
        <HowToUse />
        <DeliveryNotice />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />

      {/* Overlays */}
      <CartDrawer />
      <CheckoutModal />
    </>
  )
}
