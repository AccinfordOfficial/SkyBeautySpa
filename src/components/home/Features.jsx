import { Star, Shield, Leaf, Heart, Sparkles, Award, Utensils, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from '../GlassCard';

const features = [
    {
        icon: <Award className="w-8 h-8" />,
        title: "Master Artisans",
        description: "Curated specialists trained in the most refined heritage and modern techniques."
    },
    {
        icon: <Leaf className="w-8 h-8" />,
        title: "Rare Botanicals",
        description: "Exclusively utilizing ultra-premium, ethically sourced organic elixirs and oils."
    },
    {
        icon: <Shield className="w-8 h-8" />,
        title: "Sanctuary Standards",
        description: "Uncompromising clinical purity meets the serenity of a private boutique retreat."
    },
    {
        icon: <Sparkles className="w-8 h-8" />,
        title: "Bespoke Curation",
        description: "Every ceremony is tailored to your unique biological and spiritual profile."
    }
];

const Features = () => {
    return (
        <section className="py-24 md:py-32 relative overflow-hidden bg-brand-dark">
            {/* Background Decorative Element */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-brand-gold/30 to-transparent"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center space-x-3 mb-4"
                    >
                        <div className="h-px w-8 bg-brand-gold/40"></div>
                        <span className="text-brand-gold text-[11px] font-bold tracking-[0.4em] uppercase">The Pillars of Heritage</span>
                        <div className="h-px w-8 bg-brand-gold/40"></div>
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-2">Unrivaled <span className="gradient-text-gold italic">Artistry</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {features.map((feature, index) => (
                        <GlassCard 
                            key={index}
                            delay={index * 0.1}
                            intensity="strong"
                            className="text-center group border-white/5"
                        >
                            <div className="relative mb-8">
                                <div className="absolute inset-0 bg-brand-gold/20 blur-2xl rounded-full scale-0 group-hover:scale-100 transition-transform duration-700"></div>
                                <div className="relative bg-white/5 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto shadow-2xl border border-white/10 group-hover:border-brand-gold/50 transition-all duration-500 text-brand-gold group-hover:text-white group-hover:bg-brand-gold group-hover:-translate-y-2">
                                    {feature.icon}
                                </div>
                            </div>
                            
                            <h3 className="text-xl font-serif font-bold text-white mb-4 tracking-wide group-hover:text-brand-gold transition-colors">{feature.title}</h3>
                            <p className="text-brand-nude/70 font-light text-sm leading-relaxed group-hover:text-brand-nude transition-colors">
                                {feature.description}
                            </p>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
