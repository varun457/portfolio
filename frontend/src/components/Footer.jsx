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
                        <h3>Varun Kumar S.</h3>
                        <p className="text-muted">
                            Computer Science student building practical and impactful software solutions with passion for AI and problem-solving.
                        </p>
                    </div>

                    <div className="footer-social">
                        <a href="https://github.com/varun457" target="_blank" rel="noreferrer" aria-label="GitHub">
                            <Github size={20} />
                        </a>
                        <a href="https://www.linkedin.com/in/varun-kumar-s-604172330/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                            <Linkedin size={20} />
                        </a>
                        <a href="mailto:varunatsvce@gmail.com" aria-label="Email">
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
