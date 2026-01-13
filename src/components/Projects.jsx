import React from 'react';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import ShinyText from './ShinyText';
import { projectsData } from '../data/projects';

const Projects = () => {
    return (
        <section id="project" className="w-full min-h-screen flex items-center py-20 relative overflow-hidden">
            {/* Background Gradients removed - handled globally */}

            <div className="container mx-auto px-4 z-10 relative">
                <div className="flex flex-col items-center text-center mb-16">
                    <div className="mb-4">
                        <ShinyText text="Featured Work" disabled={false} speed={3} className="text-sm font-medium border border-[#39C5BB]/30 px-3 py-1 rounded-full bg-[#39C5BB]/5" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                        Selected <span className="text-[#39C5BB]">Projects</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projectsData.map((project) => (
                        <div key={project.id} className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#39C5BB]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(57,197,187,0.15)] flex flex-col">
                            {/* Image Container */}
                            <div className="relative h-48 overflow-hidden" style={{ backgroundColor: project.backgroundColor || 'transparent' }}>
                                <div className="absolute inset-0 bg-[#39C5BB]/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className={`w-full h-full transition-transform duration-700 group-hover:scale-110 ${project.imageFit || 'object-cover'}`}
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-[#39C5BB] transition-colors">{project.title}</h3>
                                <p className="text-gray-400 text-sm mb-6 flex-grow">{project.description}</p>

                                <div className="flex items-center gap-4 mt-auto">
                                    <Link
                                        to={`/project/${project.id}`}
                                        className="flex-1 px-4 py-2.5 bg-[#39C5BB]/10 text-[#39C5BB] rounded-lg text-sm font-semibold hover:bg-[#39C5BB] hover:text-[#0a0e12] transition-colors flex items-center justify-center gap-2 group/btn"
                                    >
                                        View Details
                                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2.5 text-gray-400 hover:text-white bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                                        title="View Code"
                                    >
                                        <Github className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
