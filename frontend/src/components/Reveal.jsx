import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import '../styles/animations.css';

/**
 * Wrapper component for scroll reveal animations.
 * @param {Object} props
 * @param {React.ReactNode} props.children - Elements to reveal
 * @param {string} props.animation - CSS animation class (default: animate-slide-up)
 * @param {string} props.delay - CSS delay class (e.g., delay-100)
 * @param {string} props.className - Additional class names
 */
const Reveal = ({ children, animation = 'animate-slide-up', delay = '', className = '' }) => {
    const [ref, isVisible] = useScrollReveal();

    return (
        <div
            ref={ref}
            className={`${className} reveal-container ${isVisible ? `reveal-visible ${animation} ${delay}` : 'reveal-hidden'}`}
        >
            {children}
        </div>
    );
};

export default Reveal;
