import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const updateMousePosition = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e) => {
            if (
                e.target?.tagName === 'A' ||
                e.target?.tagName === 'BUTTON' ||
                e.target?.closest('a') ||
                e.target?.closest('button') ||
                e.target?.classList?.contains('glass-panel')
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    return (
        <>
            <motion.div
                className="cursor-dot fixed top-0 left-0 w-2.5 h-2.5 bg-cyan-400 rounded-full pointer-events-none z-[9999] mix-blend-difference"
                animate={{
                    x: mousePosition.x - 5,
                    y: mousePosition.y - 5,
                    scale: isHovering ? 0 : 1
                }}
                transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
            />
            <motion.div
                className="cursor-outline fixed top-0 left-0 w-10 h-10 border pointer-events-none z-[9998] rounded-full mix-blend-difference"
                animate={{
                    x: mousePosition.x - 20,
                    y: mousePosition.y - 20,
                    scale: isHovering ? 1.5 : 1,
                    backgroundColor: isHovering ? 'rgba(34, 211, 238, 0.1)' : 'transparent',
                    borderColor: isHovering ? 'rgba(34, 211, 238, 0.5)' : 'rgba(255, 255, 255, 0.5)'
                }}
                transition={{ type: 'tween', ease: 'easeOut', duration: 0.2 }}
            />
        </>
    );
};

export default CustomCursor;
