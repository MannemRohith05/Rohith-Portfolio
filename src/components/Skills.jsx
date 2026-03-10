import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const cats = [
    {
        icon: '💻', title: 'Frontend Development', color: '#7C3AED',
        skills: [{ name: 'React.js', level: 85 }, { name: 'HTML5', level: 94 }, { name: 'CSS3', level: 90 }, { name: 'Tailwind CSS', level: 82 }]
    },
    {
        icon: '🖥️', title: 'Backend Development', color: '#6366F1',
        skills: [{ name: 'Node.js', level: 80 }, { name: 'Java', level: 74 }, { name: 'C (Preferred)', level: 86 }]
    },
    {
        icon: '🗄️', title: 'Databases & Data', color: '#60A5FA',
        skills: [{ name: 'MongoDB', level: 80 }, { name: 'SQL', level: 82 }, { name: 'DBMS / RDBMS', level: 78 }]
    },
    {
        icon: '🧠', title: 'CS Core Fundamentals', color: '#A78BFA',
        skills: [{ name: 'Operating Systems', level: 80 }, { name: 'Computer Networks', level: 75 }, { name: 'DBMS', level: 78 }, { name: 'OOPs', level: 82 }]
    },
    { icon: '🤖', title: 'AI / ML & Emerging', color: '#6366F1', pills: ['Machine Learning', 'Deep Learning', 'NLP'] },
    { icon: '📐', title: 'DSA', color: '#60A5FA', pills: ['Arrays', 'Strings', 'Linked Lists', 'HashSet', 'HashMap', 'Maps', 'Trees', 'Graphs', 'Dynamic Programming'] },
    { icon: '☁️', title: 'Cloud & DevOps', color: '#34D399', pills: ['AWS Basics', 'Git', 'GitHub', 'VS Code'] },
    { icon: '🔧', title: 'Developer Tools', color: '#7C3AED', pills: ['Git', 'GitHub', 'VS Code'] },
];

const Card = ({ c, i }) => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true, margin: '-50px' });
    return (
        <motion.div ref={ref} initial={{ opacity: 0, y: 36 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.09 }}
            className="glass project-card rounded-2xl p-6" style={{ border: `1px solid ${c.color}28` }}>
            <div className="flex items-center gap-3 mb-5">
                <span style={{ fontSize: '1.4rem' }}>{c.icon}</span>
                <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 600, color: c.color, fontSize: '0.9rem', letterSpacing: '0.02em' }}>{c.title}</h3>
            </div>
            {c.skills ? (
                <div className="flex flex-col gap-4">
                    {c.skills.map(s => (
                        <div key={s.name}>
                            <div className="flex justify-between mb-1.5">
                                <span style={{ color: '#8892A4', fontSize: '0.82rem' }}>{s.name}</span>
                                <span className="code" style={{ color: c.color, fontSize: '0.7rem' }}>{s.level}%</span>
                            </div>
                            <div className="skill-track">
                                <motion.div initial={{ width: 0 }} animate={iv ? { width: `${s.level}%` } : { width: 0 }}
                                    transition={{ duration: 1.3, delay: i * 0.09 + 0.35, ease: 'easeOut' }}
                                    style={{ height: '100%', borderRadius: 3, background: `linear-gradient(90deg,${c.color},${c.color}80)` }} />
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-wrap gap-2">
                    {c.pills.map(p => <span key={p} className="tag" style={{ borderColor: `${c.color}30`, color: c.color, background: `${c.color}0A` }}>{p}</span>)}
                </div>
            )}
        </motion.div>
    );
};

const Skills = () => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true });
    return (
        <section id="skills" className="section" style={{ background: '#080C18' }}>
            <div className="container mx-auto" ref={ref}>
                <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <p className="section-tag mb-2">// skills.map(s =&gt; s.level)</p>
                    <h2 style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700 }}>
                        Technical <span className="navy-gradient-text">Skills</span>
                    </h2>
                    <div className="section-underline" />
                </motion.div>
                <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))' }}>
                    {cats.map((c, i) => <Card key={c.title} c={c} i={i} />)}
                </div>
            </div>
        </section>
    );
};

export default Skills;
