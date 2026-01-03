import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Loader2, Shield, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { useStore } from '../store/useStore';
import { toast } from 'react-hot-toast';

const AdminLogin = () => {
    const navigate = useNavigate();
    const { setUser } = useStore();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: formData.email,
                password: formData.password,
            });

            if (error) throw error;

            // Fetch profile to verify role
            const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', data.user.id)
                .single();

            if (profileError) {
                const isRootAdmin = data.user.email === 'admin@skyfamilyspa.com' || data.user.email === 'becozr@gmail.com';
                if (!isRootAdmin) {
                    await supabase.auth.signOut();
                    toast.error('System Error: Could not verify account permissions.');
                    setLoading(false);
                    return;
                }
            }

            const isAdmin = (profile?.role === 'admin') || 
                           (data.user.email === 'admin@skyfamilyspa.com') || 
                           (data.user.email === 'becozr@gmail.com');

            if (!isAdmin) {
                await supabase.auth.signOut();
                toast.error('Access Denied. You do not have administrator privileges.');
                setLoading(false);
                return;
            }

            setUser(data.user);
            toast.success('Welcome back, Admin!');
            navigate('/admin');

        } catch (error) {
            console.error('Login error:', error);
            toast.error(error.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen py-24 flex items-center justify-center px-4 overflow-hidden">
            {/* Professional Sanctuary Background */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=2048&auto=format&fit=crop" 
                    alt="Admin Sanctuary" 
                    className="w-full h-full object-cover grayscale opacity-60"
                    fetchpriority="high"
                    decoding="async"
                />
                <div className="absolute inset-0 bg-brand-dark/80 backdrop-blur-xs"></div>
                <div className="absolute inset-0 bg-linear-to-b from-brand-dark/40 via-transparent to-brand-dark/60"></div>
            </div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="glass-strong border-white/10 rounded-5xl p-8 md:p-12 shadow-2xl overflow-hidden relative group">
                    {/* Shimmer Effect */}
                    <div className="absolute inset-0 bg-linear-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

                    <div className="relative z-10">
                        <div className="text-center mb-10">
                            <motion.div 
                                initial={{ y: -20 }}
                                animate={{ y: 0 }}
                                className="w-16 h-16 bg-brand-gold text-brand-dark rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-brand-gold/20"
                            >
                                <Shield size={32} />
                            </motion.div>
                            <h2 className="text-4xl font-serif font-bold text-white tracking-tight">Admin Portal</h2>
                            <p className="text-brand-gold/60 mt-2 text-[10px] font-bold uppercase tracking-[0.4em]">Secure Sanctuary Access</p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="space-y-2">
                                <label className="block text-[10px] font-bold text-brand-lavender-light/40 uppercase tracking-widest ml-1">Command Email</label>
                                <div className="relative group/input">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-brand-gold transition-colors" size={18} />
                                    <input 
                                        type="email" 
                                        name="email"
                                        required
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-white/5 bg-white/5 text-white placeholder:text-white/10 focus:bg-white/10 focus:border-brand-gold outline-none transition-all backdrop-blur-md" 
                                        placeholder="admin@skyfamilyspa.com" 
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-[10px] font-bold text-brand-lavender-light/40 uppercase tracking-widest ml-1">Access Key</label>
                                <div className="relative group/input">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-brand-gold transition-colors" size={18} />
                                    <input 
                                        type="password" 
                                        name="password"
                                        required
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-white/5 bg-white/5 text-white placeholder:text-white/10 focus:bg-white/10 focus:border-brand-gold outline-none transition-all backdrop-blur-md" 
                                        placeholder="••••••••" 
                                    />
                                </div>
                            </div>

                            <Button 
                                type="submit"
                                variant="primary"
                                className="w-full py-5 text-sm font-black tracking-[0.3em] shadow-2xl shadow-brand-gold/20 rounded-2xl mt-8" 
                                disabled={loading}
                            >
                                {loading ? <Loader2 className="animate-spin mr-2" /> : null}
                                {loading ? 'AUTHENTICATING...' : 'ACCESS DASHBOARD'}
                            </Button>
                        </form>

                        <div className="mt-8 pt-8 border-t border-white/5 text-center">
                            <p className="text-brand-lavender-light/20 text-[10px] font-bold tracking-widest uppercase">
                                Restricted Zone • <Link to="/" className="text-brand-gold hover:text-white transition-colors">Return to Sanctuary</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
