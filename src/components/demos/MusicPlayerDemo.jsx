import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Heart, ListMusic, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import urhythmLogo from '../../assets/urhythm_logo.png';
import mikuSong from '../../assets/Hatsune Miku -world is mine.mp3';

const MusicPlayerDemo = ({ onClose }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [liked, setLiked] = useState(false);
    const audioRef = useRef(null);

    useEffect(() => {
        const audio = new Audio(mikuSong);
        audioRef.current = audio;
        audio.volume = 0.5;

        const updateTime = () => setCurrentTime(audio.currentTime);
        const updateDuration = () => {
            if (!isNaN(audio.duration)) {
                setDuration(audio.duration);
            }
        };
        const onEnded = () => setIsPlaying(false);

        audio.addEventListener('timeupdate', updateTime);
        audio.addEventListener('loadedmetadata', updateDuration);
        audio.addEventListener('ended', onEnded);

        // Attempt to load metadata immediately
        if (audio.readyState >= 1) {
            updateDuration();
        }

        return () => {
            audio.pause();
            audio.removeEventListener('timeupdate', updateTime);
            audio.removeEventListener('loadedmetadata', updateDuration);
            audio.removeEventListener('ended', onEnded);
            audioRef.current = null;
        };
    }, []);

    const togglePlay = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(e => console.error("Playback failed:", e));
        }
        setIsPlaying(!isPlaying);
    };

    const handleSeek = (e) => {
        if (!audioRef.current) return;

        const width = e.currentTarget.clientWidth;
        const clickX = e.nativeEvent.offsetX;
        const percent = clickX / width;
        const newTime = percent * duration;

        audioRef.current.currentTime = newTime;
        setCurrentTime(newTime);
    };

    // Mock song data
    const song = {
        title: "World is Mine",
        artist: "Hatsune Miku",
        album: "Supercell",
        cover: urhythmLogo
    };

    const formatTime = (time) => {
        if (isNaN(time)) return "0:00";
        const min = Math.floor(time / 60);
        const sec = Math.floor(time % 60);
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full max-w-sm bg-[#0a0e12] border border-[#39C5BB]/30 rounded-[2.5rem] overflow-hidden shadow-[0_0_50px_rgba(57,197,187,0.15)] relative"
            >
                {/* Status Bar Mock */}
                <div className="h-8 px-6 flex items-center justify-between text-[10px] text-gray-400 font-medium">
                    <span>9:39</span>
                    <div className="flex gap-1.5">
                        <span>5G</span>
                        <span>100%</span>
                    </div>
                </div>

                {/* Header */}
                <div className="px-6 py-4 flex items-center justify-between">
                    <button onClick={onClose} className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                    <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Now Playing</span>
                    <button className="p-2 -mr-2 text-gray-400 hover:text-[#39C5BB] transition-colors">
                        <ListMusic className="w-6 h-6" />
                    </button>
                </div>

                {/* Album Art */}
                <div className="px-8 pt-4 pb-8">
                    <div className="aspect-square rounded-[2rem] overflow-hidden shadow-2xl relative group">
                        <div className="absolute inset-0 bg-[#39C5BB]/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <img src={song.cover} alt={song.title} className="w-full h-full object-cover" />
                    </div>
                </div>

                {/* Song Info */}
                <div className="px-8 mb-8">
                    <div className="flex items-center justify-between mb-1">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-1">{song.title}</h3>
                            <p className="text-[#39C5BB] font-medium">{song.artist}</p>
                        </div>
                        <button onClick={() => setLiked(!liked)} className="transition-transform active:scale-95">
                            <Heart className={`w-6 h-6 ${liked ? 'fill-[#E5007F] text-[#E5007F]' : 'text-gray-400'}`} />
                        </button>
                    </div>
                </div>

                {/* Progress */}
                <div className="px-8 mb-8">
                    <div
                        className="w-full h-1 bg-gray-800 rounded-full mb-2 relative group cursor-pointer hover:h-1.5 transition-all"
                        onClick={handleSeek}
                    >
                        <div
                            className="absolute top-0 left-0 h-full bg-[#39C5BB] rounded-full relative"
                            style={{ width: `${(currentTime / duration) * 100}%` }}
                        >
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 font-medium">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>
                </div>

                {/* Controls */}
                <div className="px-8 pb-12 flex items-center justify-between">
                    <button className="text-gray-400 hover:text-white transition-colors"><Shuffle className="w-5 h-5" /></button>
                    <button className="text-white hover:text-[#39C5BB] transition-colors"><SkipBack className="w-8 h-8 fill-current" /></button>

                    <button
                        onClick={togglePlay}
                        className="w-16 h-16 bg-[#39C5BB] rounded-full flex items-center justify-center text-[#0a0e12] hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(57,197,187,0.4)]"
                    >
                        {isPlaying ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current ml-1" />}
                    </button>

                    <button className="text-white hover:text-[#39C5BB] transition-colors"><SkipForward className="w-8 h-8 fill-current" /></button>
                    <button className="text-gray-400 hover:text-white transition-colors"><Repeat className="w-5 h-5" /></button>
                </div>

                {/* Background Blur Effect */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#39C5BB]/5 to-transparent pointer-events-none" />
            </motion.div>
        </div>
    );
};

export default MusicPlayerDemo;
