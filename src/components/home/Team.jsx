import { motion } from 'framer-motion';
import GlassCard from '../GlassCard';
import FloatingElements from '../FloatingElements';
import { Sparkles, Award, Star } from 'lucide-react';

const teamMembers = [
    {
        name: "Sarah Jenkins",
        role: "Senior Massage Artisan",
        description: "Master of heritage deep-tissue and aromatherapeutic touch ceremonies.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    },
    {
        name: "David Chen",
        role: "Skin Therapy Specialist",
        description: "Expert in clinical-grade organic facials and rare botanical skin rituals.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    },
    {
        name: "Elena Rodriguez",
        role: "Wellness Curator",
        description: "Specializing in holistic lifestyle harmony and spiritual rejuvenation.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    }
];

const Team = () => {
    return (
        <section className="py-24 md:py-32 relative overflow-hidden bg-white">
            <FloatingElements />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="flex items-center justify-center space-x-3 mb-4"
                    >
                        <Award className="text-brand-gold" size={12} />
                        <span className="text-brand-gold text-[11px] font-bold tracking-[0.4em] uppercase">The Master Artisans</span>
                        <Award className="text-brand-gold" size={12} />
                    </motion.div>
                    
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mt-2 mb-6">
                        Healing <span className="gradient-text-gold italic">Hands</span>
                    </h2>
                    
                    <p className="mt-4 text-brand-lavender-light/60 font-light text-lg max-w-2xl mx-auto leading-relaxed">
                        Meet the dedicated specialists committed to curating your journey toward absolute serenity and radiance.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.2, ease: "easeOut" }}
                            className="group"
                        >
                            <GlassCard intensity="low" className="p-0 border-none rounded-[3.5rem] overflow-hidden group-hover:shadow-brand-gold/20">
                                <div className="relative h-[450px] overflow-hidden">
                                    <div className="absolute inset-0 bg-linear-to-b from-transparent via-brand-dark/20 to-brand-dark/80 z-10 opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>
                                    <motion.img
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 1.5 }}
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                        decoding="async"
                                    />

                                    {/* Hover Reveal Details */}
                                    <div className="absolute inset-x-8 bottom-8 z-20 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                                        <div className="mb-4 flex items-center space-x-1">
                                            {[...Array(5)].map((_, i) => <Star key={i} size={10} className="text-brand-gold fill-brand-gold" />)}
                                        </div>
                                        <h3 className="text-2xl font-serif font-bold text-white mb-2">{member.name}</h3>
                                        <p className="text-brand-gold text-[10px] uppercase font-bold tracking-widest mb-4">{member.role}</p>
                                        <p className="text-white/60 text-xs font-light leading-relaxed h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                                            {member.description}
                                        </p>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
