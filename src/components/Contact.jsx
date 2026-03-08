import React, { useState, useEffect, useRef } from 'react';
import { Mail, MessageSquare, Send, LogOut, LogIn, AlertCircle } from 'lucide-react';
import { signInWithPopup, signInWithRedirect, getRedirectResult, signOut, onAuthStateChanged } from 'firebase/auth';
import {
    collection,
    addDoc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp
} from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase';

const Contact = () => {
    const [user, setUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState('');
    const [loadingAuth, setLoadingAuth] = useState(false);
    const [sending, setSending] = useState(false);
    const [authError, setAuthError] = useState('');
    const [chatError, setChatError] = useState('');
    const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [contactStatus, setContactStatus] = useState({ loading: false, success: false, error: '' });
    const messagesEndRef = useRef(null);

    // Subscribe to auth state + check redirect result on mount
    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (u) => setUser(u));
        // Handle redirect result (fallback from popup-blocked)
        getRedirectResult(auth).catch((err) => {
            if (err?.code) setAuthError(getFriendlyError(err.code));
        });
        return () => unsub();
    }, []);

    // Subscribe to Firestore messages in real-time
    useEffect(() => {
        const q = query(collection(db, 'chat_messages'), orderBy('createdAt', 'asc'));
        const unsub = onSnapshot(q, (snapshot) => {
            const msgs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
            setMessages(msgs);
            setChatError(''); // Clear error on success
        }, (error) => {
            console.error('Firestore snapshot error:', error);
            if (error.code === 'permission-denied') {
                setChatError('Error: Missing Firestore Database permissions. Enable read/write in Firebase Console.');
            } else {
                setChatError('Failed to load messages. Please check your connection.');
            }
        });
        return () => unsub();
    }, []);

    // Auto-scroll to bottom on new messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const getFriendlyError = (code) => {
        switch (code) {
            case 'auth/configuration-not-found':
            case 'auth/operation-not-allowed':
                return 'Google Sign-In is not enabled in Firebase Console. Enable it under Authentication → Sign-in method.';
            case 'auth/unauthorized-domain':
                return 'This domain is not authorized. Add it in Firebase Console → Authentication → Settings → Authorized domains.';
            case 'auth/popup-blocked':
                return 'Popup was blocked. Trying redirect instead...';
            case 'auth/cancelled-popup-request':
                return '';
            case 'auth/popup-closed-by-user':
                return 'Sign-in popup was closed. Please try again.';
            default:
                return `Error: ${code}`;
        }
    };

    const handleGoogleLogin = async () => {
        setAuthError('');
        setLoadingAuth(true);
        try {
            await signInWithPopup(auth, googleProvider);
        } catch (err) {
            console.error('Login error:', err);
            if (err?.code === 'auth/popup-blocked' || err?.code === 'auth/popup-closed-by-user') {
                // Fallback: redirect-based login
                try {
                    await signInWithRedirect(auth, googleProvider);
                } catch (redirectErr) {
                    setAuthError(getFriendlyError(redirectErr?.code));
                    setLoadingAuth(false);
                }
            } else {
                setAuthError(getFriendlyError(err?.code));
                setLoadingAuth(false);
            }
        }
    };

    const handleSignOut = async () => {
        await signOut(auth);
    };

    const handleSend = async () => {
        if (!inputText.trim() || !user) return;
        setSending(true);
        setChatError('');
        try {
            await addDoc(collection(db, 'chat_messages'), {
                uid: user.uid,
                displayName: user.displayName,
                photoURL: user.photoURL,
                text: inputText.trim(),
                createdAt: serverTimestamp(),
            });
            setInputText('');
        } catch (err) {
            console.error('Send error:', err);
            if (err.code === 'permission-denied') {
                setChatError('Send failed: Missing Firestore Database permissions.');
            } else {
                setChatError('Failed to send message. Please try again.');
            }
        } finally {
            setSending(false);
        }
    };

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        const { name, email, subject, message } = contactForm;
        if (!name.trim() || !email.trim() || !message.trim()) {
            setContactStatus({ loading: false, success: false, error: 'Please fill in all required fields (Name, Email, Message).' });
            return;
        }

        setContactStatus({ loading: true, success: false, error: '' });
        try {
            await addDoc(collection(db, 'contacts'), {
                name: name.trim(),
                email: email.trim(),
                subject: subject.trim(),
                message: message.trim(),
                createdAt: serverTimestamp(),
            });
            setContactStatus({ loading: false, success: true, error: '' });
            setContactForm({ name: '', email: '', subject: '', message: '' });

            // Revert success message after 5 seconds
            setTimeout(() => {
                setContactStatus((prev) => ({ ...prev, success: false }));
            }, 5000);
        } catch (err) {
            console.error('Contact submit error:', err);
            if (err.code === 'permission-denied') {
                setContactStatus({ loading: false, success: false, error: 'Send failed: Missing Firestore Database permissions for contacts.' });
            } else {
                setContactStatus({ loading: false, success: false, error: 'Failed to send message. Please try again later.' });
            }
        }
    };

    const handleContactChange = (e) => {
        const { name, value } = e.target;
        setContactForm(prev => ({ ...prev, [name]: value }));
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const formatTime = (timestamp) => {
        if (!timestamp?.toDate) return '';
        return timestamp.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <section id="contact" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="text-cyan-400"></span> Contact <span className="text-purple-400">Me</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Direct Message Form */}
                    <div className="glass rounded-3xl p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[100px] -z-10 rounded-full" />

                        <div className="flex items-center gap-3 mb-8">
                            <Mail className="w-6 h-6 text-cyan-400" />
                            <h3 className="text-2xl font-bold">Send me a message</h3>
                        </div>

                        <form className="flex flex-col gap-6" onSubmit={handleContactSubmit}>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-zinc-400">Your Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={contactForm.name}
                                        onChange={handleContactChange}
                                        placeholder="John Doe"
                                        className="bg-zinc-900/50 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-zinc-600 outline-none"
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-zinc-400">Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={contactForm.email}
                                        onChange={handleContactChange}
                                        placeholder="john@example.com"
                                        className="bg-zinc-900/50 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-zinc-600 outline-none"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-zinc-400">Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={contactForm.subject}
                                    onChange={handleContactChange}
                                    placeholder="App Development Inquiry"
                                    className="bg-zinc-900/50 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-zinc-600 outline-none"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-zinc-400">Message *</label>
                                <textarea
                                    rows="4"
                                    name="message"
                                    value={contactForm.message}
                                    onChange={handleContactChange}
                                    placeholder="Hi Kumara, I'd like to talk about..."
                                    className="bg-zinc-900/50 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-zinc-600 outline-none resize-none"
                                ></textarea>
                            </div>

                            {contactStatus.error && (
                                <div className="flex items-start gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                                    <span>{contactStatus.error}</span>
                                </div>
                            )}

                            {contactStatus.success && (
                                <div className="flex items-start gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm">
                                    <span className="shrink-0 mt-0.5">✓</span>
                                    <span>Message sent successfully!</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={contactStatus.loading}
                                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all glow-effect mt-2 ${contactStatus.loading ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' : 'bg-cyan-500 hover:bg-cyan-400 text-zinc-900 hover:scale-[1.02]'
                                    }`}
                            >
                                {contactStatus.loading ? (
                                    <span className="w-5 h-5 border-2 border-zinc-400 border-t-cyan-400 rounded-full animate-spin" />
                                ) : (
                                    <>
                                        <Send size={20} />
                                        Send Message
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Live Chat Room */}
                    <div className="glass rounded-3xl p-8 flex flex-col h-full relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[100px] -z-10 rounded-full" />

                        {/* Header */}
                        <div className="flex items-center justify-between mb-6 pb-6 border-b border-zinc-800">
                            <div className="flex items-center gap-3">
                                <MessageSquare className="w-6 h-6 text-purple-400" />
                                <h3 className="text-xl font-bold">Public Chat Room</h3>
                            </div>
                            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20 rounded-full flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                Live
                            </span>
                        </div>

                        {/* User info bar when logged in */}
                        {user && (
                            <div className="flex items-center justify-between mb-4 px-3 py-2 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
                                <div className="flex items-center gap-2">
                                    <img
                                        src={user.photoURL}
                                        alt={user.displayName}
                                        className="w-7 h-7 rounded-full border border-cyan-500/40"
                                        referrerPolicy="no-referrer"
                                    />
                                    <span className="text-sm font-medium text-zinc-200">{user.displayName}</span>
                                </div>
                                <button
                                    onClick={handleSignOut}
                                    className="flex items-center gap-1 text-xs text-zinc-400 hover:text-red-400 transition-colors"
                                >
                                    <LogOut size={14} />
                                    Sign Out
                                </button>
                            </div>
                        )}

                        {chatError && (
                            <div className="mb-4 flex items-start gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                                <AlertCircle size={14} className="shrink-0 mt-0.5" />
                                <span>{chatError}</span>
                            </div>
                        )}

                        {/* Messages Area */}
                        <div className="flex-1 min-h-[280px] max-h-[320px] flex flex-col gap-4 overflow-y-auto mb-6 pr-1 scrollbar-thin">
                            {messages.length === 0 && (
                                <div className="flex-1 flex items-center justify-center">
                                    <p className="text-zinc-500 text-sm text-center">
                                        No messages yet.<br />
                                        {user ? 'Be the first to say hello! 👋' : 'Login to join the conversation!'}
                                    </p>
                                </div>
                            )}
                            {messages.map((msg) => {
                                const isOwn = user && msg.uid === user.uid;
                                return (
                                    <div key={msg.id} className={`flex gap-3 ${isOwn ? 'flex-row-reverse' : ''}`}>
                                        {/* Avatar */}
                                        {msg.photoURL ? (
                                            <img
                                                src={msg.photoURL}
                                                alt={msg.displayName}
                                                className="w-9 h-9 rounded-full shrink-0 border border-zinc-600"
                                                referrerPolicy="no-referrer"
                                            />
                                        ) : (
                                            <div className="w-9 h-9 rounded-full bg-zinc-700 shrink-0 flex items-center justify-center text-xs font-bold text-zinc-300">
                                                {msg.displayName?.[0] || '?'}
                                            </div>
                                        )}
                                        <div className={`flex flex-col ${isOwn ? 'items-end' : ''}`}>
                                            <span className="text-xs text-zinc-500 mb-1">
                                                {isOwn ? 'You' : msg.displayName} • {formatTime(msg.createdAt)}
                                            </span>
                                            <div
                                                className={`px-4 py-2 rounded-2xl max-w-[220px] break-words text-sm ${isOwn
                                                    ? 'bg-cyan-500/20 border border-cyan-500/30 rounded-tr-none text-cyan-100'
                                                    : 'bg-zinc-800/50 border border-zinc-700 rounded-tl-none text-zinc-200'
                                                    }`}
                                            >
                                                {msg.text}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Chat Input */}
                        <div className="relative mt-auto">
                            <input
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyDown={handleKeyDown}
                                disabled={!user}
                                placeholder={user ? 'Type a message... (Enter to send)' : 'Login with Google to chat...'}
                                className={`w-full bg-zinc-900/70 border rounded-full px-6 py-4 pr-16 focus:outline-none transition-all placeholder:text-zinc-600 ${user
                                    ? 'border-zinc-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                                    : 'border-zinc-700/50 opacity-50 cursor-not-allowed'
                                    }`}
                            />
                            <button
                                onClick={handleSend}
                                disabled={!user || !inputText.trim() || sending}
                                className={`absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${user && inputText.trim()
                                    ? 'bg-cyan-500 hover:bg-cyan-400 text-zinc-900'
                                    : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                                    }`}
                            >
                                <Send size={18} className="translate-x-0.5" />
                            </button>
                        </div>

                        {/* Google Login Button */}
                        {!user && (
                            <>
                                <button
                                    onClick={handleGoogleLogin}
                                    disabled={loadingAuth}
                                    className="w-full mt-4 py-3 rounded-xl border border-zinc-700 hover:bg-zinc-800 hover:border-cyan-500/50 text-white font-medium flex items-center justify-center gap-3 transition-all group disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {loadingAuth ? (
                                        <span className="w-5 h-5 border-2 border-zinc-400 border-t-cyan-400 rounded-full animate-spin" />
                                    ) : (
                                        <svg viewBox="0 0 48 48" className="w-5 h-5 shrink-0">
                                            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                                            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                                            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                                            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                                        </svg>
                                    )}
                                    <span className="group-hover:text-cyan-400 transition-colors">
                                        {loadingAuth ? 'Signing in...' : 'Login with Google'}
                                    </span>
                                    {!loadingAuth && <LogIn size={16} className="text-zinc-400 group-hover:text-cyan-400 transition-colors" />}
                                </button>
                                {authError && (
                                    <div className="mt-3 flex items-start gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                                        <AlertCircle size={14} className="shrink-0 mt-0.5" />
                                        <span>{authError}</span>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
