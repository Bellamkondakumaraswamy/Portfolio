import React from 'react';
import { motion } from 'framer-motion';
import { Database, Layout, Server, BarChart3, Binary, BrainCircuit } from 'lucide-react';

const Skills = () => {
    const allSkills = [
        {
            category: "Frontend Development",
            icon: <Layout className="text-blue-400" />,
            color: "rgba(59, 130, 246, 0.1)",
            items: ["React.js", "JavaScript (ES6+)", "HTML5 & CSS3", "Tailwind CSS", "Redux Toolkit", "Framer Motion"]
        },
        {
            category: "Backend & Database",
            icon: <Server className="text-purple-400" />,
            color: "rgba(168, 85, 247, 0.1)",
            items: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Mongoose", "JWT Auth"]
        },
        {
            category: "Data Analytics",
            icon: <BarChart3 className="text-emerald-400" />,
            color: "rgba(16, 185, 129, 0.1)",
            items: ["Python", "Pandas & NumPy", "SQL (MySQL/PostgreSQL)", "Power BI", "Tableau", "Excel"]
        },
        {
            category: "Tools & ML Concepts",
            icon: <BrainCircuit className="text-pink-400" />,
            color: "rgba(236, 72, 153, 0.1)",
            items: ["Git & GitHub", "Jupyter NoteBook", "VS Code", "Scikit-Learn (Basics)", "Data Visualization", "Postman"]
        }
    ];

    return (
        <section id="skills" style={{ background: 'rgba(11, 15, 25, 0.4)' }}>
            <div className="container">
                <h2 className="section-title">Technical Arsenal</h2>
                <p className="section-subtitle">A blend of building scalable web applications and extracting valuable insights from raw data.</p>

                <div className="skills-grid">
                    {allSkills.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="glass-panel skill-category"
                        >
                            <div className="skill-header">
                                <div className="skill-icon" style={{ background: skillGroup.color }}>
                                    {skillGroup.icon}
                                </div>
                                <h3 className="skill-title">{skillGroup.category}</h3>
                            </div>
                            <div className="skill-list">
                                {skillGroup.items.map((skill, i) => (
                                    <motion.span
                                        key={i}
                                        className="skill-item"
                                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)', borderColor: skillGroup.color === "rgba(59, 130, 246, 0.1)" ? "#60a5fa" : skillGroup.color === "rgba(168, 85, 247, 0.1)" ? "#c084fc" : skillGroup.color === "rgba(16, 185, 129, 0.1)" ? "#34d399" : "#f472b6" }}
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
