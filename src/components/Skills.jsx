import React from 'react';
import { Layers, Database, Layout, PenTool, Code2 } from 'lucide-react';

const Skills = () => {
    const customIcons = {
        react: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="w-6 h-6" />,
        nextjs: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next.js" className="w-6 h-6 invert" />,
        tailwind: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind CSS" className="w-6 h-6" />,
        bootstrap: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" alt="Bootstrap" className="w-6 h-6" />,
        firebase: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" alt="Firebase" className="w-6 h-6" />,
        nodejs: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="w-6 h-6" />,
        express: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" alt="Express" className="w-6 h-6 invert" />,
        mongodb: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" className="w-6 h-6" />,
        python: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" className="w-6 h-6" />,
        mysql: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" className="w-6 h-6" />,
        javascript: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" className="w-6 h-6" />,
        kotlin: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" alt="Kotlin" className="w-6 h-6" />,
        html: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML" className="w-6 h-6" />,
        css: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS" className="w-6 h-6" />,
        vscode: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" alt="VS Code" className="w-6 h-6" />,
        github: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" className="w-6 h-6 invert" />,
        cpp: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++" className="w-6 h-6" />,
        powerbi: <img src="https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg" alt="Power BI" className="w-6 h-6" />,
        tableau: <img src="https://cdn.jsdelivr.net/npm/simple-icons/icons/tableau.svg" alt="Tableau" className="w-6 h-6" />,
        jupyter: <img src="https://www.vectorlogo.zone/logos/jupyter/jupyter-icon.svg" alt="Jupyter" className="w-6 h-6" />,
        sql: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg" alt="SQL" className="w-6 h-6" />
    };

    const skillCategories = [
        {
            title: 'Frontend',
            icon: <Layout className="w-6 h-6 text-cyan-400" />,
            skills: [
                { name: 'React JS', icon: customIcons.react },
                { name: 'Next JS', icon: customIcons.nextjs },
                { name: 'Tailwind CSS', icon: customIcons.tailwind },
                { name: 'Bootstrap', icon: customIcons.bootstrap },
                { name: 'HTML5', icon: customIcons.html },
                { name: 'CSS3', icon: customIcons.css },
            ]
        },
        {
            title: 'Backend & Database',
            icon: <Database className="w-6 h-6 text-purple-400" />,
            skills: [
                { name: 'Node JS', icon: customIcons.nodejs },
                { name: 'Express JS', icon: customIcons.express },
                { name: 'MongoDB', icon: customIcons.mongodb },
                { name: 'MySQL', icon: customIcons.mysql },
                { name: 'Firebase', icon: customIcons.firebase },
            ]
        },
        {
            title: 'Languages',
            icon: <Code2 className="w-6 h-6 text-emerald-400" />,
            skills: [
                { name: 'HTML', icon: customIcons.html },
                { name: 'CSS', icon: customIcons.css },
                { name: 'Python', icon: customIcons.python },
                { name: 'C', icon: customIcons.cpp },
                { name: 'SQL', icon: customIcons.sql },
            ]
        },
        {
            title: 'Tools & Analytics',
            icon: <PenTool className="w-6 h-6 text-blue-400" />,
            skills: [
                { name: 'VS Code', icon: customIcons.vscode },
                { name: 'GitHub', icon: customIcons.github },
                { name: 'Tableau', icon: customIcons.tableau },
                { name: 'Jupyter notebook', icon: customIcons.jupyter },
            ]
        }
    ];

    return (
        <section id="skills" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="text-cyan-400"></span> My <span className="text-purple-400">Skills</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {skillCategories.map((category, idx) => (
                        <div key={idx} className="glass rounded-2xl p-6 hover:border-cyan-500/30 transition-all duration-300 group">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-xl bg-zinc-800/50 flex items-center justify-center border border-zinc-700/50 group-hover:scale-110 transition-transform">
                                    {category.icon}
                                </div>
                                <h3 className="text-xl font-bold">{category.title}</h3>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill, index) => (
                                    <div key={index} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-800/50 border border-zinc-700/50 hover:bg-zinc-700/50 hover:scale-105 transition-all">
                                        {skill.icon}
                                        <span className="text-sm font-medium">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
