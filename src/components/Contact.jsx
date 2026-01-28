import React from 'react';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-32 bg-gradient-to-t from-black to-neutral-900 border-t border-white/5">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Ready to Build?</h2>
                <p className="text-xl text-gray-400 mb-12 max-w-xl mx-auto leading-relaxed">
                    I'm currently looking for full-time opportunities. If you need a developer who cares about product quality and engineering excellence, let's talk.
                </p>

                <div className="flex flex-col md:flex-row justify-center gap-6 mb-20">
                    <a href="mailto:hello@example.com" className="flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-colors transform hover:-translate-y-1">
                        <Mail size={20} />
                        Send me an email
                    </a>
                    <div className="flex justify-center gap-4">
                        <a href="#" className="p-4 bg-white/5 rounded-full hover:bg-white/10 hover:text-blue-400 transition-all border border-white/10 hover:-translate-y-1">
                            <Github size={24} />
                        </a>
                        <a href="#" className="p-4 bg-white/5 rounded-full hover:bg-white/10 hover:text-blue-400 transition-all border border-white/10 hover:-translate-y-1">
                            <Linkedin size={24} />
                        </a>
                        <a href="#" className="p-4 bg-white/5 rounded-full hover:bg-white/10 hover:text-blue-400 transition-all border border-white/10 hover:-translate-y-1">
                            <Twitter size={24} />
                        </a>
                    </div>
                </div>

                <footer className="text-gray-600 text-sm">
                    <p>&copy; {new Date().getFullYear()} Build with React & Tailwind.</p>
                </footer>
            </div>
        </section>
    );
};
export default Contact;
