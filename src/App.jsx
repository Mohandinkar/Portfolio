import { ArrowDownToLine, ArrowLeft } from 'lucide-react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'

function Resume() {
  return (
    <main className="resume-page">
      <header className="site-header">
        <div className="shell resume-header">
          <a className="button button-text" href="/#about">
            <ArrowLeft size={17} aria-hidden="true" /> Portfolio
          </a>
          <h1>Mohan Dinkar’s résumé</h1>
          <a className="button button-small" href="/resume.pdf" download>
            <ArrowDownToLine size={17} aria-hidden="true" /> Download PDF
          </a>
        </div>
      </header>
      <iframe className="resume-frame" src="/resume.pdf" title="Mohan Dinkar’s résumé" />
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="resume" element={<Resume />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
