import { HashRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar'
import Home from './pages/home'
import Projects from './pages/projects'
import Experience from './pages/experience'
import Contact from './pages/contact'

export default function App() {
    return (
        <HashRouter>
            <div style={{ position: 'relative', minHeight: '100vh', background: '#0a0a0f' }}>
                <div className="grid-overlay" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }} />
                <Navbar />
                <main style={{ paddingTop: '72px', position: 'relative', zIndex: 1 }}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route path="/experience" element={<Experience />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>
            </div>
        </HashRouter>
    )
}
