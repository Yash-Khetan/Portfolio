import React from 'react';
import { ExternalLink, Github, Code2, Rocket, Share2 } from 'lucide-react';

const projects = [
    {
        title: "Upay",
        desc: "Seamless digital payments integration platform solving fragmentation in payment gateways.",
        bullets: [
            "Process transactions with 99.9% uptime using resilient microservices architecture",
            "Designed secure API gateways handling thousands of requests/minute",
            "Reduced transaction latency by 40% through strategic Redis caching"
        ],
        tech: ["Node.js", "PostgreSQL", "Redis", "Docker"],
        link: "#",
        github: "#",
        badge: "Infrastructure"
    },
    {
        title: "CodeDuels",
        desc: "Real-time competitive programming platform for developers to battle 1v1.",
        bullets: [
            "Live 1v1 coding battles with real-time keystroke synchronization",
            "Built resilient websocket architecture achieving sub-50ms latency",
            "Scalable isolation engine ensuring safe concurrent code execution"
        ],
        tech: ["React", "Socket.io", "Go", "Kubernetes"],
        link: "#",
        github: "#",
        badge: "Real-time System"
    },
    {
        title: "UInterview",
        desc: "AI-powered technical interview preparation suite providing instant feedback.",
        bullets: [
            "Fixes the lack of personalized feedback in traditional mock interviews",
            "Interactive coding environment with context-aware AI code review",
            "Built with MVP mindset, launched in 4 weeks serving 500+ users"
        ],
        tech: ["Next.js", "OpenAI API", "Tailwind", "Supabase"],
        link: "#",
        github: "#",
        badge: "Product"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-32">
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4">
                    Featured Projects
                    <span className="h-px bg-white/10 flex-1 ml-4 sm:ml-8"></span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div key={index} className="group relative border border-white/10 bg-white/5 p-8 rounded-2xl hover:border-blue-500/30 transition-all hover:bg-white/[0.07] flex flex-col h-full">

                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400 group-hover:text-blue-300 transition-colors">
                                    <Code2 size={24} />
                                </div>
                                <div className="flex gap-4">
                                    <a href={project.github} className="text-gray-500 hover:text-white transition-colors" aria-label="Github"><Github size={20} /></a>
                                    <a href={project.link} className="text-gray-500 hover:text-white transition-colors" aria-label="Visit"><ExternalLink size={20} /></a>
                                </div>
                            </div>

                            <div className="mb-4">
                                <span className="text-xs font-semibold tracking-wider text-blue-400 uppercase mb-2 block">{project.badge}</span>
                                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{project.desc}</p>
                            </div>

                            <ul className="space-y-3 mb-8 flex-1">
                                {project.bullets.map((bullet, i) => (
                                    <li key={i} className="text-gray-300 text-sm flex items-start gap-3">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500/50 shrink-0 group-hover:bg-blue-400 transition-colors"></span>
                                        <span className="opacity-90">{bullet}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-xs text-blue-200/70 border border-white/5 group-hover:border-white/10 transition-colors">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <a href={project.link} className="w-full text-center py-3 rounded-lg border border-white/10 bg-transparent hover:bg-white/5 text-sm font-medium transition-all text-gray-300 group-hover:text-white group-hover:border-white/20">
                                View Project
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
