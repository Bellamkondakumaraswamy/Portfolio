import React from 'react';
import { Download, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="flex flex-col gap-6 order-2 md:order-1">
                    <div>
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                            Hi I'm <br />
                            <span className="text-cyan-400">Kumara Swamy Bellamkonda</span>
                        </h1>
                        <h2 className="text-2xl md:text-3xl text-zinc-400 mt-4 font-medium">
                            I'm passionate <span className="text-white">MERN Stack</span> & <br />
                            <span className="text-white">Data Analyst</span>
                        </h2>
                    </div>

                    <p className="text-zinc-500 max-w-md">
                        I craft responsive websites where technologies meet creativity.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-4">
                        <a href="/resume.pdf" download="Kumara_Swamy_Resume.pdf" className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-900 font-bold flex items-center gap-2 transition-all glow-effect hover:scale-105">
                            <Download size={20} />
                            Download CV
                        </a>
                        <a href="projects" className="px-6 py-3 rounded-xl glass hover:bg-zinc-800 text-white font-medium flex items-center gap-2 transition-all hover:scale-105">
                            Explore My Projects
                            <ArrowRight size={20} />
                        </a>
                    </div>
                </div>

                {/* Right Content - Profile Card */}
                <div className="order-1 md:order-2 flex justify-center md:justify-end">
                    <div className="glass w-full max-w-sm rounded-3xl p-6 flex flex-col items-center relative group">
                        {/* Glow behind card */}
                        <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-3xl -z-10 group-hover:bg-cyan-500/30 transition-all duration-500" />

                        <div className="w-48 h-48 rounded-full overflow-hidden bg-zinc-800 border-4 border-zinc-700/50 mb-6 drop-shadow-[0_0_15px_rgba(34,211,238,0.3)] relative">
                            <img src="/profile.png" alt="Kumara Swamy" className="w-full h-full object-cover absolute inset-0" />
                        </div>

                        <h3 className="text-2xl font-bold mb-1">Kumara Swamy</h3>
                        <p className="text-cyan-400 font-medium mb-6">MERN Stack Developer</p>
                        <p className="text-cyan-400 font-medium mb-6">Data Analyst</p>

                        <div className="flex gap-4 mb-6 w-full px-4 justify-center">
                            <a href="https://github.com/Bellamkondakumaraswamy" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors">
                                <Github size={20} />
                            </a>
                            <a href="https://www.linkedin.com/in/kumaraswamy-bellamkonda-898788290/" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <a href="mailto:bellamkondakumaraswamy99@gmail.com" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors">
                                <Mail size={20} />
                            </a>
                        </div>

                        <a href="#contact" className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-center font-medium transition-all">
                            Contact Me 👋
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
