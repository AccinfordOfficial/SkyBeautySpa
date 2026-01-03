import Button from '../Button';
import { motion } from 'framer-motion';
import { Calendar, Sparkles, ChevronRight } from 'lucide-react';
import FloatingElements from '../FloatingElements';

const BookCTA = () => {
    return (
        <section className="py-24 md:py-36 relative overflow-hidden bg-brand-dark">
            <FloatingElements />
            
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2000&auto=format&fit=crop"
                    alt="Sanctuary Atmosphere"
                    loading="lazy"
                    className="w-full h-full object-cover grayscale opacity-20"
                />
                <div className="absolute inset-0 bg-linear-to-b from-brand-dark via-transparent to-brand-dark"></div>
            </div>

            <div className="relative z-10 container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="max-w-4xl mx-auto"
                >
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center justify-center space-x-3 mb-8"
                    >
                        <Calendar className="text-brand-gold" size={16} />
                        <span className="text-brand-gold text-[11px] font-bold tracking-[0.4em] uppercase">Private Reservations</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-7xl font-serif font-bold text-white mb-10 leading-[1.1]">
                        Begin Your Journey to <br />
                        <span className="gradient-text-gold italic">Pure Serenity</span>
                    </h2>
                    
                    <p className="text-brand-lavender-light/40 text-lg md:text-xl font-light max-w-2xl mx-auto mb-16 leading-relaxed">
                        Step away from the world and into a realm of absolute peace. Our artisans are waiting to curate your perfect wellness ritual.
                    </p>
                    
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Button to="/book" variant="primary" className="text-lg px-12 py-6 shadow-2xl shadow-brand-gold/20 group">
                            RESERVE YOUR SANCTUARY
                            <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                        </Button>
                    </motion.div>

                    {/* Aesthetic Micro-Interaction */}
                    <div className="mt-16 flex items-center justify-center space-x-4">
                        <div className="flex -space-x-3">
                            {[1,2,3].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-dark overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Client" />
                                </div>
                            ))}
                        </div>
                        <p className="text-[10px] uppercase tracking-widest font-bold text-brand-gold/60">
                            Joined by 500+ Seekers of Peace this month
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default BookCTA;
