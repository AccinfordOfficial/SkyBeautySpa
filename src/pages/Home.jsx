import Hero from '../components/home/Hero';
import Welcome from '../components/home/Welcome';
import Brands from '../components/home/Brands';
import Statistics from '../components/home/Statistics';
import ServicesPreview from '../components/home/ServicesPreview';
import ProductsPreview from '../components/home/ProductsPreview';
import Team from '../components/home/Team';
import Testimonials from '../components/home/Testimonials';
import OffersTeaser from '../components/home/OffersTeaser';
import Features from '../components/home/Features';
import GalleryPreview from '../components/home/GalleryPreview';
import FAQ from '../components/home/FAQ';
import BookCTA from '../components/home/BookCTA';
import GiftCard from '../components/home/GiftCard';

import RevealOnScroll from '../components/RevealOnScroll';

const Home = () => {
    return (
        <div className="w-full">
            <Hero />
            <RevealOnScroll delay={0.2}>
                <Welcome />
            </RevealOnScroll>
            <Brands />
            <RevealOnScroll delay={0.2}>
                <Features />
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
                <ServicesPreview />
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
                <ProductsPreview />
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
                <Statistics />
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
                <Team />
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
                <GiftCard />
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
                <OffersTeaser />
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
                <GalleryPreview />
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
                <Testimonials />
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
                <FAQ />
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
                <BookCTA />
            </RevealOnScroll>
        </div>
    );
};

export default Home;
