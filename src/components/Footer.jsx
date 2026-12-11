import { FiGithub, FiLinkedin, FiMail, FiPhone, FiHeart, FiGlobe } from 'react-icons/fi';
import { SiLeetcode, SiCodechef, SiHackerrank } from 'react-icons/si';

const socials = [
    { Icon: FiGithub, label: 'GitHub', href: 'https://github.com/MannemRohith05', color: '#A78BFA', external: true },
    { Icon: FiLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/mannem-rohith-1b9651392/', color: '#60A5FA', external: true },
    { Icon: FiGlobe, label: 'Portfolio', href: 'https://rohith-portfolio-eta.vercel.app/', color: '#34D399', external: true },
    { Icon: SiLeetcode, label: 'LeetCode', href: 'https://leetcode.com/KLU2400030178', color: '#FBBF24', external: true },
    { Icon: SiCodechef, label: 'CodeChef', href: 'https://www.codechef.com/users/klu2400030178', color: '#818CF8', external: true },
    { Icon: SiHackerrank, label: 'HackerRank', href: 'https://www.hackerrank.com/KL2400030178', color: '#34D399', external: true },
    { Icon: FiMail, label: 'Email', href: 'mailto:2400030178cse1@gmail.com', color: '#7C3AED', external: false },
    { Icon: FiPhone, label: 'Phone', href: 'tel:+918500977561', color: '#6366F1', external: false },
];

const Footer = () => (
    <footer style={{ background: '#050810', borderTop: '1px solid rgba(124,58,237,0.15)', padding: '2.5rem 1.5rem', textAlign: 'center' }}>
        <div className="flex flex-wrap justify-center gap-3 mb-5">
            {socials.map((item) => {
                const SocialIcon = item.Icon;
                const { label, href, color, external } = item;
                return (
                    <a
                        key={label}
                        href={href}
                        aria-label={label}
                        title={label}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        style={{
                            width: 40,
                            height: 40,
                            borderRadius: 10,
                            background: `${color}0C`,
                            border: `1px solid ${color}25`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = `${color}20`;
                            e.currentTarget.style.transform = 'translateY(-3px)';
                            e.currentTarget.style.boxShadow = `0 6px 20px ${color}30`;
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = `${color}0C`;
                            e.currentTarget.style.transform = '';
                            e.currentTarget.style.boxShadow = '';
                        }}
                    >
                        <SocialIcon size={16} color={color} />
                    </a>
                );
            })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginBottom: 10 }}>
            <span className="code purple-text" style={{ fontSize: '1rem', fontWeight: 700 }}>{'<'}</span>
            <span className="navy-gradient-text font-bold" style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: '1rem', letterSpacing: '0.08em' }}>MR</span>
            <span className="code purple-text" style={{ fontSize: '1rem', fontWeight: 700 }}>{'/>'}</span>
        </div>

        <p style={{ color: '#8892A4', fontSize: '0.82rem' }}>
            Designed &amp; Built with{' '}
            <FiHeart style={{ display: 'inline', color: '#7C3AED', verticalAlign: 'middle' }} size={12} />{' '}
            by <span style={{ color: '#A78BFA', fontWeight: 600 }}>Mannem Rohith</span> © 2026
        </p>
        <p className="code" style={{ color: 'rgba(136,146,164,0.35)', fontSize: '0.68rem', marginTop: 4 }}>
            React.js · Tailwind CSS · Framer Motion
        </p>
    </footer>
);

export default Footer;
