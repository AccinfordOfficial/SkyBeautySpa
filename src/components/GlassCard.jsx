import { motion } from 'framer-motion';

const GlassCard = ({ 
    children, 
    className = "", 
    hover = true, 
    intensity = "medium",
    delay = 0 
}) => {
    const intensityStyles = {
        low: "bg-white/5 border-white/5 backdrop-blur-[2px]",
        medium: "bg-white/10 border-white/10 backdrop-blur-[4px]",
        high: "bg-white/20 border-white/20 backdrop-blur-[8px]",
        strong: "bg-brand-dark/40 border-white/5 backdrop-blur-[12px]"
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay }}
            whileHover={hover ? { y: -10, scale: 1.02 } : {}}
            className={`
                relative overflow-hidden rounded-[2.5rem] border p-8
                ${intensityStyles[intensity]}
                ${hover ? 'transition-all duration-500 hover:shadow-2xl hover:shadow-brand-gold/10' : ''}
                ${className}
            `}
        >
            {/* Inner Sheen */}
            <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
            
            {/* Card Content */}
            <div className="relative z-10">
                {children}
            </div>

            {/* Subtle Hover Glow */}
            {hover && (
                <div className="absolute inset-0 bg-linear-to-br from-brand-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            )}
        </motion.div>
    );
};

export default GlassCard;
