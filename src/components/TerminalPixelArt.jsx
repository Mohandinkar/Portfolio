const artwork = {
  star: (
    <>
      <path fill="#865022" d="M11 2h2v4h2v3h7v4h-3v2h-3v2h2v5h-4v-2h-4v2H6v-5h2v-2H5v-2H2V9h7V6h2z" />
      <path fill="#ffbb62" d="M11 6h2v5h7v2h-4v2h-2v3h2v2h-2v-2h-4v2H8v-2h2v-3H8v-2H4v-2h7z" />
      <path fill="#fff0b1" d="M11 8h2v5H8v-2h3z" />
    </>
  ),
  scroll: (
    <>
      <path fill="#784222" d="M2 5h4v2h12V5h4v14h-4v-2H6v2H2z" />
      <path fill="#df8642" d="M3 7h2v10H3zm16 0h2v10h-2z" />
      <path fill="#ffdc96" d="M6 8h12v8H6z" />
      <path fill="#a75d29" d="M8 10h8v1H8zm0 3h5v1H8z" />
    </>
  ),
  fire: (
    <>
      <path fill="#923506" d="M11 2h3v4h2v3h3v3h2v7h-3v3H7v-2H4v-8h3v-3h2V6h2z" />
      <path fill="#ff7a18" d="M11 6h2v4h3v3h3v5h-3v2H8v-2H6v-4h3v-3h2z" />
      <path fill="#ffd98f" d="M11 12h3v3h2v3h-3v2h-2v-2H9v-3h2z" />
    </>
  ),
  sphere: (
    <>
      <path fill="#14467d" d="M8 3h8v2h3v3h2v8h-2v3h-3v2H8v-2H5v-3H3V8h2V5h3z" />
      <path fill="#2986cf" d="M8 5h8v2h3v9h-2v3H8v-2H6v-3H5V9h3z" />
      <path fill="#75d5fb" d="M10 6h5v2h-5v2H8v4H6v-4h2V8h2zm5 5h3v5h-3v2h-5v-2h5z" />
      <path fill="#d4f5ff" d="M10 10h5v2h-2v2h-3z" />
    </>
  ),
  bowl: (
    <>
      <path fill="#95532c" d="M4 9h16v2h2v3h-2v3h-2v3h-3v2H9v-2H6v-3H4v-3H2v-3h2z" />
      <path fill="#ffcb7b" d="M5 11h14v3H5z" />
      <path fill="#dc672f" d="M5 15h14v2h-2v2h-3v1h-4v-1H7v-2H5z" />
      <path fill="#fff0bc" d="M7 11h4v1H7zm6 1h4v1h-4zM14 3h2v6h-2zm4-1h2v6h-2z" />
    </>
  ),
  lock: (
    <path fill="currentColor" fillRule="evenodd" d="M8 3h8v2h2v6h2v10H4V11h2V5h2zm0 8h8V6H8zm3 3h2v4h-2z" />
  ),
}

export function TerminalPixelArt({ kind }) {
  return (
    <svg className="retro-art" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
      {artwork[kind]}
    </svg>
  )
}

export function TerminalEffect({ effect }) {
  if (!effect || effect === 'aura') return null

  return (
    <span className="retro-effect" data-effect={effect}>
      <TerminalPixelArt kind={effect} />
      {effect !== 'scroll' && <i />}
    </span>
  )
}

export function LeafEmblem() {
  return (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 10.5 25 7m-3 3.5a8.4 8.4 0 1 0-12 11L3 23l2.5-6.5M22 10.5a7 7 0 0 1-5 11.5c-3.6 0-6.6-2.7-6.6-6.1 0-2.7 2.1-4.8 4.9-4.8 2.1 0 3.7 1.4 3.7 3.2 0 1.5-1.2 2.6-2.6 2.6-1.1 0-1.9-.7-1.9-1.6" />
    </svg>
  )
}
