import { useMotion } from './lib/motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Intro from './components/Intro'
import CategoryNav from './components/CategoryNav'
import Collections from './components/Collections'
import Gallery from './components/Gallery'
import Rooms from './components/Rooms'
import About from './components/About'
import Trust from './components/Trust'
import Showroom from './components/Showroom'
import Contact from './components/Contact'
import MobileBar from './components/MobileBar'

export default function App() {
  useMotion()
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Intro />
        <div className="collections">
          <CategoryNav />
          <Collections />
        </div>
        <Gallery />
        <Rooms />
        <About />
        <Trust />
        <Showroom />
      </main>
      <Contact />
      <MobileBar />
    </>
  )
}
