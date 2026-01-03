import { Package, Search } from 'lucide-react';

const MyPurchases = () => {
    return (
        <div className="pt-32 pb-24 bg-brand-nude min-h-screen">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-4xl font-serif font-bold text-brand-dark mb-6">My Purchases</h1>
                <p className="text-gray-500">Track your spa product orders history.</p>
                
                {/* Placeholder content */}
                <div className="mt-12 max-w-2xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
                    <Package className="w-16 h-16 text-brand-gold mx-auto mb-4 opacity-50" />
                    <h3 className="text-xl font-bold text-brand-dark mb-2">No Past Purchases</h3>
                    <p className="text-gray-400">Visit our shop to explore premium wellness products.</p>
                </div>
            </div>
        </div>
    );
};

export default MyPurchases;
