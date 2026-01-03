import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import RevealOnScroll from '../components/RevealOnScroll';
import PageHero from '../components/PageHero';
import GlassCard from '../components/GlassCard';
import FloatingElements from '../components/FloatingElements';
import { ShoppingBag, Sparkles, Filter, Package, ArrowRight } from 'lucide-react';

const products = [
    {
        id: 1,
        name: "24K Golden Aura Serum",
        price: 3500,
        category: "Face",
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=800&auto=format&fit=crop",
        rating: 5,
        desc: "Infused with pure 24K gold flakes for a celestial radiance."
    },
    {
        id: 2,
        name: "Silk Essence Hair Oil",
        price: 1800,
        category: "Hair",
        image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80",
        rating: 4.8,
        desc: "Botanical extracts for ultra-smooth, light-reflective hair."
    },
    {
        id: 3,
        name: "Rose Quartz Face Mist",
        price: 1200,
        category: "Face",
        image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80",
        rating: 4.9,
        desc: "Refreshing floral essence for an instant botanical glow."
    },
    {
        id: 4,
        name: "Celestial Lavender Wash",
        price: 950,
        category: "Body",
        image: "https://images.unsplash.com/photo-1600880292205-2eb1d35d8a7f?q=80&w=800&auto=format&fit=crop",
        rating: 4.7,
        desc: "Dreamy lavender mist for a divine cleansing ritual."
    },
    {
        id: 5,
        name: "Artisan Wood Comb",
        price: 600,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1590424560731-89793cb80f80?q=80&w=800&auto=format&fit=crop",
        rating: 4.5,
        desc: "Hand-sculpted sandalwood for gentle, mindful grooming."
    },
    {
        id: 6,
        name: "Botanical Glow Elixir",
        price: 2800,
        category: "Body",
        image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop",
        rating: 5,
        desc: "Deeply nourishing oils for a luminous heritage glow."
    }
];

const Shop = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const categories = ['All', 'Face', 'Body', 'Hair', 'Accessories'];

    const filteredProducts = activeCategory === 'All' 
        ? products 
        : products.filter(p => p.category === activeCategory);

    return (
        <div className="bg-white flex flex-col min-h-screen relative overflow-hidden">
            <FloatingElements />
            
            <PageHero 
                title="Boutique Shop"
                subtitle="Curated essentials for the mindful seeker. Bring the essence of SkyBeautySpa sanctuary into your daily beauty rituals."
                image="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80"
            />

            <div className="container mx-auto px-6 py-32 relative z-10">
                {/* Category Filter */}
                <div className="flex flex-col items-center mb-24">
                    <RevealOnScroll variant="fade-up">
                        <div className="flex items-center justify-center space-x-3 mb-6">
                            <Sparkles className="text-brand-gold/40" size={14} />
                            <span className="text-brand-gold uppercase tracking-[0.5em] font-bold text-[10px]">Curated Selection</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-dark mb-12 text-center">Botanical Treasures</h2>
                        
                        <div className="flex justify-center w-full">
                            <GlassCard intensity="low" className="p-2 border-brand-gold/10 rounded-3xl max-w-full">
                                <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar px-2">
                                    {categories.map((category) => (
                                        <button
                                            key={category}
                                            onClick={() => setActiveCategory(category)}
                                            className={`px-8 py-4 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] transition-all duration-500 flex items-center space-x-3 whitespace-nowrap ${
                                                activeCategory === category 
                                                ? 'bg-brand-gold text-white shadow-xl glow-gold' 
                                                : 'text-brand-lavender-light/40 hover:text-brand-gold hover:bg-brand-gold/5'
                                            }`}
                                        >
                                            {category === 'All' && <Filter size={14} />}
                                            <span>{category}</span>
                                        </button>
                                    ))}
                                </div>
                            </GlassCard>
                        </div>
                    </RevealOnScroll>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product, idx) => (
                            <motion.div
                                key={product.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5, delay: idx * 0.05 }}
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Exclusive Bundles CTA */}
                <RevealOnScroll variant="fade-up">
                    <div className="mt-48">
                        <GlassCard intensity="high" className="rounded-[4rem] overflow-hidden border-none shadow-2xl relative p-0">
                            <div className="flex flex-col lg:flex-row items-center">
                                <div className="w-full lg:w-1/2 h-[500px] relative overflow-hidden">
                                    <motion.img 
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 2 }}
                                        src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80" 
                                        alt="Wellness Bundles" 
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-brand-dark/20 backdrop-blur-[1px]"></div>
                                </div>
                                <div className="w-full lg:w-1/2 p-12 md:p-20 text-center lg:text-left">
                                    <div className="flex items-center justify-center lg:justify-start space-x-3 mb-6">
                                        <Sparkles className="text-brand-gold w-6 h-6 glow-gold" />
                                        <span className="text-brand-gold uppercase tracking-[0.5em] font-bold text-[10px]">Limited Invitation</span>
                                    </div>
                                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-8 leading-tight">Sacred Wellness Bundles</h2>
                                    <p className="text-brand-lavender-light/60 font-light text-lg mb-12 italic leading-relaxed">
                                        Experience our meticulously architected heritage kits, combining our most revered rituals for a complete spiritual transformation.
                                    </p>
                                    <Button variant="primary" className="px-12 py-5 text-sm shadow-2xl hover:glow-gold flex items-center space-x-3 mx-auto lg:mx-0 group">
                                        <ShoppingBag size={18} />
                                        <span>EXPLORE BUNDLES</span>
                                        <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                                    </Button>
                                </div>
                            </div>
                            
                            {/* Decorative Floating Icon */}
                            <motion.div 
                                animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="absolute top-10 right-10 hidden lg:block pointer-events-none"
                            >
                                <Package size={80} className="text-brand-gold/10" />
                            </motion.div>
                        </GlassCard>
                    </div>
                </RevealOnScroll>
            </div>
            
            {/* Background Atmosphere */}
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand-pink/5 rounded-full blur-[120px] -ml-64 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[120px] -mr-64 pointer-events-none"></div>
        </div>
    );
};

export default Shop;
