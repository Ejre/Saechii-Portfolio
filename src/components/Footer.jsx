import React from 'react';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="w-full py-8 border-t border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-12 flex flex-col items-center justify-center gap-4 z-10 relative">

                {/* Copyright */}
                <div className="text-gray-500 text-sm">
                    © {new Date().getFullYear()} <span className="text-[#39C5BB] font-semibold">Ezra</span>. All rights reserved.
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-6">
                    <a
                        href="https://github.com/Ejre"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-[#39C5BB] transition-colors"
                    >
                        <Github className="w-5 h-5" />
                    </a>
                    <a
                        href="https://www.instagram.com/jree.e"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-[#E5007F] transition-colors"
                    >
                        <Instagram className="w-5 h-5" />
                    </a>
                    <a
                        href="https://linkedin.com/in/muhammad-ezra-firdaus"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-[#0A66C2] transition-colors"
                    >
                        <Linkedin className="w-5 h-5" />
                    </a>
                </div>
            </div>

            {/* Subtle glow at bottom */}
            <div className="absolute bottom-[-50%] left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-[#39C5BB]/10 rounded-full blur-[80px] pointer-events-none" />
        </footer>
    );
};

export default Footer;
