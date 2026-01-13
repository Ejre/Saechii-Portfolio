import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Github, Calendar, Tag, Layers, Target, Flag, Play } from 'lucide-react';
import { projectsData } from '../data/projects';
import ShinyText from './ShinyText';

import { AnimatePresence } from 'framer-motion';
import MusicPlayerDemo from './demos/MusicPlayerDemo';
import ChatBotDemo from './demos/ChatBotDemo';


import WhatsAppDemo from './demos/WhatsAppDemo';
import SentimentDemo from './demos/SentimentDemo';
import ECashDemo from './demos/ECashDemo';

const DEMO_COMPONENTS = {
    'MusicPlayerDemo': MusicPlayerDemo,
    'ChatBotDemo': ChatBotDemo,
    'WhatsAppDemo': WhatsAppDemo,
    'SentimentDemo': SentimentDemo,
    'ECashDemo': ECashDemo
};

const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [showDemo, setShowDemo] = React.useState(false);
    const [isScrolled, setIsScrolled] = React.useState(false);
    const project = projectsData.find(p => p.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleBack = (e) => {
        e.preventDefault();
        navigate('/');
        setTimeout(() => {
            const section = document.getElementById('project');
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    if (!project) {
        return (
            <div className="min-h-screen bg-[#0a0e12] flex flex-col items-center justify-center text-white">
                <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
                <Link to="/" className="text-[#39C5BB] hover:underline flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back to Home
                </Link>
            </div>
        );
    }

    const DemoComponent = project.demoComponent ? DEMO_COMPONENTS[project.demoComponent] : null;

    return (
        <div className="min-h-screen text-white selection:bg-[#39C5BB]/30">
            {/* Navbar Placeholder / Back Button */}
            <div className={`fixed top-0 left-0 w-full z-50 px-4 md:px-12 flex items-center justify-between transition-all duration-300 border-b ${isScrolled ? 'bg-[#0a0e12]/80 backdrop-blur-md py-4 border-white/5' : 'bg-transparent py-6 border-transparent'}`}>
                <a href="/#project" onClick={handleBack} className="flex items-center gap-2 text-gray-400 hover:text-[#39C5BB] transition-colors font-medium cursor-pointer">
                    <ArrowLeft className="w-5 h-5" />
                    Back to Projects
                </a>
                <Link to="/" className="text-xl font-bold tracking-tight text-white">
                    Saechii<span className="text-[#39C5BB]">.</span>
                </Link>
            </div>

            <div className="container mx-auto px-4 md:px-12 pt-24 md:pt-32 pb-12 md:pb-20">

                {/* Header */}
                <div className="mb-12">
                    <ShinyText text="Case Study" disabled={false} speed={3} className="text-xs font-medium border border-[#39C5BB]/30 px-3 py-1 rounded-full bg-[#39C5BB]/5 mb-4 inline-block" />
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        {project.title}
                    </h1>

                    <div className="flex flex-wrap gap-6 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-[#39C5BB]" />
                            <span>{project.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Tag className="w-4 h-4 text-[#39C5BB]" />
                            <span>{project.category}</span>
                        </div>
                    </div>
                </div>

                {/* Main Image */}
                <div className="w-full h-[250px] md:h-[400px] rounded-3xl overflow-hidden mb-10 md:mb-16 border border-white/10 shadow-2xl relative group" style={{ backgroundColor: project.backgroundColor || 'transparent' }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e12] via-transparent to-transparent opacity-60" />
                    <img
                        src={project.image}
                        alt={project.title}
                        className={`w-full h-full ${project.imageFit || 'object-cover'} group-hover:scale-105 transition-transform duration-700`}
                    />

                    {/* Launch Demo Button (Overlay) */}
                    {DemoComponent && (
                        <div className="absolute inset-0 flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 bg-black/20 md:bg-black/40 backdrop-blur-[1px] md:backdrop-blur-[2px]">
                            <button
                                onClick={() => setShowDemo(true)}
                                className="px-6 py-2 md:px-8 md:py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold hover:bg-white/20 hover:scale-105 transition-all flex items-center gap-3 shadow-2xl group/btn cursor-pointer"
                            >
                                <div className="w-8 h-8 rounded-full bg-[#39C5BB] flex items-center justify-center shadow-lg group-hover/btn:scale-110 transition-transform">
                                    <Play className="w-4 h-4 fill-[#0a0e12] text-[#0a0e12] ml-0.5" />
                                </div>
                                <span className="tracking-wide text-xs md:text-sm">Launch Demo</span>
                            </button>
                        </div>
                    )}
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">

                    {/* Left Column (Details) */}
                    <div className="lg:col-span-2 space-y-12">

                        <section>
                            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                <span className="w-8 h-1 bg-[#39C5BB] rounded-full"></span>
                                About Project
                            </h3>
                            <p className="text-gray-400 leading-relaxed text-lg">
                                {project.fullDescription}
                            </p>
                        </section>

                        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-[#39C5BB]/30 transition-colors">
                                <Target className="w-8 h-8 text-[#39C5BB] mb-4" />
                                <h4 className="text-xl font-bold text-white mb-2">Objective</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {project.objective}
                                </p>
                            </div>

                            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-[#E5007F]/30 transition-colors">
                                <Flag className="w-8 h-8 text-[#E5007F] mb-4" />
                                <h4 className="text-xl font-bold text-white mb-2">Challenge</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {project.challenge}
                                </p>
                            </div>
                        </section>

                    </div>

                    {/* Right Column (Sidebar) */}
                    <div className="space-y-10">

                        {/* Tools */}
                        <div>
                            <h3 className="text-lg font-bold text-white mb-6 border-b border-white/10 pb-2">
                                Tools & Technologies
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {project.technologies.map((tech, index) => (
                                    <span key={index} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300 hover:text-[#39C5BB] hover:border-[#39C5BB]/50 transition-colors cursor-default">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Links */}
                        <div>
                            <h3 className="text-lg font-bold text-white mb-6 border-b border-white/10 pb-2">
                                Project Links
                            </h3>
                            <div className="flex flex-col gap-4">
                                {DemoComponent && (
                                    <button
                                        onClick={() => setShowDemo(true)}
                                        className="w-full px-6 py-4 bg-[#39C5BB]/10 border border-[#39C5BB]/50 text-[#39C5BB] rounded-xl font-bold hover:bg-[#39C5BB] hover:text-[#0a0e12] transition-all flex items-center justify-center gap-3 cursor-pointer group"
                                    >
                                        <Play className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
                                        Launch Interactive Demo
                                    </button>
                                )}
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full px-6 py-4 bg-[#39C5BB] text-[#0a0e12] rounded-xl font-bold hover:bg-[#2da8a0] transition-colors flex items-center justify-center gap-3 cursor-pointer"
                                >
                                    <Github className="w-5 h-5" />
                                    View Repository
                                </a>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

            {/* Demo Modal */}
            <AnimatePresence>
                {showDemo && DemoComponent && (
                    <DemoComponent onClose={() => setShowDemo(false)} />
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProjectDetail;
