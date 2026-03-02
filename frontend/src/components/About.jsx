import React from 'react';
import { Download, Terminal } from 'lucide-react';
import Reveal from './Reveal';
import '../styles/about.css';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <Reveal animation="animate-slide-up">
                    <div className="section-header text-center">
                        <h2>About Me</h2>
                        <div className="header-line"></div>
                    </div>
                </Reveal>

                <div className="about-content">
                    <Reveal animation="animate-slide-up" delay="delay-100" className="about-image-reveal">
                        <div className="about-image-wrapper">
                            <div className="about-image-frame">
                                <div className="placeholder-image">
                                    <Terminal size={64} className="text-primary" />
                                </div>
                            </div>
                            <div className="experience-badge">
                                <span className="exp-number">3+</span>
                                <span className="exp-text">Years<br />Coding</span>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal animation="animate-slide-up" delay="delay-200" className="about-text-reveal">
                        <div className="about-text">
                            <h3>Crafting Digital Solutions with Code and Creativity</h3>
                            <p>
                                I am Varun Kumar S, a Computer Science student at Sri Venkateswara College of Engineering with a deep passion for building scalable,
                                full-stack applications and exploring the practical applications of Artificial Intelligence and Machine Learning.
                            </p>
                            <p>
                                My journey in tech combines rigorous academic foundations with hands-on development experience.
                                Whether it's designing clean RESTful APIs, building interactive frontends in React, or working on ML models,
                                I approach every project with a focus on performance, clean architecture, and user experience.
                            </p>

                            <div className="about-details">
                                <div className="detail-item">
                                    <span className="detail-label">Institute:</span>
                                    <span className="detail-value">Sri Venkateswara College of Engineering</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Location:</span>
                                    <span className="detail-value">Chennai, India</span>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-label">Interests:</span>
                                    <span className="detail-value">AI/ML, Web Dev, Civic Tech</span>
                                </div>
                            </div>

                            <a href="/Varun-Resume.pdf" download className="btn btn-primary hover-lift mt-4">
                                <Download size={18} style={{ marginRight: '8px' }} /> Download Resume
                            </a>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};


export default About;
