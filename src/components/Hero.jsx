import React from 'react';
import ShinyText from './ShinyText';
import SplitText from './SplitText';
import { ArrowRight, Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import mikuImg from '../assets/miku.png';

const Hero = () => {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden text-white">
            {/* Background Gradient Blobs removed - handled globally in App.jsx */}

            <div className="container mx-auto px-4 md:px-6 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="mb-8"
                    >
                        <div className="px-4 py-2 rounded-full border border-[#39C5BB]/30 bg-[#39C5BB]/10 backdrop-blur-sm inline-flex items-center gap-3 shadow-[0_0_15px_rgba(57,197,187,0.2)]">
                            <span className="w-2 h-2 rounded-full bg-[#39C5BB] animate-pulse shadow-[0_0_10px_#39C5BB]" />
                            <span className="text-sm font-medium text-[#39C5BB] tracking-wide">Available for new opportunities</span>
                        </div>
                    </motion.div>

                    <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-8 leading-[1.2]">
                        <div className="mb-2">
                            <span className="inline-block pb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
                                Web Developer
                            </span>
                        </div>
                        <div className="flex items-center justify-center lg:justify-start gap-2 md:gap-4 flex-wrap">
                            <span className="text-white inline-block pb-4">&</span>
                            <span className="inline-block pb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#39C5BB] to-[#E5007F]">
                                UI Designer
                            </span>
                        </div>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="text-lg md:text-xl text-gray-400 max-w-xl mb-12 leading-relaxed"
                    >
                        Building digital experiences that blend aesthetic perfection with meaningful interaction.
                        Focused on <span className="text-[#39C5BB]">React</span>, <span className="text-[#E5007F]">Motion</span>, and modern web standards.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="flex flex-col sm:flex-row gap-6 items-center"
                    >
                        <a href="#project" className="px-8 py-4 bg-[#39C5BB] text-[#0a0e12] rounded-full font-bold hover:bg-[#2da8a0] transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(57,197,187,0.4)] flex items-center gap-2 group cursor-pointer">
                            View Projects
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>

                        <div className="flex items-center gap-6">
                            <a href="https://github.com/Ejre" target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-[#39C5BB] transition-colors bg-white/5 rounded-full hover:bg-white/10"><Github className="w-6 h-6" /></a>
                            <a href="https://www.instagram.com/jree.e" target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-[#1DA1F2] transition-colors bg-white/5 rounded-full hover:bg-white/10"><Instagram className="w-6 h-6" /></a>
                            <a href="https://linkedin.com/in/muhammad-ezra-firdaus" target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-[#0A66C2] transition-colors bg-white/5 rounded-full hover:bg-white/10"><Linkedin className="w-6 h-6" /></a>
                        </div>
                    </motion.div>
                </div>

                {/* Right Content - Miku Image */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="flex justify-center lg:justify-end order-1 lg:order-2"
                >
                    <div className="relative w-full max-w-[700px] h-auto">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#39C5BB]/10 to-[#39C5BB]/5 rounded-full blur-3xl -z-10" />
                        <img
                            src={mikuImg}
                            alt="Hatsune Miku"
                            className="w-full h-auto object-contain mix-blend-lighten opacity-90 [mask-image:radial-gradient(closest-side,black_60%,transparent_100%)]"
                        />
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
