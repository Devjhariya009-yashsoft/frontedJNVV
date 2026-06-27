import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import UtilityBar from './components/home/UtilityBar'
import Navbar from './components/home/Navbar'
import Footer from './components/home/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Events from './pages/Events'
import Startups from './pages/Startups'
import Gallery from './pages/Gallery'
import Downloads from './pages/Downloads'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import Team from './pages/Team'
import Videos from './pages/Videos'
import Newsletter from './pages/Newsletter'
import CoffeeTableBook from './pages/CoffeeTableBook'
import AnnualReport from './pages/AnnualReport'
import Brochures from './pages/Brochures'
import ContactCTA from './components/home/ContactCTA'

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#F7F8FA', minHeight: '100vh' }}>
          <UtilityBar />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/events" element={<Events />} />
            <Route path="/startups" element={<Startups />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/team" element={<Team />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/newsletter" element={<Newsletter />} />
            <Route path="/coffee-table-book" element={<CoffeeTableBook />} />
            <Route path="/annual-report" element={<AnnualReport />} />
            <Route path="/brochures" element={<Brochures />} />
          </Routes>
          <ContactCTA />
          <Footer />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  )
}
