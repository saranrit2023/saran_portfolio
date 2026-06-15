import { ExternalLink, GitBranch, Leaf, Globe, Bot, Calendar, ArrowUpRight } from 'lucide-react'

const PROJECTS = [
    {
        id: 1,
        title: 'I.R.I.S',
        subtitle: 'Cyber Security Agentic AI',
        period: 'Jan 2026 – Mar 2026',
        icon: <Bot size={22} />,
        color: '#00FF66',
        tags: ['Java', 'AI', 'Linux', 'Cybersecurity', 'Ollama', 'Gemini'],
        description: 'A Java-based Linux voice assistant with a hybrid AI engine that switches between cloud APIs (Gemini/Grok) and local LLMs (Ollama) for 100% offline availability. Integrates a specialized security suite for automated network scanning and file analysis.',
        highlights: ['Hybrid AI: cloud + Ollama local LLM', '100% offline availability fallback', 'Voice-driven network scanning', 'File analysis automation', 'Natural language DevOps commands'],
        github: 'https://github.com/saranrit2023',
        featured: true,
    },
    {
        id: 2,
        title: 'Plant Disease Detection',
        subtitle: 'AI-Based Crop Diagnostics',
        period: 'Feb 2025 – Mar 2025',
        icon: <Leaf size={22} />,
        color: '#00F0FF',
        tags: ['Python', 'AI', 'Image Classification', 'ML'],
        description: 'An AI-powered plant disease detection system using image classification techniques to diagnose crop issues. Farmers can upload plant images and receive instant disease predictions.',
        highlights: ['Deep learning image classifier', 'Instant disease prediction', 'Farmer-focused UI', 'Multi-disease support'],
        github: 'https://github.com/saranrit2023',
    },
    {
        id: 3,
        title: 'FarmZone',
        subtitle: 'Smart Farming Full-Stack App',
        period: 'Aug 2024 – Oct 2024',
        icon: <Globe size={22} />,
        color: '#00FF66',
        tags: ['React', 'Full-Stack', 'JavaScript', 'Figma', 'Database'],
        description: 'Full-stack smart farming application integrating a polished frontend, backend, and database layer for seamless user experience. UI/UX designed in Figma.',
        highlights: ['Full-stack: frontend + backend + DB', 'Responsive smart farming dashboard', 'Figma UI/UX design', 'Real-time data integration'],
        github: 'https://github.com/saranrit2023/Farm-Zone-Web',
    },
]

export default function Projects() {
    return (
        <div style={{ padding: '4rem 1.5rem 6rem' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <div style={{ marginBottom: '3.5rem' }}>
                    <span style={{ color: '#00FF66', fontFamily: 'monospace', fontSize: '0.85rem', opacity: 0.6, display: 'block', marginBottom: '0.75rem' }}>// 03</span>
                    <h1 className="section-heading" style={{ color: '#fff', margin: '0 0 1rem' }}>Projects</h1>
                    <p style={{ color: 'rgba(226,232,240,0.45)', fontSize: '0.92rem', maxWidth: 560 }}>Building intelligent tools at the intersection of AI, cybersecurity, and full-stack development.</p>
                </div>

                {/* Featured */}
                <div className="glass-card" style={{ borderRadius: 14, overflow: 'hidden', marginBottom: '2rem', cursor: 'default' }}>
                    <div style={{ padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start', position: 'relative' }} className="feat-grid">
                        <div style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'rgba(0,255,102,0.1)', border: '1px solid rgba(0,255,102,0.3)', borderRadius: 6, padding: '0.2rem 0.7rem', fontSize: '0.7rem', color: '#00FF66', fontFamily: 'monospace', letterSpacing: '0.08em' }}>FEATURED</div>

                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                                <div style={{ width: 46, height: 46, borderRadius: 10, background: 'rgba(0,255,102,0.08)', border: '1px solid rgba(0,255,102,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00FF66' }}><Bot size={22} /></div>
                                <div>
                                    <div style={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem', letterSpacing: '-0.01em' }}>I.R.I.S</div>
                                    <div style={{ color: 'rgba(226,232,240,0.45)', fontSize: '0.75rem', fontFamily: 'monospace' }}>Cyber Security Agentic AI</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1.25rem', color: 'rgba(226,232,240,0.4)', fontSize: '0.78rem', fontFamily: 'monospace' }}>
                                <Calendar size={12} /> Jan 2026 – Mar 2026
                            </div>
                            <p style={{ color: 'rgba(226,232,240,0.6)', lineHeight: 1.75, fontSize: '0.875rem', marginBottom: '1.5rem' }}>{PROJECTS[0].description}</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                                {PROJECTS[0].tags.map(t => <span key={t} className="tech-tag">{t}</span>)}
                            </div>
                            <a href={PROJECTS[0].github} target="_blank" rel="noopener noreferrer" className="neon-btn" style={{ padding: '0.55rem 1.2rem', borderRadius: 6, fontSize: '0.8rem' }}>
                                <GitBranch size={14} /> GitHub
                            </a>
                        </div>

                        <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 10, border: '1px solid rgba(0,255,102,0.08)', padding: '1.25rem' }}>
                            <div style={{ color: '#00FF66', fontFamily: 'monospace', fontSize: '0.72rem', marginBottom: '1rem', opacity: 0.7, letterSpacing: '0.06em' }}>KEY FEATURES</div>
                            {PROJECTS[0].highlights.map((h, i) => (
                                <div key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'flex-start', fontSize: '0.83rem' }}>
                                    <span style={{ color: '#00FF66', fontFamily: 'monospace', flexShrink: 0, marginTop: 2 }}>▹</span>
                                    <span style={{ color: 'rgba(226,232,240,0.65)', lineHeight: 1.5 }}>{h}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Other projects */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1.5rem' }} className="proj-grid">
                    {PROJECTS.slice(1).map(p => <ProjectCard key={p.id} p={p} />)}
                </div>
            </div>
            <style>{`
        @media(max-width:768px){.feat-grid{grid-template-columns:1fr!important;gap:1.5rem!important}.proj-grid{grid-template-columns:1fr!important}}
      `}</style>
        </div>
    )
}

function ProjectCard({ p }) {
    const rgb = p.color === '#00FF66' ? '0,255,102' : '0,240,255'
    return (
        <div className="glass-card" style={{ borderRadius: 12, padding: '1.75rem', cursor: 'default' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{ width: 40, height: 40, borderRadius: 9, background: `rgba(${rgb},0.08)`, border: `1px solid rgba(${rgb},0.18)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: p.color }}>{p.icon}</div>
                    <div>
                        <div style={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>{p.title}</div>
                        <div style={{ color: 'rgba(226,232,240,0.4)', fontSize: '0.72rem', fontFamily: 'monospace' }}>{p.subtitle}</div>
                    </div>
                </div>
                <a href={p.github} target="_blank" rel="noopener noreferrer"
                    style={{ color: 'rgba(226,232,240,0.3)', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = p.color}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(226,232,240,0.3)'}
                ><ArrowUpRight size={18} /></a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.9rem', color: 'rgba(226,232,240,0.35)', fontSize: '0.75rem', fontFamily: 'monospace' }}>
                <Calendar size={11} /> {p.period}
            </div>
            <p style={{ color: 'rgba(226,232,240,0.55)', fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>{p.description}</p>
            <div style={{ marginBottom: '1.25rem' }}>
                {p.highlights.map((h, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.4rem', fontSize: '0.78rem', alignItems: 'flex-start' }}>
                        <span style={{ color: p.color, fontFamily: 'monospace', marginTop: 1, flexShrink: 0 }}>▹</span>
                        <span style={{ color: 'rgba(226,232,240,0.55)' }}>{h}</span>
                    </div>
                ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
                {p.tags.map(t => <span key={t} style={{ background: `rgba(${rgb},0.06)`, border: `1px solid rgba(${rgb},0.15)`, color: p.color, fontSize: '0.7rem', padding: '0.18rem 0.55rem', borderRadius: 9999, fontFamily: 'monospace' }}>{t}</span>)}
            </div>
            <a href={p.github} target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.45rem 0.9rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 6, color: 'rgba(226,232,240,0.6)', fontSize: '0.76rem', textDecoration: 'none', fontFamily: 'monospace', transition: 'all 0.2s ease' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = p.color + '66'; e.currentTarget.style.color = p.color }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(226,232,240,0.6)' }}
            >
                <GitBranch size={13} /> GitHub
            </a>
        </div>
    )
}
