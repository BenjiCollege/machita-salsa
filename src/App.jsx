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
import OrderStatusBanner from './components/OrderStatusBanner.jsx'

export default function App() {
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
      <OrderStatusBanner />
    </>
  )
}
