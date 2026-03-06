import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Code2, LineChart, Github } from 'lucide-react';

const Hero = () => {
    return (
        <section id="about" className="hero">
            <div className="container">
                <div className="hero-content">
                    {/* Left Side: Text */}
                    <div className="hero-text">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="glass-pill mb-6">
                                <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></span>
                                Available for opportunities
                            </div>

                            <h1 className="hero-title" style={{ position: 'relative', zIndex: 10, textAlign: 'left' }}>
                                Crafting <span className="text-gradient">Digital Experiences</span>
                                <br />
                                & Unlocking <span className="text-gradient-green">Data Insights</span>
                            </h1>

                            <motion.p
                                className="hero-desc"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3, duration: 1 }}
                                style={{ textAlign: 'left', margin: '0 0 2.5rem' }}
                            >
                                Hi, I'm <strong style={{ color: 'white' }}>Kumara Swamy</strong>, a passionate fresher aiming to bridge the gap between robust Full-stack web
                                development using the MERN stack and data-driven decision making through Data Analytics.
                            </motion.p>

                            <div className="hero-actions" style={{ justifyContent: 'flex-start' }}>
                                <a href="#projects" className="btn btn-primary">
                                    View Work <ArrowRight size={18} />
                                </a>
                                <a href="/resume.pdf" download="Kumara_Swamy_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                                    Resume <Download size={18} />
                                </a>
                                <a href="https://github.com/Bellamkondakumaraswamy" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" aria-label="GitHub Profile">
                                    <Github size={18} />
                                </a>
                            </div>

                            <div style={{ display: 'flex', gap: '30px', marginTop: '60px', flexWrap: 'wrap' }}>
                                <motion.div
                                    whileHover={{ y: -5 }}
                                    className="glass-panel"
                                    style={{ padding: '20px 30px', display: 'flex', alignItems: 'center', gap: '15px' }}
                                >
                                    <div className="skill-icon" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa' }}>
                                        <Code2 size={24} />
                                    </div>
                                    <div style={{ textAlign: 'left' }}>
                                        <h3 style={{ fontSize: '1.2rem', margin: 0 }}>MERN Stack</h3>
                                        <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>React, Node, MongoDB</p>
                                    </div>
                                </motion.div>

                                <motion.div
                                    whileHover={{ y: -5 }}
                                    className="glass-panel"
                                    style={{ padding: '20px 30px', display: 'flex', alignItems: 'center', gap: '15px' }}
                                >
                                    <div className="skill-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#34d399' }}>
                                        <LineChart size={24} />
                                    </div>
                                    <div style={{ textAlign: 'left' }}>
                                        <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Data Analytics</h3>
                                        <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>Python, SQL, PowerBI</p>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Side: Image */}
                    <div className="hero-image-container">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="hero-image-wrapper"
                        >
                            <img
                                src="/profile.png"
                                alt="Kumara Swamy"
                                className="hero-image"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = 'https://via.placeholder.com/350?text=Upload+profile.png+to+public/'; // Fallback if image not found
                                }}
                            />
                        </motion.div>
                        <div className="hero-image-backdrop"></div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
