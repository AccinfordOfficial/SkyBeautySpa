import { motion } from 'framer-motion';
import Button from '../Button';
import FloatingElements from '../FloatingElements';
import { Sparkles, Maximize2 } from 'lucide-react';

const images = [
    {
        src: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=600&auto=format&fit=crop",
        title: "Zen Garden Spa"
    },
    {
        src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=600&auto=format&fit=crop",
        title: "Hydrotherapy Pool"
    },
    {
        src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=600&auto=format&fit=crop",
        title: "Luxury Skin Suite"
    },
    {
        id: 4,
        src: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=600&auto=format&fit=crop",
        title: "Meditation Lounge"
    }
];

const GalleryPreview = () => {
    return (
        <section className="py-24 md:py-32 bg-brand-dark relative overflow-hidden">
            <FloatingElements />
            
            {/* Background Decorative Gradient */}
            <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-brand-gold/30 to-transparent"></div>
            
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="flex items-center space-x-3 mb-4"
                        >
                            <Sparkles className="text-brand-gold animate-pulse" size={12} />
                            <span className="text-brand-gold text-[11px] font-bold tracking-[0.4em] uppercase">Visual Excellence</span>
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">A Glimpse of <span className="gradient-text-gold italic">Serenity</span></h2>
                        <p className="text-brand-lavender-light/70 font-light text-lg leading-relaxed">Immerse yourself in our tranquil environment designed to soothe your senses and elevate your spirit.</p>
                    </div>
                    
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <Button to="/gallery" variant="glass" className="px-10 py-5 group">
                            ENTER THE GALLERY
                            <Maximize2 className="ml-3 group-hover:scale-110 transition-transform" size={14} />
                        </Button>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                            className="relative group overflow-hidden rounded-[2.5rem] aspect-4/5 cursor-pointer shadow-2xl border border-white/5"
                        >
                            <motion.img
                                whileHover={{ scale: 1.15 }}
                                transition={{ duration: 1.5 }}
                                src={img.src}
                                alt={img.title}
                                className="w-full h-full object-cover"
                                loading="lazy"
                                decoding="async"
                            />
                            
                            {/* Glass Overlay */}
                            <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-brand-dark/40 transition-colors duration-700"></div>
                            
                            {/* Hover Content */}
                            <div className="absolute inset-x-6 bottom-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                                <div className="glass-strong border-white/10 p-5 rounded-[1.8rem] text-center">
                                    <span className="text-brand-gold text-[9px] font-bold tracking-[0.3em] uppercase mb-1 block">Sanctuary</span>
                                    <h4 className="text-brand-dark font-serif font-bold text-lg mb-4">{img.title}</h4>
                                    <div className="h-px w-8 bg-brand-gold/40 mx-auto"></div>
                                </div>
                            </div>
                            
                            {/* Ambient Light Refraction */}
                            <div className="absolute inset-0 pointer-events-none bg-linear-to-tr from-white/5 via-transparent to-brand-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GalleryPreview;
