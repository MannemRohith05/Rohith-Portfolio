import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const links = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('#hero');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // Bottom-of-page check so Contact activates even on tall monitors
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
                setActive('#contact');
                return;
            }

            const offset = 150;
            let current = '#hero';
            for (const link of links) {
                const el = document.querySelector(link.href);
                if (el) {
                    const top = el.getBoundingClientRect().top;
                    if (top <= offset) {
                        current = link.href;
                    }
                }
            }
            setActive(current);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const go = (href) => {
        setActive(href);
        setOpen(false);
        const target = document.querySelector(href);
        if (target) {
            setTimeout(() => {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 40);
        }
    };

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className={`fixed top-0 inset-x-0 z-50 navbar-glass transition-all ${scrolled ? 'py-3' : 'py-4'}`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between gap-4">
                {/* Logo */}
                <button
                    onClick={() => go('#hero')}
                    aria-label="Go to top"
                    className="flex items-center gap-1 bg-transparent border-none cursor-pointer p-0 flex-shrink-0"
                >
                    <span className="code purple-text font-bold text-lg">{'<'}</span>
                    <span className="navy-gradient-text font-bold" style={{ fontFamily: 'Space Grotesk', fontSize: '1.1rem', fontWeight: 800, letterSpacing: '0.06em' }}>MR</span>
                    <span className="code purple-text font-bold text-lg">{'/>'}</span>
                </button>

                {/* Desktop links */}
                <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
                    {links.map(l => (
                        <button
                            key={l.href}
                            onClick={() => go(l.href)}
                            className="bg-transparent border-none cursor-pointer text-sm font-medium transition-all duration-300 whitespace-nowrap"
                            style={{
                                color: active === l.href ? '#A78BFA' : '#8892A4',
                                borderBottom: active === l.href ? '1px solid #7C3AED' : '1px solid transparent',
                                paddingBottom: '2px',
                                fontFamily: 'DM Sans',
                            }}
                            onMouseEnter={e => { if (active !== l.href) e.currentTarget.style.color = '#E2E8F0'; }}
                            onMouseLeave={e => { if (active !== l.href) e.currentTarget.style.color = '#8892A4'; }}
                        >
                            {l.label}
                        </button>
                    ))}
                </nav>

                <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
                    <button onClick={() => go('#resume')} className="btn-outline-navy text-xs px-4 py-2">Resume</button>
                    <button onClick={() => go('#contact')} className="btn-navy text-xs px-4 py-2.5">Hire Me</button>
                </div>

                <button
                    aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={open}
                    className="lg:hidden p-2 bg-transparent border-none cursor-pointer"
                    onClick={() => setOpen(o => !o)}
                >
                    {open ? <FiX size={22} color="#A78BFA" /> : <FiMenu size={22} color="#A78BFA" />}
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ background: 'rgba(8,12,24,0.97)', borderTop: '1px solid rgba(124,58,237,0.2)' }}
                        className="overflow-hidden lg:hidden"
                    >
                        <ul className="flex flex-col list-none px-6 py-5 gap-3.5">
                            {links.map((l, i) => (
                                <motion.li key={l.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                                    <button
                                        onClick={() => go(l.href)}
                                        className="text-sm font-medium bg-transparent border-none cursor-pointer w-full text-left py-1"
                                        style={{ color: active === l.href ? '#A78BFA' : '#8892A4' }}
                                    >
                                        {l.label}
                                    </button>
                                </motion.li>
                            ))}
                            <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="flex gap-3 pt-2">
                                <button onClick={() => go('#resume')} className="btn-outline-navy flex-1 justify-center text-sm py-2.5">Resume</button>
                                <button onClick={() => go('#contact')} className="btn-navy flex-1 justify-center text-sm py-2.5">Hire Me</button>
                            </motion.li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Navbar;
