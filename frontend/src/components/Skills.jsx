import React, { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import '../styles/skills.css';

const SkillBar = ({ name, level, index }) => {
    const [isVisible, setIsVisible] = useState(false);
    const barRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.1 });

        if (barRef.current) {
            observer.observe(barRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div className="skill-item" ref={barRef}>
            <div className="skill-info">
                <span className="skill-name">{name}</span>
                <span className="skill-percent">{level}%</span>
            </div>
            <div className="skill-bar-bg">
                <div
                    className="skill-bar-fill"
                    style={{
                        width: isVisible ? `${level}%` : '0%',
                        transitionDelay: `${index * 100}ms`
                    }}
                ></div>
            </div>
        </div>
    );
};

const Skills = () => {
    const skillCategories = [
        {
            title: "Programming",
            skills: [
                { name: "Python", level: 90 },
                { name: "C++", level: 85 },
                { name: "JavaScript", level: 80 }
            ]
        },
        {
            title: "Web Technologies",
            skills: [
                { name: "React", level: 85 },
                { name: "HTML/CSS", level: 90 },
                { name: "FastAPI", level: 80 }
            ]
        },
        {
            title: "AI/ML",
            skills: [
                { name: "OpenCV", level: 75 },
                { name: "NumPy / Pandas", level: 85 },
                { name: "Machine Learning Basics", level: 70 }
            ]
        }
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <Reveal animation="animate-slide-up">
                    <div className="section-header text-center">
                        <h2>Technical Skills</h2>
                        <div className="header-line"></div>
                    </div>
                </Reveal>

                <div className="skills-grid">
                    {skillCategories.map((category, catIdx) => (
                        <Reveal
                            key={category.title}
                            animation="animate-slide-up"
                            delay={`delay-${(catIdx + 1) * 100}`}
                            className="skill-card-reveal"
                        >
                            <div className="skill-card">
                                <h3 className="skill-card-title">{category.title}</h3>
                                <div className="skill-list">
                                    {category.skills.map((skill, idx) => (
                                        <SkillBar
                                            key={skill.name}
                                            name={skill.name}
                                            level={skill.level}
                                            index={idx}
                                        />
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};


export default Skills;
