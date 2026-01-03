import { motion } from 'framer-motion';
import Button from '../Button';
import GlassCard from '../GlassCard';
import FloatingElements from '../FloatingElements';
import { Sparkles, ArrowRight, Star } from 'lucide-react';

const services = [
    {
        id: 1,
        title: 'Bespoke Facials',
        category: 'Rituals of Radiance',
        description: 'Transcend the ordinary with our rare bio-organic elixirs and personalized skin therapy.',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80',
        price: 'From ₹1,499'
    },
    {
        id: 2,
        id_slug: 'hair-spa',
        title: 'Silk Hair Spa',
        category: 'Tension Release',
        description: 'Immersive deep-care rituals utilizing ancient botanical secrets for ethereal shine.',
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80',
        price: 'From ₹999'
    },
    {
        id: 3,
        title: 'Aroma Journeys',
        category: 'Sensory Escape',
        description: 'Holistic full-body ceremonies blending aromatherapy with master-level touch techniques.',
        image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80',
        price: 'From ₹1,899'
    },
    {
        id: 4,
        title: 'Bridal Artistry',
        category: 'Sacred Ceremonies',
        description: 'Exquisite, curated transformation rituals designed for your most monumental moments.',
        image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80',
        price: 'Bespoke Rates'
    }
];

const ServicesPreview = () => {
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
                        <Star className="text-brand-gold fill-brand-gold animate-pulse" size={12} />
                        <span className="text-brand-gold text-[11px] font-bold tracking-[0.4em] uppercase">Signature Ceremonies</span>
                        <Star className="text-brand-gold fill-brand-gold animate-pulse" size={12} />
                    </motion.div>
                    
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-dark mt-4 mb-8">
                        Exquisite <span className="gradient-text-gold italic">Artistry</span>
                    </h2>
                    
                    <p className="text-stone-600 font-light text-lg max-w-2xl mx-auto leading-relaxed">
                        Step into a realm where every treatment is a ritual, meticulously crafted to restore your body and soul to perfect harmony.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="group cursor-pointer"
                        >
                            <GlassCard hover={false} intensity="low" className="p-0 border-none rounded-[3rem] overflow-hidden bg-transparent">
                                <div className="relative h-[450px] overflow-hidden rounded-[2.8rem] shadow-2xl">
                                    {/* Image Overlay Gradient */}
                                    <div className="absolute inset-0 bg-linear-to-b from-transparent via-brand-dark/20 to-brand-dark/90 z-10 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
                                    
                                    <motion.img
                                        whileHover={{ scale: 1.15 }}
                                        transition={{ duration: 1.5 }}
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                        decoding="async"
                                    />

                                    {/* Content Overlay */}
                                    <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
                                        <div className="translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                                            <span className="text-brand-gold text-[10px] font-bold tracking-[0.3em] uppercase block mb-3 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">
                                                {service.category}
                                            </span>
                                            <h3 className="text-3xl font-serif font-bold text-white mb-4 leading-tight">
                                                {service.title}
                                            </h3>
                                            <p className="text-white/60 text-sm font-light leading-relaxed mb-6 h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                                                {service.description}
                                            </p>
                                            
                                            <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                                <span className="text-brand-gold font-bold text-xs tracking-widest uppercase">
                                                    {service.price}
                                                </span>
                                                <div className="w-8 h-8 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                                                    <ArrowRight size={14} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-20">
                    <Button to="/services" variant="glass" className="px-12 py-5 border-brand-dark/10 text-brand-dark hover:bg-brand-dark hover:text-white group">
                        VIEW ENTIRE COLLECTIONS
                        <Sparkles className="ml-3 group-hover:rotate-12 transition-transform" size={16} />
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default ServicesPreview;
