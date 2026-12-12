import Philosophy from '@/components/Philosophy'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import Project from '@/components/Project'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <About />
        <Skills />
        <Project />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
