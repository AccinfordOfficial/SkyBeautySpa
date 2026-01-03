import { motion } from 'framer-motion';
import RevealOnScroll from './RevealOnScroll';

const PageHero = ({ title, subtitle, image, height = "h-[60vh]" }) => {
    return (
        <section className={`relative ${height} w-full overflow-hidden flex items-center justify-center`}>
            {/* Background Image with subtle zoom animation */}
            <motion.div 
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0 z-0"
            >
                <img 
                    src={image} 
                    alt={title} 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-[2px]"></div>
            </motion.div>

            {/* Content Container */}
            <div className="container mx-auto px-4 relative z-10 text-center pt-24 md:pt-32">
                <RevealOnScroll variant="fade-up">
                    <div className="glass-dark inline-block px-8 py-10 md:px-16 md:py-12 rounded-4xl max-w-3xl border border-white/10 shadow-2xl backdrop-blur-xl">
                        <motion.span 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-brand-gold tracking-[0.3em] uppercase text-xs md:text-sm font-bold mb-4 block"
                        >
                            SkyBeautySpa
                        </motion.span>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg">
                            {title}
                        </h1>
                        {subtitle && (
                            <p className="text-brand-nude/90 text-lg md:text-xl font-light max-w-2xl mx-auto drop-shadow-md leading-relaxed">
                                {subtitle}
                            </p>
                        )}
                        
                        {/* Decorative line */}
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "80px" }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="h-1 bg-brand-gold mx-auto mt-8 rounded-full shadow-[0_0_15px_rgba(212,175,55,0.6)]"
                        ></motion.div>
                    </div>
                </RevealOnScroll>
            </div>

            {/* Bottom Curve / Transition */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
                <svg className="relative block w-full h-12 md:h-20" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C58.42,86.3,109.13,63.11,172.16,52.28,230,42.34,272.29,48,321.39,56.44Z" className="fill-brand-nude-light"></path>
                </svg>
            </div>
        </section>
    );
};

export default PageHero;
