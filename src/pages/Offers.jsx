import { Gift, Zap } from 'lucide-react';
import Button from '../components/Button';

const Offers = () => {
    return (
        <div className="pt-24 pb-20 bg-brand-pink/10">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-4">Exclusive Offers</h1>
                    <p className="text-gray-500">Pamper yourself for less with our special packages.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Welcome Offer */}
                    <div className="bg-white rounded-3xl p-8 shadow-xl relative overflow-hidden border-2 border-transparent hover:border-brand-gold transition-colors">
                        <div className="absolute top-0 right-0 bg-brand-gold text-white text-xs font-bold px-4 py-2 rounded-bl-xl">NEW</div>
                        <h3 className="text-2xl font-serif font-bold text-brand-dark mb-2">Welcome Glow</h3>
                        <p className="text-gray-500 mb-6">Flat 20% OFF on your first booking of any Facial or Hair Spa.</p>
                        <ul className="space-y-3 mb-8 text-gray-600 text-sm">
                            <li className="flex items-center"><Zap size={16} className="text-brand-gold mr-2" /> Valid for new customers</li>
                            <li className="flex items-center"><Zap size={16} className="text-brand-gold mr-2" /> Cannot be clubbed with other offers</li>
                        </ul>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-brand-gold mb-4">20% OFF</div>
                            <Button to="/book" variant="primary" className="w-full justify-center">CLAIM OFFER</Button>
                        </div>
                    </div>

                    {/* Monthly Package */}
                    <div className="bg-brand-dark text-white rounded-3xl p-8 shadow-xl relative overflow-hidden transform md:-translate-y-4 border-2 border-brand-gold">
                        <div className="absolute top-0 right-0 bg-white text-brand-dark text-xs font-bold px-4 py-2 rounded-bl-xl">POPULAR</div>
                        <h3 className="text-2xl font-serif font-bold mb-2">Monthly Bliss</h3>
                        <p className="text-gray-300 mb-6">Complete relaxation package for the month.</p>
                        <ul className="space-y-3 mb-8 text-gray-300 text-sm">
                            <li className="flex items-center"><Gift size={16} className="text-brand-gold mr-2" /> 2 Full Body Massages</li>
                            <li className="flex items-center"><Gift size={16} className="text-brand-gold mr-2" /> 1 Premium Facial</li>
                            <li className="flex items-center"><Gift size={16} className="text-brand-gold mr-2" /> 1 Hair Spa</li>
                        </ul>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-brand-gold mb-1">₹4,999</div>
                            <div className="text-sm text-gray-400 line-through mb-4">₹7,500</div>
                            <Button to="/book" variant="primary" className="w-full justify-center">GET PACKAGE</Button>
                        </div>
                    </div>

                    {/* Bridal Combo */}
                    <div className="bg-white rounded-3xl p-8 shadow-xl relative overflow-hidden border-2 border-transparent hover:border-brand-gold transition-colors">
                        <h3 className="text-2xl font-serif font-bold text-brand-dark mb-2">Bridal Radiance</h3>
                        <p className="text-gray-500 mb-6">The ultimate pre-wedding shine package.</p>
                        <ul className="space-y-3 mb-8 text-gray-600 text-sm">
                            <li className="flex items-center"><Zap size={16} className="text-brand-gold mr-2" /> Gold Facial + Body Polish</li>
                            <li className="flex items-center"><Zap size={16} className="text-brand-gold mr-2" /> Manicure + Pedicure</li>
                            <li className="flex items-center"><Zap size={16} className="text-brand-gold mr-2" /> Trial Makeup Session</li>
                        </ul>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-brand-gold mb-1">₹8,999</div>
                            <div className="text-sm text-gray-400 line-through mb-4">₹12,000</div>
                            <Button to="/book" variant="primary" className="w-full justify-center">BOOK NOW</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Offers;
