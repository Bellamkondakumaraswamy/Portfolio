import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Github, Linkedin, Phone } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" style={{ background: 'rgba(11, 15, 25, 0.4)' }}>
            <div className="container">
                <h2 className="section-title">Let's Connect</h2>
                <p className="section-subtitle">Interested in working together or have a question? My inbox is always open whether you're looking for web development or insights from data.</p>

                <div className="contact-wrapper">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="contact-info"
                    >
                        <div className="glass-panel" style={{ padding: '30px' }}>
                            <div className="contact-item" style={{ marginBottom: '25px' }}>
                                <div className="contact-icon"><Mail /></div>
                                <div>
                                    <div className="contact-item-title">Email Me at</div>
                                    <div className="contact-item-value" style={{ fontSize: '0.9rem' }}>bellamkondakumaraswamy99@gmail.com</div>
                                </div>
                            </div>
                            <div className="contact-item" style={{ marginBottom: '25px' }}>
                                <div className="contact-icon"><MapPin /></div>
                                <div>
                                    <div className="contact-item-title">Location</div>
                                    <div className="contact-item-value">Remote / On-site</div>
                                </div>
                            </div>

                            <div className="contact-item" style={{ marginBottom: '25px' }}>
                                <div className="contact-icon"><Phone /></div>
                                <div>
                                    <div className="contact-item-title">Phone</div>
                                    <div className="contact-item-value" style={{ fontSize: '0.9rem' }}>+91-8341494739</div>
                                </div>
                            </div>

                            <div style={{ marginTop: '40px' }}>
                                <div className="contact-item-title" style={{ marginBottom: '15px' }}>Find me on</div>
                                <div style={{ display: 'flex', gap: '15px' }}>
                                    <a href="https://github.com/Bellamkondakumaraswamy" target="_blank" rel="noopener noreferrer" className="contact-icon" style={{ textDecoration: 'none', color: 'inherit', transition: 'all 0.3s', backgroundColor: 'rgba(255,255,255,0.1)' }}><Github /></a>
                                    <a href="https://www.linkedin.com/in/kumaraswamy-bellamkonda-898788290/" target="_blank" rel="noopener noreferrer" className="contact-icon" style={{ textDecoration: 'none', color: 'inherit', transition: 'all 0.3s', backgroundColor: 'rgba(255,255,255,0.1)' }}><Linkedin /></a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-panel contact-form"
                    >
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>Send a Message</h3>
                        <div className="form-group">
                            <label className="form-label">Name</label>
                            <input type="text" className="form-input" placeholder="John Doe" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input type="email" className="form-input" placeholder="john@example.com" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Message</label>
                            <textarea className="form-input form-textarea" placeholder="Hi there, I would like to talk about..."></textarea>
                        </div>
                        <button className="btn btn-primary" style={{ marginTop: '10px', width: '100%' }}>
                            Send Message <Send size={18} />
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
