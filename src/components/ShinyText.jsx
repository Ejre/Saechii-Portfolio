import React from 'react';

const ShinyText = ({ text, disabled = false, speed = 3, className = '' }) => {
    const animationDuration = `${speed}s`;

    return (
        <div
            className={`bg-clip-text text-transparent inline-block ${disabled ? '' : 'animate-shiny-text'} ${className}`}
            style={{
                backgroundImage: 'linear-gradient(120deg, rgba(57, 197, 187, 0) 40%, rgba(57, 197, 187, 1) 50%, rgba(57, 197, 187, 0) 60%)',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                animationDuration: animationDuration,
                color: '#b8cbb8', // Fallback
            }}
        >
            {text}
        </div>
    );
};

export default ShinyText;
