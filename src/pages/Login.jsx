import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { useStore } from '../store/useStore';
import { toast } from 'react-hot-toast';
import Button from '../components/Button';

const Login = () => {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const setUser = useStore((state) => state.setUser);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        const loadingToast = toast.loading('Signing you in...');

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;

            setUser(data.user);
            toast.success('Welcome back!', { id: loadingToast });
            navigate('/');
        } catch (err) {
            console.error('Login error:', err);
            toast.error(err.message || 'Failed to sign in', { id: loadingToast });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen py-24 flex items-center justify-center px-4 overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2048&auto=format&fit=crop" 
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
                            <h1 className="text-4xl font-serif font-bold text-brand-dark mb-2 tracking-tight">Welcome Back</h1>
                            <p className="text-stone-500 font-light tracking-wide italic">Experience luxury at your fingertips</p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-brand-dark/70 uppercase tracking-[0.2em] ml-1">Email Address</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-4 text-stone-400 group-focus-within:text-brand-gold transition-colors" size={18} />
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-dark/10 bg-white/50 text-brand-dark placeholder:text-stone-400 focus:bg-white/80 focus:border-brand-gold outline-none transition-all backdrop-blur-md"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center px-1">
                                    <label className="text-[10px] font-bold text-brand-dark/70 uppercase tracking-[0.2em]">Password</label>
                                    <button type="button" className="text-[9px] font-bold text-brand-gold/80 hover:text-brand-gold uppercase tracking-wider transition-colors">Forgot Ritual?</button>
                                </div>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-4 text-stone-400 group-focus-within:text-brand-gold transition-colors" size={18} />
                                    <input
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-brand-dark/10 bg-white/50 text-brand-dark placeholder:text-stone-400 focus:bg-white/80 focus:border-brand-gold outline-none transition-all backdrop-blur-md"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <Button 
                                type="submit" 
                                disabled={loading}
                                variant="primary"
                                className="w-full py-5 rounded-2xl shadow-xl shadow-brand-gold/20 flex items-center justify-center space-x-2 mt-8 group"
                            >
                                {loading ? <Loader2 className="animate-spin" size={24} /> : (
                                    <>
                                        <span className="tracking-[0.2em] font-bold">SIGN IN</span>
                                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </Button>
                        </form>

                        <div className="mt-10 text-center">
                            <p className="text-stone-500 text-sm">
                                New to our Sanctuary?{' '}
                                <Link to="/register" className="text-brand-gold font-bold hover:text-brand-gold-light transition-colors">Create Account</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
