import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import CircuitBand from './components/CircuitBand.jsx'
import Footer from './components/Footer.jsx'
import SvgDefs from './components/SvgDefs.jsx'
import CircuitOverlay from './components/CircuitOverlay.jsx'

export default function App() {
  return (
    <div className="app">
      <SvgDefs />
      <Header />
      <CircuitOverlay />
      <main>
        <Hero />
        <Projects />
        <CircuitBand />
        <Footer />
      </main>
    </div>
  )
}
