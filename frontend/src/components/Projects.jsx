import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Folder } from 'lucide-react';
import { getProjects } from '../services/api';
import '../styles/projects.css';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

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
                <div className="section-header text-center animate-slide-up">
                    <h2>Featured Projects</h2>
                    <div className="header-line"></div>
                </div>

                {loading ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Loading projects...</p>
                    </div>
                ) : (
                    <div className="projects-grid">
                        {projects.map((project, index) => (
                            <div
                                key={project.id}
                                className={`project-card animate-slide-up delay-${(index % 5 + 1) * 100}`}
                            >
                                <div className="project-header">
                                    <Folder size={40} className="text-primary" strokeWidth={1.5} />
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

                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description text-muted">{project.description}</p>

                                <div className="project-tech">
                                    {project.tech_stack?.map(tech => (
                                        <span key={tech} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Projects;
