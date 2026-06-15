import { Mail, Link2, GitBranch, MapPin, MessageCircle } from 'lucide-react'

const SOCIALS = [
    { icon: <Mail size={18} />, label: 'Email', value: 'sarankavin304@gmail.com', href: 'mailto:sarankavin304@gmail.com', color: '#00FF66' },
    { icon: <MessageCircle size={18} />, label: 'WhatsApp', value: '+91 93445 88695', href: 'https://wa.me/919344588695', color: '#00F0FF' },
    { icon: <Link2 size={18} />, label: 'LinkedIn', value: 'linkedin.com/in/saran-ravi', href: 'https://www.linkedin.com/in/saran-ravi', color: '#00F0FF' },
    { icon: <GitBranch size={18} />, label: 'GitHub', value: 'github.com/saranrit2023', href: 'https://github.com/saranrit2023', color: '#00FF66' },
    { icon: <MapPin size={18} />, label: 'Location', value: 'Chennai, India', href: null, color: '#00FF66' },
]

export default function Contact() {
    return (
        <div style={{ padding: '4rem 1.5rem 6rem' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <div style={{ marginBottom: '3.5rem' }}>
                    <span style={{ color: '#00FF66', fontFamily: 'monospace', fontSize: '0.85rem', opacity: 0.6, display: 'block', marginBottom: '0.75rem' }}>// 05</span>
                    <h1 className="section-heading" style={{ color: '#fff', margin: '0 0 1rem' }}>Get In Touch</h1>
                    <p style={{ color: 'rgba(226,232,240,0.45)', fontSize: '0.92rem', maxWidth: 520 }}>Open to full-time placement opportunities, collaborations, and interesting cybersecurity or dev projects. Let's connect.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }} className="ct-grid">
                    {/* Left Column - Connection Portal */}
                    <div>
                        <div style={{ background: '#080810', border: '1px solid rgba(0,255,102,0.2)', borderRadius: 12, overflow: 'hidden', marginBottom: '2rem' }}>
                            <div style={{ background: 'rgba(0,255,102,0.04)', borderBottom: '1px solid rgba(0,255,102,0.1)', padding: '0.6rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57', display: 'block' }} />
                                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e', display: 'block' }} />
                                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840', display: 'block' }} />
                                <span style={{ marginLeft: 'auto', color: 'rgba(226,232,240,0.3)', fontSize: '0.7rem', fontFamily: 'monospace' }}>connect.sh</span>
                            </div>
                            <div className="terminal-body" style={{ padding: '1.5rem' }}>
                                <div style={{ color: 'rgba(226,232,240,0.4)', marginBottom: '0.4rem' }}><span style={{ color: '#00FF66' }}>$ </span>ssh guest@saranr.net</div>
                                <div style={{ color: 'rgba(226,232,240,0.35)', marginBottom: '0.3rem' }}>Connecting to secure communication node...</div>
                                <div style={{ color: 'rgba(226,232,240,0.35)', marginBottom: '0.3rem' }}>Status: CONNECTED [AES-256 encrypted]</div>
                                <div style={{ color: '#00FF66', marginTop: '0.75rem', marginBottom: '0.75rem' }}>
                                    Welcome to the Communications Terminal. Initiating protocol redirection...
                                </div>
                                <div style={{ color: 'rgba(226,232,240,0.5)', fontFamily: 'monospace', fontSize: '0.75rem', lineHeight: 1.6 }}>
                                    ACTIVE REDIRECTS:<br />
                                    [1] mailto:sarankavin304@gmail.com<br />
                                    [2] chat://wa.me/+919344588695<br />
                                    [3] https://linkedin.com/in/saran-ravi<br />
                                    [4] https://github.com/saranrit2023
                                </div>
                                <div style={{ marginTop: '1rem' }}><span style={{ color: '#00FF66' }}>$ </span><span className="cursor-blink" style={{ color: '#00FF66' }}>_</span></div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <a href="mailto:sarankavin304@gmail.com" className="neon-btn" style={{ padding: '0.85rem 1.5rem', borderRadius: 8, justifyContent: 'center', fontSize: '0.88rem' }}>
                                <Mail size={16} /> Send Email (SMTP)
                            </a>
                            <a href="https://wa.me/919344588695" target="_blank" rel="noopener noreferrer" className="neon-btn" style={{ padding: '0.85rem 1.5rem', borderRadius: 8, borderColor: '#00F0FF', color: '#00F0FF', justifyContent: 'center', fontSize: '0.88rem' }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,240,255,0.1)'; e.currentTarget.style.boxShadow = '0 0 24px rgba(0,240,255,0.3)' }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none' }}
                            >
                                <MessageCircle size={16} /> Chat on WhatsApp
                            </a>
                        </div>
                    </div>

                    {/* Right Column - Socials */}
                    <div>
                        <h2 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.75rem', marginTop: 0 }}>Contact Channels</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '2.5rem' }}>
                            {SOCIALS.map(s => <SocialRow key={s.label} s={s} />)}
                        </div>

                        {/* Open to work card */}
                        <div className="glass-card" style={{ borderRadius: 10, padding: '1.5rem', cursor: 'default' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#00FF66', boxShadow: '0 0 8px rgba(0,255,102,0.7)', animation: 'glowPulse 2s infinite' }} />
                                <span style={{ color: '#00FF66', fontFamily: 'monospace', fontSize: '0.8rem', fontWeight: 600 }}>OPEN TO WORK</span>
                            </div>
                            <p style={{ color: 'rgba(226,232,240,0.55)', fontSize: '0.82rem', lineHeight: 1.65, margin: 0 }}>
                                Actively seeking full-time placement opportunities in Cybersecurity, DevSecOps, and Software Development.
                            </p>
                            <div style={{ marginTop: '1.1rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                                {['Cybersecurity', 'DevSecOps', 'Backend Dev', 'Security Research'].map(t => <span key={t} className="tech-tag" style={{ fontSize: '0.7rem' }}>{t}</span>)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
        @media(max-width:768px){.ct-grid{grid-template-columns:1fr!important;gap:3rem!important}}
        @keyframes glowPulse{0%,100%{opacity:0.5}50%{opacity:1}}
      `}</style>
        </div>
    )
}

function SocialRow({ s }) {
    const rgb = s.color === '#00FF66' ? '0,255,102' : '0,240,255'
    const El = s.href ? 'a' : 'div'
    const isExternal = s.href && !s.href.startsWith('mailto') && !s.href.startsWith('tel')
    return (
        <El
            href={s.href || undefined}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(18,18,26,0.8)', border: `1px solid rgba(${rgb},0.1)`, borderRadius: 10, padding: '1rem 1.1rem', textDecoration: 'none', cursor: s.href ? 'pointer' : 'default', transition: 'all 0.3s ease' }}
            onMouseEnter={e => { if (s.href) { e.currentTarget.style.borderColor = `rgba(${rgb},0.4)`; e.currentTarget.style.transform = 'translateX(4px)' } }}
            onMouseLeave={e => { if (s.href) { e.currentTarget.style.borderColor = `rgba(${rgb},0.1)`; e.currentTarget.style.transform = 'none' } }}
        >
            <div style={{ width: 38, height: 38, borderRadius: 8, flexShrink: 0, background: `rgba(${rgb},0.08)`, border: `1px solid rgba(${rgb},0.18)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>{s.icon}</div>
            <div>
                <div style={{ color: 'rgba(226,232,240,0.4)', fontSize: '0.7rem', fontFamily: 'monospace', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>{s.label}</div>
                <div style={{ color: 'rgba(226,232,240,0.8)', fontSize: '0.83rem' }}>{s.value}</div>
            </div>
        </El>
    )
}
