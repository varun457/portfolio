import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Folder, Zap, AlertCircle, MessageCircle } from 'lucide-react';
import Reveal from './Reveal';
import { getProjects } from '../services/api';
import '../styles/projects.css';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    // Project-specific icons mapping
    const projectIcons = {
        'FINTRIX': <Zap size={32} />,
        'Civic Issue Reporting System': <AlertCircle size={32} />,
        'MIRAGE': <MessageCircle size={32} />
    };

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const data = await getProjects();
                setProjects(data);
            } catch (error) {
                console.error("Failed to load projects", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <Reveal animation="animate-slide-up">
                    <div className="section-header text-center">
                        <h2>Featured Projects</h2>
                        <div className="header-line"></div>
                    </div>
                </Reveal>

                {loading ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Loading projects...</p>
                    </div>
                ) : (
                    <div className="projects-grid">
                        {projects.map((project, index) => (
                            <Reveal
                                key={project.id}
                                animation="animate-slide-up"
                                delay={`delay-${(index % 5 + 1) * 100}`}
                                className="project-card-reveal"
                            >
                                <div className="project-card">
                                    <div className="project-icon-wrapper">
                                        {projectIcons[project.title] || <Folder size={32} />}
                                    </div>

                                    <h3 className="project-title">{project.title}</h3>
                                    <p className="project-description text-muted">{project.description}</p>

                                    <div className="project-tech">
                                        {project.tech_stack?.map(tech => (
                                            <span key={tech} className="tech-tag">{tech}</span>
                                        ))}
                                    </div>

                                    <div className="project-links">
                                        {project.github_link && (
                                            <a href={project.github_link} target="_blank" rel="noreferrer" aria-label="GitHub Repository">
                                                <Github size={20} />
                                            </a>
                                        )}
                                        {project.live_link && (
                                            <a href={project.live_link} target="_blank" rel="noreferrer" aria-label="Live Demo">
                                                <ExternalLink size={20} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};


export default Projects;
