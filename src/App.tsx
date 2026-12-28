import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { TowlineOverlay } from './components/TowlineOverlay'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Kapabilitas } from './sections/Kapabilitas'
import { Layanan } from './sections/Layanan'
import { SegeraHadir } from './sections/SegeraHadir'
import { Grup } from './sections/Grup'
import { Karir } from './sections/Karir'
import { Kontak } from './sections/Kontak'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-paper">
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      <Navbar />
      <TowlineOverlay />

      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Kapabilitas />
        <Layanan />
        <SegeraHadir />
        <Grup />
        <Karir />
        <Kontak />
      </main>

      <Footer />
    </div>
  )
}
