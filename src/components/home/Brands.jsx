import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import FloatingElements from '../FloatingElements';

const brands = [
    "L'OCCITANE", "ELEMIS", "AVEDA", "DERMALOGICA", "CLARINS", "CHANEL", "DIOR", "LA MER"
];

const Brands = () => {
    return (
        <section className="py-20 bg-white relative overflow-hidden">
            <FloatingElements />
            
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center mb-12"
                >
                    <div className="flex items-center space-x-3 mb-4">
                        <Sparkles className="text-brand-gold/40" size={12} />
                        <p className="text-brand-lavender-light/40 text-[10px] font-bold tracking-[0.4em] uppercase">Partnerships of Distinction</p>
                        <Sparkles className="text-brand-gold/40" size={12} />
                    </div>
                </motion.div>

                <div className="relative">
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
                        {brands.map((brand, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 0.4, scale: 1 }}
                                whileHover={{ opacity: 1, scale: 1.1, y: -2 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: idx * 0.1 }}
                                className="group cursor-default"
                            >
                                <span className="text-2xl md:text-3xl font-serif font-black text-brand-dark tracking-tighter transition-all duration-500 group-hover:gradient-text-gold">
                                    {brand}
                                </span>
                                {/* Subtle Underline */}
                                <div className="h-px w-0 bg-brand-gold/40 mx-auto mt-2 group-hover:w-full transition-all duration-500"></div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Ambient Light Refraction */}
                    <div className="absolute inset-0 pointer-events-none bg-linear-to-r from-white via-transparent to-white z-20"></div>
                </div>
            </div>
        </section>
    );
};

export default Brands;
