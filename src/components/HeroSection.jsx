import InteractivePixelPortrait, { MobileHeroAvatar } from './InteractivePixelPortrait'
import RotatingQuote from './RotatingQuote'
import Typewriter from './Typewriter'
import { narutoQuotes } from '../data/narutoQuotes'

const heroWords = ['Developer.', 'Learner.', 'Builder.']

export default function HeroSection() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="intro-container hero-layout">
        <div className="hero-copy">
          <p className="hero-label">01 / THE INTRODUCTION</p>
          <h1 id="hero-title">I'm Mohan Dinkar.</h1>
          <p className="hero-subheading">
            <Typewriter words={heroWords} viewportSelector="#hero" />
          </p>
          <p className="hero-summary">
            Computer Engineering graduate passionate about building meaningful digital experiences and solving complex problems.
          </p>
          <RotatingQuote quotes={narutoQuotes} />
          <div className="hero-actions">
            <a className="button hero-primary" href="#projects">Explore my work ↗</a>
            <a className="button hero-secondary" href="/resume">Résumé ↓</a>
          </div>
          <MobileHeroAvatar />
        </div>

        <InteractivePixelPortrait
          images={{ dark: '/illustrations/hero-dark.png', light: '/illustrations/hero-light.png' }}
          width={1086}
          height={1448}
          label="Pixel-art portrait of Mohan Dinkar in front of an orange sunset"
        />

        <div className="hero-location">
          <span>BASED IN INDIA 🇮🇳</span>
          <a href="#about">SCROLL TO EXPLORE ↓</a>
        </div>
      </div>
    </section>
  )
}
