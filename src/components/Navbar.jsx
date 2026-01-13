import React, { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-white/5 ${isScrolled ? 'bg-[#0a0e12]/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">

                {/* Logo / Name */}
                <a href="#" className="flex items-center gap-2 group cursor-pointer" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#39C5BB] to-[#E5007F] flex items-center justify-center text-white font-bold text-lg shadow-[0_0_15px_rgba(57,197,187,0.3)] group-hover:shadow-[0_0_25px_rgba(57,197,187,0.5)] transition-shadow">
                        E
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white group-hover:text-gray-200 transition-colors">
                        Ezra<span className="text-[#39C5BB]">.</span>
                    </span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {['Project', 'About Me', 'Contact'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(' ', '-')}`}
                            className="text-sm font-medium text-gray-400 hover:text-[#39C5BB] transition-colors relative group"
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#39C5BB] transition-all group-hover:w-full" />
                        </a>
                    ))}
                </div>

                {/* Right Action */}
                <div className="hidden md:flex items-center gap-4">
                    <a
                        href="/cv.pdf"
                        download="Ezra_CV.pdf"
                        className="px-5 py-2.5 bg-[#39C5BB]/10 border border-[#39C5BB]/50 text-[#39C5BB] rounded-full text-sm font-semibold hover:bg-[#39C5BB] hover:text-[#0a0e12] transition-all hover:shadow-[0_0_20px_rgba(57,197,187,0.3)] flex items-center gap-2 cursor-pointer"
                    >
                        <span>Download CV</span>
                        <Download className="w-4 h-4" />
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-[#0a0e12]/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-6 shadow-2xl animate-fade-in-down">
                    {['Project', 'About Me', 'Contact'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(' ', '-')}`}
                            className="text-gray-400 hover:text-[#39C5BB] text-lg font-medium"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {item}
                        </a>
                    ))}
                    <a
                        href="/cv.pdf"
                        download="Ezra_CV.pdf"
                        className="mt-2 w-full px-5 py-3 bg-[#39C5BB] text-[#0a0e12] rounded-lg font-bold flex items-center justify-center gap-2"
                    >
                        Download CV
                        <Download className="w-4 h-4" />
                    </a>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
