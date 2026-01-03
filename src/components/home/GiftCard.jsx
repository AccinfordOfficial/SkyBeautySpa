import Button from '../Button';
import { Gift, Sparkles, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import FloatingElements from '../FloatingElements';
import GlassCard from '../GlassCard';

const GiftCard = () => {
    return (
        <section className="py-24 md:py-32 relative overflow-hidden bg-white">
            <FloatingElements />
            
            <div className="container mx-auto px-6 relative z-10">
                <GlassCard intensity="strong" className="p-0 border-none rounded-5xl overflow-hidden shadow-2xl bg-brand-dark">
                    <div className="flex flex-col md:flex-row items-stretch">
                        <div className="md:w-3/5 p-12 md:p-20 relative z-10 flex flex-col justify-center">
                            {/* Decorative Sparkle */}
                            <div className="absolute top-0 left-0 p-12 text-brand-gold/5 pointer-events-none">
                                <Sparkles size={200} />
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="inline-flex items-center space-x-3 mb-8">
                                    <div className="p-3 bg-brand-gold/10 rounded-2xl text-brand-gold shadow-lg shadow-brand-gold/5">
                                        <Gift size={24} />
                                    </div>
                                    <span className="text-brand-gold text-[11px] font-bold tracking-[0.4em] uppercase">Private Gifting</span>
                                </div>
                                <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight">
                                    Bestow the Gift of <br />
                                    <span className="gradient-text-gold italic">Pure Serenity</span>
                                </h2>
                                <p className="text-brand-lavender-light/40 text-lg font-light mb-12 max-w-lg leading-relaxed">
                                    Treat your inner circle to an immersive journey of restoration. Our bespoke gift rituals are the ultimate tribute for those who deserve a sanctuary of their own.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-6">
                                    <Button to="/contact" variant="primary" className="px-12 py-5 shadow-2xl shadow-brand-gold/20 flex items-center justify-center">
                                        PURCHASE RITUAL CARD
                                        <Heart className="ml-3 fill-brand-dark" size={16} />
                                    </Button>
                                    <div className="flex items-center space-x-2 text-[10px] font-bold tracking-[0.2em] uppercase text-brand-gold/40 italic">
                                        <span>Exquisite Presentation Included</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                        
                        <div className="md:w-2/5 relative min-h-[400px]">
                            <div className="absolute inset-0 bg-linear-to-r from-brand-dark via-transparent to-transparent z-10"></div>
                            <motion.img
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 2 }}
                                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1000&auto=format&fit=crop"
                                alt="Spa Sanctuary"
                                className="w-full h-full object-cover"
                            />
                            {/* Floating Card Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center p-8">
                                <motion.div
                                    animate={{ y: [0, -15, 0], rotate: [-1, 1, -1] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                    className="glass-strong border-white/20 p-8 rounded-4xl w-full max-w-xs shadow-2xl relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-4 text-brand-gold/10">
                                        <Sparkles size={40} />
                                    </div>
                                    <div className="h-8 w-12 bg-linear-to-tr from-brand-gold to-brand-gold-light rounded-md mb-8 opacity-40"></div>
                                    <div className="space-y-3">
                                        <div className="h-0.5 w-full bg-white/20"></div>
                                        <div className="h-0.5 w-3/4 bg-white/20"></div>
                                        <div className="h-0.5 w-1/2 bg-white/20"></div>
                                    </div>
                                    <div className="mt-12 flex justify-between items-end">
                                        <span className="text-brand-gold text-[10px] font-bold tracking-widest uppercase italic">SkyBeautySpa</span>
                                        <div className="p-2 border border-brand-gold/30 rounded-lg">
                                            <Gift className="text-brand-gold" size={12} />
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </section>
    );
};

export default GiftCard;
