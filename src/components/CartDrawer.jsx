import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import Button from './Button';

const CartDrawer = ({ isOpen, onClose }) => {
    const { cart, removeFromCart, updateQuantity, clearCart } = useStore();
    const cartRef = useRef();

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (cartRef.current && !cartRef.current.contains(event.target)) {
                onClose();
            }
        };
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, onClose]);

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-60"
                    />

                    {/* Drawer */}
                    <motion.div
                        ref={cartRef}
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl z-70 flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-brand-dark text-white">
                            <div className="flex items-center space-x-3">
                                <ShoppingBag className="text-brand-gold" />
                                <h2 className="text-xl font-serif font-bold">Your Bag ({cart.length})</h2>
                            </div>
                            <button 
                                onClick={onClose}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="grow overflow-y-auto p-6 space-y-6">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                                        <ShoppingBag size={40} />
                                    </div>
                                    <p className="text-gray-500 font-light">Your cart is empty.</p>
                                    <button 
                                        onClick={onClose}
                                        className="text-brand-gold font-bold text-sm tracking-widest hover:underline"
                                    >
                                        START SHOPPING
                                    </button>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div key={item.id} className="flex gap-4 group">
                                        <div className="w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden shrink-0">
                                            <img src={item.image || item.image_url} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="grow">
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className="font-serif font-bold text-brand-dark line-clamp-1">{item.name}</h3>
                                                <button 
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-gray-300 hover:text-red-500 transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <p className="text-xs text-gray-400 mb-3">{item.category}</p>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center border border-gray-100 rounded-lg p-1">
                                                    <button 
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="p-1 hover:bg-gray-50 rounded"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                                    <button 
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="p-1 hover:bg-gray-50 rounded"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <span className="font-bold text-brand-gold">₹{item.price * item.quantity}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-6 border-t border-gray-100 bg-gray-50/50 space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-500">Subtotal</span>
                                    <span className="text-2xl font-serif font-bold text-brand-dark">₹{total}</span>
                                </div>
                                <p className="text-[10px] text-gray-400 text-center">Taxes and delivery calculated at checkout.</p>
                                <Button 
                                    to="/checkout" 
                                    className="w-full py-4 rounded-xl flex items-center justify-center space-x-2"
                                    onClick={onClose}
                                >
                                    <span>PROCEED TO CHECKOUT</span>
                                    <ArrowRight size={20} />
                                </Button>
                                <button 
                                    onClick={clearCart}
                                    className="w-full text-xs text-gray-400 hover:text-brand-dark transition-colors"
                                >
                                    Clear Cart
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
