import React, { useEffect, useRef } from 'react';
import '../styles/animated-background.css';

const AnimatedBackground = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;

            const scrollY = window.scrollY;
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollProgress = scrollHeight > 0 ? scrollY / scrollHeight : 0;

            // Update CSS variable for scroll progress
            containerRef.current.style.setProperty('--scroll-progress', scrollProgress);
            containerRef.current.style.setProperty('--scroll-y', `${scrollY}px`);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        // Initial call to set values
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div ref={containerRef} className="animated-background-container">
            <div className="gradient-orbs-layer">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
                <div className="gradient-orb orb-4"></div>
            </div>
            <div className="running-lines-layer">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className={`running-line line-${i + 1}`}></div>
                ))}
            </div>
        </div>

    );
};

export default AnimatedBackground;

