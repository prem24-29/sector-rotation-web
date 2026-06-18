import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './pages/Hero'
import Dashboard from './pages/Dashboard'
import Methodology from './pages/Methodology'
import Footer from './components/Footer'

export default function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#020817' }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/methodology" element={<Methodology />} />
      </Routes>
      <Footer />
    </div>
  )
}