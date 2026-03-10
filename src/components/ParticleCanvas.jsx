import { useEffect, useRef } from 'react';

const NavyParticles = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animId;

        const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
        resize();
        window.addEventListener('resize', resize);

        const palette = [
            [124, 58, 237],   // purple
            [99, 102, 241],   // indigo
            [96, 165, 250],   // blue
            [167, 139, 250],  // violet
        ];

        const orbs = Array.from({ length: 65 }, () => {
            const c = palette[Math.floor(Math.random() * palette.length)];
            return {
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight + window.innerHeight,
                r: Math.random() * 2.2 + 0.4,
                speed: Math.random() * 0.45 + 0.12,
                drift: (Math.random() - 0.5) * 0.28,
                twinkle: Math.random() * Math.PI * 2,
                c,
            };
        });

        // Connected star-points
        const stars = Array.from({ length: 70 }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            r: Math.random() * 1.2 + 0.3,
        }));

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Soft dual radial glows
            const gL = ctx.createRadialGradient(canvas.width * 0.2, canvas.height * 0.45, 0, canvas.width * 0.2, canvas.height * 0.45, canvas.width * 0.38);
            gL.addColorStop(0, 'rgba(124,58,237,0.07)'); gL.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = gL; ctx.fillRect(0, 0, canvas.width, canvas.height);

            const gR = ctx.createRadialGradient(canvas.width * 0.8, canvas.height * 0.5, 0, canvas.width * 0.8, canvas.height * 0.5, canvas.width * 0.4);
            gR.addColorStop(0, 'rgba(96,165,250,0.055)'); gR.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = gR; ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Connect close stars
            stars.forEach((a, i) => {
                a.x += a.vx; a.y += a.vy;
                if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
                if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

                stars.slice(i + 1).forEach(b => {
                    const d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < 130) {
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
                        ctx.strokeStyle = `rgba(99,102,241,${0.12 * (1 - d / 130)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                });

                ctx.beginPath();
                ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(167,139,250,0.35)';
                ctx.fill();
            });

            // Floating orbs
            orbs.forEach(o => {
                o.twinkle += 0.02;
                const p = Math.sin(o.twinkle) * 0.2 + 0.8;
                const gr = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r * 3.5);
                gr.addColorStop(0, `rgba(${o.c.join(',')},${0.55 * p})`);
                gr.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = gr;
                ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill();

                o.y -= o.speed; o.x += o.drift;
                if (o.y < -10) { o.y = canvas.height + 10; o.x = Math.random() * canvas.width; }
                if (o.x < 0 || o.x > canvas.width) o.drift *= -1;
            });

            animId = requestAnimationFrame(draw);
        };
        draw();

        return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
    }, []);

    return <canvas ref={canvasRef} id="gold-canvas" />;
};

export default NavyParticles;
