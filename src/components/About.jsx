import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-24 bg-neutral-900/30">
            <div className="max-w-4xl mx-auto px-6">
                <h2 className="text-sm font-bold uppercase tracking-widest text-blue-500 mb-8">About Me</h2>
                <div className="prose prose-lg prose-invert text-gray-300 max-w-none">
                    <p className="text-2xl md:text-3xl leading-relaxed font-light text-gray-200">
                        I don’t just write code; I engineer solutions. My approach combines
                        <span className="text-white font-medium"> product thinking</span> with
                        <span className="text-white font-medium"> technical execution</span>.
                        I thrive in complex environments where performance and scalability matter.
                        Constantly learning, constantly shipping, and obsessed with building software that provides real value.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
