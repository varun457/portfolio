import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import Reveal from './Reveal';
import '../styles/contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <Reveal animation="animate-slide-up">
                    <div className="section-header text-center">
                        <h2>Get In Touch</h2>
                        <div className="header-line"></div>
                    </div>
                </Reveal>

                <div className="contact-wrapper">
                    <Reveal animation="animate-slide-up" delay="delay-100" className="contact-info-reveal">
                        <div className="contact-info">
                            <h3>Let's Connect</h3>
                            <p className="text-muted" style={{ marginBottom: '2rem', fontSize: '1rem' }}>
                                Feel free to reach out for collaborations, opportunities, or just a friendly chat. I'd love to hear from you!
                            </p>

                            <div className="info-items">
                                <div className="info-item">
                                    <div className="info-icon">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <h4>Email</h4>
                                        <a href="mailto:varunatsvce@gmail.com" className="contact-link">varunatsvce@gmail.com</a>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <div className="info-icon">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <h4>Phone</h4>
                                        <a href="tel:+919952419962" className="contact-link">+91 9952419962</a>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <div className="info-icon">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <h4>Location</h4>
                                        <p className="text-muted">Chennai, India</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal animation="animate-slide-up" delay="delay-200" className="contact-visual-reveal">
                        <div className="contact-visual">
                            <div className="contact-card">
                                <div className="contact-icon-large">
                                    <Mail size={64} />
                                </div>
                                <p className="text-muted">
                                    I'm always open to discussing new projects, creative ideas, or opportunities to collaborate.
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};


export default Contact;
