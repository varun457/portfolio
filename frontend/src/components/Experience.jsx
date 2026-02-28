import React from 'react';
import { Briefcase, Award, GraduationCap, Calendar } from 'lucide-react';
import '../styles/experience.css';

const Experience = () => {
    const experiences = [
        {
            id: 1,
            title: "Software Engineering Intern",
            company: "Tech Solutions Inc.",
            date: "June 2023 - Present",
            description: "Developing responsive web applications using React and Node.js. Collaborated with senior developers to optimize database queries, reducing load times by 20%.",
            icon: <Briefcase size={24} />,
            type: "work"
        },
        {
            id: 2,
            title: "First Place - HackTheFuture Hackathon",
            company: "National Level TechFest",
            date: "March 2023",
            description: "Built an AI-powered accessibility tool for visually impaired users. Led the full-stack team and integrated OpenAI APIs with a React Native frontend.",
            icon: <Award size={24} />,
            type: "achievement"
        },
        {
            id: 3,
            title: "B.E. Computer Science Engineering",
            company: "University of Technology",
            date: "2021 - 2025",
            description: "Maintaining a 3.8 GPA. Core coursework includes Data Structures, Algorithms, Database Management, and Artificial Intelligence.",
            icon: <GraduationCap size={24} />,
            type: "education"
        }
    ];

    return (
        <section id="experience" className="experience-section">
            <div className="container">
                <div className="section-header text-center animate-slide-up">
                    <h2>Experience & Achievements</h2>
                    <div className="header-line"></div>
                </div>

                <div className="timeline">
                    {experiences.map((exp, index) => (
                        <div
                            key={exp.id}
                            className={`timeline-item animate-slide-up delay-${(index + 1) * 100}`}
                        >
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
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
