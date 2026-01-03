import { MapPin, Phone, Mail, Clock, Sparkles, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import RevealOnScroll from '../components/RevealOnScroll';
import PageHero from '../components/PageHero';
import GlassCard from '../components/GlassCard';
import FloatingElements from '../components/FloatingElements';

const Contact = () => {
    return (
        <div className="bg-white flex flex-col min-h-screen relative overflow-hidden">
            <FloatingElements />
            
            <PageHero 
                title="Sanctuary Link"
                subtitle="We invite you to reach out. Visit our sanctuary for an unforgettable journey of peace, beauty, and celestial restoration."
                image="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80"
            />

            <div className="container mx-auto px-6 py-32 relative z-10">
                <RevealOnScroll variant="fade-up">
                    <GlassCard intensity="low" className="p-0 border-none rounded-5xl overflow-hidden shadow-2xl bg-white/50 backdrop-blur-xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2">
                            {/* Contact Info */}
                            <div className="p-12 md:p-20 space-y-16 relative overflow-hidden">
                                {/* Decorative Aura */}
                                <div className="absolute top-0 left-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-[100px] -ml-32 -mt-32"></div>
                                
                                <div className="relative z-10">
                                    <div className="flex items-center mb-12">
                                        <Sparkles className="text-brand-gold mr-4 w-8 h-8 glow-gold" />
                                        <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">Visit Our Sanctuary</h3>
                                    </div>
                                    
                                    <div className="space-y-12">
                                        <motion.div 
                                            whileHover={{ x: 10 }}
                                            className="flex items-start group"
                                        >
                                            <div className="w-16 h-16 bg-brand-gold/5 rounded-3xl flex items-center justify-center mr-8 group-hover:bg-brand-gold group-hover:text-white transition-all duration-500 shadow-xl border border-brand-gold/10 group-hover:scale-110">
                                                <MapPin className="text-brand-gold group-hover:text-white transition-colors w-8 h-8" />
                                            </div>
                                            <div>
                                                <h4 className="font-serif font-bold text-brand-dark text-2xl mb-2 italic">Holy Ground</h4>
                                                <p className="text-brand-lavender-light/60 leading-relaxed font-light text-lg">
                                                    Shiva Ganga Colony, Road No. 1<br />
                                                    Near Yellamathalli Temple<br />
                                                    LB Nagar, Telangana 500074
                                                </p>
                                            </div>
                                        </motion.div>
                                        
                                        <motion.div 
                                            whileHover={{ x: 10 }}
                                            className="flex items-start group"
                                        >
                                            <div className="w-16 h-16 bg-brand-gold/5 rounded-3xl flex items-center justify-center mr-8 group-hover:bg-brand-gold group-hover:text-white transition-all duration-500 shadow-xl border border-brand-gold/10 group-hover:scale-110">
                                                <Phone className="text-brand-gold group-hover:text-white transition-colors w-8 h-8" />
                                            </div>
                                            <div>
                                                <h4 className="font-serif font-bold text-brand-dark text-2xl mb-2 italic">Echoes of Peace</h4>
                                                <p className="text-brand-lavender-light/60 font-light text-lg">+91 91543 32560</p>
                                            </div>
                                        </motion.div>
                                        
                                        <motion.div 
                                            whileHover={{ x: 10 }}
                                            className="flex items-start group"
                                        >
                                            <div className="w-16 h-16 bg-brand-gold/5 rounded-3xl flex items-center justify-center mr-8 group-hover:bg-brand-gold group-hover:text-white transition-all duration-500 shadow-xl border border-brand-gold/10 group-hover:scale-110">
                                                <Mail className="text-brand-gold group-hover:text-white transition-colors w-8 h-8" />
                                            </div>
                                            <div>
                                                <h4 className="font-serif font-bold text-brand-dark text-2xl mb-2 italic">Divine Script</h4>
                                                <p className="text-brand-lavender-light/60 font-light text-lg">concierge@skybeautyspa.com</p>
                                            </div>
                                        </motion.div>
                                        
                                        <motion.div 
                                            whileHover={{ x: 10 }}
                                            className="flex items-start group"
                                        >
                                            <div className="w-16 h-16 bg-brand-gold/5 rounded-3xl flex items-center justify-center mr-8 group-hover:bg-brand-gold group-hover:text-white transition-all duration-500 shadow-xl border border-brand-gold/10 group-hover:scale-110">
                                                <Clock className="text-brand-gold group-hover:text-white transition-colors w-8 h-8" />
                                            </div>
                                            <div>
                                                <h4 className="font-serif font-bold text-brand-dark text-2xl mb-2 italic">Eternal Hours</h4>
                                                <p className="text-brand-lavender-light/60 font-light text-lg">Everyday: 10:00 AM — 9:00 PM</p>
                                            </div>
                                        </motion.div>
                                    </div>
                                </div>
                                
                                <div className="pt-12 relative z-10">
                                    <Button to="/book" variant="primary" className="w-full py-6 text-sm shadow-2xl hover:glow-gold flex items-center justify-center space-x-3 group">
                                        <span>RESERVE AN EXPERIENCE</span>
                                        <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </Button>
                                </div>
                            </div>

                            {/* Map Container */}
                            <div className="h-[600px] lg:h-auto w-full relative">
                                <div className="absolute inset-0 bg-brand-nude-light animate-pulse"></div>
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.8285!2d78.54!3d17.34!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9f!2sLB%20Nagar%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1625567891234!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    title="SkyBeautySpa Sanctuary Location"
                                    className="w-full h-full object-cover relative z-10 grayscale hover:grayscale-0 transition-all duration-1000"
                                ></iframe>
                                {/* Map Glass Overlay */}
                                <div className="absolute inset-x-8 bottom-8 z-20">
                                    <GlassCard intensity="medium" className="p-6 border-white/20 shadow-2xl backdrop-blur-md">
                                        <p className="text-white text-xs font-bold tracking-[0.3em] uppercase mb-1">Sanctuary Entrance</p>
                                        <p className="text-brand-gold-light text-[10px] font-medium tracking-widest italic">LB Nagar, Telangana 500074</p>
                                    </GlassCard>
                                </div>
                            </div>
                        </div>
                    </GlassCard>
                </RevealOnScroll>
            </div>
            
            {/* Ambient Glow */}
            <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-[150px] -mr-96 pointer-events-none"></div>
        </div>
    );
};

export default Contact;
