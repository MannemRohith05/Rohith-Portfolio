import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const links = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Hackathons', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('#hero');

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', fn);
        return () => window.removeEventListener('scroll', fn);
    }, []);

    const go = (href) => { setActive(href); setOpen(false); document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }); };

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className={`fixed top-0 inset-x-0 z-50 navbar-glass transition-all ${scrolled ? 'py-3' : 'py-4'}`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">

                {/* Logo */}
                <button onClick={() => go('#hero')} className="flex items-center gap-1 bg-transparent border-none cursor-pointer p-0">
                    <span className="code purple-text font-bold text-lg">{'<'}</span>
                    <span className="navy-gradient-text font-bold" style={{ fontFamily: 'Space Grotesk', fontSize: '1.1rem', fontWeight: 800, letterSpacing: '0.06em' }}>MR</span>
                    <span className="code purple-text font-bold text-lg">{'/>'}</span>
                </button>

                {/* Desktop links */}
                <nav className="hidden md:flex items-center gap-7">
                    {links.map(l => (
                        <button key={l.href} onClick={() => go(l.href)}
                            className="bg-transparent border-none cursor-pointer text-sm font-medium transition-all duration-300"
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

                <div className="hidden md:flex">
                    <button onClick={() => go('#contact')} className="btn-navy text-sm px-5 py-2.5">Hire Me</button>
                </div>

                <button className="md:hidden p-2 bg-transparent border-none cursor-pointer" onClick={() => setOpen(o => !o)}>
                    {open ? <FiX size={22} color="#A78BFA" /> : <FiMenu size={22} color="#A78BFA" />}
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                        style={{ background: 'rgba(8,12,24,0.97)', borderTop: '1px solid rgba(124,58,237,0.2)' }} className="overflow-hidden md:hidden">
                        <ul className="flex flex-col list-none px-6 py-5 gap-4">
                            {links.map((l, i) => (
                                <motion.li key={l.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                                    <button onClick={() => go(l.href)} className="text-sm font-medium bg-transparent border-none cursor-pointer w-full text-left"
                                        style={{ color: active === l.href ? '#A78BFA' : '#8892A4' }}>
                                        {l.label}
                                    </button>
                                </motion.li>
                            ))}
                            <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
                                <button onClick={() => go('#contact')} className="btn-navy w-full justify-center text-sm">Hire Me</button>
                            </motion.li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Navbar;
