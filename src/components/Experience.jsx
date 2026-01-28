import React from 'react';

const Experience = () => {
    const experiences = [
        {
            company: "Tech Startup",
            role: "Software Engineering Intern",
            period: "Summer 2025",
            desc: "Architected a scalable notification service using RabbitMQ and Node.js. Reduced API latency by 30% through query optimization and strategic indexing. Collaborated with product team to refine system requirements."
        },
        {
            company: "Open Source Ecosystem",
            role: "Core Contributor",
            period: "2024 - Present",
            desc: "Refactored legacy codebases to improve maintainability and test coverage. Implemented new accessible UI components for the community library used by 2k+ developers."
        }
    ];

    return (
        <section id="experience" className="py-32">
            <div className="max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold mb-16">Work Experience</h2>
                <div className="space-y-16">
                    {experiences.map((exp, i) => (
                        <div key={i} className="relative pl-8 border-l border-white/10 md:pl-0 md:border-none md:grid md:grid-cols-12 md:gap-12 group">

                            <div className="md:col-span-3 text-gray-500 text-sm font-semibold tracking-wide pt-1 md:text-right uppercase">
                                {exp.period}
                            </div>

                            <div className="hidden md:block absolute left-[25%] top-0 bottom-0 w-px bg-white/10 -ml-px group-last:bottom-auto group-last:h-full"></div>

                            <div className="md:col-span-9 relative">
                                {/* Dot */}
                                <div className="hidden md:block absolute -left-[53px] top-2 w-3 h-3 rounded-full bg-neutral-800 border-2 border-blue-500 z-10"></div>

                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{exp.role}</h3>
                                <p className="text-blue-400 font-medium mb-4">{exp.company}</p>
                                <p className="text-gray-400 leading-relaxed max-w-2xl">{exp.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default Experience;
