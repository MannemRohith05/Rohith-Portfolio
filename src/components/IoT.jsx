import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const items = [
    {
        icon: '⚡', title: 'Footstep Electricity Generator',
        desc: 'Presented at the IoT and Sensors Project Expo — an IoT-based sustainable energy system that harvests kinetic energy from human footsteps and converts it into usable electrical energy.',
        tags: ['IoT', 'Embedded Systems', 'Sustainable Energy', 'IoT & Sensors Expo'], color: '#60A5FA'
    },
    {
        icon: '🤖', title: 'Multipurpose Agriculture Robot',
        desc: 'Demonstrated at the DTI Innovation Expo — an IoT-enabled autonomous robotic system engineered to assist and automate agricultural operations, improving efficiency and reducing manual labor.',
        tags: ['IoT', 'Robotics', 'Automation', 'DTI Innovation Expo'], color: '#A78BFA'
    },
];

const IoT = () => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true, margin: '-60px' });
    return (
        <section id="iot" className="section" style={{ background: 'linear-gradient(180deg,#0D1530 0%,#080C18 100%)' }}>
            <div className="container mx-auto" ref={ref}>
                <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <p className="section-tag mb-2">⚡ IoT &amp; Hardware Projects</p>
                    <h2 style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700 }}>
                        IoT <span className="navy-gradient-text">Innovation</span>
                    </h2>
                    <div className="section-underline" />
                    <p style={{ color: '#8892A4', marginTop: '1rem', fontSize: '0.9rem' }}>Hardware meets software — embedded systems at the frontier of physical computing.</p>
                </motion.div>
                <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
                    {items.map((item, i) => (
                        <motion.div key={item.title} initial={{ opacity: 0, y: 40 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.15 }}
                            className="glass iot-card overflow-hidden rounded-2xl circuit-bg" style={{ border: `1px solid ${item.color}25` }}>
                            <div style={{ height: 4, background: `linear-gradient(90deg,${item.color},${item.color}60)` }} />
                            <div className="p-7">
                                <div className="flex items-center gap-4 mb-4">
                                    <div style={{
                                        width: 52, height: 52, borderRadius: 14, flexShrink: 0, background: `${item.color}12`, border: `1px solid ${item.color}35`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', boxShadow: `0 0 16px ${item.color}20`
                                    }}>
                                        {item.icon}
                                    </div>
                                    <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1rem', color: '#E2E8F0', lineHeight: 1.35 }}>{item.title}</h3>
                                </div>
                                <p style={{ color: '#8892A4', fontSize: '0.88rem', lineHeight: 1.78, marginBottom: '1.25rem' }}>{item.desc}</p>
                                <div className="flex flex-wrap gap-2">
                                    {item.tags.map(t => <span key={t} className="tag" style={{ borderColor: `${item.color}30`, color: item.color, background: `${item.color}08` }}>{t}</span>)}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IoT;
