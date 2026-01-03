import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Star } from 'lucide-react';
import Button from './Button';
import { useStore } from '../store/useStore';
import { toast } from 'react-hot-toast';
import GlassCard from './GlassCard';

const ProductCard = ({ product }) => {
    const addToCart = useStore((state) => state.addToCart);

    const handleAddToCart = () => {
        addToCart(product);
        toast.success(`${product.name} added to cart!`);
    };

    return (
        <GlassCard
            intensity="low"
            className="p-3 border-none group flex flex-col h-full rounded-[3rem] overflow-hidden"
            hoverScale={1.02}
        >
            <div className="h-80 overflow-hidden relative rounded-[2.5rem] bg-brand-nude-light">
                <img
                    src={product.image || product.image_url}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] ease-out"
                />
                
                {/* Actions overlay */}
                <div className="absolute inset-0 bg-brand-dark/20 opacity-0 group-hover:opacity-100 transition-all duration-700 backdrop-blur-[1px] flex items-center justify-center space-x-4">
                    <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-5 bg-white text-brand-dark rounded-full shadow-2xl hover:bg-brand-gold hover:text-white transition-all duration-500 border border-white/20 glow-gold"
                    >
                        <Eye size={24} />
                    </motion.button>
                    <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleAddToCart}
                        className="p-5 bg-white text-brand-dark rounded-full shadow-2xl hover:bg-brand-gold hover:text-white transition-all duration-500 border border-white/20 glow-gold"
                    >
                        <ShoppingBag size={24} />
                    </motion.button>
                </div>
                
                {product.is_new && (
                    <div className="absolute top-6 left-6 glass-strong text-white text-[10px] font-bold px-6 py-2 rounded-full uppercase tracking-[0.3em] border border-white/20 backdrop-blur-md glow-gold">
                        New Ritual
                    </div>
                )}
            </div>
            
            <div className="p-8 flex flex-col grow">
                <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                        <Star 
                            key={i} 
                            size={12} 
                            className={i < (product.rating || 5) ? "fill-brand-gold text-brand-gold glow-gold" : "text-brand-lavender-light/20"} 
                        />
                    ))}
                    <span className="text-[10px] text-brand-lavender-light/40 ml-4 font-bold uppercase tracking-[0.4em] italic">Soul Essence</span>
                </div>
                
                <h3 className="font-serif font-bold text-2xl text-brand-dark mb-4 leading-tight group-hover:text-brand-gold transition-colors duration-500 line-clamp-1">{product.name}</h3>
                <p className="text-brand-lavender-light/60 text-sm mb-8 grow line-clamp-2 font-light italic leading-relaxed">{product.description || product.desc}</p>
                
                <div className="flex items-center justify-between mt-auto pt-8 border-t border-brand-gold/10">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-brand-lavender-light/40 font-bold uppercase tracking-[0.4em] mb-1">Exchange</span>
                        <span className="gradient-text-gold font-bold text-2xl font-serif">₹{product.price}</span>
                    </div>
                    <Button 
                        onClick={handleAddToCart}
                        variant="primary" 
                        className="px-8 py-3 rounded-2xl text-[10px] font-bold tracking-[0.2em] shadow-xl hover:glow-gold"
                    >
                        ACQUIRE
                    </Button>
                </div>
            </div>
        </GlassCard>
    );
};

export default ProductCard;
