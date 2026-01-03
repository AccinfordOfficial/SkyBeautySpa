import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Loader2, User, Key, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { useStore } from '../store/useStore';
import { toast } from 'react-hot-toast';

const AdminRegister = () => {
    const navigate = useNavigate();
    const { setUser } = useStore();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        password: '',
        adminCode: '' // Secret code to verify admin status
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        
        if (formData.adminCode !== 'SKYSPA2025') {
            toast.error('Invalid Admin Authorization Code');
            return;
        }

        setLoading(true);
        
        try {
            const { data, error } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    emailRedirectTo: window.location.origin + '/admin',
                    data: {
                        full_name: formData.full_name,
                        role: 'admin'
                    },
                },
            });

            if (error) throw error;

            if (data.user) {
                const { error: rpcError } = await supabase.rpc('promote_me_to_admin', { 
                    secret_code: formData.adminCode 
                });
                
                if (rpcError) throw new Error('Failed to elevate permissions: ' + rpcError.message);

                if (data.user.confirmed_at) {
                    setUser(data.user);
                    toast.success('Admin Account Created successfully!');
                    setTimeout(() => navigate('/admin'), 1000);
                } else {
                    toast.success('Admin account created! Please check your email.', { duration: 6000 });
                    setTimeout(() => navigate('/admin/login'), 2000);
                }
            }
        } catch (error) {
            console.error('Registration failed:', error);
            toast.error(error.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen py-10 flex items-center justify-center px-4 overflow-hidden">
            {/* Professional Sanctuary Background */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2048&auto=format&fit=crop" 
                    alt="Admin Initialization" 
                    className="w-full h-full object-cover grayscale opacity-40"
                    fetchpriority="high"
                    decoding="async"
                />
                <div className="absolute inset-0 bg-brand-dark/90 backdrop-blur-[6px]"></div>
                <div className="absolute inset-0 bg-linear-to-b from-brand-dark/40 via-transparent to-brand-dark/60"></div>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="glass-strong border-white/10 rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-hidden relative group">
                    <div className="absolute inset-0 bg-linear-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

                    <div className="relative z-10">
                        <div className="text-center mb-8">
                            <motion.div 
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                className="w-16 h-16 bg-brand-dark text-brand-gold rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl border border-brand-gold/20"
                            >
                                <Shield size={32} />
                            </motion.div>
                            <h2 className="text-3xl font-serif font-bold text-white tracking-tight">Admin Enrollment</h2>
                            <p className="text-brand-gold/60 mt-1 text-[10px] uppercase font-bold tracking-[0.3em]">Initialize Management Credentials</p>
                        </div>

                        <form onSubmit={handleRegister} className="space-y-4">
                            <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-brand-lavender-light/40 uppercase tracking-widest ml-1">Full Name</label>
                                <div className="relative group/input">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-brand-gold" size={16} />
                                    <input 
                                        type="text" 
                                        name="full_name"
                                        required
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3.5 rounded-2xl border border-white/5 bg-white/5 text-white placeholder:text-white/10 focus:bg-white/10 focus:border-brand-gold outline-none transition-all text-sm" 
                                        placeholder="Authorized Name" 
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-brand-lavender-light/40 uppercase tracking-widest ml-1">Official Email</label>
                                <div className="relative group/input">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-brand-gold" size={16} />
                                    <input 
                                        type="email" 
                                        name="email"
                                        required
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3.5 rounded-2xl border border-white/5 bg-white/5 text-white placeholder:text-white/10 focus:bg-white/10 focus:border-brand-gold outline-none transition-all text-sm" 
                                        placeholder="admin@skyfamilyspa.com" 
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-brand-lavender-light/40 uppercase tracking-widest ml-1">Secret Password</label>
                                <div className="relative group/input">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-brand-gold" size={16} />
                                    <input 
                                        type="password" 
                                        name="password"
                                        required
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3.5 rounded-2xl border border-white/5 bg-white/5 text-white placeholder:text-white/10 focus:bg-white/10 focus:border-brand-gold outline-none transition-all text-sm" 
                                        placeholder="••••••••" 
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-brand-gold uppercase tracking-widest ml-1">Authorization Code</label>
                                <div className="relative group/input">
                                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold" size={16} />
                                    <input 
                                        type="text" 
                                        name="adminCode"
                                        required
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3.5 rounded-2xl border-2 border-brand-gold/20 bg-brand-gold/5 text-white placeholder:text-brand-gold/20 focus:bg-white/5 focus:border-brand-gold outline-none transition-all text-sm" 
                                        placeholder="Verification Key" 
                                    />
                                </div>
                            </div>

                            <Button 
                                type="submit"
                                variant="primary"
                                className="w-full py-4 text-[10px] font-black tracking-[0.4em] shadow-xl shadow-brand-gold/20 rounded-2xl mt-4" 
                                disabled={loading}
                            >
                                {loading ? <Loader2 className="animate-spin mr-2" /> : 'INITIALIZE ADMIN'}
                            </Button>
                        </form>

                        <div className="mt-6 pt-6 border-t border-white/5 text-center">
                            <p className="text-brand-lavender-light/20 text-[10px] font-bold tracking-widest uppercase">
                                Already Authorized? <Link to="/admin/login" className="text-brand-gold hover:text-white transition-colors">Sign In</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default AdminRegister;
