import { useState } from 'react'
import { Shield, Globe, Cpu, Award, CheckCircle, ChevronDown, ChevronUp, Building2, Calendar, MapPin } from 'lucide-react'

const INTERNSHIPS = [
    {
        role: 'Cyber Security Intern',
        company: 'Elevate Labs',
        period: 'May 2025 – June 2025',
        location: 'Bengaluru',
        color: '#00FF66',
        icon: <Shield size={17} />,
        desc: 'Conducted comprehensive network security assessments, penetration testing, and vulnerability analysis using advanced tools like Nmap, Wireshark, Metasploit, and Burp Suite. Configured intrusion detection rules, analyzed packet captures to discover anomalies, and delivered structured security reports detailing potential threat models and mitigation guidelines.',
        skills: ['Network Security', 'Vulnerability Assessment', 'Threat Analysis', 'Nmap', 'Wireshark', 'Metasploit', 'Burp Suite', 'Packet Analysis'],
    },
    {
        role: 'Web Development Intern',
        company: 'Octonet',
        period: 'Nov 2024 – Jan 2025',
        location: 'Online',
        color: '#00F0FF',
        icon: <Globe size={17} />,
        desc: 'Collaborated on building responsive, high-performance web applications using React, HTML5, CSS3, and JavaScript. Developed RESTful backend APIs, integrated database schemas, managed state using React Hooks, and successfully deployed production-ready projects on Vercel and Render while using Git/GitHub for version control and peer code reviews.',
        skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'REST APIs', 'Vercel', 'Render', 'Git/GitHub'],
    },
    {
        role: 'PCB Designing & Manufacturing Intern',
        company: 'Zettaone Technologies Pvt Ltd',
        period: 'Nov 2024 – Jan 2025',
        location: 'Krishnagiri',
        color: '#00FF66',
        icon: <Cpu size={17} />,
        desc: 'Designed schematic captures, multi-layer PCB layouts, and component footprints using industry-grade tools like Altium Designer and KiCad. Performed signal integrity verification, generated Gerber files for manufacturing, integrated hardware components, and tested prototypes using digital oscilloscopes and multimeters to debug circuit flaws.',
        skills: ['PCB Design', 'Schematic Capture', 'Altium Designer', 'KiCad', 'Prototyping', 'Hardware Integration', 'Signal Integrity', 'Gerber Generation'],
    },
]

const CERTS = [
    {
        provider: 'Cisco',
        color: '#00F0FF',
        rgb: '0,240,255',
        items: [
            'Cyber Threat Management (offline)',
            'Cybersecurity Essentials (offline)',
            'CCNA 1',
            'CCNA 2',
            'CCNA 3',
            'Cisco CyberOps',
            'Introduction to Data Science',
            'Cisco Networking',
            'Networking Essentials',
            'Introduction to Gen AI'
        ],
    },
    {
        provider: 'Edu Skills',
        color: '#00FF66',
        rgb: '0,255,102',
        items: [
            'App Development Internship',
            'Full Stack Development',
            'Google Android Developer',
            'Ethical Hacking Internship'
        ],
    },
]

export default function Experience() {
    const [open, setOpen] = useState(0)
    return (
        <div style={{ padding: '4rem 1.5rem 6rem' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                <div style={{ marginBottom: '3.5rem' }}>
                    <span style={{ color: '#00FF66', fontFamily: 'monospace', fontSize: '0.85rem', opacity: 0.6, display: 'block', marginBottom: '0.75rem' }}>// 04</span>
                    <h1 className="section-heading" style={{ color: '#fff', margin: '0 0 1rem' }}>Experience & Certifications</h1>
                    <p style={{ color: 'rgba(226,232,240,0.45)', fontSize: '0.92rem', maxWidth: 540 }}>Professional experience across cybersecurity, web development, and hardware engineering — backed by industry certifications.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }} className="exp-grid">

                    {/* Timeline */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '2rem' }}>
                            <Building2 size={18} color="#00FF66" />
                            <h2 style={{ margin: 0, color: '#fff', fontSize: '1.1rem', fontWeight: 600 }}>Professional Experience</h2>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', left: 19, top: 24, bottom: 0, width: 1, background: 'linear-gradient(to bottom,rgba(0,255,102,0.6),rgba(0,255,102,0.05))' }} />
                            {INTERNSHIPS.map((item, i) => (
                                <TLItem key={i} item={item} open={open === i} toggle={() => setOpen(open === i ? null : i)} last={i === INTERNSHIPS.length - 1} />
                            ))}
                        </div>
                    </div>

                    {/* Certs */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '2rem' }}>
                            <Award size={18} color="#00F0FF" />
                            <h2 style={{ margin: 0, color: '#fff', fontSize: '1.1rem', fontWeight: 600 }}>Certifications & Badges</h2>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {CERTS.map(g => (
                                <div key={g.provider}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.9rem' }}>
                                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: g.color, boxShadow: `0 0 8px ${g.color}` }} />
                                        <span style={{ color: g.color, fontSize: '0.78rem', fontFamily: 'monospace', fontWeight: 600, letterSpacing: '0.08em' }}>{g.provider}</span>
                                        <div style={{ flex: 1, height: 1, background: `rgba(${g.rgb},0.12)` }} />
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.5rem' }}>
                                        {g.items.map((cert, ci) => (
                                            <div key={ci} className="cert-badge" style={{ borderColor: `rgba(${g.rgb},0.15)` }}>
                                                <CheckCircle size={12} color={g.color} style={{ flexShrink: 0 }} />
                                                <span>{cert}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div style={{ marginTop: '2rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(0,255,102,0.08)', borderRadius: 10, padding: '1.25rem', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', textAlign: 'center' }}>
                            {[['14', 'Certs'], ['3', 'Internships'], ['2', 'Providers']].map(([n, l]) => (
                                <div key={l}>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#00FF66', fontFamily: 'monospace' }}>{n}</div>
                                    <div style={{ fontSize: '0.72rem', color: 'rgba(226,232,240,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 2 }}>{l}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <style>{`@media(max-width:768px){.exp-grid{grid-template-columns:1fr!important;gap:3rem!important}}`}</style>
        </div>
    )
}

function TLItem({ item, open, toggle, last }) {
    const rgb = item.color === '#00FF66' ? '0,255,102' : '0,240,255'
    return (
        <div style={{ display: 'flex', gap: '1.25rem', paddingBottom: last ? 0 : '2rem', position: 'relative' }}>
            <div style={{ flexShrink: 0, paddingTop: '0.2rem', zIndex: 1 }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: `rgba(${rgb},0.1)`, border: `2px solid ${item.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color, boxShadow: `0 0 12px rgba(${rgb},0.25)` }}>
                    {item.icon}
                </div>
            </div>
            <div style={{ flex: 1 }}>
                <div onClick={toggle} style={{ cursor: 'pointer', background: 'rgba(18,18,26,0.8)', border: `1px solid rgba(${rgb},${open ? '0.3' : '0.1'})`, borderRadius: 10, padding: '1rem 1.1rem', transition: 'all 0.3s ease' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.92rem', marginBottom: '0.2rem' }}>{item.role}</div>
                            <div style={{ color: item.color, fontSize: '0.8rem', fontFamily: 'monospace', marginBottom: '0.4rem' }}>{item.company}</div>
                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'rgba(226,232,240,0.4)', fontSize: '0.73rem', fontFamily: 'monospace' }}><Calendar size={10} /> {item.period}</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'rgba(226,232,240,0.4)', fontSize: '0.73rem', fontFamily: 'monospace' }}><MapPin size={10} /> {item.location}</span>
                            </div>
                        </div>
                        <div style={{ color: 'rgba(226,232,240,0.3)', marginTop: '0.1rem', flexShrink: 0 }}>
                            {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </div>
                    </div>
                    {open && (
                        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: `1px solid rgba(${rgb},0.08)` }}>
                            <p style={{ color: 'rgba(226,232,240,0.6)', fontSize: '0.82rem', lineHeight: 1.7, marginBottom: '0.9rem' }}>{item.desc}</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                                {item.skills.map(s => <span key={s} style={{ background: `rgba(${rgb},0.07)`, border: `1px solid rgba(${rgb},0.18)`, color: item.color, fontSize: '0.7rem', padding: '0.18rem 0.55rem', borderRadius: 9999, fontFamily: 'monospace' }}>{s}</span>)}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
