import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiPhone, FiMapPin, FiSend, FiGlobe, FiExternalLink } from 'react-icons/fi';
import { SiLeetcode, SiCodechef, SiHackerrank } from 'react-icons/si';

const contacts = [
    { Icon: FiMail, label: 'Email', value: '2400030178cse1@gmail.com', href: 'mailto:2400030178cse1@gmail.com', color: '#7C3AED', external: false },
    { Icon: FiPhone, label: 'Phone', value: '+91 8500977561', href: 'tel:+918500977561', color: '#6366F1', external: false },
    { Icon: FiMapPin, label: 'Location', value: 'Andhra Pradesh, India', href: null, color: '#60A5FA', external: false },
    { Icon: FiGlobe, label: 'Portfolio', value: 'rohith-portfolio-eta.vercel.app', href: 'https://rohith-portfolio-eta.vercel.app/', color: '#34D399', external: true },
];

const profiles = [
    { Icon: FiGithub, label: 'GitHub', handle: '@MannemRohith05', href: 'https://github.com/MannemRohith05', color: '#A78BFA' },
    { Icon: FiLinkedin, label: 'LinkedIn', handle: '/in/mannem-rohith-1b9651392', href: 'https://www.linkedin.com/in/mannem-rohith-1b9651392/', color: '#60A5FA' },
    { Icon: SiLeetcode, label: 'LeetCode', handle: 'KLU2400030178', href: 'https://leetcode.com/KLU2400030178', color: '#FBBF24' },
    { Icon: SiCodechef, label: 'CodeChef', handle: 'klu2400030178', href: 'https://www.codechef.com/users/klu2400030178', color: '#818CF8' },
    { Icon: SiHackerrank, label: 'HackerRank', handle: 'KL2400030178', href: 'https://www.hackerrank.com/KL2400030178', color: '#34D399' },
];

const LS = { display: 'block', color: '#8892A4', fontSize: '0.78rem', marginBottom: 6, fontWeight: 500 };

const Contact = () => {
    const ref = useRef(null);
    const iv = useInView(ref, { once: true, margin: '-60px' });
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sent, setSent] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        setSent(true);
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSent(false), 4500);
    };

    return (
        <section id="contact" className="section" style={{ background: '#080C18' }}>
            <div className="container mx-auto" ref={ref}>
                <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={iv ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
                    <p className="section-tag mb-2">{"// let's_connect()"}</p>
                    <h2 style={{ fontFamily: 'Space Grotesk', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700 }}>
                        Get In <span className="navy-gradient-text">Touch</span>
                    </h2>
                    <div className="section-underline" />
                    <p style={{ color: '#8892A4', fontSize: '0.9rem', maxWidth: 500, margin: '1rem auto 0' }}>
                        Open to Software Engineering &amp; AI Engineering roles, internships, and technical collaborations.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-14 items-start">
                    <motion.div initial={{ opacity: 0, x: -30 }} animate={iv ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }} className="flex flex-col gap-4">
                        <h3 style={{ fontFamily: 'Space Grotesk', fontSize: '1.15rem', fontWeight: 700 }} className="navy-gradient-text">
                            Contact &amp; Profiles
                        </h3>

                        {contacts.map((item, i) => {
                            const IconComponent = item.Icon;
                            const { label, value, href, color, external } = item;
                            const inner = (
                                <div
                                    className="flex items-center gap-4"
                                    style={{
                                        padding: '13px 16px',
                                        borderRadius: 12,
                                        background: `${color}06`,
                                        border: `1px solid ${color}20`,
                                        transition: 'all 0.3s ease',
                                        cursor: href ? 'pointer' : 'default',
                                    }}
                                    onMouseEnter={e => href && (e.currentTarget.style.borderColor = `${color}45`, e.currentTarget.style.transform = 'translateX(5px)', e.currentTarget.style.background = `${color}10`)}
                                    onMouseLeave={e => href && (e.currentTarget.style.borderColor = `${color}20`, e.currentTarget.style.transform = '', e.currentTarget.style.background = `${color}06`)}
                                >
                                    <div style={{ width: 40, height: 40, borderRadius: 10, flexShrink: 0, background: `${color}12`, border: `1px solid ${color}28`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <IconComponent size={17} color={color} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div style={{ color: '#8892A4', fontSize: '0.7rem', marginBottom: 2 }}>{label}</div>
                                        <div style={{ color: '#E2E8F0', fontSize: '0.86rem', fontWeight: 500, wordBreak: 'break-word' }}>{value}</div>
                                    </div>
                                    {external && <FiExternalLink size={14} color={color} style={{ flexShrink: 0, opacity: 0.75 }} />}
                                </div>
                            );
                            return (
                                <motion.div key={label} initial={{ opacity: 0, x: -18 }} animate={iv ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.08 }}>
                                    {href ? (
                                        <a
                                            href={href}
                                            target={external ? '_blank' : undefined}
                                            rel={external ? 'noopener noreferrer' : undefined}
                                            style={{ textDecoration: 'none', display: 'block' }}
                                        >
                                            {inner}
                                        </a>
                                    ) : (
                                        inner
                                    )}
                                </motion.div>
                            );
                        })}

                        <div className="pt-2">
                            <div className="code mb-3" style={{ color: '#8892A4', fontSize: '0.75rem' }}>
                                // coding_&_social_profiles
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {profiles.map((profile) => {
                                    const ProfileIcon = profile.Icon;
                                    const { label, handle, href, color } = profile;
                                    return (
                                        <a
                                            key={label}
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200"
                                            style={{
                                                background: `${color}08`,
                                                border: `1px solid ${color}25`,
                                                textDecoration: 'none',
                                            }}
                                            onMouseEnter={e => {
                                                e.currentTarget.style.background = `${color}15`;
                                                e.currentTarget.style.borderColor = `${color}48`;
                                                e.currentTarget.style.transform = 'translateY(-2px)';
                                            }}
                                            onMouseLeave={e => {
                                                e.currentTarget.style.background = `${color}08`;
                                                e.currentTarget.style.borderColor = `${color}25`;
                                                e.currentTarget.style.transform = '';
                                            }}
                                        >
                                            <ProfileIcon size={17} color={color} style={{ flexShrink: 0 }} />
                                            <div className="min-w-0 flex-1">
                                                <div style={{ color: '#E2E8F0', fontSize: '0.82rem', fontWeight: 600 }}>{label}</div>
                                                <div className="code truncate" style={{ color: '#8892A4', fontSize: '0.7rem' }}>{handle}</div>
                                            </div>
                                            <FiExternalLink size={12} color={color} style={{ flexShrink: 0, opacity: 0.7 }} />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 30 }} animate={iv ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.3 }}>
                        <form
                            onSubmit={submit}
                            className="glass rounded-2xl p-8 flex flex-col gap-5"
                            style={{ border: '1px solid rgba(124,58,237,0.22)', boxShadow: '0 0 40px rgba(99,102,241,0.06)' }}
                        >
                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label style={LS}>Full Name</label>
                                    <input required className="form-input" placeholder="Your Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                                </div>
                                <div>
                                    <label style={LS}>Email Address</label>
                                    <input type="email" required className="form-input" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                                </div>
                            </div>
                            <div>
                                <label style={LS}>Subject</label>
                                <input required className="form-input" placeholder="Job Opportunity / Collaboration..." value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
                            </div>
                            <div>
                                <label style={LS}>Message</label>
                                <textarea
                                    required
                                    rows={5}
                                    className="form-input"
                                    style={{ resize: 'vertical' }}
                                    placeholder="Tell me about your project or opportunity..."
                                    value={form.message}
                                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                                />
                            </div>
                            <button type="submit" className="btn-navy justify-center w-full" style={{ marginTop: 2 }}>
                                <FiSend size={15} />
                                {sent ? '✅ Message Sent!' : '✉️ Send Message'}
                            </button>
                            {sent && (
                                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: '#34D399', fontSize: '0.82rem', textAlign: 'center' }}>
                                    Thanks! I&apos;ll get back to you within 24 hours. 🚀
                                </motion.p>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
