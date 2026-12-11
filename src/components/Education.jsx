import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiAward, FiBookOpen, FiCalendar, FiMapPin } from 'react-icons/fi';

const coursework = [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Operating Systems',
    'Computer Networks',
    'Generative AI & Multimodal Systems',
];

const Education = () => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true, margin: '-60px' });

    return (
        <section id="education" className="section" style={{ background: 'linear-gradient(180deg,#0D1530 0%,#080C18 100%)' }}>
            <div className="container mx-auto" ref={ref}>
                <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <p className="section-tag mb-2">// education.history()</p>
                    <h2 style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700 }}>
                        Academic <span className="navy-gradient-text">Education</span>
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

                    <div className="p-7 sm:p-9">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
                            <div className="flex items-start gap-4">
                                <div style={{
                                    width: 56, height: 56, borderRadius: 14, flexShrink: 0,
                                    background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.35)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '1.65rem', boxShadow: '0 0 20px rgba(124,58,237,0.2)'
                                }}>
                                    🎓
                                </div>
                                <div>
                                    <span className="code" style={{
                                        fontSize: '0.7rem', padding: '3px 10px', borderRadius: 100,
                                        background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.3)',
                                        color: '#A78BFA', display: 'inline-block', marginBottom: 8
                                    }}>
                                        UNDERGRADUATE DEGREE
                                    </span>
                                    <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 'clamp(1.1rem,2.4vw,1.35rem)', color: '#E2E8F0', lineHeight: 1.35 }}>
                                        Koneru Lakshmaiah Education Foundation (KL University)
                                    </h3>
                                    <p style={{ color: '#A78BFA', fontWeight: 600, fontSize: '0.95rem', marginTop: 4 }}>
                                        B.Tech – Computer Science and Engineering
                                    </p>
                                    <p style={{ color: '#60A5FA', fontSize: '0.86rem', marginTop: 3 }}>
                                        Specialization: Generative AI for Multimodal Intelligence
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-row md:flex-col items-start md:items-end gap-3 flex-shrink-0">
                                <div className="glass px-4 py-2.5 rounded-xl text-left md:text-right"
                                    style={{ border: '1px solid rgba(124,58,237,0.32)', background: 'rgba(124,58,237,0.08)' }}>
                                    <div className="flex items-center gap-1.5 md:justify-end" style={{ color: '#8892A4', fontSize: '0.7rem' }}>
                                        <FiAward size={12} color="#A78BFA" />
                                        <span>Current CGPA</span>
                                    </div>
                                    <div style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: '1.35rem', color: '#E2E8F0', marginTop: 2 }}>
                                        <span className="navy-gradient-text">9.59</span>
                                        <span style={{ color: '#8892A4', fontSize: '0.85rem', fontWeight: 500 }}> / 10.0</span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1.5 md:items-end">
                                    <span className="code flex items-center gap-1.5" style={{ color: '#8892A4', fontSize: '0.75rem' }}>
                                        <FiCalendar size={13} color="#6366F1" /> Graduation: 2028
                                    </span>
                                    <span className="code flex items-center gap-1.5" style={{ color: '#8892A4', fontSize: '0.75rem' }}>
                                        <FiMapPin size={13} color="#60A5FA" /> Andhra Pradesh, India
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div style={{ borderTop: '1px solid rgba(99,102,241,0.16)', paddingTop: '1.25rem' }}>
                            <div className="flex items-center gap-2 mb-3" style={{ color: '#8892A4', fontSize: '0.78rem', fontWeight: 600 }}>
                                <FiBookOpen size={14} color="#A78BFA" />
                                <span>Core Focus &amp; Coursework</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {coursework.map(item => (
                                    <span key={item} className="tag" style={{ borderColor: 'rgba(99,102,241,0.28)', color: '#A78BFA', background: 'rgba(99,102,241,0.08)' }}>
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Education;
