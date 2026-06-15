import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Code2, Shield, Globe, GitBranch, Palette, Terminal, ArrowRight, BookOpen, Award, Zap, Users, Cpu } from 'lucide-react'

const ROLES = ['IT Engineer', 'Cybersecurity Enthusiast', 'DevSecOps Practitioner', 'Linux Specialist']
const TAGS = ['Ethical Hacking', 'DevSecOps', 'Network Security', 'Linux', 'Java', 'Python']

const SKILLS = [
    { icon: <Code2 size={18} />, title: 'Programming', color: '#00FF66', items: ['Java (LeetCode 410+)', 'Python', 'C++', 'C'], note: 'CodeChef 1404 rated' },
    { icon: <Shield size={18} />, title: 'Cybersecurity', color: '#00F0FF', items: ['Nmap', 'Wireshark', 'Metasploit', 'Burp Suite', 'Snort', 'John the Ripper', 'Hydra', 'OWASP ZAP'] },
    { icon: <Terminal size={18} />, title: 'OS & Linux', color: '#00FF66', items: ['Kali Linux', 'Parrot OS', 'Linux CLI', 'Shell Scripting'] },
    { icon: <Globe size={18} />, title: 'Web Dev', color: '#00F0FF', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'TailwindCSS'] },
    { icon: <GitBranch size={18} />, title: 'DevOps & Tools', color: '#00FF66', items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Render'] },
    { icon: <Palette size={18} />, title: 'Design', color: '#00F0FF', items: ['Figma', 'Canva', 'Photoshop'] },
]

const STATS = [
    { value: '7.83', label: 'CGPA', icon: <BookOpen size={15} /> },
    { value: '410+', label: 'LeetCode', icon: <Code2 size={15} /> },
    { value: '1404', label: 'CodeChef', icon: <Award size={15} /> },
    { value: '3+', label: 'Internships', icon: <Zap size={15} /> },
]

function Typer({ words }) {
    const [idx, setIdx] = useState(0)
    const [chars, setChars] = useState(0)
    const [del, setDel] = useState(false)

    useEffect(() => {
        const word = words[idx]
        if (!del && chars < word.length) {
            const t = setTimeout(() => setChars(c => c + 1), 70); return () => clearTimeout(t)
        }
        if (!del && chars === word.length) {
            const t = setTimeout(() => setDel(true), 2000); return () => clearTimeout(t)
        }
        if (del && chars > 0) {
            const t = setTimeout(() => setChars(c => c - 1), 40); return () => clearTimeout(t)
        }
        if (del && chars === 0) { setDel(false); setIdx(i => (i + 1) % words.length) }
    }, [chars, del, idx, words])

    return (
        <span style={{ color: '#00FF66', fontFamily: "'JetBrains Mono',monospace" }}>
            {words[idx].slice(0, chars)}<span className="cursor-blink">|</span>
        </span>
    )
}

const S = ({ style, children, ...p }) => <span style={style} {...p}>{children}</span>

export default function Home() {
    return (
        <div>
            {/* ── Hero ── */}
            <section style={{ minHeight: 'calc(100vh - 72px)', display: 'flex', alignItems: 'center', padding: '4rem 1.5rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, background: 'radial-gradient(circle,rgba(0,255,102,0.06) 0%,transparent 70%)', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: 400, height: 400, background: 'radial-gradient(circle,rgba(0,240,255,0.04) 0%,transparent 70%)', pointerEvents: 'none' }} />

                <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="hero-grid">

                        {/* Left */}
                        <div>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                                <span className="tech-tag" style={{ fontSize: '0.73rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <span className="glow-pulse" style={{ display: 'inline-block', width: 7, height: 7, background: '#00FF66', borderRadius: '50%' }} />
                                    Available for opportunities
                                </span>
                            </div>

                            <h1 style={{ fontSize: 'clamp(2.4rem,5vw,3.75rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, margin: '0 0 0.75rem', color: '#fff' }}>
                                Saran R
                            </h1>

                            <div style={{ fontSize: 'clamp(1rem,2.5vw,1.35rem)', color: 'rgba(226,232,240,0.6)', marginBottom: '1.5rem', minHeight: '2em' }}>
                                <Typer words={ROLES} />
                            </div>

                            <p style={{ color: 'rgba(226,232,240,0.55)', lineHeight: 1.75, fontSize: '0.95rem', maxWidth: 520, marginBottom: '2rem' }}>
                                3rd-year B.Tech IT student at{' '}
                                <span style={{ color: 'rgba(226,232,240,0.8)' }}>Chennai Institute of Technology</span>.
                                Passionate about ethical hacking, DevSecOps, and AI-driven security tooling.
                                Captain of the College Volleyball &amp; Kabaddi teams.
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
                                {TAGS.map(t => <span key={t} className="tech-tag">{t}</span>)}
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <Link to="/projects" className="neon-btn" style={{ padding: '0.7rem 1.6rem', borderRadius: 6, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                    View Projects <ArrowRight size={15} />
                                </Link>
                                <Link to="/contact" style={{
                                    padding: '0.7rem 1.6rem', borderRadius: 6,
                                    border: '1px solid rgba(255,255,255,0.12)',
                                    color: 'rgba(226,232,240,0.75)', textDecoration: 'none',
                                    fontSize: '0.875rem', fontFamily: "'JetBrains Mono',monospace",
                                    letterSpacing: '0.06em', transition: 'all 0.3s ease',
                                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,240,255,0.4)'; e.currentTarget.style.color = '#00F0FF' }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(226,232,240,0.75)' }}
                                >
                                    Contact Me
                                </Link>
                            </div>
                        </div>

                        {/* Right — terminal */}
                        <div className="float-anim">
                            <div style={{ background: '#080810', border: '1px solid rgba(0,255,102,0.2)', borderRadius: 12, overflow: 'hidden', boxShadow: '0 0 40px rgba(0,255,102,0.08), 0 20px 60px rgba(0,0,0,0.5)' }}>
                                <div style={{ background: 'rgba(0,255,102,0.04)', borderBottom: '1px solid rgba(0,255,102,0.1)', padding: '0.6rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#ff5f57', display: 'block' }} />
                                    <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#ffbd2e', display: 'block' }} />
                                    <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#28c840', display: 'block' }} />
                                    <span style={{ marginLeft: 'auto', color: 'rgba(226,232,240,0.3)', fontSize: '0.7rem', fontFamily: 'monospace' }}>saran@portfolio ~</span>
                                </div>
                                <div className="terminal-body" style={{ padding: '1.5rem' }}>
                                    <TL prompt cmd="whoami" /><TL out="saran_r — IT Engineer & Cyber Enthusiast" c="#00FF66" />
                                    <TL prompt cmd="cat education.txt" />
                                    <TL out="BTech IT @ Chennai Institute of Technology" />
                                    <TL out="CGPA: 7.83  |  Year: 3rd  |  2023-present" c="rgba(226,232,240,0.45)" />
                                    <TL prompt cmd="ls skills/" />
                                    <div style={{ color: '#00F0FF', marginBottom: '0.5rem', lineHeight: 1.8 }}>
                                        Java  Python  C++  Nmap  Wireshark<br />
                                        Kali  Metasploit  Git  React  Figma
                                    </div>
                                    <TL prompt cmd="cat achievements.log" />
                                    <TL out="LeetCode: 410+ problems solved" c="#00FF66" />
                                    <TL out="CodeChef: 1404 rated" c="#00FF66" />
                                    <TL out="Team Captain: Volleyball & Kabaddi" c="#00F0FF" />
                                    <TL prompt cmd="./run_portfolio.sh" />
                                    <TL out="[200 OK] Portfolio initialized ✓" c="#00FF66" />
                                    <div style={{ color: 'rgba(226,232,240,0.35)', marginTop: '0.4rem' }}>
                                        <span style={{ color: '#00FF66' }}>$ </span>
                                        <span className="cursor-blink" style={{ color: '#00FF66', fontSize: '1rem' }}>_</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <style>{`@media(max-width:768px){.hero-grid{grid-template-columns:1fr!important;gap:2.5rem!important}}`}</style>
            </section>

            {/* ── Stats ── */}
            <section style={{ padding: '0 1.5rem 4rem' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div className="glass" style={{ borderRadius: 12, padding: '1.5rem 2rem', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem' }} id="stats-grid">
                        {STATS.map(s => (
                            <div key={s.label} style={{ textAlign: 'center', padding: '0.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'center', color: '#00FF66', marginBottom: '0.4rem', opacity: 0.7 }}>{s.icon}</div>
                                <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff', fontFamily: "'JetBrains Mono',monospace", letterSpacing: '-0.02em' }}>{s.value}</div>
                                <div style={{ fontSize: '0.72rem', color: 'rgba(226,232,240,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '0.2rem' }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <style>{`@media(max-width:480px){#stats-grid{grid-template-columns:repeat(2,1fr)!important}}`}</style>
            </section>

            {/* ── About ── */}
            <section style={{ padding: '2rem 1.5rem 5rem' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }} className="about-grid">

                        {/* Bio */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                                <span style={{ color: '#00FF66', fontFamily: 'monospace', fontSize: '0.85rem', opacity: 0.6 }}>// 01</span>
                                <h2 className="section-heading" style={{ margin: 0, color: '#fff' }}>About Me</h2>
                            </div>
                            <p style={{ color: 'rgba(226,232,240,0.6)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                                3rd-year B.Tech IT student at Chennai Institute of Technology with a passion for cybersecurity and DevSecOps. I thrive at the intersection of offensive security and engineering — from building Java-based AI security assistants to automating vulnerability assessments.
                            </p>
                            <p style={{ color: 'rgba(226,232,240,0.6)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                                Outside the terminal, I lead my college's Volleyball and Kabaddi teams as captain — coordinating strategy and driving performance under pressure.
                            </p>
                            {[['Education', 'BTech IT @ Chennai Institute of Technology'], ['Location', 'Chennai, India'], ['CGPA', '7.83'], ['Sport Role', 'Team Captain — Volleyball & Kabaddi'], ['Status', '3rd Year (2023 – Present)']].map(([k, v]) => (
                                <div key={k} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
                                    <span style={{ color: '#00FF66', fontFamily: 'monospace', minWidth: 90, flexShrink: 0 }}>{k}:</span>
                                    <span style={{ color: 'rgba(226,232,240,0.7)' }}>{v}</span>
                                </div>
                            ))}
                        </div>

                        {/* Interest cards */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[
                                { icon: <Shield size={18} />, title: 'Cybersecurity', desc: 'Network security, penetration testing, threat analysis, and vulnerability assessments using industry-standard tools.', c: '#00FF66' },
                                { icon: <Cpu size={18} />, title: 'DevSecOps', desc: 'Integrating security into DevOps pipelines. Building agentic AI security tools that automate complex workflows.', c: '#00F0FF' },
                                { icon: <Users size={18} />, title: 'Leadership', desc: 'Team captain for volleyball and kabaddi — applying strategic thinking and coordination both on and off the field.', c: '#00FF66' },
                            ].map(item => (
                                <div key={item.title} className="glass-card" style={{ borderRadius: 10, padding: '1.25rem', display: 'flex', gap: '1rem', cursor: 'default' }}>
                                    <div style={{ width: 38, height: 38, borderRadius: 8, flexShrink: 0, background: `rgba(${item.c === '#00FF66' ? '0,255,102' : '0,240,255'},0.1)`, border: `1px solid rgba(${item.c === '#00FF66' ? '0,255,102' : '0,240,255'},0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.c }}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <div style={{ color: '#fff', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.92rem' }}>{item.title}</div>
                                        <div style={{ color: 'rgba(226,232,240,0.5)', fontSize: '0.82rem', lineHeight: 1.6 }}>{item.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr!important;gap:2.5rem!important}}`}</style>
            </section>

            {/* ── Skills ── */}
            <section style={{ padding: '2rem 1.5rem 6rem' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <span style={{ color: '#00FF66', fontFamily: 'monospace', fontSize: '0.85rem', opacity: 0.6, display: 'block', marginBottom: '0.75rem' }}>// 02</span>
                        <h2 className="section-heading" style={{ color: '#fff', margin: '0 0 0.75rem' }}>Technical Skills</h2>
                        <p style={{ color: 'rgba(226,232,240,0.45)', fontSize: '0.9rem', maxWidth: 500, margin: '0 auto' }}>Core competencies across security, development, and infrastructure tooling</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.25rem' }} id="skills-grid">
                        {SKILLS.map(s => (
                            <div key={s.title} className="skill-category" style={{ cursor: 'default' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                                    <div style={{ color: s.color, width: 34, height: 34, borderRadius: 7, background: `rgba(${s.color === '#00FF66' ? '0,255,102' : '0,240,255'},0.08)`, border: `1px solid rgba(${s.color === '#00FF66' ? '0,255,102' : '0,240,255'},0.18)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
                                    <span style={{ color: '#fff', fontWeight: 600, fontSize: '0.88rem' }}>{s.title}</span>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                                    {s.items.map(i => (
                                        <span key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 5, padding: '0.2rem 0.55rem', fontSize: '0.75rem', color: 'rgba(226,232,240,0.65)', fontFamily: "'JetBrains Mono',monospace" }}>{i}</span>
                                    ))}
                                </div>
                                {s.note && <div style={{ marginTop: '0.6rem', fontSize: '0.72rem', color: '#00FF66', fontFamily: 'monospace', opacity: 0.75 }}>↳ {s.note}</div>}
                            </div>
                        ))}
                    </div>
                </div>
                <style>{`
          @media(max-width:900px){#skills-grid{grid-template-columns:repeat(2,1fr)!important}}
          @media(max-width:560px){#skills-grid{grid-template-columns:1fr!important}}
        `}</style>
            </section>
        </div>
    )
}

function TL({ prompt, cmd, out, c }) {
    return (
        <div style={{ marginBottom: '0.35rem' }}>
            {prompt && <div><span style={{ color: '#00FF66' }}>$ </span><span style={{ color: 'rgba(226,232,240,0.75)' }}>{cmd}</span></div>}
            {out && <div style={{ color: c || 'rgba(226,232,240,0.5)', paddingLeft: '1rem' }}>{out}</div>}
        </div>
    )
}
