import { Phone, Mail, Facebook, Instagram, User, LogOut, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { supabase } from '../lib/supabaseClient';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const Topbar = () => {
    const { user, setUser } = useStore();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        setUser(null);
        toast.success('Signed out successfully');
    };

    return (
        <div className="relative z-70 w-full bg-black text-white/90 py-3 px-6 hidden lg:block border-b border-white/5 backdrop-blur-md">
            <div className="container mx-auto flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-bold">
                <div className="flex items-center space-x-8">
                    <a href="tel:+919502598762" className="flex items-center hover:text-brand-gold transition-all duration-300 group">
                        <Phone size={12} className="mr-3 text-brand-gold group-hover:scale-110 transition-transform" />
                        <span>+91 95025 98762</span>
                    </a>
                    <div className="h-3 w-px bg-white/10"></div>
                    <a href="mailto:info@skybeautyspa.co.in" className="flex items-center hover:text-brand-gold transition-all duration-300 group">
                        <Mail size={12} className="mr-3 text-brand-gold group-hover:scale-110 transition-transform" />
                        <span>info@skybeautyspa.co.in</span>
                    </a>
                </div>

                <div className="flex items-center space-x-8">
                    <div className="flex items-center space-x-4 text-brand-lavender-light/60">
                        <Clock size={12} className="mr-2" />
                        <span>Open Daily: 10am - 9pm</span>
                    </div>
                    
                    <div className="h-3 w-px bg-white/10"></div>

                    <div className="flex items-center space-x-6">
                        {user ? (
                            <div className="flex items-center space-x-6">
                                <Link to="/dashboard" className="flex items-center hover:text-brand-gold transition-all duration-300 group">
                                    <User size={12} className="mr-3 text-brand-gold" />
                                    <span className="italic">Hi, {user.user_metadata?.full_name?.split(' ')[0] || 'Guest'}</span>
                                </Link>
                                <button onClick={handleLogout} className="text-white/40 hover:text-red-400 transition-colors">
                                    <LogOut size={12} />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-6">
                                <Link to="/login" className="hover:text-brand-gold transition-all duration-300 flex items-center">
                                    <Sparkles size={10} className="mr-2 opacity-0 group-hover:opacity-100" />
                                    SIGN IN
                                </Link>
                                <Link to="/register" className="text-brand-gold hover:text-brand-gold-light transition-all duration-300 font-black">MEMBERSHIP</Link>
                            </div>
                        )}
                    </div>
                    
                    <div className="h-3 w-px bg-white/10"></div>
                    
                    <div className="flex space-x-4 items-center">
                        <motion.a whileHover={{ y: -2 }} href="#" className="text-white/40 hover:text-brand-gold transition-colors">
                            <Facebook size={14} />
                        </motion.a>
                        <motion.a whileHover={{ y: -2 }} href="#" className="text-white/40 hover:text-brand-gold transition-colors">
                            <Instagram size={14} />
                        </motion.a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Topbar;
