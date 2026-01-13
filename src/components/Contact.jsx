import React, { useState } from 'react';
import ShinyText from './ShinyText';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const phoneNumber = "6281386346661";
        const text = `Name: ${formData.name}%0AEmail: ${formData.email}%0ASubject: ${formData.subject}%0AMessage: ${formData.message}`;
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;

        window.open(whatsappUrl, '_blank');
    };

    return (
        <section id="contact" className="w-full min-h-screen flex items-center py-20 relative overflow-hidden">

            {/* Background Elements removed - handled globally */}

            <div className="container mx-auto px-4 md:px-12 z-10 relative">
                <div className="flex flex-col items-center text-center mb-16">
                    <ShinyText text="Get in Touch" disabled={false} speed={3} className="text-sm font-medium border border-[#39C5BB]/30 px-3 py-1 rounded-full bg-[#39C5BB]/5 mb-4 inline-block" />
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Contact <span className="text-[#39C5BB]">Me</span>.
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

                    {/* Contact Form (Left) */}
                    <div className="w-full lg:w-3/5 bg-white/5 border border-white/10 rounded-2xl p-8 md:p-10 hover:border-[#39C5BB]/30 transition-colors shadow-[0_0_30px_rgba(0,0,0,0.2)]">
                        <h3 className="text-2xl font-bold text-white mb-8">Contact Form</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-gray-400 text-sm font-medium mb-2">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your Name"
                                    className="w-full bg-[#0a0e12]/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#39C5BB] focus:ring-1 focus:ring-[#39C5BB] transition-all placeholder:text-gray-600"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm font-medium mb-2">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Your email"
                                    className="w-full bg-[#0a0e12]/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#39C5BB] focus:ring-1 focus:ring-[#39C5BB] transition-all placeholder:text-gray-600"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm font-medium mb-2">Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Subject"
                                    className="w-full bg-[#0a0e12]/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#39C5BB] focus:ring-1 focus:ring-[#39C5BB] transition-all placeholder:text-gray-600"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm font-medium mb-2">Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Your message..."
                                    rows="5"
                                    className="w-full bg-[#0a0e12]/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#39C5BB] focus:ring-1 focus:ring-[#39C5BB] transition-all placeholder:text-gray-600 resize-none"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full md:w-auto px-8 py-3 bg-[#39C5BB] text-[#0a0e12] rounded-lg font-bold hover:bg-[#2da8a0] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                            >
                                Send Message
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>

                    {/* Contact Details (Right) */}
                    <div className="w-full lg:w-2/5 space-y-8 pt-4">
                        <h3 className="text-2xl font-bold text-white mb-8">Contact Details</h3>

                        <div className="flex items-start gap-4 group">
                            <div className="w-12 h-12 rounded-lg bg-[#39C5BB]/10 flex items-center justify-center text-[#39C5BB] group-hover:bg-[#39C5BB] group-hover:text-[#0a0e12] transition-all duration-300 shrink-0">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-white font-semibold text-lg mb-1">Address</h4>
                                <p className="text-gray-400 leading-relaxed">
                                    Ketintang, Surabaya,<br />
                                    Indonesia
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 group">
                            <div className="w-12 h-12 rounded-lg bg-[#39C5BB]/10 flex items-center justify-center text-[#39C5BB] group-hover:bg-[#39C5BB] group-hover:text-[#0a0e12] transition-all duration-300 shrink-0">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-white font-semibold text-lg mb-1">Email</h4>
                                <p className="text-gray-400">ezrafirdaus2601@gmail.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 group">
                            <div className="w-12 h-12 rounded-lg bg-[#39C5BB]/10 flex items-center justify-center text-[#39C5BB] group-hover:bg-[#39C5BB] group-hover:text-[#0a0e12] transition-all duration-300 shrink-0">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-white font-semibold text-lg mb-1">Phone</h4>
                                <p className="text-gray-400">(+62) 813 8634 6661</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
