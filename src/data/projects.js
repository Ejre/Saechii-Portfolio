import urhythmLogo from '../assets/urhythm_logo.png';
import saechiiLogo from '../assets/saechii_logo.png';
import wuwaLogo from '../assets/wuwa_logo.png';
import ecashLogo from '../assets/ecash_logo.png';

export const projectsData = [
    {
        id: 1,
        title: "Shirokane Bot",
        category: "Discord Bot / Python",
        date: "Aug 2025",
        description: "A feature-rich Discord bot designed for immersive high-quality music streaming, community engagement, and automated server moderation.",
        fullDescription: "Shirokane Bot is a comprehensive Discord automation solution built to enhance server engagement and management. It features a robust music streaming system with high-quality audio playback, queue management, and playlist support. Beyond music, it offers powerful moderation tools to automate server safety and entertaining minigames to keep the community active.",
        image: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?q=80&w=2670&auto=format&fit=crop",
        github: "https://github.com/Ejre/Shirokane-Bot",
        demo: "#",
        demoComponent: "ChatBotDemo",
        technologies: ["Python", "Discord.py", "FFmpeg", "SQLite", "Docker"],
        objective: "To create a unified bot that replaces the need for multiple single-purpose bots (music, mod, fun) while maintaining high performance and audio quality.",
        challenge: "Handling concurrent audio streams and maintaining low latency for music playback while simultaneously processing moderation commands was the biggest technical hurdle. This was solved by using asynchronous processing and optimized resource management."
    },
    {
        id: 2,
        title: "Saechii Whatsapp Bot",
        category: "WhatsApp Automation / Node.js",
        date: "Nov 2025",
        description: "An intelligent WhatsApp assistant capable of handling media conversion, group management, and automated interactions for seamless communication.",
        fullDescription: "Saechii Bot leverages the Baileys library to interact with the WhatsApp Web API, providing users with a suite of utility tools directly in their chat app. From converting stickers and downloading social media videos to managing group settings and auto-responding to queries, it acts as a versatile personal assistant.",
        fullDescription: "Saechii Bot leverages the Baileys library to interact with the WhatsApp Web API, providing users with a suite of utility tools directly in their chat app. From converting stickers and downloading social media videos to managing group settings and auto-responding to queries, it acts as a versatile personal assistant.",
        image: saechiiLogo,
        image: saechiiLogo,
        imageFit: "object-contain",
        backgroundColor: "#25D366",
        github: "https://github.com/Ejre/Saechii-Whatsapp-Bot",
        demo: "#",
        demoComponent: "WhatsAppDemo",
        technologies: ["Node.js", "Baileys Library", "Axios", "Fluent-FFmpeg"],
        objective: "To automate repetitive tasks on WhatsApp and provide a fun, interactive way for users to create stickers and manage groups without manual intervention.",
        challenge: "Staying compliant with WhatsApp's varying connection protocols and handling session persistence across restarts were key challenges addressed during development."
    },
    {
        id: 3,
        title: "Wuthering Waves Sentiment",
        category: "ML / React / Flask",
        date: "Oct 2025",
        description: "Optimized Random Forest Sentiment Analysis with 95% accuracy and a Dark Sci-Fi Web UI.",
        fullDescription: "An advanced sentiment analysis web application for Wuthering Waves reviews. Powered by an optimized Random Forest model with SMOTE and Data Augmentation achieving 95.08% accuracy. The frontend is completely redesigned with a 'Tacet Discord Terminal' theme, featuring real-time visualization and a futuristic glassmorphism interface.",
        image: wuwaLogo,
        imageFit: "object-contain",
        backgroundColor: "#0F1115",
        github: "https://github.com/Ejre/Analisis-Sentimen-Wuthering-Waves",
        demo: "#",
        demoComponent: "SentimentDemo",
        technologies: ["Python (Flask)", "React 19", "Tailwind CSS", "Scikit-Learn", "SMOTE", "Sastrawi"],
        objective: "To create a highly accurate sentiment classifier for game reviews with a visually immersive, game-inspired user experience.",
        challenge: "Handling data imbalance with SMOTE and implementing a complex 'Dark Sci-Fi' aesthetic with custom animations and interactive charts."
    },
    {
        id: 4,
        title: "Journalku",
        category: "Web Application / Laravel",
        date: "Dec 2025",
        description: "Web-based application for office attendance and activity logging.",
        fullDescription: "Journalku is a comprehensive web-based attendance system designed for office environments. It features a secure authentication system, a centralized dashboard for monitoring activities, and tools for daily check-ins and activity logging. The system also includes robust user management with role-based access control (RBAC), circle/group management, and reporting capabilities.",
        image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2670&auto=format&fit=crop",
        github: "https://github.com/Ejre/Journalku",
        demo: "#",
        technologies: ["Laravel 10+", "Blade Templates", "Vite", "Bootstrap", "MySQL", "PHP", "JavaScript"],
        objective: "To create an efficient, secure, and user-friendly system for tracking employee attendance and managing daily office activities.",
        challenge: "Implementing a flexible role-based access control system and ensuring accurate activity logging across different user circles were key challenges."
    },
    {
        id: 5,
        title: "μRhythm (Music Player) 🎵",
        category: "Mobile App / Flutter",
        date: "Dec 2025",
        description: "Mobile Music Player using Flutter, themed around Hatsune Miku.",
        fullDescription: "A premium, aesthetic music player application built with Flutter, themed around Hatsune Miku. Featuring a seamless library experience, synchronized lyrics, and a modern cyberpunk-inspired UI. It includes features like smooth scrolling, lyric support, and background playback.",
        image: urhythmLogo,
        github: "https://github.com/Ejre/Music-App-Player",
        demo: "#",
        demoComponent: "MusicPlayerDemo",
        technologies: ["Flutter", "BLoC", "Just Audio", "Hive", "GetIt", "Injectable"],
        objective: "To build a highly performant and visually stunning music player that offers a unique thematic experience.",
        challenge: "Optimizing the scrolling performance for large libraries to achieve 60-120fps and implementing a robust lyrics synchronization system."
    },
    {
        id: 6,
        title: "ECash",
        category: "Mobile App / Flutter",
        date: "Jan 2026",
        description: "Premium Offline Finance App built with Flutter, focused on privacy, speed and a stunning HD UI.",
        fullDescription: "ECash is a premium, offline-first personal finance application inspired by high-end banking interfaces. Built with Flutter, it prioritizes user privacy by keeping all data on the device. It features a stunning 'High Definition' UI with smooth animations, detailed expense analytics, and secure biometric authentication.",
        image: ecashLogo,
        imageFit: "object-contain",
        backgroundColor: "#00796B", // Teal color from logo
        github: "https://github.com/Ejre/ECash.git",
        demo: "#",
        demoComponent: "ECashDemo",
        technologies: ["Flutter", "Dart", "Sqflite", "GetX", "Local Auth"],
        objective: "To provide a secure, beautiful, and offline-capable alternative to subscription-based finance trackers.",
        challenge: "Achieving a 'premium' feel with complex custom animations while maintaining 60fps performance on mid-range devices."
    }
];
