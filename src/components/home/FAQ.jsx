import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import FloatingElements from '../FloatingElements';
import GlassCard from '../GlassCard';

const faqs = [
    {
        question: "Is prior reservation essential for ceremonies?",
        answer: "To ensure your preferred artisan and ritual room are available, we recommend reserving your sanctuary experience at least 48 hours in advance. However, last-minute seekers are always welcome subject to availability."
    },
    {
        question: "What attire is appropriate for my sanctuary visit?",
        answer: "We recommend arriving in comfortable clothing. Upon entry, you will be provided with our signature silk robes and cushioned slippers to begin your transition into serenity."
    },
    {
        question: "What is your philosophy on ritual cancellations?",
        answer: "We honor your time and that of our artisans. Should you need to reschedule your journey, we kindly request a 24-hour notice of peace. Cancellations within this window may incur a heritage fee."
    },
    {
        question: "Do you offer communal rituals for companions?",
        answer: "Most certainly. We feature a private Grand Suite designed for dual ceremonies, allowing you and a companion to embark on a simultaneous journey of restoration and healing."
    }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <section className="py-24 md:py-32 relative overflow-hidden bg-brand-dark">
            <FloatingElements />
            
            <div className="container mx-auto px-6 relative z-10 max-w-4xl">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="flex items-center justify-center space-x-3 mb-4"
                    >
                        <MessageSquare className="text-brand-gold/40" size={14} />
                        <span className="text-brand-gold text-[11px] font-bold tracking-[0.4em] uppercase">Seeker's Knowledge</span>
                        <MessageSquare className="text-brand-gold/40" size={14} />
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Frequently Asked <span className="gradient-text-gold italic">Questions</span></h2>
                </div>

                <div className="space-y-6">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                        >
                            <GlassCard 
                                intensity={activeIndex === index ? "medium" : "low"} 
                                hover={true} 
                                className={`p-0 overflow-hidden transition-all duration-500 border-white/5 ${activeIndex === index ? 'bg-white/10 ring-1 ring-brand-gold/20' : 'bg-white/5'}`}
                            >
                                <button
                                    onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                    className="w-full flex justify-between items-center p-8 text-left focus:outline-none group"
                                >
                                    <span className={`font-serif text-xl md:text-2xl transition-colors duration-500 ${activeIndex === index ? 'text-brand-gold' : 'text-white'}`}>
                                        {faq.question}
                                    </span>
                                    <div className={`p-2 rounded-full border transition-all duration-500 ${activeIndex === index ? 'bg-brand-gold border-brand-gold text-brand-dark rotate-180' : 'bg-white/5 border-white/10 text-brand-gold'}`}>
                                        <ChevronDown size={18} />
                                    </div>
                                </button>
                                <AnimatePresence>
                                    {activeIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.5, ease: "easeInOut" }}
                                        >
                                            <div className="px-8 pb-8 text-brand-lavender-light/40 font-light text-lg leading-relaxed relative">
                                                <div className="absolute top-0 left-8 right-8 h-px bg-white/5"></div>
                                                <div className="pt-6">
                                                    {faq.answer}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
