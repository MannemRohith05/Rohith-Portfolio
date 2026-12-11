import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
    {
        num: '01',
        badge: '🏢 Enterprise ERP',
        title: 'Customizable ERP System for Educational Institutions',
        points: [
            'Developing a customizable ERP platform for educational institutions with REST APIs for student records, attendance, grading, and scheduling.',
            'Implemented role-based authentication and dashboards for Admin, Teachers, and Students.',
            'Designed a scalable backend architecture to manage institutional workflows.',
        ],
        tags: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'REST APIs'],
        links: [
            { label: 'Frontend Repo', href: 'https://github.com/MannemRohith05/edu-erp-frontend-react' },
            { label: 'Backend Repo', href: 'https://github.com/MannemRohith05/edu-erp-backend' },
        ],
        accent: '#7C3AED',
    },
    {
        num: '02',
        badge: '🤖 Agentic AI',
        title: 'TalentOS – Agentic AI Career Intelligence Engine',
        points: [
            'Developing a multi-agent AI platform using LangGraph and LLMs for resume analysis, job discovery, and personalized career recommendations.',
            'Building semantic job search using Sentence Transformers, vector embeddings, and PostgreSQL pgvector.',
            'Implementing hybrid retrieval, explainable matching scores, conversational memory, and FastAPI services.',
        ],
        tags: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'pgvector', 'Docker'],
        links: [
            { label: 'GitHub Repository', href: 'https://github.com/MannemRohith05/TalentOS' },
        ],
        accent: '#6366F1',
    },
    {
        num: '03',
        badge: '⚡ Microservices & Cloud',
        title: 'ChargeSphere – Distributed EV Charging & Grid Load Balancing Platform',
        points: [
            'Developed a microservices-based EV charging platform with intelligent station allocation and real-time grid load monitoring.',
            'Implemented JWT authentication, service discovery using Eureka, API Gateway routing, circuit breakers, and automated charging session billing.',
            'Containerized services using Docker Compose and deployed infrastructure on AWS EC2 with Terraform.',
        ],
        tags: ['Java 17', 'Spring Boot', 'Spring Cloud', 'React.js', 'PostgreSQL', 'Docker', 'AWS', 'Terraform'],
        links: [
            { label: 'GitHub Repository', href: 'https://github.com/sriharsha8076/Charge-Sphere-' },
        ],
        accent: '#60A5FA',
    },
    {
        num: '04',
        badge: '🛡️ InsurTech AI',
        title: 'AI-Powered Parametric Insurance Platform – Guidewire DEVTrails 2026',
        points: [
            'Built an AI-driven insurance solution to protect gig workers from income loss caused by environmental disruptions.',
            'Designed dynamic premiums, automated claims, fraud detection, and payout simulations using weather data and risk modeling.',
        ],
        tags: ['React.js', 'Spring Boot', 'Python', 'MySQL', 'REST APIs'],
        links: [
            { label: 'GitHub Repository', href: 'https://github.com/MannemRohith05/Codex_AI-Powered-Insurance-for-India-s-Gig-Economy' },
        ],
        accent: '#A78BFA',
    },
];

const MockBrowser = ({ accent, num }) => (
    <div className="mock-browser" style={{ borderColor: `${accent}22` }}>
        <div className="browser-dots">
            <div className="browser-dot" style={{ background: '#FF5F57' }} />
            <div className="browser-dot" style={{ background: '#FFBD2E' }} />
            <div className="browser-dot" style={{ background: '#28CA41' }} />
        </div>
        <div
            style={{
                height: 90,
                borderRadius: '6px 6px 0 0',
                background: `linear-gradient(135deg,${accent}12,rgba(8,12,24,0.88))`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderBottom: 'none',
            }}
        >
            <span className="code" style={{ color: `${accent}50`, fontSize: '1.5rem' }}>
                {`{ project_${num} }`}
            </span>
        </div>
    </div>
);

const ProjectCard = ({ p, i }) => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true, margin: '-60px' });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={iv ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: i * 0.12 }}
            className="glass project-card overflow-hidden rounded-2xl flex flex-col"
            style={{ border: `1px solid ${p.accent}28` }}
        >
            <MockBrowser accent={p.accent} num={p.num} />
            <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <span
                            className="code"
                            style={{
                                fontSize: '0.68rem',
                                padding: '3px 10px',
                                borderRadius: 100,
                                background: `${p.accent}12`,
                                border: `1px solid ${p.accent}32`,
                                color: p.accent,
                            }}
                        >
                            {p.badge}
                        </span>
                        <span className="code" style={{ color: 'rgba(136,146,164,0.45)', fontSize: '0.68rem' }}>
                            PROJECT {p.num}
                        </span>
                    </div>
                    <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1.12rem', color: '#E2E8F0', marginBottom: '0.85rem', lineHeight: 1.35 }}>
                        {p.title}
                    </h3>
                    <ul className="flex flex-col gap-2 mb-5 pl-4" style={{ listStyleType: 'disc', color: '#8892A4', fontSize: '0.87rem', lineHeight: 1.68 }}>
                        {p.points.map((pt, idx) => (
                            <li key={idx}>{pt}</li>
                        ))}
                    </ul>
                </div>

                <div>
                    <div className="flex flex-wrap gap-2 mb-5">
                        {p.tags.map(t => (
                            <span
                                key={t}
                                className="tag"
                                style={{ borderColor: `${p.accent}30`, color: p.accent, background: `${p.accent}08` }}
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {p.links.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200"
                                style={{
                                    background: `${p.accent}12`,
                                    border: `1px solid ${p.accent}35`,
                                    color: p.accent,
                                    textDecoration: 'none',
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.background = `${p.accent}22`;
                                    e.currentTarget.style.transform = 'translateY(-1px)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = `${p.accent}12`;
                                    e.currentTarget.style.transform = '';
                                }}
                            >
                                <FiGithub size={14} />
                                <span>{link.label}</span>
                                <FiExternalLink size={12} />
                            </a>
                        ))}
                    </div>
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
                <div className="grid gap-8 lg:grid-cols-2">
                    {projects.map((p, i) => (
                        <ProjectCard key={p.num} p={p} i={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
