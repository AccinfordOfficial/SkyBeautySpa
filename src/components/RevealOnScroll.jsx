import { motion } from 'framer-motion';

const RevealOnScroll = ({ 
    children, 
    delay = 0, 
    width = "100%", 
    className = "",
    variant = "fade-up" 
}) => {
    const variants = {
        'fade-up': {
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
        },
        'fade-in': {
            hidden: { opacity: 0 },
            visible: { opacity: 1 },
        },
        'slide-left': {
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0 },
        },
        'slide-right': {
            hidden: { opacity: 0, x: 50 },
            visible: { opacity: 1, x: 0 },
        },
        'scale': {
            hidden: { opacity: 0, scale: 0.9 },
            visible: { opacity: 1, scale: 1 },
        },
        'float': {
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
        },
    };

    return (
        <div style={{ width, overflow: "hidden" }} className={className}>
            <motion.div
                variants={variants[variant]}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                    duration: 0.4, 
                    delay, 
                    ease: "easeOut"
                }}
            >
                {children}
            </motion.div>
        </div>
    );
};

export default RevealOnScroll;
