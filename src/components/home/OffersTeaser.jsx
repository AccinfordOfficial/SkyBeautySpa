import Button from '../Button';
import { motion } from 'framer-motion';
import { Sparkles, Gift, Zap } from 'lucide-react';
import FloatingElements from '../FloatingElements';

const OffersTeaser = () => {
    return (
        <section className="py-24 md:py-32 bg-brand-dark relative overflow-hidden">
            <FloatingElements />
            
            <div className="absolute inset-0 z-0 opacity-10">
                <img
                    src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80"
                    alt="Sanctuary Ambience"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="max-w-4xl mx-auto relative group"
                >
                    {/* Glowing Aura */}
                    <div className="absolute -inset-1 bg-linear-to-r from-brand-gold/50 via-brand-pink/50 to-brand-gold/50 rounded-[4rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-1000"></div>

                    <div className="relative glass-strong border-white/5 p-12 md:p-20 rounded-[4rem] text-center overflow-hidden">
                        {/* Shimmer Effect */}
                        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[2s] ease-in-out"></div>

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="flex items-center justify-center space-x-3 mb-8"
                        >
                            <Gift className="text-brand-gold" size={20} />
                            <span className="text-brand-gold text-[11px] font-bold tracking-[0.5em] uppercase">Private Invitation</span>
                        </motion.div>

                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-[1.1]">
                            Experience the <span className="gradient-text-gold italic">Extraordinary</span>
                        </h2>

                        <p className="text-brand-lavender-light/40 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
                            A bespoke welcome ritual awaits. Reserve your first journey today and receive an <span className="text-white font-bold tracking-tighter">EXCLUSIVE 20% COMPLIMENT</span> as a tribute to your arrival.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
                            <Button to="/offers" variant="primary" className="px-12 py-5 shadow-2xl shadow-brand-gold/20">
                                EXPLORE PRIVILEGES
                                <Zap className="ml-3 fill-brand-dark" size={16} />
                            </Button>
                            <Button to="/book" variant="glass" className="px-12 py-5 border-white/10 text-white hover:bg-white hover:text-brand-dark">
                                RESERVE NOW
                            </Button>
                        </div>

                        {/* Aesthetic Micro Detail */}
                        <div className="mt-12 flex items-center justify-center space-x-2 text-[9px] font-bold tracking-[0.3em] uppercase text-brand-gold/30">
                            <div className="h-px w-6 bg-brand-gold/20"></div>
                            <span>Terms of Sanctuary Apply</span>
                            <div className="h-px w-6 bg-brand-gold/20"></div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default OffersTeaser;
