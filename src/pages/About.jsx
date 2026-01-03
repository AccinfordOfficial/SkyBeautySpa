import { ShieldCheck, Heart, Users, Leaf, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import RevealOnScroll from '../components/RevealOnScroll';
import PageHero from '../components/PageHero';
import GlassCard from '../components/GlassCard';
import FloatingElements from '../components/FloatingElements';

const About = () => {
    return (
        <div className="bg-white flex flex-col min-h-screen relative overflow-hidden">
            <FloatingElements />
            
            <PageHero 
                title="Our Heritage"
                subtitle="Discover the essence of serenity and the journey behind SkyBeautySpa. We are dedicated to your wellness and natural radiance through time-honored artistry."
                image="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80"
            />

            {/* Story Section */}
            <section className="py-32 bg-white relative">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-20 lg:gap-32">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2 }}
                            className="w-full lg:w-1/2 relative"
                        >
                            <GlassCard intensity="low" className="p-4 border-none rotate-2 lg:rotate-3 shadow-2xl relative group">
                                <motion.img
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 2 }}
                                    src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80"
                                    alt="SkyBeautySpa Sanctuary"
                                    className="rounded-3xl shadow-2xl w-full h-[650px] object-cover relative z-10"
                                />
                                {/* Shimmer overlay on hover */}
                                <div className="absolute inset-0 bg-linear-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-20 pointer-events-none"></div>
                            </GlassCard>
                            
                            {/* Decorative Orbs */}
                            <div className="absolute -top-12 -left-12 w-48 h-48 bg-brand-gold/10 rounded-full blur-3xl"></div>
                            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-brand-pink/10 rounded-full blur-3xl"></div>
                        </motion.div>
                        
                        <div className="w-full lg:w-1/2">
                            <RevealOnScroll variant="fade-up">
                                <div className="flex items-center space-x-3 mb-6">
                                    <Sparkles className="text-brand-gold/40" size={14} />
                                    <span className="text-brand-gold uppercase tracking-[0.5em] font-bold text-[10px]">The Heart of Wellness</span>
                                </div>
                                <h2 className="text-5xl md:text-7xl font-serif font-bold text-brand-dark mb-10 leading-tight">
                                    A Sanctuary of <br />
                                    <span className="gradient-text-gold italic">Beauty & Peace</span>
                                </h2>
                                <p className="text-brand-lavender-light/60 leading-relaxed mb-8 text-xl font-light italic">
                                    Founded with a passion for holistic wellness, SkyBeautySpa was born from a desire to create a space where seekers could escape the chaos of the mundane and reconnect with their celestial radiance.
                                </p>
                                <p className="text-brand-lavender-light/40 leading-relaxed mb-12 text-lg font-light">
                                    Our sanctuary utilizes only the most exquisite botanical extracts and state-of-the-art rituals to ensure that every visit leaves you feeling deeply restored, enlightened, and glowing from within.
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-16">
                                    <div className="flex items-start group">
                                        <div className="bg-brand-gold/5 p-4 rounded-2xl mr-5 group-hover:bg-brand-gold/10 transition-all duration-500">
                                            <ShieldCheck className="text-brand-gold w-8 h-8 shrink-0" />
                                        </div>
                                        <div>
                                            <h4 className="font-serif font-bold text-brand-dark text-xl mb-1">Purity Assured</h4>
                                            <p className="text-sm text-brand-lavender-light/40 font-light">Sterilized rituals & serene environment.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start group">
                                        <div className="bg-brand-gold/5 p-4 rounded-2xl mr-5 group-hover:bg-brand-gold/10 transition-all duration-500">
                                            <Users className="text-brand-gold w-8 h-8 shrink-0" />
                                        </div>
                                        <div>
                                            <h4 className="font-serif font-bold text-brand-dark text-xl mb-1">Master Artisans</h4>
                                            <p className="text-sm text-brand-lavender-light/40 font-light">Certified & intuitive therapists.</p>
                                        </div>
                                    </div>
                                </div>

                                <Button to="/book" variant="primary" className="px-16 py-5 text-sm shadow-2xl hover:glow-gold">BEGIN YOUR JOURNEY</Button>
                            </RevealOnScroll>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-32 relative bg-brand-dark overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-10 pointer-events-none"></div>
                <FloatingElements />
                
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <RevealOnScroll variant="fade-up">
                            <div className="flex items-center justify-center space-x-3 mb-6">
                                <div className="h-px w-8 bg-brand-gold/30"></div>
                                <span className="text-brand-gold uppercase tracking-[0.5em] font-bold text-[10px]">Excellence in Care</span>
                                <div className="h-px w-8 bg-brand-gold/30"></div>
                            </div>
                            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">Why Seek Our Sanctuary?</h2>
                        </RevealOnScroll>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <RevealOnScroll delay={0.1} variant="fade-up">
                            <GlassCard intensity="medium" hover={true} className="p-12 border-white/5 text-center h-full group">
                                <div className="w-20 h-20 bg-white/5 rounded-4xl flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:bg-brand-gold/10 transition-all duration-700 border border-white/10 group-hover:scale-110 group-hover:rotate-6">
                                    <Heart className="w-10 h-10 text-brand-gold" />
                                </div>
                                <h3 className="font-serif font-bold text-3xl mb-6 text-white group-hover:gradient-text-gold transition-all duration-500">Seeker-Centric</h3>
                                <p className="text-white/80 leading-relaxed font-light text-lg italic">We listen to your soul's needs and customize every ritual to suit your unique essence, ensuring a truly celestial experience.</p>
                            </GlassCard>
                        </RevealOnScroll>
                        
                        <RevealOnScroll delay={0.2} variant="fade-up">
                            <GlassCard intensity="medium" hover={true} className="p-12 border-white/5 text-center h-full group">
                                <div className="w-20 h-20 bg-white/5 rounded-4xl flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:bg-brand-gold/10 transition-all duration-700 border border-white/10 group-hover:scale-110 group-hover:-rotate-6">
                                    <Leaf className="w-10 h-10 text-brand-gold" />
                                </div>
                                <h3 className="font-serif font-bold text-3xl mb-6 text-white group-hover:gradient-text-gold transition-all duration-500">Pure Botanicals</h3>
                                <p className="text-white/80 leading-relaxed font-light text-lg italic">We curated only the finest organic international essences that are both sacred for your skin and environmentally enlightened.</p>
                            </GlassCard>
                        </RevealOnScroll>
                        
                        <RevealOnScroll delay={0.3} variant="fade-up">
                            <GlassCard intensity="medium" hover={true} className="p-12 border-white/5 text-center h-full group">
                                <div className="w-20 h-20 bg-white/5 rounded-4xl flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:bg-brand-gold/10 transition-all duration-700 border border-white/10 group-hover:scale-110 group-hover:rotate-6">
                                    <Sparkles className="w-10 h-10 text-brand-gold" />
                                </div>
                                <h3 className="font-serif font-bold text-3xl mb-6 text-white group-hover:gradient-text-gold transition-all duration-500">Accessible Luxury</h3>
                                <p className="text-white/80 leading-relaxed font-light text-lg italic">Experience the pinnacle of high-end boutique spa rituals at values that offer exceptional peace without compromising on divinity.</p>
                            </GlassCard>
                        </RevealOnScroll>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
