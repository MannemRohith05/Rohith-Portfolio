import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiDownload, FiExternalLink, FiFileText, FiCheckCircle } from 'react-icons/fi';

const highlights = [
    'B.Tech CSE (Generative AI for Multimodal Intelligence) · CGPA 9.59/10.0',
    'AI/ML & GenAI: LLMs, LangGraph, RAG, Tool Calling, pgvector',
    'Backend & Cloud: FastAPI, Spring Boot, Docker, AWS (SAA & CCP)',
    '4 Featured Engineering Projects & 5 Verified Credentials',
];

const RESUME_PATH = '/Mannem_Rohith_Resume.pdf';

const Resume = () => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true, margin: '-60px' });

    return (
        <section id="resume" className="section" style={{ background: 'linear-gradient(180deg,#080C18 0%,#0D1530 100%)' }}>
            <div className="container mx-auto" ref={ref}>
                <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 30 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <p className="section-tag mb-2">// resume.pdf</p>
                    <h2 style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700 }}>
                        Curriculum <span className="navy-gradient-text">Vitae</span>
                    </h2>
                    <div className="section-underline" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 36 }}
                    animate={iv ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.65, delay: 0.15 }}
                    className="max-w-4xl mx-auto glass project-card rounded-2xl overflow-hidden"
                    style={{ border: '1px solid rgba(124,58,237,0.28)' }}
                >
                    <div style={{ height: 4, background: 'linear-gradient(90deg, #7C3AED, #6366F1, #60A5FA)' }} />

                    <div className="p-7 sm:p-9 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-4">
                                <div
                                    style={{
                                        width: 48,
                                        height: 48,
                                        borderRadius: 12,
                                        background: 'rgba(124,58,237,0.12)',
                                        border: '1px solid rgba(124,58,237,0.35)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <FiFileText size={22} color="#A78BFA" />
                                </div>
                                <div>
                                    <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1.2rem', color: '#E2E8F0' }}>
                                        Mannem Rohith — Resume
                                    </h3>
                                    <p className="code" style={{ color: '#8892A4', fontSize: '0.76rem', marginTop: 2 }}>
                                        Software Developer · Generative AI &amp; Distributed Systems
                                    </p>
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-2.5 mt-4">
                                {highlights.map(item => (
                                    <div key={item} className="flex items-start gap-2" style={{ color: '#8892A4', fontSize: '0.84rem', lineHeight: 1.5 }}>
                                        <FiCheckCircle size={14} color="#34D399" style={{ marginTop: 3, flexShrink: 0 }} />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-wrap sm:flex-nowrap lg:flex-col gap-3 w-full lg:w-auto flex-shrink-0">
                            <a
                                href={RESUME_PATH}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-navy justify-center flex-1 lg:flex-none"
                            >
                                <FiExternalLink size={15} />
                                <span>View Resume</span>
                            </a>
                            <a
                                href={RESUME_PATH}
                                download="Mannem_Rohith_Resume.pdf"
                                className="btn-outline-navy justify-center flex-1 lg:flex-none"
                            >
                                <FiDownload size={15} />
                                <span>Download Resume</span>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Resume;
