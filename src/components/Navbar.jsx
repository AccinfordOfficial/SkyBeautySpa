import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import logo from '../assets/skybeautyspa_logo.png';

const Navbar = ({ onCartClick }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const cart = useStore((state) => state.cart);
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Sanctuary', path: '/' },
        { name: 'Ceremonies', path: '/services' },
        { name: 'Boutique', path: '/shop' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Heritage', path: '/about' },
        { name: 'Connect', path: '/contact' },
    ];

    return (
        <nav
            className={`fixed left-0 right-0 z-60 transition-[padding,background-color,border,transform] duration-500 will-change-[transform,background-color] ${scrolled 
                ? 'top-0 py-4 bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-2xl' 
                : (isHome 
                    ? 'top-0 lg:top-[52px] py-8 bg-white/80 backdrop-blur-md' 
                    : 'top-0 lg:top-[52px] py-6 bg-white/90 backdrop-blur-md border-b border-gray-100')
            }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo Section */}
                <Link to="/" className="relative group">
                    <motion.div 
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center"
                    >
                        <img 
                            src={logo} 
                            alt="SkyBeautySpa Logo" 
                            className={`h-15 md:h-12 w-auto transition-all duration-500 ${scrolled ? 'brightness-110' : 'brightness-125'}`}
                        />
                    </motion.div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center space-x-10">
                    <div className="flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="relative py-2 group"
                            >
                                <span className={`text-[11px] font-bold tracking-[0.3em] uppercase transition-all duration-500 ${
                                    location.pathname === link.path 
                                    ? 'text-brand-gold' 
                                    : 'text-brand-dark/80 group-hover:text-brand-dark'
                                }`}>
                                    {link.name}
                                </span>
                                <motion.div 
                                    className={`absolute -bottom-1 left-0 h-px bg-brand-gold transition-all duration-300 ${
                                        location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                                    }`}
                                />
                                {location.pathname === link.path && (
                                    <motion.div 
                                        layoutId="nav-dot"
                                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand-gold rounded-full shadow-[0_0_8px_rgba(212,175,55,0.8)]"
                                    />
                                )}
                            </Link>
                        ))}
                    </div>
                    
                    <div className="flex items-center space-x-6 pl-6 border-l border-white/10">
                        {/* Cart Button */}
                        <button 
                            onClick={onCartClick}
                            className="relative group p-2 text-brand-dark/80 hover:text-brand-gold transition-all duration-300"
                            aria-label="View Cart"
                        >
                            <ShoppingBag size={22} strokeWidth={1.5} />
                            <AnimatePresence>
                                {cartCount > 0 && (
                                    <motion.span 
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        exit={{ scale: 0 }}
                                        className="absolute -top-1 -right-1 bg-brand-gold text-brand-dark text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-lg group-hover:glow-gold"
                                    >
                                        {cartCount}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>

                        <Link
                            to="/book"
                            className="relative group overflow-hidden bg-brand-gold text-brand-dark px-8 py-3 rounded-xl text-[10px] font-bold tracking-[0.2em] shadow-xl hover:shadow-brand-gold/20 transition-all duration-500"
                        >
                            <span className="relative z-10 flex items-center">
                                BOOK NOW <Sparkles size={14} className="ml-2 animate-pulse" />
                            </span>
                            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                        </Link>
                    </div>
                </div>

                {/* Mobile Interface Toggle */}
                <div className="flex items-center space-x-4 lg:hidden">
                    <button 
                        onClick={onCartClick}
                        className="relative p-2 text-brand-dark"
                        aria-label="View Cart"
                    >
                        <ShoppingBag size={24} strokeWidth={1.5} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-dark text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </button>
                    <button
                        className="text-brand-dark p-2 glass rounded-lg"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Close Menu" : "Open Menu"}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-70 bg-brand-dark/95 backdrop-blur-lg lg:hidden flex flex-col justify-center items-center"
                    >
                        <button 
                            className="absolute top-8 right-8 text-white p-2 glass rounded-full"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close Menu"
                        >
                            <X size={32} />
                        </button>

                        <div className="flex flex-col space-y-8 text-center px-10 w-full max-w-sm">
                            {navLinks.map((link, idx) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <Link
                                        to={link.path}
                                        className={`text-2xl font-serif tracking-widest ${
                                            location.pathname === link.path ? 'text-brand-gold italic' : 'text-white/60'
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6 }}
                                className="pt-8"
                            >
                                <Link
                                    to="/book"
                                    className="block bg-brand-gold text-brand-dark py-5 rounded-2xl text-sm font-bold tracking-[0.3em] shadow-2xl"
                                >
                                    RESERVE NOW
                                </Link>
                            </motion.div>
                        </div>

                        <div className="absolute bottom-12 text-center">
                            <img src="/assets/skybeautyspa.png" alt="SkyBeautySpa" className="h-10 mx-auto opacity-40" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
