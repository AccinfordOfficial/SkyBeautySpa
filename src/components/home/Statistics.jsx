import { useRef, useEffect } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import GlassCard from '../GlassCard';
import FloatingElements from '../FloatingElements';

const StatItem = ({ value, label, suffix = "+", delay = 0 }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    
    const count = useMotionValue(0);
    const rounded = useSpring(count, { stiffness: 50, damping: 20 });

    useEffect(() => {
        if (inView) {
            const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
            count.set(numericValue);
        }
    }, [inView, value, count]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay }}
            className="relative"
        >
            <GlassCard hover={true} intensity="strong" className="py-10 text-center border-white/5 bg-white/5">
                <div className="text-5xl md:text-6xl font-serif font-black text-brand-gold mb-3 flex items-center justify-center">
                    <motion.span>{rounded}</motion.span>
                    <span>{value.includes('k') ? 'k' : ''}{suffix}</span>
                </div>
                <div className="text-brand-lavender-light/40 text-[11px] font-bold tracking-[0.3em] uppercase">
                    {label}
                </div>
                
                {/* Subtle bottom line */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-brand-gold/30 rounded-full"></div>
            </GlassCard>
        </motion.div>
    );
};

const Statistics = () => {
    return (
        <section className="py-24 md:py-32 bg-brand-dark relative overflow-hidden">
            <FloatingElements />
            
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    <StatItem value="15" label="Years Experience" delay={0} />
                    <StatItem value="8k" label="Happy Clients" delay={0.1} />
                    <StatItem value="32" label="Expert Artisans" delay={0.2} />
                    <StatItem value="12" label="Global Awards" delay={0.3} />
                </div>
            </div>
        </section>
    );
};

export default Statistics;
