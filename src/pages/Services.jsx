import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { Clock, Loader2, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import RevealOnScroll from '../components/RevealOnScroll';
import { useStore } from '../store/useStore';
import PageHero from '../components/PageHero';
import toast from 'react-hot-toast';
import GlassCard from '../components/GlassCard';
import FloatingElements from '../components/FloatingElements';

const staticServicesData = [
    {
        category: "Ceremonial Skin Care",
        items: [
            { name: "24K Gold Facial", price: 2500, time: "60 mins", desc: "Radiance boosting facial infused with real 24K gold dust for a celestial glow.", image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80" },
            { name: "Timeless Elixir", price: 3500, time: "75 mins", desc: "Advanced firming ritual using botanical elixirs to reduce fine lines and restore youth.", image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80" },
            { name: "Botanical Essence", price: 1200, time: "45 mins", desc: "Fresh organic fruit extracts for an instant burst of hydration and natural radiance.", image: "https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?auto=format&fit=crop&q=80" },
        ]
    },
    {
        category: "Hair Artistry",
        items: [
            { name: "Velvet Silk Ritual", price: 1500, time: "60 mins", desc: "Deep conditioning steam ritual for ultra-silky, manageable hair with diamond shine.", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80" },
            { name: "Chroma Essence", price: 4500, time: "120 mins", desc: "Ammonia-free premium hair coloring using light-reflective pigments for deep depth.", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80" },
            { name: "Artisan Sculpture", price: 800, time: "45 mins", desc: "Bespoke hair design sculpted by our master artisans to frame your unique features.", image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80" },
        ]
    },
    {
        category: "Sacred Body Spa",
        items: [
            { name: "Aromatherapy Journey", price: 2200, time: "60 mins", desc: "Immersive sensory massage using rare essential oils for complete spiritual alignment.", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80" },
            { name: "Deep Restoration", price: 2800, time: "60 mins", desc: "Focused muscle therapy designed to release deep-seated tension and revitalize energy.", image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80" },
            { name: "Radiant Body Polish", price: 3000, time: "75 mins", desc: "Whole-body exfoliation ritual for exceptionally smooth, camera-ready luminescent skin.", image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80" },
        ]
    }
];

const ServiceCard = ({ item }) => {
    const addToCart = useStore((state) => state.addToCart);

    const handleAddToCart = (e) => {
        e.stopPropagation();
        addToCart({
            id: item.id || Math.random(),
            name: item.name,
            price: typeof item.price === 'number' ? item.price : parseInt(item.price.replace(/[^0-9]/g, '') || 0),
            image: item.image || item.image_url,
            quantity: 1,
            type: 'service'
        });
        toast.success(`${item.name} added to cart!`);
    };

    return (
        <GlassCard 
            intensity="low"
            hover={true}
            className="p-3 border-none flex flex-col h-full bg-white group"
        >
            <div className="h-64 overflow-hidden relative rounded-4xl bg-brand-nude-light text-brand-dark">
                <motion.img 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 1.5 }}
                    src={item.image || item.image_url} 
                    alt={item.name} 
                    className="w-full h-full object-cover" 
                />
                
                {/* Visual Enhancements */}
                <div className="absolute inset-0 bg-linear-to-t from-brand-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="absolute inset-0 bg-brand-gold/5 mix-blend-overlay"></div>
                
                <div className="absolute top-4 right-4 z-10 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                    <button 
                        onClick={handleAddToCart}
                        className="bg-white/90 hover:bg-brand-gold hover:text-white p-4 rounded-full shadow-2xl transition-all duration-300 backdrop-blur-md text-brand-dark flex items-center justify-center glow-gold"
                    >
                        <ShoppingBag size={20} />
                    </button>
                </div>
                
                <div className="absolute bottom-4 left-4 glass-strong text-white text-[10px] font-bold px-4 py-2 rounded-full flex items-center backdrop-blur-md uppercase tracking-[0.2em] border border-white/20 shadow-lg">
                    <Clock size={12} className="mr-2 text-brand-gold" /> {item.time || item.duration}
                </div>
            </div>

            <div className="p-6 flex flex-col grow">
                <div className="flex items-center space-x-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={10} className="fill-brand-gold text-brand-gold" />
                    ))}
                </div>
                
                <h3 className="font-serif font-bold text-2xl text-brand-dark group-hover:gradient-text-gold transition-all duration-500 leading-tight mb-3">
                    {item.name}
                </h3>
                
                <p className="text-brand-lavender-light/60 text-sm mb-8 grow leading-relaxed font-light line-clamp-3 italic">
                    {item.desc || item.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-brand-gold/10">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-brand-lavender-light/40 font-bold uppercase tracking-widest">Ritual Value</span>
                        <span className="text-2xl font-serif font-bold gradient-text-gold">
                            ₹{typeof item.price === 'number' ? item.price : item.price}
                        </span>
                    </div>
                    <Button 
                        onClick={handleAddToCart} 
                        variant="primary" 
                        className="px-8 py-3 text-xs rounded-xl shadow-lg hover:glow-gold transition-all"
                    >
                        RESERVE
                    </Button>
                </div>
            </div>
        </GlassCard>
    );
};

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const { data, error } = await supabase
                    .from('services')
                    .select('*');

                if (error) {
                    console.error('Error fetching services:', error);
                    setServices(staticServicesData);
                } else if (data && data.length > 0) {
                    const grouped = data.reduce((acc, current) => {
                        const category = current.category || 'Specialty Rituals';
                        const existingCategory = acc.find(c => c.category === category);
                        if (existingCategory) {
                            existingCategory.items.push(current);
                        } else {
                            acc.push({ category, items: [current] });
                        }
                        return acc;
                    }, []);
                    setServices(grouped);
                } else {
                    setServices(staticServicesData);
                }
            } catch (err) {
                console.error('Unexpected error:', err);
                setServices(staticServicesData);
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center pt-24">
                <motion.div 
                    animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    className="mb-8 p-4 bg-brand-gold/10 rounded-full"
                >
                    <Sparkles className="w-16 h-16 text-brand-gold" />
                </motion.div>
                <div className="flex flex-col items-center">
                    <p className="text-brand-gold text-[12px] font-bold tracking-[0.5em] uppercase mb-2">Architecting Serenity</p>
                    <div className="w-32 h-[2px] bg-brand-gold/10 overflow-hidden rounded-full">
                        <motion.div 
                            animate={{ x: [-128, 128] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                            className="w-full h-full bg-linear-to-r from-transparent via-brand-gold to-transparent"
                        />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white flex flex-col min-h-screen relative overflow-hidden">
            <FloatingElements />
            
            <PageHero 
                title="Sacred Rituals"
                subtitle="Explore our meticulously curated portfolio of luxury spa ceremonies and beauty enhancements designed to awaken your natural radiance."
                image="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80"
            />

            <div className="container mx-auto px-6 py-32 relative z-10">
                <div className="space-y-48">
                    {services.map((category, index) => (
                        <div key={index} className="relative">
                            <RevealOnScroll variant="fade-up">
                                <div className="flex flex-col items-center mb-24 text-center">
                                    <div className="flex items-center space-x-3 mb-6">
                                        <div className="h-px w-12 bg-brand-gold/30"></div>
                                        <span className="text-brand-gold uppercase tracking-[0.5em] font-bold text-[10px]">Indulgence Experience</span>
                                        <div className="h-px w-12 bg-brand-gold/30"></div>
                                    </div>
                                    <h2 className="text-5xl md:text-7xl font-serif font-bold text-brand-dark mb-6 leading-tight">
                                        {category.category}
                                    </h2>
                                    <p className="text-brand-lavender-light/40 text-lg font-light max-w-2xl italic leading-relaxed">
                                        Experience the pinnacle of craftsmanship with our {category.category.toLowerCase()} portfolio, where tradition meets contemporary artistry.
                                    </p>
                                </div>
                            </RevealOnScroll>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                                {category.items.map((item, idx) => (
                                    <RevealOnScroll 
                                        key={idx} 
                                        delay={idx * 0.1} 
                                        variant="fade-up"
                                    >
                                        <ServiceCard item={item} />
                                    </RevealOnScroll>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Decorative Circle */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[120px] -mr-64 -mb-64 pointer-events-none"></div>
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand-pink/5 rounded-full blur-[120px] -ml-64 pointer-events-none"></div>
        </div>
    );
};

export default Services;
