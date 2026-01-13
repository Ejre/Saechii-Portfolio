import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Phone, Video, MoreVertical, Paperclip, Smile, Check, CheckCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import saechiiLogo from '../../assets/saechii_logo.png';

const WhatsAppDemo = ({ onClose }) => {
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: 'Saechii Bot is ready! 🤖\nType *.help* to start.', timestamp: '10:00' },
        { id: 2, type: 'user', text: '.help', timestamp: '10:01' },
        { id: 3, type: 'bot', text: '*Saechii Bot v2.0*\n\nAvailable commands:\n➡️ *.sticker* - Create sticker from image\n➡️ *.tiktok* <url> - Download TikTok video\n➡️ *.insta* <url> - Download IG content\n➡️ *.group* - Manage group settings', timestamp: '10:01' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    // Robust Scroll Lock
    useEffect(() => {
        const scrollY = window.scrollY;
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollY}px`;
        document.body.style.width = '100%';

        return () => {
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            window.scrollTo(0, scrollY);
        };
    }, []);

    const handleCommand = (cmd) => {
        setIsTyping(true);
        const lowerCmd = cmd.toLowerCase().trim();
        let response = '';
        let delay = 1000;

        if (lowerCmd === '.help') {
            response = '*Saechii Bot v2.0*\n\nAvailable commands:\n➡️ *.sticker* - Create sticker from image\n➡️ *.tiktok* <url> - Download TikTok video\n➡️ *.insta* <url> - Download IG content\n➡️ *.group* - Manage group settings';
        } else if (lowerCmd.startsWith('.sticker')) {
            response = '☑️ Sticker created successfully!';
        } else if (lowerCmd.startsWith('.tiktok')) {
            response = '⬇️ *Downloading TikTok video...*\n\nTitle: _Funny Cat Video_\nAuthor: @catexplorer\nStatus: Processing...';
            setTimeout(() => {
                setMessages(prev => [...prev, {
                    id: Date.now() + 1,
                    type: 'bot',
                    text: '✅ *Download Complete!* \n\nSending file...',
                    timestamp: getCurrentTime()
                }]);
            }, 2000);
        } else if (lowerCmd.startsWith('.insta')) {
            response = '⬇️ *Downloading Instagram content...*';
        } else {
            response = "❌ Unknown command. Type *.help* for menu.";
            delay = 500;
        }

        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, {
                id: Date.now(),
                type: 'bot',
                text: response,
                timestamp: getCurrentTime()
            }]);
        }, delay);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const newUserMsg = {
            id: Date.now(),
            type: 'user',
            text: inputValue,
            timestamp: getCurrentTime()
        };

        setMessages(prev => [...prev, newUserMsg]);
        const command = inputValue;
        setInputValue('');

        if (command.startsWith('.')) {
            handleCommand(command);
        }
    };

    const getCurrentTime = () => {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-sans">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-4xl h-[600px] bg-[#e5ddd5] rounded-xl shadow-2xl overflow-hidden flex flex-col relative"
            >
                {/* WhatsApp Header */}
                <div className="h-16 bg-[#00a884] flex items-center justify-between px-4 shadow-sm z-10 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden">
                            <img src={saechiiLogo} alt="Saechii Bot" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col text-white">
                            <span className="font-semibold text-md leading-tight">Saechii Bot</span>
                            <span className="text-xs text-white/80">{isTyping ? 'typing...' : 'online'}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-5 text-white">
                        <Video className="w-5 h-5 cursor-pointer opacity-80 hover:opacity-100" />
                        <Phone className="w-5 h-5 cursor-pointer opacity-80 hover:opacity-100" />
                        <div className="w-[1px] h-6 bg-white/20"></div>
                        <button onClick={onClose} className="opacity-80 hover:opacity-100 transition-opacity">
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Chat Background & Messages */}
                <div
                    className="flex-1 overflow-y-auto p-4 custom-scrollbar relative bg-[#e5ddd5] overscroll-contain"
                    data-lenis-prevent
                    style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', backgroundSize: '400px', backgroundBlendMode: 'soft-light' }}
                >
                    {/* Date Divider */}
                    <div className="flex justify-center mb-6">
                        <span className="bg-[#e1f3fb] text-gray-600 text-xs py-1.5 px-3 rounded-lg shadow-sm border border-black/5 uppercase font-medium">Today</span>
                    </div>

                    <div className="space-y-2 flex flex-col">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`max-w-[80%] md:max-w-[60%] rounded-lg p-2 px-3 text-sm shadow-[0_1px_0.5px_rgba(0,0,0,0.13)] relative group ${msg.type === 'user'
                                    ? 'self-end bg-[#d9fdd3] rounded-tr-none'
                                    : 'self-start bg-white rounded-tl-none'
                                    }`}
                            >
                                {/* Tail SVG */}
                                <span className={`absolute top-0 w-2 h-2 ${msg.type === 'user' ? '-right-2 text-[#d9fdd3]' : '-left-2 text-white scale-x-[-1]'}`}>
                                    <svg viewBox="0 0 8 13" width="8" height="13" className="fill-current"><path opacity=".13" d="M5.188 1H0v11.193l6.467-8.625C7.526 2.156 6.958 1 5.188 1z"></path><path d="M5.188 0H0v11.193l6.467-8.625C7.526 1.156 6.958 0 5.188 0z"></path></svg>
                                </span>

                                <div className="text-[#111b21] whitespace-pre-wrap leading-relaxed relative z-10">
                                    {msg.text.split('\n').map((line, i) => (
                                        <div key={i}>
                                            {line.includes('*') ? (
                                                <span dangerouslySetInnerHTML={{
                                                    __html: line.replace(/\*(.*?)\*/g, '<b>$1</b>')
                                                }} />
                                            ) : (
                                                <span>{line}</span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                <div className="flex items-center justify-end gap-1 mt-1 select-none">
                                    <span className="text-[10px] text-gray-500">{msg.timestamp}</span>
                                    {msg.type === 'user' && <CheckCheck className="w-3 h-3 text-[#53bdeb]" />}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="px-4 py-3 bg-[#f0f2f5] flex items-center gap-3 shrink-0 z-10">
                    <Smile className="w-6 h-6 text-[#54656f] cursor-pointer hover:text-[#41525d]" />
                    <Paperclip className="w-6 h-6 text-[#54656f] cursor-pointer hover:text-[#41525d]" />
                    <form onSubmit={handleSubmit} className="flex-1">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Type a message"
                            className="w-full bg-white rounded-lg px-4 py-2 text-[#3b4a54] placeholder-[#8696a0] outline-none border border-transparent focus:border-white text-md shadow-sm"
                            autoFocus
                        />
                    </form>
                    {inputValue.trim() ? (
                        <button onClick={handleSubmit} className="p-2 text-[#00a884] hover:bg-black/5 rounded-full transition-colors">
                            <Send className="w-6 h-6 fill-current" />
                        </button>
                    ) : (
                        <div className="p-2 text-[#54656f]">
                            <KeyboardVoiceIcon />
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

// Simple Mic Icon since Lucide 'Mic' might be confused
const KeyboardVoiceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
        <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
    </svg>
);

export default WhatsAppDemo;
