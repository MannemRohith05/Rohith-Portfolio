import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const events = [
    {
        icon: '🏆', title: 'Frontend Development Hackathon', org: 'KL University',
        desc: 'Competed in a university-level frontend development hackathon — demonstrating UI/UX skills and rapid prototyping under pressure.',
        status: '✅ Completed', statusColor: '#34D399', year: '2024'
    },
    {
        icon: '⚙️', title: 'Guidewire Dev Trials Hackathon', org: 'Industry-Level Competition',
        desc: 'Currently competing in the Guidewire Developer Trials Hackathon — engineering enterprise-grade insurance tech solutions.',
        status: '🔥 In Progress', statusColor: '#A78BFA', year: '2025'
    },
];

const Achievements = () => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true, margin: '-60px' });
    return (
        <section id="achievements" className="section" style={{ background: '#080C18' }}>
            <div className="container mx-auto" ref={ref}>
                <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <p className="section-tag mb-2">// hackathons[]</p>
                    <h2 style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700 }}>
                        Hackathons &amp; <span className="navy-gradient-text">Achievements</span>
                    </h2>
                    <div className="section-underline" />
                </motion.div>

                <div className="max-w-3xl mx-auto relative pl-16">
                    <motion.div initial={{ scaleY: 0 }} animate={iv ? { scaleY: 1 } : {}} transition={{ duration: 0.9, delay: 0.2 }}
                        style={{ position: 'absolute', left: 20, top: 0, bottom: 0, width: 2, background: 'linear-gradient(180deg,#7C3AED,#6366F1,#60A5FA)', transformOrigin: 'top' }} />

                    <div className="flex flex-col gap-10">
                        {events.map((ev, i) => (
                            <motion.div key={ev.title} initial={{ opacity: 0, x: 30 }} animate={iv ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.35 + i * 0.2 }} className="relative">
                                <div style={{
                                    position: 'absolute', left: -45, top: 20, width: 26, height: 26, borderRadius: '50%',
                                    background: 'linear-gradient(135deg,#7C3AED,#6366F1)', display: 'flex', alignItems: 'center',
                                    justifyContent: 'center', boxShadow: '0 0 14px rgba(124,58,237,0.5)', fontSize: '0.7rem'
                                }}>
                                    {ev.icon}
                                </div>
                                <div className="glass project-card rounded-2xl p-6" style={{ borderColor: 'rgba(124,58,237,0.2)' }}>
                                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                                        <div>
                                            <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: '#E2E8F0', marginBottom: 4 }}>{ev.title}</h3>
                                            <span style={{ color: '#7C3AED', fontSize: '0.82rem', fontWeight: 500 }}>{ev.org}</span>
                                        </div>
                                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                                            <span className="px-3 py-1 rounded-full text-xs font-semibold"
                                                style={{ background: `${ev.statusColor}18`, color: ev.statusColor, border: `1px solid ${ev.statusColor}40` }}>
                                                {ev.status}
                                            </span>
                                            <span className="code" style={{ color: 'rgba(136,146,164,0.45)', fontSize: '0.68rem' }}>{ev.year}</span>
                                        </div>
                                    </div>
                                    <p style={{ color: '#8892A4', fontSize: '0.88rem', lineHeight: 1.75 }}>{ev.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
