import { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Save, Loader2 } from 'lucide-react';
import Button from '../components/Button';
import UserDashboardLayout from '../components/UserDashboardLayout';
import { useStore } from '../store/useStore';
import { supabase } from '../lib/supabaseClient';
import toast from 'react-hot-toast';

const AccountSettings = () => {
    const { user, setUser } = useStore();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        phone: '',
        address: ''
    });

    useEffect(() => {
        if (user) {
            setFormData({
                full_name: user.user_metadata?.full_name || '',
                email: user.email || '',
                phone: user.user_metadata?.phone || '',
                address: user.user_metadata?.address || ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        const loadingToast = toast.loading('Updating profile...');

        try {
            // Update auth metadata
            const { data: authData, error: authError } = await supabase.auth.updateUser({
                data: {
                    full_name: formData.full_name,
                    phone: formData.phone,
                    address: formData.address
                }
            });

            if (authError) throw authError;

            // Update profiles table
            const { error: profileError } = await supabase
                .from('profiles')
                .update({
                    full_name: formData.full_name,
                    phone: formData.phone,
                    // address field might differ in profiles table, adjust if needed
                })
                .eq('id', user.id);

            if (profileError) {
                console.error('Profile update error:', profileError);
                // Continue if only auth update worked, but warn
            }

            // Update local store
            setUser(authData.user);
            toast.success('Profile updated successfully!', { id: loadingToast });

        } catch (err) {
            console.error('Update error:', err);
            toast.error('Failed to update profile.', { id: loadingToast });
        } finally {
            setLoading(false);
        }
    };

    return (
        <UserDashboardLayout>
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                <div className="flex items-center space-x-4 mb-8">
                    <div className="w-16 h-16 bg-brand-gold/10 rounded-2xl flex items-center justify-center text-brand-gold">
                        <User size={32} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-serif font-bold text-brand-dark">Account Settings</h2>
                        <p className="text-gray-400 text-sm">Update your personal information</p>
                    </div>
                </div>

                <form onSubmit={handleUpdateProfile} className="space-y-6 max-w-xl">
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                type="text" 
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 focus:border-brand-gold outline-none transition-all bg-gray-50 focus:bg-white" 
                                placeholder="Your Name" 
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Email (Read Only)</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                type="email" 
                                name="email"
                                value={formData.email}
                                disabled
                                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 bg-gray-100 text-gray-500 cursor-not-allowed" 
                                placeholder="you@example.com" 
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Phone Number</label>
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                type="tel" 
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 focus:border-brand-gold outline-none transition-all bg-gray-50 focus:bg-white" 
                                placeholder="+91 98765 43210" 
                            />
                        </div>
                    </div>

                    <div className="pt-4">
                        <Button 
                            type="submit" 
                            disabled={loading}
                            className="w-full py-4 rounded-xl flex items-center justify-center space-x-2"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                            <span>SAVE CHANGES</span>
                        </Button>
                    </div>
                </form>
            </div>
        </UserDashboardLayout>
    );
};

export default AccountSettings;
