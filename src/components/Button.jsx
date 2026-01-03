import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Button = ({
    children,
    variant = 'primary',
    to = null,
    onClick = null,
    className = '',
    type = 'button'
}) => {
    const [ripples, setRipples] = useState([]);

    const createRipple = (event) => {
        const button = event.currentTarget;
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        const newRipple = {
            x,
            y,
            size,
            id: Date.now()
        };

        setRipples(prev => [...prev, newRipple]);
        setTimeout(() => {
            setRipples(prev => prev.filter(r => r.id !== newRipple.id));
        }, 600);
    };

    const handleClick = (e) => {
        createRipple(e);
        if (onClick) onClick(e);
    };

    const baseStyles = "relative inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-semibold tracking-wide transition-smooth overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "gradient-gold text-white hover:shadow-xl hover:scale-105 glow-gold focus:ring-brand-gold border-none shadow-lg",
        'gradient-pink': "gradient-pink-lavender text-white hover:shadow-xl hover:scale-105 glow-pink focus:ring-brand-pink border-none shadow-lg",
        'gradient-sky': "gradient-sky-lavender text-white hover:shadow-xl hover:scale-105 glow-lavender focus:ring-brand-sky border-none shadow-lg",
        glass: "glass text-brand-dark hover:glass-strong hover:scale-105 focus:ring-brand-lavender shadow-lg",
        secondary: "bg-brand-dark text-white hover:bg-opacity-90 hover:shadow-xl hover:scale-105 focus:ring-brand-dark shadow-lg",
        outline: "border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-white hover:scale-105 focus:ring-brand-gold transition-smooth",
        ghost: "text-brand-dark hover:glass hover:scale-105 backdrop-blur-sm"
    };

    const buttonContent = (
        <span className="relative z-10 inline-flex items-center justify-center gap-2">
            {children}
        </span>
    );

    const ripplesElement = (
        <>
            {ripples.map(ripple => (
                <span
                    key={ripple.id}
                    className="absolute bg-white/30 rounded-full animate-ripple pointer-events-none"
                    style={{
                        left: ripple.x,
                        top: ripple.y,
                        width: ripple.size,
                        height: ripple.size,
                    }}
                />
            ))}
            {(variant === 'primary' || variant.startsWith('gradient')) && (
                <span className="absolute inset-0 shimmer-bg animate-shimmer opacity-30"></span>
            )}
        </>
    );

    if (to) {
        return (
            <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block"
            >
                <Link 
                    to={to} 
                    className={`${baseStyles} ${variants[variant]} ${className}`}
                    onClick={handleClick}
                >
                    {buttonContent}
                    {ripplesElement}
                </Link>
            </motion.div>
        );
    }

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleClick}
            type={type}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {buttonContent}
            {ripplesElement}
        </motion.button>
    );
};

export default Button;
