import React from 'react';
import { Download, Terminal } from 'lucide-react';
import '../styles/about.css';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <div className="section-header text-center animate-slide-up">
                    <h2>About Me</h2>
                    <div className="header-line"></div>
                </div>

                <div className="about-content">
                    <div className="about-image-wrapper animate-slide-up delay-100">
                        <div className="about-image-frame">
                            {/* Replace with actual image later, using a solid placeholder with icon for now */}
                            <div className="placeholder-image">
                                <Terminal size={64} className="text-primary" />
                            </div>
                        </div>
                        <div className="experience-badge">
                            <span className="exp-number">3+</span>
                            <span className="exp-text">Years<br />Coding</span>
                        </div>
                    </div>

                    <div className="about-text animate-slide-up delay-200">
                        <h3>Crafting Digital Solutions with Code and Creativity</h3>
                        <p>
                            I am Varun Kumar, a highly motivated Computer Science Engineering student with a deep passion for building scalable,
                            full-stack applications and exploring the practical applications of Artificial Intelligence and Machine Learning.
                        </p>
                        <p>
                            My journey in tech combines rigorous academic foundations with hands-on development experience.
                            Whether it's designing clean RESTful APIs in FastAPI, building interactive frontends in React, or
                            training machine learning models, I approach every project with a focus on performance, clean architecture,
                            and user experience.
                        </p>

                        <div className="about-details">
                            <div className="detail-item">
                                <span className="detail-label">Education:</span>
                                <span className="detail-value">B.E. Computer Science Engineering</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Location:</span>
                                <span className="detail-value">India</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Interests:</span>
                                <span className="detail-value">AI/ML, Web Dev, Open Source</span>
                            </div>
                        </div>

                        <a href="/varun_resume.pdf" download className="btn btn-primary hover-lift mt-4">
                            <Download size={18} style={{ marginRight: '8px' }} /> Download Resume
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
