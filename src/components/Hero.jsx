import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiZap, FiFileText } from 'react-icons/fi';
import NavyParticles from './ParticleCanvas';

const roles = [
    'Software Developer',
    'Generative AI & LLM Engineer',
    'Backend & Distributed Systems Builder',
    'CSE (GenAI) @ KL University',
];

const Typewriter = () => {
    const [idx, setIdx] = useState(0);
    const [shown, setShown] = useState('');
    const [del, setDel] = useState(false);
    const [ci, setCi] = useState(0);

    useEffect(() => {
        const cur = roles[idx];
        let t;
        if (!del) {
            if (ci < cur.length) t = setTimeout(() => { setShown(cur.slice(0, ci + 1)); setCi(c => c + 1); }, 65);
            else t = setTimeout(() => setDel(true), 2200);
        } else {
            if (ci > 0) t = setTimeout(() => { setShown(cur.slice(0, ci - 1)); setCi(c => c - 1); }, 35);
            else t = setTimeout(() => { setDel(false); setIdx(i => (i + 1) % roles.length); }, 180);
        }
        return () => clearTimeout(t);
    }, [ci, del, idx]);

    return (
        <div className="flex items-center gap-1">
            <span style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(1rem, 2.5vw, 1.45rem)', fontWeight: 600, color: '#A78BFA' }}>
                {shown}
            </span>
            <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.55, repeat: Infinity, repeatType: 'reverse' }}
                style={{ color: '#7C3AED', fontSize: '1.5rem', lineHeight: 1 }}>|</motion.span>
        </div>
    );
};

const hexClip = 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)';

/* ── Stylised MR Monogram (replaces avatar img) ── */
const MRMonogram = () => (
    <div style={{
        width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(160deg, #1a0f3a 0%, #0d1530 60%, #080c18 100%)',
        gap: 6,
    }}>
        {/* Giant MR letters */}
        <span style={{
            fontFamily: 'Space Grotesk',
            fontWeight: 800,
            fontSize: 'clamp(3.2rem, 8vw, 5.8rem)',
            lineHeight: 1,
            background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 45%, #60A5FA 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.02em',
            filter: 'drop-shadow(0 0 18px rgba(124,58,237,0.6))',
        }}>
            MR
        </span>
        {/* Thin divider */}
        <div style={{ width: 44, height: 2, background: 'linear-gradient(90deg, #7C3AED, #60A5FA)', borderRadius: 2, opacity: 0.7 }} />
        {/* Sub-label */}
        <span className="code" style={{ color: '#8892A4', fontSize: '0.62rem', letterSpacing: '0.22em' }}>
            DEV.PORTFOLIO
        </span>
    </div>
);

const Hero = () => {
    const go = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

    return (
        <section id="hero" className="relative min-h-screen flex items-center overflow-hidden gold-grid"
            style={{ background: 'linear-gradient(135deg, #080C18 0%, #0D1530 60%, #080C18 100%)', paddingTop: '5rem' }}>
            <NavyParticles />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 130, background: 'linear-gradient(to bottom, transparent, #080C18)', zIndex: 1 }} />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16 min-h-[calc(100vh-5rem)]">

                    {/* ── LEFT: Text ── */}
                    <div className="flex-1 flex flex-col gap-7 text-center lg:text-left">

                        {/* Greeting badge */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
                            <span style={{
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                padding: '7px 18px', borderRadius: '100px',
                                fontFamily: 'Fira Code', fontSize: '0.8rem', fontWeight: 600,
                                background: 'linear-gradient(135deg, rgba(124,58,237,0.14), rgba(99,102,241,0.1), rgba(96,165,250,0.08))',
                                boxShadow: '0 0 0 1px rgba(124,58,237,0.35), 0 4px 20px rgba(99,102,241,0.12)',
                                letterSpacing: '0.04em',
                            }}>
                                <span style={{ background: 'linear-gradient(90deg,#A78BFA,#6366F1,#60A5FA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontSize: '1rem' }}>✦</span>
                                <span style={{ background: 'linear-gradient(90deg,#C4B5FD,#818CF8,#93C5FD)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Hey, I&apos;m Rohith!</span>
                            </span>
                        </motion.div>

                        {/* Name */}
                        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}
                            style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(2.4rem, 6vw, 4.8rem)', fontWeight: 800, lineHeight: 1.1 }}>
                            <span className="navy-gradient-text">MANNEM</span><br />
                            <span className="navy-gradient-text">ROHITH</span>
                        </motion.h1>

                        {/* Typewriter */}
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
                            <Typewriter />
                        </motion.div>

                        {/* Subtext */}
                        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}
                            style={{ color: '#8892A4', fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)', lineHeight: 1.8, maxWidth: 520, margin: '0 auto' }}
                            className="lg:!mx-0">
                            Computer Science &amp; Engineering undergraduate specialized in{' '}
                            <span style={{ color: '#A78BFA', fontWeight: 500 }}>Generative AI for Multimodal Intelligence</span>
                            {' '}— engineering scalable backend services, LLM &amp; Agentic AI systems, and cloud-native distributed applications.
                        </motion.p>

                        {/* CTAs */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.8 }}
                            className="flex flex-wrap gap-4 justify-center lg:justify-start">
                            <button onClick={() => go('#projects')} className="btn-navy"><FiZap size={15} /> View My Work</button>
                            <a href="/Mannem_Rohith_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline-navy"><FiFileText size={15} /> View Resume</a>
                            <button onClick={() => go('#contact')} className="btn-outline-navy"><FiMail size={15} /> Contact Me</button>
                        </motion.div>

                        {/* Status */}
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
                            className="flex items-center gap-3 justify-center lg:justify-start">
                            <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.8, repeat: Infinity }}
                                style={{ width: 8, height: 8, borderRadius: '50%', background: '#34D399', boxShadow: '0 0 8px #34D399' }} />
                            <span className="code" style={{ color: '#8892A4', fontSize: '0.72rem' }}>Available for internships &amp; collaborations</span>
                        </motion.div>
                    </div>

                    {/* ── RIGHT: MR Monogram in Hexagonal Frame ── */}
                    <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
                        className="flex-shrink-0 flex items-center justify-center lg:justify-end">
                        <div className="relative" style={{ width: 'clamp(250px, 30vw, 390px)', height: 'clamp(250px, 30vw, 390px)' }}>
                            {/* Outer glow ring */}
                            <div className="avatar-glow" style={{ position: 'absolute', inset: -13, clipPath: hexClip, background: 'linear-gradient(135deg, #7C3AED, #6366F1, #60A5FA)', zIndex: 0 }} />
                            {/* Dark spacer */}
                            <div style={{ position: 'absolute', inset: -6, clipPath: hexClip, background: '#080C18', zIndex: 1 }} />
                            {/* MR Monogram */}
                            <div style={{ position: 'absolute', inset: 0, clipPath: hexClip, overflow: 'hidden', zIndex: 2 }}>
                                <MRMonogram />
                            </div>

                            {/* Floating chips */}
                            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                                className="glass absolute -top-4 -right-6 px-3 py-1.5 rounded-lg"
                                style={{ border: '1px solid rgba(124,58,237,0.3)', zIndex: 10, fontSize: '0.7rem', color: '#A78BFA', fontFamily: 'Fira Code' }}>
                                {'<SoftwareDev />'}
                            </motion.div>
                            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                                className="glass absolute -bottom-4 -left-6 px-3 py-1.5 rounded-lg"
                                style={{ border: '1px solid rgba(96,165,250,0.3)', zIndex: 10, fontSize: '0.7rem', color: '#60A5FA', fontFamily: 'Fira Code' }}>
                                CGPA: 9.59 ⭐
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
