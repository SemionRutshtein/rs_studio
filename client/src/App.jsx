import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Intake from './pages/Intake'
import CaseStudy from './pages/CaseStudy'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/intake" element={<Intake />} />
        <Route path="/cases/:slug" element={<CaseStudy />} />
      </Routes>
      <Footer />
    </>
  )
}
