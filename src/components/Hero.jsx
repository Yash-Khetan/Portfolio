import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Background element */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent pointer-events-none"></div>

            <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
                    I build real products <br className="hidden md:block" />
                    that solve real problems.
                </h1>
                <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                    Senior software engineering student focused on scalable systems,
                    clean architecture, and exceptional user experiences.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <a href="#projects" className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition-all hover:scale-105">
                        View Projects
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a href="#contact" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-8 py-3 rounded-full font-medium transition-all border border-white/10 hover:border-white/20">
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
