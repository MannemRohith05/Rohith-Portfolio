import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
    { icon: '📊', value: '9.59 / 10', label: 'CGPA', color: '#7C3AED' },
    { icon: '🎓', value: 'KL Univ.', label: 'B.Tech CSE (2028)', color: '#6366F1' },
    { icon: '💻', value: 'Software Dev', label: 'Backend & AI', color: '#60A5FA' },
    { icon: '🤖', value: 'GenAI', label: 'LLMs & Agents', color: '#A78BFA' },
];

/* MR Monogram for About Card */
const MRCard = () => (
    <div style={{
        width: '100%', height: '100%', minHeight: 220,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(160deg, #1a0f3a, #0d1530)',
        gap: 8,
    }}>
        <span style={{
            fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: '5rem', lineHeight: 1,
            background: 'linear-gradient(135deg, #A78BFA, #7C3AED, #60A5FA)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            filter: 'drop-shadow(0 0 16px rgba(124,58,237,0.5))',
        }}>MR</span>
        <div style={{ width: 40, height: 2, background: 'linear-gradient(90deg,#7C3AED,#60A5FA)', borderRadius: 2, opacity: 0.7 }} />
        <span className="code" style={{ color: '#8892A4', fontSize: '0.6rem', letterSpacing: '0.22em' }}>MANNEM ROHITH</span>
    </div>
);

const About = () => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section id="about" className="section" style={{ background: 'linear-gradient(180deg,#080C18 0%,#0D1530 100%)' }}>
            <div className="container mx-auto" ref={ref}>

                <motion.div className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <p className="section-tag mb-2">// about_me.js</p>
                    <h2 style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700 }}>
                        About <span className="navy-gradient-text">Me</span>
                    </h2>
                    <div className="section-underline" />
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-14 items-start">

                    {/* Avatar card — MR monogram */}
                    <motion.div className="flex-shrink-0 flex flex-col items-center gap-5"
                        initial={{ opacity: 0, x: -40 }} animate={iv ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}
                        style={{ width: 'clamp(200px, 22vw, 260px)' }}>
                        <div className="glass avatar-glow w-full" style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(124,58,237,0.3)' }}>
                            <MRCard />
                        </div>
                        <div className="glass rounded-2xl p-4 text-center w-full" style={{ border: '1px solid rgba(99,102,241,0.22)' }}>
                            <p style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '0.95rem', color: '#A78BFA' }}>Mannem Rohith</p>
                            <p className="code" style={{ color: '#8892A4', fontSize: '0.73rem', marginTop: 4 }}>Software Developer · CSE (GenAI)</p>
                            <div className="flex items-center justify-center gap-2 mt-3">
                                <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.8, repeat: Infinity }}
                                    style={{ width: 7, height: 7, borderRadius: '50%', background: '#34D399', boxShadow: '0 0 6px #34D399' }} />
                                <span className="code" style={{ color: '#8892A4', fontSize: '0.68rem' }}>Open to SWE &amp; AI roles</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Bio */}
                    <motion.div className="flex-1"
                        initial={{ opacity: 0, x: 40 }} animate={iv ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.3 }}>
                        <p style={{ color: '#8892A4', lineHeight: 2, fontSize: '1rem', marginBottom: '2rem' }}>
                            I&apos;m <span style={{ color: '#E2E8F0', fontWeight: 600 }}>Mannem Rohith</span>, a passionate{' '}
                            <span style={{ color: '#A78BFA', fontWeight: 600 }}>Software Developer</span> pursuing B.Tech in{' '}
                            <span style={{ color: '#A78BFA', fontWeight: 600 }}>Computer Science and Engineering – Specialized in Generative AI for Multimodal Intelligence</span>{' '}
                            at <span style={{ color: '#6366F1', fontWeight: 600 }}>Koneru Lakshmaiah Education Foundation (KL University)</span> (Class of 2028), maintaining a{' '}
                            <span style={{ color: '#A78BFA', fontWeight: 700 }}>9.59/10.0 CGPA</span>.
                            <br /><br />
                            My core interests span <span style={{ color: '#E2E8F0', fontWeight: 500 }}>Software Development, Generative AI, Large Language Models (LLMs), Agentic AI Systems, Backend Development, Cloud Computing, and Distributed Systems</span>.
                            From architecting multi-agent orchestration pipelines with LangGraph, RAG, and pgvector to engineering microservices in Spring Boot, FastAPI, Docker, and AWS, I thrive on solving complex engineering challenges and shipping reliable, high-impact products.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {stats.map((s, i) => (
                                <motion.div key={s.label} className="stat-card"
                                    initial={{ opacity: 0, y: 20 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 + i * 0.1 }}
                                    style={{ borderColor: `${s.color}2A`, background: `${s.color}08` }}>
                                    <div style={{ fontSize: '1.5rem', marginBottom: 6 }}>{s.icon}</div>
                                    <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1.05rem', color: s.color }}>{s.value}</div>
                                    <div style={{ color: '#8892A4', fontSize: '0.7rem', marginTop: 3 }}>{s.label}</div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Goal strip */}
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.95 }}
                            className="glass mt-6 rounded-2xl p-4 flex items-center gap-4"
                            style={{ border: '1px solid rgba(99,102,241,0.25)', background: 'rgba(99,102,241,0.05)' }}>
                            <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>🎯</span>
                            <div>
                                <div style={{ color: '#6366F1', fontWeight: 600, fontSize: '0.82rem', marginBottom: 2, letterSpacing: '0.04em' }}>Career Objective</div>
                                <div style={{ color: '#8892A4', fontSize: '0.85rem', lineHeight: 1.65 }}>
                                    Seeking impactful <strong style={{ color: '#E2E8F0' }}>Software Engineering &amp; AI Engineering opportunities</strong> — combining strong Computer Science fundamentals, scalable backend &amp; distributed systems design, and hands-on Generative AI &amp; Cloud expertise.
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
