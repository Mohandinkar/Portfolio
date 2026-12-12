import RetroTerminal from './RetroTerminal'
import SpotlightHeading from './SpotlightHeading'

export default function Philosophy() {
  return (
    <section id="arcade" className="shell beyond-code" aria-labelledby="beyond-code-title">
      <header className="beyond-code-heading">
        <p className="eyebrow">05 / THE ARCADE</p>
        <SpotlightHeading className="section-title" id="beyond-code-title">Curiosity unlocked.</SpotlightHeading>
      </header>
      <RetroTerminal />
    </section>
  )
}
