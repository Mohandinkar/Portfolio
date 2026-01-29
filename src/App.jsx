
import { BrowserRouter } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import { Toaster } from 'react-hot-toast'

function App() {
  return(
    <>
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/resume" element={
  <iframe 
    src="/RESUME.pdf" 
    className="w-full h-screen"
    title="Resume"
  />
} />
      </Routes>
    </BrowserRouter>
    <Toaster position='bottom-right'
     toastOptions={{
      style: {
        background: '#363636',
        color: '#fff',
      },
    }}/>
    </>
  )
}

export default App
