import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import FixedBackground from './components/FixedBackground'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ThePractice from './pages/ThePractice'
import OurServices from './pages/OurServices'
import Contact from './pages/Contact'
import Testimonials from './pages/Testimonials'
import OfficeTour from './pages/OfficeTour'
import ReviewUs from './pages/ReviewUs'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <div className="site">
      <FixedBackground />
      <ScrollToTop />
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/the-practice" element={<ThePractice />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/office-tour" element={<OfficeTour />} />
          <Route path="/our-services" element={<OurServices />} />
          <Route path="/review-us" element={<ReviewUs />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
