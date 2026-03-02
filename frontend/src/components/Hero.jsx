import React, { useEffect, useRef } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import '../styles/hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container hero-container">

                <div className="hero-content">
                    <p className="hero-greeting animate-slide-up">Hello, I'm</p>
                    <h1 className="hero-title animate-slide-up delay-100">
                        Varun Kumar S<span className="text-primary">.</span>
                    </h1>
                    <h2 className="hero-subtitle animate-slide-up delay-200">
                        Computer Science Student | AI & Full Stack Developer
                    </h2>
                    <p className="hero-desc text-muted animate-slide-up delay-300">
                        I'm a Computer Science student passionate about building practical and impactful software solutions.
                        Currently exploring AI and problem-solving through hands-on development.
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
