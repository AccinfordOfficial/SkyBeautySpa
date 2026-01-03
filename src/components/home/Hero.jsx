import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../Button';
import { Sparkles, ArrowRight } from 'lucide-react';

const heroImages = [
    {
        url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2048&auto=format&fit=crop",
        alt: "Luxury Spa Relaxation"
    },
    {
        url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2048&auto=format&fit=crop",
        alt: "Premium Facial Treatment"
    },
    {
        url: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=2048&auto=format&fit=crop",
        alt: "Serene Spa Lounge"
    },
    {
        url: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2048&auto=format&fit=crop",
        alt: "Rejuvenating Massage"
    }
];

const Hero = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
        }, 6000); // Slower, more elegant transitions

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* Carousel Background */}
            <AnimatePresence>
                <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0, scale: 1.15 }}
                    animate={{ opacity: 1, scale: 1.05 }}
                    exit={{ opacity: 0, scale: 1 }}
                    transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
                    className="absolute inset-0"
                >
                    <img
                        src={heroImages[currentImageIndex].url}
                        srcSet={`
                            ${heroImages[currentImageIndex].url.replace('w=2048', 'w=600')} 600w,
                            ${heroImages[currentImageIndex].url.replace('w=2048', 'w=1200')} 1200w,
                            ${heroImages[currentImageIndex].url} 2048w
                        `}
                        sizes="100vw"
                        alt={heroImages[currentImageIndex].alt}
                        className="w-full h-full object-cover"
                        loading={currentImageIndex === 0 ? "eager" : "lazy"}
                        fetchpriority={currentImageIndex === 0 ? "high" : "low"}
                        decoding="async"
                    />
                    {/* Multi-layered overlay for depth - simplified to remove bottom heavy gradient */}
                    <div className="absolute inset-0 bg-black/50"></div>
                    <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/60"></div>
                    <div className="absolute inset-0 backdrop-blur-[1px]"></div>
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white pt-24 md:pt-32">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="flex items-center mb-6"
                >
                    <div className="h-px w-12 bg-brand-gold/50 mr-4 hidden md:block"></div>
                    <span className="text-brand-gold tracking-[0.5em] uppercase text-xs md:text-sm font-bold flex items-center">
                        <Sparkles size={16} className="mr-3 animate-pulse" />
                        The Art of Rejuvenation
                    </span>
                    <div className="h-px w-12 bg-brand-gold/50 ml-4 hidden md:block"></div>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold mb-8 leading-[0.9] drop-shadow-2xl"
                >
                    Radiate <br /> 
                    <span className="gradient-text-gold drop-shadow-sm italic font-medium">Pure Beauty</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="max-w-2xl text-lg md:text-2xl text-brand-nude-light/90 mb-12 font-light leading-relaxed tracking-wide drop-shadow-lg"
                >
                    Step into <span className="text-white font-serif italic text-2xl">SkyBeautySpa</span>, where luxury meets tranquility. 
                    Experience bespoke treatments designed to restore your harmony and glow.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="flex flex-col sm:flex-row gap-6 items-center"
                >
                    <Button to="/book" variant="primary" className="px-12 py-5 text-sm rounded-2xl glow-gold group">
                        <span className="flex items-center">
                            RESERVE EXPERIENCE <ArrowRight size={18} className="ml-3 group-hover:translate-x-2 transition-transform duration-300" />
                        </span>
                    </Button>
                    <Button to="/services" variant="glass" className="px-12 py-5 text-sm rounded-2xl border-white/20 backdrop-blur-md">
                        VIEW CEREMONIES
                    </Button>
                </motion.div>

                {/* SLide indicators */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="flex space-x-6 mt-16 p-3 glass rounded-full border-white/10"
                >
                    {heroImages.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className="relative group p-1"
                            aria-label={`Go to slide ${index + 1}`}
                        >
                            <div className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-px bg-brand-gold transition-all duration-300"></div>
                            <div className={`w-3 h-3 rounded-full transition-all duration-700 ${
                                index === currentImageIndex 
                                ? 'bg-brand-gold scale-125 shadow-[0_0_15px_rgb(212,175,55/0.8)]' 
                                : 'bg-white/30 group-hover:bg-white/60'
                            }`} />
                            {index === currentImageIndex && (
                                <motion.div 
                                    layoutId="hero-dot-ring"
                                    className="absolute inset-0 border border-brand-gold rounded-full"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                        </button>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
