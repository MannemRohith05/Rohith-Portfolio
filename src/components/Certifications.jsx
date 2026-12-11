import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiAward, FiExternalLink } from 'react-icons/fi';

const certifications = [
    {
        icon: '☁️',
        title: 'AWS Certified Cloud Practitioner',
        org: 'Amazon Web Services (AWS)',
        badge: 'Cloud Certification',
        url: 'https://drive.google.com/file/d/1j8CbtSjg5XugpTq78KIky9lAaBQ__T2a/view?usp=sharing',
        color: '#7C3AED',
    },
    {
        icon: '🏗️',
        title: 'AWS Certified Solutions Architect – Associate',
        org: 'Amazon Web Services (AWS)',
        badge: 'Architecture Certification',
        url: 'https://drive.google.com/file/d/1KLhEKoFX6oAiy0qFR8PL71bxBL0dFGKd/view?usp=sharing',
        color: '#6366F1',
    },
    {
        icon: '🤖',
        title: 'Microsoft GitHub Copilot Certification',
        org: 'Microsoft & GitHub',
        badge: 'AI Developer Tooling',
        url: 'https://drive.google.com/file/d/1dZ2RgbAiXXPVZ8A-arZHQP8Y_FgPrBTN/view?usp=sharing',
        color: '#60A5FA',
    },
    {
        icon: '✨',
        title: 'Google Cloud Generative AI Virtual Internship',
        org: 'AICTE EduSkills',
        duration: '8 Weeks',
        badge: 'Generative AI Internship',
        url: 'https://drive.google.com/file/d/1-L4VZ2jq9lR0d0N7vZ4bjqTtvdZqZTO5/view?usp=sharing',
        color: '#34D399',
    },
    {
        icon: '🌐',
        title: 'Cambridge English B1 – Linguaskill',
        org: 'Cambridge English',
        badge: 'Language Proficiency',
        url: null,
        color: '#A78BFA',
    },
];

const Certifications = () => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true, margin: '-60px' });

    return (
        <section id="certifications" className="section" style={{ background: 'linear-gradient(180deg,#080C18 0%,#0D1530 100%)' }}>
            <div className="container mx-auto" ref={ref}>
                <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <p className="section-tag mb-2">// certifications.verify()</p>
                    <h2 style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700 }}>
                        Certifications &amp; <span className="navy-gradient-text">Credentials</span>
                    </h2>
                    <div className="section-underline" />
                </motion.div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {certifications.map((cert, i) => (
                        <motion.div
                            key={cert.title}
                            initial={{ opacity: 0, y: 36 }}
                            animate={iv ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.55, delay: i * 0.1 }}
                            className="glass project-card rounded-2xl overflow-hidden flex flex-col justify-between"
                            style={{ border: `1px solid ${cert.color}28` }}
                        >
                            <div>
                                <div style={{ height: 4, background: `linear-gradient(90deg, ${cert.color}, ${cert.color}55)` }} />
                                <div className="p-6">
                                    <div className="flex items-center justify-between gap-3 mb-4">
                                        <div
                                            style={{
                                                width: 46,
                                                height: 46,
                                                borderRadius: 12,
                                                flexShrink: 0,
                                                background: `${cert.color}14`,
                                                border: `1px solid ${cert.color}35`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: '1.35rem',
                                            }}
                                        >
                                            {cert.icon}
                                        </div>
                                        <span
                                            className="code"
                                            style={{
                                                fontSize: '0.68rem',
                                                padding: '3px 10px',
                                                borderRadius: 100,
                                                background: `${cert.color}12`,
                                                border: `1px solid ${cert.color}30`,
                                                color: cert.color,
                                            }}
                                        >
                                            {cert.badge}
                                        </span>
                                    </div>

                                    <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1.02rem', color: '#E2E8F0', lineHeight: 1.4, marginBottom: 6 }}>
                                        {cert.title}
                                    </h3>

                                    <p className="flex items-center gap-1.5" style={{ color: cert.color, fontSize: '0.84rem', fontWeight: 500 }}>
                                        <FiAward size={14} />
                                        <span>{cert.org}</span>
                                    </p>

                                    {cert.duration && (
                                        <p className="code" style={{ color: '#8892A4', fontSize: '0.74rem', marginTop: 6 }}>
                                            Duration: {cert.duration}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {cert.url && (
                                <div className="px-6 pb-6 pt-1">
                                    <a
                                        href={cert.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200"
                                        style={{
                                            background: `${cert.color}12`,
                                            border: `1px solid ${cert.color}35`,
                                            color: cert.color,
                                            textDecoration: 'none',
                                        }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.background = `${cert.color}22`;
                                            e.currentTarget.style.transform = 'translateY(-1px)';
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.background = `${cert.color}12`;
                                            e.currentTarget.style.transform = '';
                                        }}
                                    >
                                        <span>View Certificate</span>
                                        <FiExternalLink size={12} />
                                    </a>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
