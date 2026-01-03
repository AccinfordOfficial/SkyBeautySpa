import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, Sparkles } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import PageHero from '../components/PageHero';
import GlassCard from '../components/GlassCard';
import FloatingElements from '../components/FloatingElements';

const images = [
    { src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80', span: 'col-span-1 row-span-1', category: 'Celestial Massage' },
    { src: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80', span: 'col-span-1 row-span-2', category: 'Heritage Ritual' },
    { src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80', span: 'col-span-1 row-span-1', category: 'Gold Facial' },
    { src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80', span: 'col-span-1 row-span-1', category: 'Botanical Skin Care' },
    { src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80', span: 'col-span-1 row-span-1', category: 'Divine Mud' },
    { src: 'https://images.unsplash.com/photo-1623091411319-77149e814051?auto=format&fit=crop&q=80', span: 'col-span-2 row-span-1', category: 'Sacred Sanctuary' },
];

const Gallery = () => {
    const [selectedImg, setSelectedImg] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(null);

    const openLightbox = (index) => {
        setSelectedIndex(index);
        setSelectedImg(images[index]);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setSelectedImg(null);
        setSelectedIndex(null);
        document.body.style.overflow = 'auto';
    };

    const nextImage = (e) => {
        e.stopPropagation();
        const nextIdx = (selectedIndex + 1) % images.length;
        setSelectedIndex(nextIdx);
        setSelectedImg(images[nextIdx]);
    };

    const prevImage = (e) => {
        e.stopPropagation();
        const prevIdx = (selectedIndex - 1 + images.length) % images.length;
        setSelectedIndex(prevIdx);
        setSelectedImg(images[prevIdx]);
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!selectedImg) return;
            if (e.key === 'ArrowRight') nextImage(e);
            if (e.key === 'ArrowLeft') prevImage(e);
            if (e.key === 'Escape') closeLightbox();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedImg, selectedIndex]);

    return (
        <div className="bg-white flex flex-col min-h-screen relative overflow-hidden">
            <FloatingElements />
            
            <PageHero 
                title="Sacred Frames"
                subtitle="A glimpse into our world of elegance and beauty. Capture the serenity and luxurious environment we've architected for your soul's restoration."
                image="https://images.unsplash.com/photo-1623091411319-77149e814051?auto=format&fit=crop&q=80"
            />

            <div className="container mx-auto px-6 py-32 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-3 md:auto-rows-[350px] gap-10">
                    {images.map((img, index) => (
                        <RevealOnScroll 
                            key={index} 
                            delay={index * 0.05} 
                            variant="scale"
                            className={img.span}
                        >
                            <motion.div
                                onClick={() => openLightbox(index)}
                                className="relative h-full rounded-5xl overflow-hidden shadow-2xl cursor-pointer group"
                            >
                                <img 
                                    src={img.src} 
                                    alt={`Gallery ${index}`} 
                                    className="w-full h-full object-cover transform scale-110 group-hover:scale-125 transition-transform duration-[2s] ease-out" 
                                />
                                
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col items-center justify-center backdrop-blur-[2px]">
                                    <div className="bg-white/20 p-8 rounded-full backdrop-blur-xl mb-6 transform -translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700 border border-white/30 shadow-2xl">
                                        <ZoomIn className="text-white glow-gold" size={32} />
                                    </div>
                                    <div className="text-center transform translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">
                                        <span className="text-brand-gold uppercase tracking-[0.5em] font-bold text-[10px] block mb-2">Category</span>
                                        <h3 className="text-white font-serif text-3xl font-bold tracking-widest italic drop-shadow-2xl">
                                            {img.category}
                                        </h3>
                                    </div>
                                </div>
                                
                                {/* Corner Accents */}
                                <div className="absolute top-8 left-8 w-12 h-px bg-white/20 group-hover:w-20 transition-all duration-700"></div>
                                <div className="absolute top-8 left-8 h-12 w-px bg-white/20 group-hover:h-20 transition-all duration-700"></div>
                            </motion.div>
                        </RevealOnScroll>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeLightbox}
                        className="fixed inset-0 z-100 bg-brand-dark/95 flex items-center justify-center p-4 md:p-10 backdrop-blur-2xl"
                    >
                        {/* Close Button */}
                        <motion.button 
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="absolute top-12 right-12 text-white/50 hover:text-white transition-all z-110 bg-white/5 p-5 rounded-full hover:bg-white/10 border border-white/10 backdrop-blur-xl group"
                            onClick={closeLightbox}
                        >
                            <X size={32} className="group-hover:rotate-90 transition-transform duration-500" />
                        </motion.button>

                        {/* Navigation Buttons */}
                        <motion.button 
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="absolute left-10 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-all z-110 bg-white/5 p-8 rounded-full hover:bg-white/10 border border-white/10 backdrop-blur-xl hidden lg:block group"
                            onClick={prevImage}
                        >
                            <ChevronLeft size={48} className="group-hover:-translate-x-2 transition-transform" />
                        </motion.button>
                        <motion.button 
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="absolute right-10 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-all z-110 bg-white/5 p-8 rounded-full hover:bg-white/10 border border-white/10 backdrop-blur-xl hidden lg:block group"
                            onClick={nextImage}
                        >
                            <ChevronRight size={48} className="group-hover:translate-x-2 transition-transform" />
                        </motion.button>

                        {/* Image Container */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0, y: 50 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 50 }}
                            transition={{ type: "spring", damping: 30, stiffness: 200 }}
                            className="relative max-w-7xl w-full h-[70vh] md:h-[80vh] flex flex-col items-center justify-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative w-full h-full p-4 group">
                                <img 
                                    src={selectedImg.src} 
                                    alt="Selected" 
                                    className="w-full h-full object-contain rounded-5xl shadow-2xl"
                                />
                                
                                {/* Frame Accents */}
                                <div className="absolute inset-4 border border-white/10 rounded-5xl pointer-events-none group-hover:scale-105 transition-transform duration-[3s]"></div>
                            </div>
                            
                            {/* Metadata */}
                            <div className="mt-16 text-center">
                                <RevealOnScroll delay={0.2} variant="fade-up">
                                    <div className="flex items-center justify-center space-x-4 mb-4">
                                        <div className="h-px w-12 bg-brand-gold/20"></div>
                                        <Sparkles className="text-brand-gold glow-gold" size={24} />
                                        <div className="h-px w-12 bg-brand-gold/20"></div>
                                    </div>
                                    <h3 className="text-white font-serif text-5xl md:text-7xl font-bold mb-8 italic drop-shadow-2xl">{selectedImg.category}</h3>
                                    <GlassCard intensity="medium" className="inline-block px-12 py-3 rounded-full border border-white/10 shadow-2xl">
                                        <span className="text-brand-gold-light text-[10px] font-bold tracking-[0.5em] uppercase">
                                            Sacred Moment {selectedIndex + 1} of {images.length}
                                        </span>
                                    </GlassCard>
                                </RevealOnScroll>
                            </div>
                        </motion.div>

                        {/* Mobile Navigation Taps */}
                        <div className="absolute inset-x-0 bottom-16 flex justify-center space-x-12 lg:hidden">
                            <button onClick={prevImage} className="text-white bg-white/10 p-6 rounded-full backdrop-blur-xl border border-white/10 shadow-2xl active:scale-95 transition-transform"><ChevronLeft size={32} /></button>
                            <button onClick={nextImage} className="text-white bg-white/10 p-6 rounded-full backdrop-blur-xl border border-white/10 shadow-2xl active:scale-95 transition-transform"><ChevronRight size={32} /></button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            
            {/* Ambient Atmosphere */}
            <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-[150px] -mr-96 pointer-events-none"></div>
            <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-brand-pink/5 rounded-full blur-[120px] -ml-64 pointer-events-none text-brand-lavender-light/20"></div>
        </div>
    );
};

export default Gallery;
