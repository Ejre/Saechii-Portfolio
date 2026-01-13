import React from 'react';
import ShinyText from './ShinyText';
import aboutImg from '../assets/about.png'; // Placeholder import

const About = () => {
    return (
        <section id="about-me" className="w-full min-h-screen flex items-center py-20 relative overflow-hidden">
            {/* Background Gradients removed - handled globally */}

            <div className="container mx-auto px-4 md:px-12 z-10 relative">
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">

                    {/* Image Section (Left) */}
                    <div className="w-full md:w-1/3 flex justify-center md:justify-start">
                        <div className="relative w-64 md:w-80 h-auto aspect-[2/3] rounded-2xl overflow-hidden border-4 border-white/5 shadow-[0_0_30px_rgba(57,197,187,0.1)] group hover:border-[#39C5BB]/50 transition-all duration-500">
                            <div className="absolute inset-0 bg-[#39C5BB]/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            {/* Placeholder Logic: User will replace this file */}
                            <img
                                src={aboutImg}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://via.placeholder.com/400x400/1a1f2e/39C5BB?text=Upload+Photo";
                                }}
                                alt="About Me"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    </div>

                    {/* Text Section (Right) */}
                    <div className="w-full md:w-2/3 text-left">
                        <div className="mb-6">
                            <ShinyText text="Who I Am" disabled={false} speed={3} className="text-sm font-medium border border-[#39C5BB]/30 px-3 py-1 rounded-full bg-[#39C5BB]/5 mb-4 inline-block" />
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                                About <span className="text-[#39C5BB]">Me</span>.
                            </h2>
                        </div>

                        <div className="text-gray-400 space-y-6 text-lg leading-relaxed font-light">
                            <p>
                                I am a recent Informatics graduate from Telkom University Surabaya with a strong interest in Frontend Development, Backend Development, and Mobile Development. I have extensive experience and a strong motivation to continuously learn and stay up-to-date with technological advancements. I possess excellent communication skills and the flexibility to work both in teams and individually.
                            </p>
                            <p>
                                Outside of coding, I enjoy exploring creative digital culture and music, and I am a fan of <span className="text-[#39C5BB]">Hatsune Miku</span>, which inspires my interest in technology and creativity.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
