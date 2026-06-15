import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Terminal, Menu, X } from 'lucide-react'

const LINKS = [
    { to: '/', label: '~/about' },
    { to: '/projects', label: '~/projects' },
    { to: '/experience', label: '~/experience' },
    { to: '/contact', label: '~/contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', fn)
        return () => window.removeEventListener('scroll', fn)
    }, [])

    return (
        <header style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
            background: scrolled ? 'rgba(10,10,15,0.94)' : 'rgba(10,10,15,0.6)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: scrolled ? '1px solid rgba(0,255,102,0.12)' : '1px solid transparent',
            transition: 'all 0.3s ease',
        }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
                    {/* Logo */}
                    <NavLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <div style={{
                            background: 'rgba(0,255,102,0.1)', border: '1px solid rgba(0,255,102,0.3)',
                            borderRadius: 8, padding: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                            <Terminal size={18} color="#00FF66" />
                        </div>
                        <span style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 600, fontSize: '0.95rem', color: '#fff', letterSpacing: '0.04em' }}>
                            saran<span style={{ color: '#00FF66' }}>_r</span>
                        </span>
                    </NavLink>

                    {/* Desktop nav */}
                    <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desk-nav">
                        {LINKS.map(l => (
                            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                                {l.label}
                            </NavLink>
                        ))}
                        <a
                            href="https://github.com/saranrit2023"
                            target="_blank" rel="noopener noreferrer"
                            className="neon-btn"
                            style={{ padding: '0.45rem 1.1rem', borderRadius: 6, fontSize: '0.78rem' }}
                        >
                            GitHub
                        </a>
                    </nav>

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setOpen(o => !o)}
                        className="mob-btn"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#00FF66', padding: 4 }}
                    >
                        {open ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {open && (
                <div style={{
                    background: 'rgba(10,10,15,0.98)', backdropFilter: 'blur(20px)',
                    borderBottom: '1px solid rgba(0,255,102,0.1)',
                    padding: '1rem 1.5rem 1.5rem',
                    display: 'flex', flexDirection: 'column', gap: '1rem',
                }}>
                    {LINKS.map(l => (
                        <NavLink
                            key={l.to} to={l.to} end={l.to === '/'}
                            onClick={() => setOpen(false)}
                            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                            style={{ fontSize: '0.9rem' }}
                        >
                            {l.label}
                        </NavLink>
                    ))}
                </div>
            )}

            <style>{`
        @media(max-width:768px){.desk-nav{display:none!important}}
        @media(min-width:769px){.mob-btn{display:none!important}}
      `}</style>
        </header>
    )
}
