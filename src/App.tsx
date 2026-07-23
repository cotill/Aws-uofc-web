import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Tracks from './components/Tracks'
import Events from './components/Events'
import Team from './components/Team'
import Join from './components/Join'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-aws-ink">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Tracks />
        <Events />
        <Team />
        <Join />
      </main>
      <Footer />
    </div>
  )
}
