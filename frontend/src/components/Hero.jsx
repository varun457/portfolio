import React, { useEffect, useRef } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import '../styles/hero.css';

const Hero = () => {
    const canvasRef = useRef(null);

    // Subtle Particle Effect
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const numParticles = 50;

        for (let i = 0; i < numParticles; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2,
                speedX: Math.random() * 0.5 - 0.25,
                speedY: Math.random() * 0.5 - 0.25,
                opacity: Math.random() * 0.5
            });
        }

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // We use CSS variables to determine color, but canvas needs exact hex/rgba
            // For simplicity, we'll draw soft white/grey particles that adapt to both modes gracefully
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(91, 33, 182, 0.3)';

            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                p.x += p.speedX;
                p.y += p.speedY;

                if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
                if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
            });

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <section id="home" className="hero">
            <canvas ref={canvasRef} className="hero-canvas"></canvas>
            <div className="container hero-container">
                <div className="hero-content">
                    <p className="hero-greeting animate-slide-up">Hello, I'm</p>
                    <h1 className="hero-title animate-slide-up delay-100">
                        Varun Kumar<span className="text-primary">.</span>
                    </h1>
                    <h2 className="hero-subtitle animate-slide-up delay-200">
                        Computer Science Engineer | AI & Full Stack Developer
                    </h2>
                    <p className="hero-desc text-muted animate-slide-up delay-300">
                        I craft responsive, scalable, and visually compelling digital experiences.
                        Passionate about modern web technologies and artificial intelligence.
                    </p>
                    <div className="hero-cta animate-fade-in delay-400">
                        <a href="#projects" className="btn btn-primary hover-lift">
                            View Projects <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                        </a>
                        <a href="#contact" className="btn btn-outline hover-lift">
                            Contact Me
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
