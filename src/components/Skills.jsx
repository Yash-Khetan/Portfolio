import React from 'react';

const Skills = () => {
    const skills = {
        "Languages": ["JavaScript (ES6+)", "TypeScript", "Python", "Java", "SQL", "Go"],
        "Frameworks & Libraries": ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "FastAPI"],
        "Tools & Platforms": ["Git", "Docker", "AWS", "MongoDB", "PostgreSQL", "Figma"]
    };

    return (
        <section id="skills" className="py-24 bg-neutral-900/20 border-y border-white/5">
            <div className="max-w-4xl mx-auto px-6">
                <h2 className="text-sm font-bold uppercase tracking-widest text-blue-500 mb-12 text-center md:text-left">Technical Skills</h2>
                <div className="grid md:grid-cols-3 gap-12">
                    {Object.entries(skills).map(([category, items]) => (
                        <div key={category}>
                            <h3 className="text-lg font-semibold mb-6 text-white border-b border-white/10 pb-2">{category}</h3>
                            <ul className="space-y-3">
                                {items.map((item, i) => (
                                    <li key={i} className="text-gray-400 flex items-center gap-2 group cursor-default">
                                        <span className="w-1 h-1 bg-gray-600 rounded-full group-hover:bg-blue-400 group-hover:scale-150 transition-all"></span>
                                        <span className="group-hover:text-gray-200 transition-colors">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
