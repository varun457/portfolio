import React from 'react';
import { Briefcase, Award, GraduationCap, Calendar } from 'lucide-react';
import Reveal from './Reveal';
import '../styles/experience.css';

const Experience = () => {
    const experiences = [
        {
            id: 1,
            title: "Smart India Hackathon (SIH) – Inter-College Competition",
            company: "Competition",
            date: "2024",
            description: "Developed a web-based Civic Issue Reporting System that allows citizens to report local problems and track their resolution in real time. Implemented location-based issue categorization and automated status updates to improve transparency and response efficiency.",
            icon: <Award size={24} />,
            type: "achievement"
        },
        {
            id: 2,
            title: "Neuronexus ML-Based Hackathon – SVCE Know-I Club",
            company: "SVCE Know-I Club",
            date: "2024",
            description: "Developed FINTRIX, an AI-powered financial guide that assists users in managing expenses and provides intelligent spending alerts. Integrated a custom machine learning model into a responsive web interface to analyze spending patterns and deliver personalized financial insights.",
            icon: <Award size={24} />,
            type: "achievement"
        },
        {
            id: 3,
            title: "B.E. Computer Science Engineering",
            company: "Sri Venkateswara College of Engineering",
            date: "2024 - 2028",
            description: "Maintaining a 8.4 CGPA. Core coursework includes Data Structures, Algorithms, Database Management, and Artificial Intelligence.",
            icon: <GraduationCap size={24} />,
            type: "education"
        }
    ];

    return (
        <section id="experience" className="experience-section">
            <div className="container">
                <Reveal animation="animate-slide-up">
                    <div className="section-header text-center">
                        <h2>Experience & Achievements</h2>
                        <div className="header-line"></div>
                    </div>
                </Reveal>

                <div className="timeline">
                    {experiences.map((exp, index) => (
                        <Reveal
                            key={exp.id}
                            animation="animate-slide-up"
                            delay={`delay-${(index + 1) * 100}`}
                            className="timeline-item-reveal"
                        >
                            <div className="timeline-item">
                                <div className="timeline-marker">
                                    <div className="timeline-icon">
                                        {exp.icon}
                                    </div>
                                    {index !== experiences.length - 1 && <div className="timeline-line"></div>}
                                </div>

                                <div className="timeline-content">
                                    <div className="timeline-header">
                                        <h3 className="timeline-title">{exp.title}</h3>
                                        <div className="timeline-date">
                                            <Calendar size={16} />
                                            <span>{exp.date}</span>
                                        </div>
                                    </div>
                                    <h4 className="timeline-company">{exp.company}</h4>
                                    <p className="timeline-description text-muted">{exp.description}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};


export default Experience;
