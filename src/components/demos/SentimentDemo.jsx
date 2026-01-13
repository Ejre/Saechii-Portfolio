
import React, { useState, useEffect, useRef } from 'react';
import { X, Play, RefreshCw, Terminal, Activity, Zap, CheckCircle, AlertTriangle } from 'lucide-react';
import { analyzeSentiment } from '../../utils/sentiment';

const SentimentDemo = ({ onClose }) => {
    const [input, setInput] = useState('');
    const [result, setResult] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [logs, setLogs] = useState([]);
    const terminalRef = useRef(null);

    const examples = [
        "Game ini grafisnya bagus banget, tapi sayang sering ngelag pas combat.",
        "Gacha ampas mulu, kecewa berat sama dev nya.",
        "Gameplay smooth, story menarik, karakter wangi semua!",
        "Optimisasi di pc kentang masih kurang, fps drop parah.",
    ];

    const addLog = (text) => {
        setLogs(prev => [...prev.slice(-4), text]);
    };

    const handleAnalyze = () => {
        if (!input.trim()) return;

        setIsAnalyzing(true);
        setResult(null);
        setLogs([]);

        addLog("> Initializing Tacet Terminal...");

        setTimeout(() => addLog("> Loading Dictionary [kamus_baku.json]..."), 400);
        setTimeout(() => addLog("> Normalizing input text..."), 800);
        setTimeout(() => addLog("> Calculating confidence vectors..."), 1200);

        setTimeout(() => {
            const analysis = analyzeSentiment(input);
            setResult(analysis);
            setIsAnalyzing(false);
            addLog(`> Analysis Complete. Result: ${analysis.sentiment.toUpperCase()}`);
        }, 1600);
    };

    // Auto-scroll terminal
    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [logs]);

    const loadExample = (text) => {
        setInput(text);
        setResult(null);
        setLogs([]);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
            <div className="w-full max-w-4xl bg-[#0F1115] border border-[#39C5BB]/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-[80vh] md:h-[600px]">

                {/* Left Panel: Input & Controls */}
                <div className="flex-1 p-6 md:p-8 flex flex-col border-b md:border-b-0 md:border-r border-[#39C5BB]/20 relative overflow-hidden">
                    {/* Background Grid */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(57,197,187,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(57,197,187,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />

                    <div className="flex justify-between items-center mb-6 relative z-10">
                        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                            <Terminal className="w-6 h-6 text-[#39C5BB]" />
                            Sentiment<span className="text-[#39C5BB]">Analyzer</span>
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex-1 flex flex-col gap-4 relative z-10">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your review here (Try mixed Indo slang)..."
                            className="w-full flex-1 bg-black/30 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#39C5BB]/50 focus:ring-1 focus:ring-[#39C5BB]/50 resize-none font-mono text-sm leading-relaxed"
                        />

                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {examples.map((ex, i) => (
                                <button
                                    key={i}
                                    onClick={() => loadExample(ex)}
                                    className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-full text-xs text-gray-400 hover:text-[#39C5BB] whitespace-nowrap transition-colors"
                                >
                                    Example {i + 1}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={handleAnalyze}
                        disabled={isAnalyzing || !input.trim()}
                        className={`mt-6 w-full py-4 rounded-xl font-bold text-sm tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg relative z-10 ${isAnalyzing || !input.trim()
                            ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                            : 'bg-[#39C5BB] text-[#0a0e12] hover:bg-[#2da8a0] active:scale-[0.98] shadow-[#39C5BB]/25'
                            }`}
                    >
                        {isAnalyzing ? (
                            <>
                                <RefreshCw className="w-5 h-5 animate-spin" />
                                PROCESSING DATA...
                            </>
                        ) : (
                            <>
                                <Zap className="w-5 h-5 fill-current" />
                                ANALYZE SENTIMENT
                            </>
                        )}
                    </button>
                </div>

                {/* Right Panel: Visualization & Result */}
                <div className="flex-1 bg-black/40 p-6 md:p-8 flex flex-col relative">
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                        <Activity className="w-32 h-32 text-[#39C5BB]" />
                    </div>

                    {result ? (
                        <div className="animate-in slide-in-from-bottom-4 duration-500 flex flex-col h-full">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h3 className="text-gray-400 text-xs font-mono mb-1">CONFIDENCE</h3>
                                    <div className="text-3xl font-bold text-white flex items-end gap-1">
                                        {result.confidence}
                                        <span className={`text-xs mb-1.5 px-2 py-0.5 rounded uppercase font-bold
                                            ${result.sentiment === 'Positive' ? 'bg-green-500/20 text-green-400' :
                                                result.sentiment === 'Negative' ? 'bg-red-500/20 text-red-400' :
                                                    'bg-gray-500/20 text-gray-400'}`}>
                                            {result.sentiment}
                                        </span>
                                    </div>
                                </div>
                                <div className={`w-16 h-16 rounded-full flex items-center justify-center border-4 ${result.sentiment === 'Positive' ? 'border-green-500 text-green-500' :
                                    result.sentiment === 'Negative' ? 'border-red-500 text-red-500' :
                                        'border-gray-500 text-gray-500'
                                    }`}>
                                    {result.sentiment === 'Positive' ? <CheckCircle className="w-8 h-8" /> :
                                        result.sentiment === 'Negative' ? <AlertTriangle className="w-8 h-8" /> :
                                            <Activity className="w-8 h-8" />}
                                </div>
                            </div>

                            <div className="space-y-6 flex-1">
                                <div className="space-y-2">
                                    <label className="text-gray-500 text-xs font-mono uppercase">Normalized Input</label>
                                    <div className="p-3 bg-white/5 rounded-lg text-sm text-gray-300 font-mono border border-white/5">
                                        {result.normalizedText}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-gray-500 text-xs font-mono uppercase">Detected Keywords</label>
                                    <div className="flex flex-wrap gap-2">
                                        {result.matches.length > 0 ? result.matches.map((m, i) => (
                                            <span key={i} className={`px-2 py-1 rounded text-xs font-medium border ${m.type === 'positive' ? 'bg-green-500/10 border-green-500/30 text-green-400' :
                                                'bg-red-500/10 border-red-500/30 text-red-400'
                                                }`}>
                                                {m.word}
                                            </span>
                                        )) : (
                                            <span className="text-gray-600 italic text-xs">No specific keywords detected</span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-auto pt-6 border-t border-white/5">
                                <div className="flex justify-between text-xs text-gray-500 font-mono">
                                    <span>MODEL: RF-LITE-JS</span>
                                    <span>LATENCY: 24ms</span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col font-mono text-sm">
                            <div className="text-[#39C5BB] mb-2 font-bold animate-pulse">_ TERMINAL STATUS: LISTENING</div>
                            <div
                                ref={terminalRef}
                                className="flex-1 overflow-y-auto space-y-1 text-gray-500 pr-2 scrollbar-thin scrollbar-thumb-white/10"
                            >
                                <div className="opacity-50">System ready...</div>
                                <div className="opacity-50">Waiting for user input...</div>
                                {logs.map((log, i) => (
                                    <div key={i} className="text-[#39C5BB]/80 animate-in slide-in-from-left-2 duration-300">
                                        {log}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default SentimentDemo;
