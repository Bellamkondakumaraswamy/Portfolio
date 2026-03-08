import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="text-cyan-400"></span> About <span className="text-purple-400">Me</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:border-cyan-500/50 transition-colors glow-blue">
                            <span className="text-4xl font-bold text-cyan-400">8+</span>
                            <span className="text-sm text-zinc-400">Projects Finished</span>
                        </div>
                        <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:border-purple-500/50 transition-colors glow-purple">
                            <span className="text-4xl font-bold text-purple-400">0-1</span>
                            <span className="text-sm text-zinc-400">Years of Experience</span>
                        </div>
                        <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:border-emerald-500/50 transition-colors sm:col-span-2">
                            <span className="text-4xl font-bold text-emerald-400">MERN</span>
                            <span className="text-sm text-zinc-400">Stack Focus</span>
                        </div>
                        <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:border-emerald-500/50 transition-colors sm:col-span-2">
                            <span className="text-4xl font-bold text-emerald-400">Data Analytics</span>
                            <span className="text-sm text-zinc-400">Insights of Data</span>
                        </div>
                    </div>

                    {/* ID Card Visual */}
                    <div className="flex justify-center md:justify-end">
                        <div className="w-full max-w-sm glass rounded-3xl p-8 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-3xl -z-10 rounded-full" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/20 blur-3xl -z-10 rounded-full" />

                            {/* Lanyard Hole */}
                            <div className="w-16 h-3 bg-zinc-900 border border-zinc-700/50 rounded-full mx-auto mb-8 shadow-inner"></div>

                            <div className="flex flex-col items-center text-center gap-4">
                                <div className="w-24 h-24 rounded-2xl bg-zinc-800 border-2 border-zinc-600 overflow-hidden relative">
                                    <img src="/profile.png" alt="Kumara Swamy" className="w-full h-full object-cover absolute inset-0" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold text-white">B.Kumara Swamy</h3>
                                    <p className="text-sm text-cyan-400 font-mono mt-1">ID: 22481A4214</p>
                                </div>

                                <div className="w-full h-px bg-zinc-800 my-2"></div>

                                <div className="text-left w-full space-y-2">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-zinc-500">Role</span>
                                        <span className="font-semibold">MERN Application Developer</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-zinc-500">Role</span>
                                        <span className="font-semibold">Data Analyst</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-zinc-500">Status</span>
                                        <span className="font-semibold text-emerald-400">Available</span>
                                    </div>
                                </div>

                                {/* Barcode Mock */}
                                <div className="w-full h-12 mt-4 flex justify-between items-end opacity-50">
                                    {[...Array(24)].map((_, i) => (
                                        <div key={i} className={`bg-white ${i % 3 === 0 ? 'h-full w-1.5' : i % 2 === 0 ? 'h-8 w-1' : 'h-10 w-0.5'}`}></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
