import { motion } from 'framer-motion';

const FloatingElements = () => {
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
            {/* Soft Ambient Orbs - Significantly Reduced Blur and Animation Complexity */}
            <motion.div 
                animate={{ 
                    y: [0, -20, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-gold/5 rounded-full blur-[60px]"
            />
            <motion.div 
                animate={{ 
                    y: [0, 25, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-brand-pink/5 rounded-full blur-[80px]"
            />
            
            {/* Micro Sparkles - Reduced count and simplified */}
            {[...Array(4)].map((_, i) => (
                <div
                    key={i}
                    className="absolute w-1 h-1 bg-brand-gold/20 rounded-full"
                    style={{
                        top: `${(i + 1) * 20}%`,
                        left: `${(i + 1) * 15}%`,
                    }}
                />
            ))}
        </div>
    );
};

export default FloatingElements;
