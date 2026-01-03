import { Star, Quote, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from '../GlassCard';
import FloatingElements from '../FloatingElements';

const testimonials = [
    {
        id: 1,
        name: 'Priya Sharma',
        role: 'Legacy Member',
        text: 'The most visceral sense of tranquility I have ever encountered. Every ceremony at SkyBeautySpa feels like a sacred journey toward self-love. Unrivaled luxury.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80'
    },
    {
        id: 2,
        name: 'Anjali Gupta',
        role: 'Bridal Client',
        text: 'For my wedding rituals, I desired nothing less than perfection. The artisans here curated a glow that felt both ethereal and timeless. Truly a masterpiece of wellness.',
        image: 'https://images.unsplash.com/photo-1623091411319-77149e814051?auto=format&fit=crop&q=80'
    },
    {
        id: 3,
        name: 'Sneha Reddy',
        role: 'Connoisseur',
        text: 'As someone who frequents global boutiques, the clinical precision and botanical artistry here are world-class. A true sanctuary in the heart of Hyderabad.',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80'
    }
];

const Testimonials = () => {
    return (
        <section className="py-24 md:py-32 relative overflow-hidden bg-white">
            <FloatingElements />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="flex items-center justify-center space-x-3 mb-4"
                    >
                        <Sparkles className="text-brand-gold animate-pulse" size={12} />
                        <span className="text-brand-gold text-[11px] font-bold tracking-[0.4em] uppercase">Testimonials</span>
                        <Sparkles className="text-brand-gold animate-pulse" size={12} />
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mt-3 mb-6">Whispers of <span className="gradient-text-gold italic">Delight</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {testimonials.map((t, index) => (
                        <GlassCard
                            key={t.id}
                            delay={index * 0.2}
                            intensity="medium"
                            className="relative group border-stone-100 bg-white/40"
                        >
                            <Quote className="text-brand-gold/10 absolute -top-4 -right-2 w-24 h-24 group-hover:text-brand-gold/20 transition-colors duration-700" />

                            <div className="flex items-center mb-10 relative z-20">
                                <div className="relative">
                                    <div className="absolute -inset-1 bg-brand-gold/20 rounded-full blur group-hover:bg-brand-gold/30 transition-colors"></div>
                                    <img
                                        src={t.image}
                                        alt={t.name}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-16 h-16 rounded-full object-cover relative z-10 border-2 border-white/50"
                                    />
                                </div>
                                <div className="ml-5">
                                    <h4 className="font-serif font-black text-xl text-brand-dark tracking-tight">{t.name}</h4>
                                    <p className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">{t.role}</p>
                                </div>
                            </div>

                            <div className="flex mb-6 text-brand-gold space-x-1">
                                {[...Array(5)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                                    >
                                        <Star size={14} fill="currentColor" />
                                    </motion.div>
                                ))}
                            </div>

                            <p className="text-stone-600 italic text-lg leading-relaxed font-light relative z-20">
                                "{t.text}"
                            </p>

                            {/* Bottom Ambient Glow */}
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl group-hover:bg-brand-gold/10 transition-colors duration-700"></div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
