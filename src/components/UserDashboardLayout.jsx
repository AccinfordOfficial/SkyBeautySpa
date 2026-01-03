import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Package, User, Star, ChevronRight, LogOut, Loader2, Building, Hash, Phone, Droplet } from 'lucide-react';
import logo from '../assets/skybeautyspa_logo.png';
import { useStore } from '../store/useStore';
import { supabase } from '../lib/supabaseClient';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const UserDashboardLayout = ({ children, title = "User Dashboard" }) => {
    const { user, setUser } = useStore();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simple auth check, assuming ProtectedRoute handles the main redirect
        if (user) {
            setLoading(false);
        } else {
             // Fallback if accessed directly without auth state for some reason
             // ProtectedRoute usually covers this
             setLoading(false);
        }
    }, [user]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        setUser(null);
        navigate('/');
    };

    if (loading) {
        return (
            <div className="pt-32 pb-24 min-h-screen bg-brand-nude flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-brand-gold animate-spin" />
            </div>
        );
    }

    const isActive = (path) => location.pathname === path;

    return (
        <div className="pt-32 pb-24 bg-brand-nude min-h-screen">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <div>
                            <span className="text-brand-gold font-bold tracking-[0.3em] text-xs uppercase mb-2 block underline decoration-brand-gold/30 underline-offset-8">User Dashboard</span>
                            <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">Hello, {user?.user_metadata?.full_name || 'Guest'}</h1>
                        </div>
                        <button 
                            onClick={handleLogout}
                            className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100"
                        >
                            <LogOut size={18} />
                            <span className="font-bold text-sm">LOGOUT</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Sidebar / Profile Card - Narrower width as requested */}
                        <div className="lg:col-span-3">
                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 sticky top-32"
                            >
                                <div className="text-center mb-8 flex flex-col items-center">
                                    {/* Top Logo */}
                                    <img src={logo} alt="SkyBeautySpa" className="h-8 mb-8 opacity-80" />

                                    {/* Enlarger Profile Image */}
                                    <div className="w-32 h-32 bg-brand-gold/10 rounded-full flex items-center justify-center mb-6 text-brand-gold shadow-2xl border-4 border-white ring-4 ring-brand-gold/5 overflow-hidden">
                                        <User size={64} />
                                    </div>
                                    
                                    {/* Increased Name Size */}
                                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-brand-dark mb-1">{user?.user_metadata?.full_name || 'Artisan Name'}</h3>
                                    <p className="text-brand-gold text-[10px] uppercase font-bold tracking-[0.3em] mb-8">Premium Member</p>

                                    {/* Employee Details with Icons - Aligned Center */}
                                    <div className="w-full space-y-4 pt-6 border-t border-gray-50 flex flex-col items-center">
                                        <div className="flex flex-col items-center">
                                            <div className="flex items-center space-x-2 text-gray-400 mb-1">
                                                <Building size={14} className="text-brand-gold/60" />
                                                <span className="text-[10px] font-bold uppercase tracking-widest">Branch</span>
                                            </div>
                                            <p className="text-sm font-medium text-brand-dark">Main Sanctuary, LB Nagar</p>
                                        </div>

                                        <div className="flex flex-col items-center">
                                            <div className="flex items-center space-x-2 text-gray-400 mb-1">
                                                <Hash size={14} className="text-brand-gold/60" />
                                                <span className="text-[10px] font-bold uppercase tracking-widest">Employee ID</span>
                                            </div>
                                            <p className="text-sm font-medium text-brand-dark">SBS-2024-089</p>
                                        </div>

                                        <div className="flex flex-col items-center">
                                            <div className="flex items-center space-x-2 text-gray-400 mb-1">
                                                <Phone size={14} className="text-brand-gold/60" />
                                                <span className="text-[10px] font-bold uppercase tracking-widest">Cell</span>
                                            </div>
                                            <p className="text-sm font-medium text-brand-dark">{user?.user_metadata?.phone || '+91 91543 32560'}</p>
                                        </div>

                                        <div className="flex flex-col items-center">
                                            <div className="flex items-center space-x-2 text-gray-400 mb-1">
                                                <Droplet size={14} className="text-red-400/60" />
                                                <span className="text-[10px] font-bold uppercase tracking-widest">Blood Group</span>
                                            </div>
                                            <p className="text-sm font-medium text-brand-dark">O+ Positive</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                     <Link 
                                        to="/dashboard" 
                                        className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all border ${isActive('/dashboard') ? 'bg-brand-gold/5 text-brand-gold font-bold border-brand-gold/10' : 'hover:bg-gray-50 text-gray-500 border-transparent'}`}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <Star size={18} />
                                            <span>Overview</span>
                                        </div>
                                        <ChevronRight size={16} />
                                    </Link> 
                                    <Link 
                                        to="/account-settings" 
                                        className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all border ${isActive('/account-settings') ? 'bg-brand-gold/5 text-brand-gold font-bold border-brand-gold/10' : 'hover:bg-gray-50 text-gray-500 border-transparent'}`}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <User size={18} />
                                            <span>Account Settings</span>
                                        </div>
                                        <ChevronRight size={16} />
                                    </Link>
                                    <Link 
                                        to="/my-appointments" 
                                        className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all border ${isActive('/my-appointments') ? 'bg-brand-gold/5 text-brand-gold font-bold border-brand-gold/10' : 'hover:bg-gray-50 text-gray-500 border-transparent'}`}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <Calendar size={18} />
                                            <span>My Appointments</span>
                                        </div>
                                        <ChevronRight size={16} />
                                    </Link>
                                    <Link 
                                        to="/my-purchases" 
                                        className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all border ${isActive('/my-purchases') ? 'bg-brand-gold/5 text-brand-gold font-bold border-brand-gold/10' : 'hover:bg-gray-50 text-gray-500 border-transparent'}`}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <Package size={18} />
                                            <span>My Purchases</span>
                                        </div>
                                        <ChevronRight size={16} />
                                    </Link>
                                </div>
                            </motion.div>
                        </div>

                        {/* Main Content - Adjusted for sidebar width change */}
                        <div className="lg:col-span-9 space-y-8">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDashboardLayout;
