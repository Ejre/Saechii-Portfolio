import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Hash, Volume2, Music, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

const ChatBotDemo = ({ onClose }) => {
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: 'Shirokane Bot is online! 🎵\nType `.help` to see available commands.', timestamp: 'Today at 8:00 PM' },
        { id: 101, type: 'user', text: '.play World is Mine', timestamp: 'Today at 8:01 PM' },
        { id: 102, type: 'bot', text: '🔎 **Searching** `World is Mine`...\n🎵 **Now Playing:** `World is Mine` \nRequested by: @User', timestamp: 'Today at 8:01 PM' },
        { id: 103, type: 'user', text: 'Good bot', timestamp: 'Today at 8:02 PM' },
        { id: 104, type: 'bot', text: 'Thank you! 🤖✨', timestamp: 'Today at 8:02 PM' },
        { id: 105, type: 'user', text: '.ping', timestamp: 'Today at 8:03 PM' },
        { id: 106, type: 'bot', text: '🏓 **Pong!**\nLatency: `24ms`\nAPI: `12ms`', timestamp: 'Today at 8:03 PM' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Lock body scroll when demo is open
    useEffect(() => {
        // Save current scroll position
        const scrollY = window.scrollY;

        // Lock body at current position
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollY}px`;
        document.body.style.width = '100%';

        return () => {
            // Restore body style
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';

            // Restore scroll position
            window.scrollTo(0, scrollY);
        };
    }, []);

    const handleCommand = (cmd) => {
        const lowerCmd = cmd.toLowerCase().trim();
        let response = '';

        if (lowerCmd === '.help') {
            response = '**Available Commands:**\n` .play <song> ` - Play a song\n` .ping ` - Check latency\n` .stop ` - Stop playback\n` .clear ` - Clear chat';
        } else if (lowerCmd.startsWith('.play')) {
            const song = cmd.substring(6).trim();
            if (song) {
                response = `🔎 **Searching** \`${song}\`...\n🎵 **Now Playing:** \`${song}\` \nRequested by: @User`;
            } else {
                response = 'Please specify a song name! Usage: `.play <song name>`';
            }
        } else if (lowerCmd === '.ping') {
            response = '🏓 **Pong!**\nLatency: `24ms`\nAPI: `12ms`';
        } else if (lowerCmd === '.stop') {
            response = '⏹️ **Stopped.** I have left the voice channel.';
        } else if (lowerCmd === '.clear') {
            setMessages([{ id: Date.now(), type: 'bot', text: 'Chat cleared! 🧹', timestamp: getCurrentTime() }]);
            return;
        } else {
            response = "Unknown command. Type `.help` for a list of commands.";
        }

        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: Date.now(),
                type: 'bot',
                text: response,
                timestamp: getCurrentTime()
            }]);
        }, 600);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        // Add user message
        const newUserMsg = {
            id: Date.now(),
            type: 'user',
            text: inputValue,
            timestamp: getCurrentTime()
        };

        setMessages(prev => [...prev, newUserMsg]);
        const command = inputValue;
        setInputValue('');

        // Process command
        if (command.startsWith('.')) {
            handleCommand(command);
        }
    };

    const getCurrentTime = () => {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-sans">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-4xl h-[600px] bg-[#36393f] rounded-lg shadow-2xl overflow-hidden flex flex-col relative"
            >
                {/* Header */}
                <div className="h-14 bg-[#2f3136] flex items-center justify-between px-4 shadow-sm shrink-0">
                    <div className="flex items-center gap-2 text-white font-bold">
                        <Hash className="w-6 h-6 text-gray-400" />
                        <span>general</span>
                        <span className="text-gray-400 text-xs font-normal ml-2">Music and Chill</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Chat Area */}
                <div data-lenis-prevent className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[#36393f] overscroll-contain">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex gap-4 group ${msg.type === 'bot' ? 'bg-[#32353b]/30 -mx-4 px-4 py-1' : 'px-0'}`}>
                            {/* Avatar */}
                            <div className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center overflow-hidden mt-0.5">
                                {msg.type === 'bot' ? (
                                    <div className="w-full h-full bg-[#5865F2] flex items-center justify-center">
                                        <Bot className="w-6 h-6 text-white" />
                                    </div>
                                ) : (
                                    <div className="w-full h-full bg-[#39C5BB] flex items-center justify-center">
                                        <User className="w-6 h-6 text-white" />
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                    {msg.type === 'bot' ? (
                                        <span className="text-white font-medium hover:underline cursor-pointer">
                                            Shirokane Bot <span className="bg-[#5865F2] text-xs px-1 rounded text-white ml-1">BOT</span>
                                        </span>
                                    ) : (
                                        <span className="text-white font-medium hover:underline cursor-pointer">User</span>
                                    )}
                                    <span className="text-xs text-gray-400">{msg.timestamp}</span>
                                </div>
                                <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
                                    {msg.text.split('\n').map((line, i) => (
                                        <div key={i}>
                                            {line.includes('**') ? (
                                                <span dangerouslySetInnerHTML={{
                                                    __html: line.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
                                                        .replace(/`(.*?)`/g, '<code class="bg-[#2f3136] px-1 rounded text-sm font-mono text-gray-200">$1</code>')
                                                }} />
                                            ) : (
                                                <span>{line}</span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-[#36393f] shrink-0">
                    <form onSubmit={handleSubmit} className="bg-[#40444b] rounded-lg px-4 py-2.5 flex items-center gap-3">
                        <button type="button" className="text-gray-400 hover:text-gray-200 transition-colors">
                            <div className="w-6 h-6 rounded-full bg-gray-400/20 flex items-center justify-center">
                                <span className="font-bold text-xs">+</span>
                            </div>
                        </button>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Message #general"
                            className="flex-1 bg-transparent border-none outline-none text-gray-200 placeholder-gray-500 font-medium"
                            autoFocus
                        />
                        <div className="flex items-center gap-2 text-gray-400">
                            <Music className="w-6 h-6 hover:text-gray-200 cursor-pointer transition-colors" />
                        </div>
                    </form>
                </div>

            </motion.div>
        </div>
    );
};

export default ChatBotDemo;
