import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import { Calendar, Clock, User, Phone, Sparkles, Loader2, MessageCircle, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { toast } from 'react-hot-toast';
import RevealOnScroll from '../components/RevealOnScroll';
import PageHero from '../components/PageHero';
import GlassCard from '../components/GlassCard';
import FloatingElements from '../components/FloatingElements';

const Book = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(false);
    const [fetchingServices, setFetchingServices] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: '',
        date: '',
        time: ''
    });

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const { data, error } = await supabase
                    .from('services')
                    .select('*');
                
                if (error) throw error;
                if (data && data.length > 0) {
                    setServices(data);
                } else {
                    setServices([
                        { name: '24K Gold Facial' },
                        { name: 'Timeless Elixir' },
                        { name: 'Aromatherapy Journey' },
                        { name: 'Velvet Silk Ritual' },
                        { name: 'Radiant Body Polish' }
                    ]);
                }
            } catch (err) {
                console.error('Error fetching services:', err);
                setServices([
                    { name: '24K Gold Facial' },
                    { name: 'Timeless Elixir' },
                    { name: 'Aromatherapy Journey' },
                    { name: 'Velvet Silk Ritual' },
                    { name: 'Radiant Body Polish' }
                ]);
            } finally {
                setFetchingServices(false);
            }
        };

        fetchServices();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, phone, service, date, time } = formData;

        if (!name || !phone || !service || !date || !time) {
            toast.error('Please complete all fields to proceed.');
            return;
        }

        setLoading(true);
        const loadingToast = toast.loading('Reserving your serenity...');

        try {
            // Log booking to DB
            await supabase.from('bookings').insert([{
                therapist_name: 'Unassigned',
                booking_date: date,
                booking_time: time,
                status: 'pending'
            }]);

            toast.success('Preferences saved! Redirecting to our concierge...', { id: loadingToast });

            // WhatsApp Redirection
            const message = `*Elegance awaits!*%0A%0AHello *SkyBeautySpa*,%0A%0AI would like to reserve a personalized experience.%0A%0A---%0A*Guest Name:* ${name}%0A*Contact:* ${phone}%0A*Service:* ${service}%0A*Preferred Date:* ${date}%0A*Preferred Time:* ${time}%0A---%0A%0APlease confirm availability for my session.`;

            const whatsappUrl = `https://wa.me/919999999999?text=${message}`;
            
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
                setLoading(false);
            }, 1200);

        } catch (err) {
            console.error('Booking error:', err);
            toast.error('Preferred booking is currently offline, but our WhatsApp is open.', { id: loadingToast });
            setLoading(false);
        }
    };

    return (
        <div className="bg-white flex flex-col min-h-screen relative overflow-hidden">
            <FloatingElements />
            
            <PageHero 
                title="Sacred Reservation"
                subtitle="Your journey to tranquility begins with a single step. Select your preferred date and treatment to reserve your moment of celestial bliss."
                image="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80"
            />

            <div className="container mx-auto px-6 py-32 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <RevealOnScroll variant="fade-up">
                        <GlassCard intensity="low" className="p-0 border-none rounded-5xl overflow-hidden shadow-2xl bg-white/50 backdrop-blur-xl flex flex-col lg:flex-row">
                            {/* Decorative Side */}
                            <div className="w-full lg:w-5/12 relative min-h-[500px] lg:min-h-full overflow-hidden">
                                <motion.img
                                    initial={{ scale: 1.2 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 1.5 }}
                                    src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80"
                                    alt="Spa Ritual"
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-[1px] flex items-center justify-center p-12 text-center text-white">
                                    <GlassCard intensity="medium" className="p-12 border-white/10 shadow-2xl bg-black/30">
                                        <Sparkles className="w-20 h-20 mx-auto mb-8 text-brand-gold glow-gold" />
                                        <h3 className="font-serif text-4xl font-bold mb-6 italic">Priority Access</h3>
                                        <p className="text-brand-lavender-light/60 font-light leading-relaxed text-lg">Avoid waiting times and receive a complimentary welcome ritual when you book your celestial session in advance.</p>
                                    </GlassCard>
                                </div>
                            </div>

                            {/* Booking Form Side */}
                            <div className="w-full lg:w-7/12 p-12 md:p-20 relative overflow-hidden bg-white/40">
                                {/* Decorative Aura */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                                
                                <div className="relative z-10 mb-16">
                                    <div className="flex items-center space-x-3 mb-6">
                                        <div className="h-px w-8 bg-brand-gold/30"></div>
                                        <span className="text-brand-gold uppercase tracking-[0.5em] font-bold text-[10px]">Reservation Ritual</span>
                                    </div>
                                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-brand-dark mb-4 leading-tight">The Sky Ceremony</h2>
                                    <p className="text-brand-lavender-light/40 font-light italic leading-relaxed">Please share your preferences so our concierge can architect your perfect sanctuary experience.</p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-dark/40 ml-4">Guest Name</label>
                                            <div className="relative group">
                                                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-gold/40 w-5 h-5 group-focus-within:text-brand-gold transition-colors" />
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    className="w-full pl-14 pr-6 py-5 rounded-3xl border-none bg-white shadow-xl focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all placeholder:text-brand-lavender-light/20 text-brand-dark font-light"
                                                    placeholder="E.g. Sophia Loren"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-dark/40 ml-4">Contact Whisper</label>
                                            <div className="relative group">
                                                <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-gold/40 w-5 h-5 group-focus-within:text-brand-gold transition-colors" />
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    className="w-full pl-14 pr-6 py-5 rounded-3xl border-none bg-white shadow-xl focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all placeholder:text-brand-lavender-light/20 text-brand-dark font-light"
                                                    placeholder="10-digit mobile"
                                                    pattern="[0-9]{10}"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-dark/40 ml-4">Desired Ceremony</label>
                                        <div className="relative group">
                                            <Sparkles className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-gold/40 w-5 h-5 group-focus-within:text-brand-gold transition-colors" />
                                            <select
                                                name="service"
                                                value={formData.service}
                                                onChange={handleChange}
                                                className="w-full pl-14 pr-6 py-5 rounded-3xl border-none bg-white shadow-xl focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all text-brand-dark font-light cursor-pointer appearance-none"
                                                required
                                                disabled={fetchingServices}
                                            >
                                                <option value="" className="text-brand-lavender-light/20">{fetchingServices ? 'Synchronizing potentials...' : 'Discover your ritual'}</option>
                                                {services.map((s, idx) => (
                                                    <option key={idx} value={s.name}>{s.name}</option>
                                                ))}
                                                <option value="Personalized Consultation">Personalized Consultation</option>
                                            </select>
                                            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-brand-gold/40">
                                                <ArrowRight size={18} className="rotate-90" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-dark/40 ml-4">Preferred Date</label>
                                            <div className="relative group">
                                                <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-gold/40 w-5 h-5 group-focus-within:text-brand-gold transition-colors" />
                                                <input
                                                    type="date"
                                                    name="date"
                                                    value={formData.date}
                                                    onChange={handleChange}
                                                    className="w-full pl-14 pr-6 py-5 rounded-3xl border-none bg-white shadow-xl focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all text-brand-dark font-light"
                                                    required
                                                    min={new Date().toISOString().split('T')[0]}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-dark/40 ml-4">Elegant Moment</label>
                                            <div className="relative group">
                                                <Clock className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-gold/40 w-5 h-5 group-focus-within:text-brand-gold transition-colors" />
                                                <input
                                                    type="time"
                                                    name="time"
                                                    value={formData.time}
                                                    onChange={handleChange}
                                                    className="w-full pl-14 pr-6 py-5 rounded-3xl border-none bg-white shadow-xl focus:ring-2 focus:ring-brand-gold/20 outline-none transition-all text-brand-dark font-light"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-6">
                                        <Button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full py-6 text-sm rounded-3xl shadow-2xl hover:glow-gold flex items-center justify-center space-x-4 group"
                                        >
                                            <AnimatePresence mode="wait">
                                                {loading ? (
                                                    <motion.div 
                                                        key="loading"
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -10 }}
                                                        className="flex items-center space-x-3"
                                                    >
                                                        <Loader2 className="w-5 h-5 animate-spin" />
                                                        <span>PREPARING TRANQUILITY...</span>
                                                    </motion.div>
                                                ) : (
                                                    <motion.div 
                                                        key="idle"
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -10 }}
                                                        className="flex items-center space-x-4"
                                                    >
                                                        <span>CONFIRM SACRED RESERVATION</span>
                                                        <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </Button>

                                        <p className="text-[10px] text-center text-brand-lavender-light/30 uppercase tracking-[0.4em] mt-10">
                                            * Concierge confirmation will be whispered via WhatsApp
                                        </p>
                                    </div>
                                </form>
                            </div>
                        </GlassCard>
                    </RevealOnScroll>
                </div>
            </div>
        </div>
    );
};

export default Book;
