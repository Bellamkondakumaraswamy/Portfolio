import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    const works = [
        {
            title: "FitMate - MERN Fitness Tracker",
            desc: "A MERN stack-based fitness and wellness web application that helps users track workouts, maintain schedule routines, and monitor personal health goals. Features secure authentication and a responsive frontend.",
            tags: ["React", "Node.js", "MongoDB", "Express", "JWT"],
            img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600",
            github: "https://github.com/Bellamkondakumaraswamy",
            demo: "#"
        },
        {
            title: "Bimodal Emotion Recognition",
            desc: "Developed a real-time bimodal emotion recognition system detecting emotions using both speech and text inputs. Utilized Wav2Vec 2.0 for audio and RoBERTa for natural language understanding.",
            tags: ["Python", "Machine Learning", "Wav2Vec 2.0", "RoBERTa", "Data Augmentation"],
            img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600",
            github: "https://github.com/Bellamkondakumaraswamy",
            demo: "#"
        },
        {
            title: " Heart Disease Analysis Dashboards",
            desc: "Developed a Generative AI application using the Gemini API. Implemented a Visual Question Answering model, and created Power BI dashboards for rich data visualization and analytics.",
            tags: ["Python", "Jupyter", "Flask", "Tableau", "HTML", "CSS"],
            img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600",
            github: "https://github.com/Bellamkondakumaraswamy",
            demo: "#"
        }
    ];

    return (
        <section id="projects">
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>
                <p className="section-subtitle">Real-world applications showcasing my ability to build software and analyze data from end-to-end.</p>

                <div className="projects-grid">
                    {works.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -15, scale: 1.02 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="glass-panel project-card"
                        >
                            <div className="project-img-wrapper">
                                <div className="animated-gradient">
                                    {project.title.substring(0, 2).toUpperCase()}
                                </div>
                            </div>
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.desc}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="project-tag">{tag}</span>
                                    ))}
                                </div>
                                <div className="project-links">
                                    <a href={project.github} className="project-link">
                                        <Github size={18} /> Source Code
                                    </a>
                                    <a href={project.demo} className="project-link">
                                        <ExternalLink size={18} /> Live Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
