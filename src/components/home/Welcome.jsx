import { motion } from 'framer-motion';
import Button from '../Button';
import GlassCard from '../GlassCard';
import FloatingElements from '../FloatingElements';
import { Sparkles, Leaf, ShieldCheck } from 'lucide-react';

const Welcome = () => {
    return (
        <section className="py-24 md:py-32 relative overflow-hidden bg-white">
            <FloatingElements />
            
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-20 lg:gap-32">
                    {/* Visual Side */}
                    <div className="lg:w-1/2 relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="relative group"
                        >
                            {/* Main Image with Glass Border */}
                            <div className="relative z-10 p-4 glass-strong rounded-5xl shadow-2xl overflow-hidden border-white/40 text-brand-dark">
                                <motion.img
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 1.2 }}
                                    src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=1000&auto=format&fit=crop"
                                    alt="SkyBeautySpa Sanctuary"
                                    className="w-full h-[600px] object-cover rounded-4xl"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>

                            {/* Floating Stats Cards */}
                            <motion.div
                                initial={{ x: 50, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.5, duration: 1 }}
                                className="absolute -right-12 top-20 z-20"
                            >
                                <GlassCard className="p-6 text-center max-w-[150px]" hover={false}>
                                    <h4 className="text-3xl font-serif font-black text-brand-gold">15+</h4>
                                    <p className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/60">Years of Heritage</p>
                                </GlassCard>
                            </motion.div>

                            <motion.div
                                initial={{ x: -50, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.7, duration: 1 }}
                                className="absolute -left-12 bottom-20 z-20"
                            >
                                <GlassCard className="p-6 text-center max-w-[180px]" hover={false}>
                                    <div className="flex justify-center mb-2">
                                        <Leaf className="text-brand-gold" size={24} />
                                    </div>
                                    <p className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/60">100% Organic Rituals</p>
                                </GlassCard>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="lg:w-1/2 text-center lg:text-left"
                    >
                        <div className="flex items-center justify-center lg:justify-start space-x-3 mb-6">
                            <Sparkles className="text-brand-gold animate-pulse" size={18} />
                            <span className="text-brand-gold text-[11px] font-bold tracking-[0.4em] uppercase">Est. 2008 • Luxury Boutique</span>
                        </div>

                        <h2 className="text-5xl md:text-6xl font-serif font-bold text-brand-dark mb-8 leading-[1.1]">
                            The Art of modern <br />
                            <span className="gradient-text-gold italic">Rejuvenation</span>
                        </h2>

                        <div className="space-y-6 text-stone-600 text-lg font-light leading-relaxed mb-10">
                            <p>
                                Discover a sanctuary where elegance meets wellness. At <span className="font-bold text-brand-dark">SkyBeautySpa</span>, we curate experiences that transcend the ordinary—merging ancient wisdom with contemporary luxury to restore your natural radiance.
                            </p>
                            <p>
                                Every detail of our heritage boutique is designed to evoke serenity. From our personalized consultation rituals to the application of rare botanical elixirs, your journey toward holistic beauty is our highest calling.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                            <Button to="/about" variant="primary" className="px-10 py-5">OUR HERITAGE</Button>
                            <Button to="/gallery" variant="glass" className="px-10 py-5 border-brand-dark/10 text-brand-dark">EXPLORE RITUALS</Button>
                        </div>

                        {/* Trust Badges */}
                        <div className="mt-16 pt-10 border-t border-brand-nude-light flex flex-wrap justify-center lg:justify-start gap-10">
                            <div className="flex items-center space-x-3 opacity-60">
                                <ShieldCheck className="text-brand-gold" size={20} />
                                <span className="text-[10px] font-bold tracking-widest uppercase text-brand-dark">Certified Wellness Experts</span>
                            </div>
                            <div className="flex items-center space-x-3 opacity-60">
                                <Sparkles className="text-brand-gold" size={20} />
                                <span className="text-[10px] font-bold tracking-widest uppercase text-brand-dark">Premium Luxury Products</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Welcome;
