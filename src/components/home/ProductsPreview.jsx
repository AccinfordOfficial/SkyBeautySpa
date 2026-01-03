import { motion } from 'framer-motion';
import Button from '../Button';
import ProductCard from '../ProductCard';
import RevealOnScroll from '../RevealOnScroll';
import GlassCard from '../GlassCard';
import FloatingElements from '../FloatingElements';
import { ShoppingBag, Sparkles, Star, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

const products = [
    {
        id: '1',
        name: 'Essential Lavender Elixir',
        description: 'Rare organic lavender oil distilled for ultimate cerebral peace and physiological restoration.',
        price: 850,
        category: 'Rituals',
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80',
        is_new: true,
        rating: 5
    },
    {
        id: '2',
        name: 'Detoxifying Mineral Veil',
        description: 'Artisan-grade mineral mud mask infused with ancient Himalayan salts and botanical extracts.',
        price: 1250,
        category: 'Ceremonies',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80',
        is_new: false,
        rating: 4
    },
    {
        id: '3',
        name: 'Sacred Sanctuary Candles',
        description: 'Trio of hand-poured soy candles designed to curate a meditative atmosphere in any space.',
        price: 650,
        category: 'Atmosphere',
        image: 'https://images.unsplash.com/photo-1602872030219-cbf948a98bfb?auto=format&fit=crop&q=80',
        is_new: false,
        rating: 5
    }
];

const ProductsPreview = () => {
    return (
        <section className="py-24 md:py-32 bg-white relative overflow-hidden">
            <FloatingElements />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="flex items-center space-x-3 mb-4"
                        >
                            <Sparkles className="text-brand-gold animate-pulse" size={12} />
                            <span className="text-brand-gold text-[11px] font-bold tracking-[0.4em] uppercase">Boutique Collections</span>
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-6 leading-tight">Take the Sanctuary <br /><span className="gradient-text-gold italic">Experience Home</span></h2>
                        <p className="text-brand-lavender-light/60 font-light text-lg leading-relaxed">
                            Discover our curated rituals utilizing rare bio-organic extracts and master-level artisanal elixirs, meticulously crafted for your journey toward daily restoration.
                        </p>
                    </div>
                    
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <Link to="/shop">
                            <Button variant="glass" className="flex items-center space-x-3 px-10 py-5 group border-brand-dark/10 text-brand-dark hover:bg-brand-dark hover:text-white transition-all">
                                <span className="font-bold tracking-widest text-xs">VISIT THE BOUTIQUE</span>
                                <ShoppingBag size={16} className="group-hover:rotate-12 transition-transform" />
                            </Button>
                        </Link>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {products.map((product, idx) => (
                        <RevealOnScroll key={product.id} delay={idx * 0.1}>
                            <ProductCard product={product} />
                        </RevealOnScroll>
                    ))}
                </div>

                <RevealOnScroll delay={0.4} className="mt-24">
                    <motion.div
                        whileHover={{ y: -5 }}
                        transition={{ duration: 0.5 }}
                        className="relative group"
                    >
                        {/* Background Glow */}
                        <div className="absolute -inset-1 bg-linear-to-r from-brand-gold/20 via-brand-pink/20 to-brand-gold/20 rounded-[3rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                        
                        <div className="relative glass-strong p-10 md:p-14 rounded-[3.5rem] bg-brand-nude overflow-hidden border-white/50">
                            {/* Decorative Sparkle */}
                            <div className="absolute top-0 right-0 p-8 text-brand-gold/10 group-hover:text-brand-gold/20 transition-colors">
                                <Sparkles size={120} />
                            </div>

                            <div className="flex flex-col md:flex-row items-center justify-between gap-10 text-center md:text-left relative z-10">
                                <div className="max-w-xl">
                                    <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
                                        <Package className="text-brand-gold" size={16} />
                                        <span className="text-brand-gold text-[10px] font-bold tracking-[0.3em] uppercase">Curated Discovery</span>
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark mb-4">Exclusive Wellness Bundles</h3>
                                    <p className="text-brand-lavender-light/70 text-sm font-light leading-relaxed max-w-md">
                                        Save up to 20% on our designer wellness kits. Each bundle is a complete ritual, perfectly packaged for sacred gifting or personal pampering.
                                    </p>
                                </div>
                                <Link to="/shop">
                                    <Button className="whitespace-nowrap bg-brand-dark text-white hover:bg-black px-12 py-5 rounded-2xl shadow-2xl shadow-brand-dark/20 transition-all font-bold tracking-widest text-xs">
                                        SHOP ENTIRE SETS
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </RevealOnScroll>
            </div>
        </section>
    );
};

export default ProductsPreview;
