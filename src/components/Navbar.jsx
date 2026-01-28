import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-neutral-900/90 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent py-6'}`}>
            <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
                <a href="#" className="font-bold text-xl tracking-tight text-white">
                    DEV<span className="text-blue-500">.</span>
                </a>
                <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
                    <a href="#projects" className="hover:text-white transition-colors">Projects</a>
                    <a href="#about" className="hover:text-white transition-colors">About</a>
                    <a href="#experience" className="hover:text-white transition-colors">Experience</a>
                    <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                </div>
                <a href="#contact" className="hidden md:block px-5 py-2 text-xs font-semibold rounded-full bg-white text-black hover:bg-gray-200 transition-colors">
                    Hire Me
                </a>
            </div>
        </nav>
    );
};
export default Navbar;
