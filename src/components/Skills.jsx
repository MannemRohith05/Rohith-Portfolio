import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const cats = [
    {
        icon: '💻',
        title: 'Programming Languages',
        color: '#7C3AED',
        pills: ['Python', 'Java', 'C', 'JavaScript'],
    },
    {
        icon: '🧠',
        title: 'Core Computer Science',
        color: '#A78BFA',
        pills: ['Data Structures and Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
    },
    {
        icon: '🤖',
        title: 'AI/ML & Generative AI',
        color: '#6366F1',
        pills: [
            'LLMs',
            'AI Agents',
            'LangGraph',
            'RAG',
            'Prompt Engineering',
            'Tool Calling',
            'Sentence Transformers',
            'Vector Embeddings',
        ],
    },
    {
        icon: '🖥️',
        title: 'Backend Development',
        color: '#60A5FA',
        pills: ['FastAPI', 'Spring Boot', 'Spring Security', 'Node.js', 'REST APIs'],
    },
    {
        icon: '🗄️',
        title: 'Databases',
        color: '#34D399',
        pills: ['PostgreSQL', 'MySQL', 'SQL', 'pgvector'],
    },
    {
        icon: '🎨',
        title: 'Frontend Development',
        color: '#A78BFA',
        pills: ['React.js', 'Tailwind CSS', 'HTML', 'CSS'],
    },
    {
        icon: '☁️',
        title: 'Cloud & Developer Tools',
        color: '#60A5FA',
        pills: ['AWS (IAM, S3, EC2, VPC, Load Balancer)', 'Docker', 'Git', 'GitHub'],
    },
];

const Card = ({ c, i }) => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true, margin: '-50px' });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 36 }}
            animate={iv ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass project-card rounded-2xl p-6 flex flex-col justify-between"
            style={{ border: `1px solid ${c.color}28` }}
        >
            <div>
                <div className="flex items-center gap-3 mb-5">
                    <span style={{ fontSize: '1.4rem' }}>{c.icon}</span>
                    <h3 style={{ fontFamily: 'Space Grotesk', fontWeight: 600, color: c.color, fontSize: '0.95rem', letterSpacing: '0.02em' }}>
                        {c.title}
                    </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                    {c.pills.map(p => (
                        <span
                            key={p}
                            className="tag"
                            style={{ borderColor: `${c.color}30`, color: c.color, background: `${c.color}0A` }}
                        >
                            {p}
                        </span>
                    ))}
                </div>
            </div>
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
                    <p className="section-tag mb-2">// technical_skills.map()</p>
                    <h2 style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700 }}>
                        Technical <span className="navy-gradient-text">Skills</span>
                    </h2>
                    <div className="section-underline" />
                </motion.div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {cats.map((c, i) => (
                        <Card key={c.title} c={c} i={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
