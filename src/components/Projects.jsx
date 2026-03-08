import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: 'E-Commerce Platform',
            description: 'A full-stack e-commerce solution built with MERN stack. Features include user authentication, product management, shopping cart, and Stripe payment integration.',
            image: '/photo.jpg', // Path relative to public directory
            tags: ['React JS', 'Node JS', 'MongoDB', 'Tailwind'],
            github: 'https://github.com/Bellamkondakumaraswamy/-LearnHub-Your-Center-for-Skill-Enhancement.git',
            demo: '#'
        },
        {
            title: 'Heart Disease Analysis Dashboard',
            description: 'Interactive dashboard for visualizing sales data. Built with React and Recharts, backend powered by Python and MySQL.',
            image: '/photo2.jpg',
            tags: ['HTML', 'CSS', 'Flask', 'Python', 'MySQL', 'Bootstrap'],
            github: 'https://github.com/Bellamkondakumaraswamy/heart-Disease-Analysis-Dashboard.git',
            demo: '#'
        },
        {
            title: 'Fit Mate',
            description: 'FitMate-App is a modern full-stack MERN health tracker designed to help users monitor their calories, workouts, water intake, and meal plans in one place. Stay healthy, stay fit! ',
            image: '/photo3.jpg',
            tags: ['React JS', 'Express', 'MongoDB', 'Node JS'],
            github: 'https://github.com/Bellamkondakumaraswamy/FitMate-App.git',
            demo: '#'
        },
        {
            title: 'Personal Web Portfolio',
            description: 'My personal portfolio website (this one!) built with React and Tailwind CSS featuring a unique cyberpunk-lite aesthetic.',
            image: '/photo4.png',
            tags: ['React JS', 'Tailwind CSS', 'Vite'],
            github: 'https://github.com/Bellamkondakumaraswamy/Portfolio.git',
            demo: '#'
        }
    ];

    return (
        <section id="projects" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="text-cyan-400"></span> My <span className="text-purple-400">Projects</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {projects.map((project, idx) => (
                        <div key={idx} className="glass rounded-3xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                            {/* Project Image Placeholder */}
                            <div className={`w-full h-64 ${!project.image.startsWith('/') ? project.image : 'bg-zinc-800'} relative overflow-hidden flex items-center justify-center`}>
                                {project.image.startsWith('/') && (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                )}
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                                {!project.image.startsWith('/') && (
                                    <span className="text-2xl font-bold text-white/50 group-hover:scale-110 transition-transform">Project Preview</span>
                                )}
                            </div>

                            {/* Project Content */}
                            <div className="p-8">
                                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                                <p className="text-zinc-400 mb-6 text-sm leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tags.map((tag, tagIdx) => (
                                        <span key={tagIdx} className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-medium border border-cyan-500/20">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="flex gap-4">
                                    <a href={project.github} className="flex-1 py-2.5 rounded-xl glass hover:bg-zinc-800 flex items-center justify-center gap-2 text-sm font-medium transition-colors">
                                        <Github size={18} /> Source Code
                                    </a>
                                    <a href={project.demo} className="flex-1 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-900 flex items-center justify-center gap-2 text-sm font-medium transition-colors">
                                        <ExternalLink size={18} /> Live Demo
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
