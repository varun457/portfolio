import React from 'react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import '../styles/footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3>Varun Kumar.</h3>
                        <p className="text-muted">
                            Computer Science Engineer building digital experiences with passion and precision.
                        </p>
                    </div>

                    <div className="footer-social">
                        <a href="https://github.com/varun" target="_blank" rel="noreferrer" aria-label="GitHub">
                            <Github size={20} />
                        </a>
                        <a href="https://linkedin.com/in/varun" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                            <Linkedin size={20} />
                        </a>
                        <a href="mailto:varun@example.com" aria-label="Email">
                            <Mail size={20} />
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="text-muted">
                        &copy; {currentYear} Varun Kumar. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
