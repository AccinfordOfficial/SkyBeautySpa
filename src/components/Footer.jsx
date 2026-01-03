import { Facebook, Instagram, Phone, MapPin, Mail, MessageCircle, Sparkles, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/skybeautyspa_logo.png';

const Footer = () => {
    return (
        <footer className="bg-brand-dark text-brand-nude-light pt-24 pb-12 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-brand-gold/50 to-transparent"></div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl"></div>
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-pink/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    {/* Brand Column */}
                    <div className="space-y-8">
                        <div>
                            <img src={logo} alt="SkyBeautySpa" className="h-12 mb-6 brightness-125" />
                            <p className="text-brand-nude/70 font-light leading-relaxed text-sm">
                                A sanctuary where time stands still. Experience the harmony of traditional rituals and modern luxury in the heart of serenity.
                            </p>
                        </div>
                        
                        <div className="flex space-x-5">
                            {[
                                { icon: Instagram, href: "#" },
                                { icon: Facebook, href: "#" },
                                { icon: MessageCircle, href: "https://wa.me/9502598762" }
                            ].map((social, idx) => (
                                <motion.a 
                                    key={idx}
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    href={social.href} 
                                    aria-label={`Visit our ${social.icon === Instagram ? 'Instagram' : social.icon === Facebook ? 'Facebook' : 'WhatsApp'}`}
                                    className="w-12 h-12 rounded-2xl glass-strong border-white/5 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-dark transition-all duration-500 shadow-xl"
                                >
                                    <social.icon size={20} strokeWidth={1.5} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Exploration */}
                    <div>
                        <h4 className="text-sm font-bold tracking-[0.3em] uppercase mb-8 text-brand-gold flex items-center">
                            <Sparkles size={14} className="mr-3" />
                            Navigation
                        </h4>
                        <ul className="space-y-4 text-sm font-light">
                            {['Sanctuary', 'Ceremonies', 'Boutique', 'Gallery', 'Heritage'].map((item, idx) => (
                                <li key={idx}>
                                    <Link 
                                        to={item === 'Sanctuary' ? '/' : `/${item.toLowerCase()}`} 
                                        className="text-brand-nude/70 hover:text-brand-gold transition-colors flex items-center group"
                                    >
                                        <div className="w-0 h-px bg-brand-gold group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-3"></div>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Popular Ceremonies */}
                    <div>
                        <h4 className="text-sm font-bold tracking-[0.3em] uppercase mb-8 text-brand-gold">Our Rituals</h4>
                        <ul className="space-y-4 text-sm font-light text-brand-nude/70">
                            <li className="hover:text-brand-nude transition-colors cursor-default">Silk Hair Spa & Styling</li>
                            <li className="hover:text-brand-nude transition-colors cursor-default">Organic Gold Facials</li>
                            <li className="hover:text-brand-nude transition-colors cursor-default">Bridal Artistry</li>
                            <li className="hover:text-brand-nude transition-colors cursor-default">Aromatherapy Sessions</li>
                            <li className="hover:text-brand-nude transition-colors cursor-default">Premium Wellness Spa</li>
                        </ul>
                    </div>

                    {/* Contact & Newsletter */}
                    <div className="space-y-10">
                        <div>
                            <h4 className="text-sm font-bold tracking-[0.3em] uppercase mb-8 text-brand-gold">Newsletter</h4>
                            <form className="relative group" onSubmit={(e) => { e.preventDefault(); }}>
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs text-white focus:outline-none focus:border-brand-gold/50 transition-all backdrop-blur-sm"
                                    required
                                />
                                <button type="submit" className="absolute right-2 top-2 bottom-2 bg-brand-gold text-brand-dark px-4 rounded-xl hover:bg-brand-gold-light transition-all flex items-center justify-center">
                                    <Send size={16} />
                                </button>
                            </form>
                            <p className="text-[10px] text-brand-nude/50 mt-4 italic tracking-wider">Join our circle for exclusive member rituals.</p>
                        </div>

                        <div className="space-y-5">
                            <div className="flex items-start group">
                                <MapPin className="mr-4 text-brand-gold/60 shrink-0 mt-0.5 group-hover:text-brand-gold transition-colors" size={18} />
                                <span className="text-xs text-brand-nude/80 font-light leading-relaxed">
                                    
Shiva Ganga Colony
road No.1 
Near Landmark: Yellamathalli Temple
LB Nagar, Telangana
500074
                                </span>
                            </div>
                            <div className="flex items-center group">
                                <Phone className="mr-4 text-brand-gold/60 shrink-0 group-hover:text-brand-gold transition-colors" size={18} />
                                <span className="text-xs text-brand-nude/80 font-light">+91 95025 98762</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-[10px] uppercase tracking-[0.2em] font-bold text-brand-nude/50">
                    <p>&copy; {new Date().getFullYear()} SkyBeautySpa. Crafted for Elegance.</p>
                    <div className="flex space-x-8">
                        <Link to="#" className="hover:text-brand-gold transition-colors">Privacy Rituals</Link>
                        <Link to="#" className="hover:text-brand-gold transition-colors">Terms of Peace</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
