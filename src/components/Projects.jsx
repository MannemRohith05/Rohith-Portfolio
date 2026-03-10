import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
    {
        num: '01', badge: '🌐 Web App',
        title: 'Student Achievement Management System',
        desc: 'A comprehensive web platform engineered to track, manage, and showcase student extracurricular accomplishments. Features role-based dashboards for Admin (analytics & records) and Student (personal achievements, participation history). Generates detailed performance reports with visual metrics.',
        roles: [],
        tags: ['React.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'JWT Auth', 'REST API'],
        github: 'https://github.com/MannemRohith05', live: '#',
        accent: '#7C3AED',
    },
    {
        num: '02', badge: '🏢 Enterprise Platform',
        title: 'ERP System for Educational Institutions',
        desc: 'A fully customizable Enterprise Resource Planning system for schools and colleges. Manages records, attendance, grading, scheduling, and cross-role communication from a unified platform.',
        roles: [
            { icon: '⚙️', role: 'Admin', detail: 'ERP config, roles & system management' },
            { icon: '📚', role: 'Teacher', detail: 'Grades, student records & scheduling' },
            { icon: '🎓', role: 'Student', detail: 'Academic records, attendance & chat' },
            { icon: '🏛️', role: 'Administrator', detail: 'Institutional ops & report generation' },
        ],
        tags: ['React.js', 'Node.js', 'SQL', 'MongoDB', 'Multi-Role RBAC', 'REST API'],
        github: 'https://github.com/MannemRohith05', live: '#',
        accent: '#6366F1',
    },
];

const MockBrowser = ({ accent }) => (
    <div className="mock-browser" style={{ borderColor: `${accent}22` }}>
        <div className="browser-dots">
            <div className="browser-dot" style={{ background: '#FF5F57' }} />
            <div className="browser-dot" style={{ background: '#FFBD2E' }} />
            <div className="browser-dot" style={{ background: '#28CA41' }} />
        </div>
        <div style={{ height: 100, borderRadius: '6px 6px 0 0', background: `linear-gradient(135deg,${accent}0E,rgba(8,12,24,0.85))`, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: 'none' }}>
            <span className="code" style={{ color: `${accent}45`, fontSize: '1.8rem' }}>{'{ }'}</span>
        </div>
    </div>
);

const ProjectCard = ({ p, i }) => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true, margin: '-60px' });
    return (
        <motion.div ref={ref} initial={{ opacity: 0, y: 50 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, delay: i * 0.15 }}
            className="glass project-card overflow-hidden rounded-2xl" style={{ border: `1px solid ${p.accent}28` }}>
            <MockBrowser accent={p.accent} />
            <div className="p-7">
                <div className="flex items-center justify-between mb-3">
                    <span className="code" style={{ fontSize: '0.68rem', padding: '3px 10px', borderRadius: 100, background: `${p.accent}12`, border: `1px solid ${p.accent}32`, color: p.accent }}>{p.badge}</span>
                    <span className="code" style={{ color: 'rgba(136,146,164,0.35)', fontSize: '0.68rem' }}>PROJECT {p.num}</span>
                </div>
                <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1.1rem', color: '#E2E8F0', marginBottom: '0.75rem', lineHeight: 1.35 }}>{p.title}</h3>
                <p style={{ color: '#8892A4', fontSize: '0.88rem', lineHeight: 1.75, marginBottom: p.roles.length ? '1rem' : '1.25rem' }}>{p.desc}</p>
                {p.roles.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                        {p.roles.map(r => (
                            <div key={r.role} className="rounded-lg p-2.5" style={{ background: `${p.accent}08`, border: `1px solid ${p.accent}1A` }}>
                                <div style={{ color: p.accent, fontSize: '0.76rem', fontWeight: 600, marginBottom: 2 }}>{r.icon} {r.role}</div>
                                <div style={{ color: '#8892A4', fontSize: '0.7rem', lineHeight: 1.5 }}>{r.detail}</div>
                            </div>
                        ))}
                    </div>
                )}
                <div className="flex flex-wrap gap-2 mb-5">
                    {p.tags.map(t => <span key={t} className="tag" style={{ borderColor: `${p.accent}30`, color: p.accent, background: `${p.accent}08` }}>{t}</span>)}
                </div>
                <div className="flex gap-3">
                    {[{ l: '⭐ GitHub', h: p.github }, { l: '🚀 Live Demo', h: p.live }].map(b => (
                        <a key={b.l} href={b.h} target="_blank" rel="noreferrer"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200"
                            style={{ background: `${p.accent}10`, border: `1px solid ${p.accent}30`, color: p.accent }}
                            onMouseEnter={e => { e.currentTarget.style.background = `${p.accent}20`; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = `${p.accent}10`; e.currentTarget.style.transform = ''; }}
                        >{b.l}</a>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true });
    return (
        <section id="projects" className="section" style={{ background: 'linear-gradient(180deg,#080C18 0%,#0D1530 100%)' }}>
            <div className="container mx-auto" ref={ref}>
                <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <p className="section-tag mb-2">// featured_projects[]</p>
                    <h2 style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700 }}>
                        Featured <span className="navy-gradient-text">Projects</span>
                    </h2>
                    <div className="section-underline" />
                </motion.div>
                <div className="grid gap-10 lg:grid-cols-2">
                    {projects.map((p, i) => <ProjectCard key={p.num} p={p} i={i} />)}
                </div>
            </div>
        </section>
    );
};

export default Projects;
