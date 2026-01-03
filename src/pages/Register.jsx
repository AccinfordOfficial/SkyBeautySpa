import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Loader2, Sparkles, Phone } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { toast } from 'react-hot-toast';
import Button from '../components/Button';

const Register = () => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        
        if (formData.password !== formData.confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        setLoading(true);
        const loadingToast = toast.loading('Creating your account...');

        try {
            // 1. Sign up user
            const { data, error } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        full_name: formData.fullName,
                    }
                }
            });

            if (error) throw error;

            // 2. Create profile entry (handled by trigger in SQL script usually, but we can do it here too if needed)
            // For now we assume the auth signup is enough or trial mode

            toast.success('Account created! Please check your email for confirmation.', { id: loadingToast });
            navigate('/login');
        } catch (err) {
            console.error('Registration error:', err);
            toast.error(err.message || 'Failed to register', { id: loadingToast });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen py-24 flex items-center justify-center px-4 overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2048&auto=format&fit=crop" 
                    alt="Spa background" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-[2px]"></div>
                <div className="absolute inset-0 bg-linear-to-b from-brand-dark/20 via-transparent to-brand-dark/40"></div>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-md w-full relative z-10"
            >
                <div className="glass-strong border-white/40 rounded-[3rem] shadow-2xl overflow-hidden p-8 md:p-12 relative group">
                    {/* Interior Shimmer */}
                    <div className="absolute inset-0 bg-linear-to-tr from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                    
                    <div className="relative z-10">
                        <div className="text-center mb-10">
                            <motion.div 
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                                className="w-16 h-16 bg-brand-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-gold shadow-lg shadow-brand-gold/10"
                            >
                                <Sparkles size={32} />
                            </motion.div>
                            <h1 className="text-4xl font-serif font-bold text-brand-dark mb-2 tracking-tight">Create Account</h1>
                            <p className="text-stone-500 font-light tracking-wide italic">Join our wellness community</p>
                        </div>

                        <form onSubmit={handleRegister} className="space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold text-brand-dark/70 uppercase tracking-[0.2em] ml-1">Full Name</label>
                                <div className="relative group">
                                    <User className="absolute left-4 top-4 text-stone-400 group-focus-within:text-brand-gold transition-colors" size={18} />
                                    <input
                                        type="text"
                                        name="fullName"
                                        required
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-dark/10 bg-white/50 text-brand-dark placeholder:text-stone-400 focus:bg-white/80 focus:border-brand-gold outline-none transition-all backdrop-blur-md"
                                        placeholder="John Doe"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold text-brand-dark/70 uppercase tracking-[0.2em] ml-1">Email Address</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-4 text-stone-400 group-focus-within:text-brand-gold transition-colors" size={18} />
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-dark/10 bg-white/50 text-brand-dark placeholder:text-stone-400 focus:bg-white/80 focus:border-brand-gold outline-none transition-all backdrop-blur-md"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold text-brand-dark/70 uppercase tracking-[0.2em] ml-1">Phone Number</label>
                                <div className="relative group">
                                    <Phone className="absolute left-4 top-4 text-stone-400 group-focus-within:text-brand-gold transition-colors" size={18} />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-dark/10 bg-white/50 text-brand-dark placeholder:text-stone-400 focus:bg-white/80 focus:border-brand-gold outline-none transition-all backdrop-blur-md"
                                        placeholder="91 9999 99999"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold text-brand-dark/70 uppercase tracking-[0.2em] ml-1">Password</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-4 text-stone-400 group-focus-within:text-brand-gold transition-colors" size={18} />
                                        <input
                                            type="password"
                                            name="password"
                                            required
                                            value={formData.password}
                                            onChange={handleChange}
                                            className="w-full pl-10 pr-4 py-4 rounded-2xl border border-brand-dark/10 bg-white/50 text-brand-dark placeholder:text-stone-400 focus:bg-white/80 focus:border-brand-gold outline-none transition-all backdrop-blur-md text-xs"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold text-brand-dark/70 uppercase tracking-[0.2em] ml-1">Confirm</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-4 text-stone-400 group-focus-within:text-brand-gold transition-colors" size={18} />
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            required
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            className="w-full pl-10 pr-4 py-4 rounded-2xl border border-brand-dark/10 bg-white/50 text-brand-dark placeholder:text-stone-400 focus:bg-white/80 focus:border-brand-gold outline-none transition-all backdrop-blur-md text-xs"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                </div>
                            </div>

                            <Button 
                                type="submit" 
                                disabled={loading}
                                variant="primary"
                                className="w-full py-5 rounded-2xl shadow-xl shadow-brand-gold/20 flex items-center justify-center space-x-2 mt-4 group"
                            >
                                {loading ? <Loader2 className="animate-spin" size={24} /> : (
                                    <>
                                        <span className="tracking-[0.2em] font-bold">CREATE ACCOUNT</span>
                                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </Button>
                        </form>

                        <div className="mt-8 text-center text-xs text-stone-500">
                            Already have an account?{' '}
                            <Link to="/login" className="text-brand-gold font-bold hover:text-brand-gold-light transition-colors">Sign In</Link>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
