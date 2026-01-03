import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowLeft, CreditCard, Truck, CheckCircle2, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { toast } from 'react-hot-toast';
import Button from '../components/Button';
import RevealOnScroll from '../components/RevealOnScroll';
import { supabase } from '../lib/supabaseClient';

const Checkout = () => {
    const { cart, clearCart, user } = useStore();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [isOrdered, setIsOrdered] = useState(false);
    
    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        zipCode: '',
        phone: '',
        appointmentDate: '',
        appointmentTime: ''
    });

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = subtotal > 2000 ? 0 : 150;
    const total = subtotal + deliveryFee;

    if (cart.length === 0 && !isOrdered) {
        return (
            <div className="pt-40 pb-20 text-center">
                <ShoppingBag size={64} className="mx-auto text-gray-200 mb-6" />
                <h2 className="text-3xl font-serif font-bold text-brand-dark mb-4">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Add some products to your cart before checking out.</p>
                <Link to="/shop">
                    <Button variant="primary">RETURN TO SHOP</Button>
                </Link>
            </div>
        );
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setLoading(true);
        const loadingToast = toast.loading('Placing your order...');

        // Helper function to insert bookings
        const insertBookings = async (useGuestMode = false) => {
            const bookingPromises = cart.map(item => {
                const bookingPayload = {
                    customer_name: `${formData.firstName} ${formData.lastName}`,
                    customer_email: formData.email,
                    customer_phone: formData.phone,
                    customer_address: `${formData.address}, ${formData.city}, ${formData.zipCode}`,
                    booking_date: formData.appointmentDate,
                    booking_time: formData.appointmentTime,
                    // If retrying as guest (useGuestMode), send null. Otherwise send user.id if logged in.
                    user_id: (user && !useGuestMode) ? user.id : null,
                    service_id: (item.id && item.id.toString().length > 10 && item.id.toString().includes('-')) ? item.id : null, 
                    service_name: item.name,
                    therapist_name: 'Any', 
                    status: 'pending',
                    total_price: item.price
                };
                return supabase.from('bookings').insert(bookingPayload);
            });
            return Promise.all(bookingPromises);
        };

        try {
            // Attempt 1: Try with current user context (if logged in)
            let results = await insertBookings(false);
            
            // Check for specific Foreign Key error (PGRST116 or 23503) indicating missing profile
            const fkError = results.find(r => r.error && r.error.message.includes('foreign key constraint'));
            
            if (fkError) {
                console.warn('Foreign Key Error detected (likely missing profile). Retrying as Guest...');
                // Attempt 2: Retry as Guest (force user_id to null)
                results = await insertBookings(true);
            }

            // Final Error Check
            const finalErrors = results.filter(r => r.error);
            if (finalErrors.length > 0) {
                console.error('Booking insert detailed error:', finalErrors[0].error);
                throw new Error(finalErrors[0].error.message || 'Failed to create booking record');
            }

            // Also create an order record for tracking
            // We use the same guest/auth logic implicitly here by checking if bookings succeeded as guest
            const isGuestFallback = !!fkError;
            const { error: orderError } = await supabase
                .from('orders')
                .insert([
                    {
                        user_id: (user && !isGuestFallback) ? user.id : null,
                        total_amount: total,
                        status: 'pending',
                        delivery_address: `${formData.address}, ${formData.city}, ${formData.zipCode}`,
                    }
                ]);
            
            if (orderError) {
                console.error('Order insert detailed error:', orderError);
            }

            toast.success('Appointment booked successfully!', { id: loadingToast });
            setIsOrdered(true);
            clearCart();
            
            // Redirect after 5 seconds
            setTimeout(() => {
                navigate('/');
            }, 5000);

        } catch (err) {
            console.error('Full order error object:', err);
            toast.error(`Booking Failed: ${err.message}`, { id: loadingToast, duration: 5000 });
        } finally {
            setLoading(false);
        }
    };

    if (isOrdered) {
        return (
            <div className="pt-40 pb-20 px-4 min-h-screen bg-brand-nude">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-lg mx-auto bg-white rounded-3xl p-12 text-center shadow-xl border border-brand-gold/20"
                >
                    <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={40} />
                    </div>
                    <h1 className="text-3xl font-serif font-bold text-brand-dark mb-4">Request Received!</h1>
                    <p className="text-gray-500 mb-8">Your appointment request has been submitted. We will contact you shortly to confirm the details.</p>
                    <div className="space-y-4">
                        <p className="text-xs text-brand-gold font-bold tracking-widest uppercase">Redirecting to home in 5 seconds...</p>
                        <Link to="/" className="block">
                            <Button variant="outline" className="w-full">BACK TO HOME</Button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-24 bg-brand-nude min-h-screen">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    <Link to="/shop" className="inline-flex items-center text-gray-400 hover:text-brand-dark transition-colors mb-8 group">
                        <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                        <span>Continue Shopping</span>
                    </Link>

                    <h1 className="text-4xl font-serif font-bold text-brand-dark mb-12">Book Appointment</h1>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Form Section */}
                        <div className="lg:col-span-7">
                            <form onSubmit={handlePlaceOrder} className="space-y-8">
                                <section>
                                    <h2 className="text-xl font-serif font-bold text-brand-dark mb-6 flex items-center">
                                        <Truck className="mr-2 text-brand-gold" size={20} />
                                        Personal Details
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="md:col-span-2">
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Appointment Date</label>
                                            <div className="flex gap-4">
                                                <input
                                                    type="date"
                                                    name="appointmentDate"
                                                    required
                                                    onChange={handleChange}
                                                    className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-white focus:border-brand-gold outline-none transition-all shadow-sm"
                                                />
                                                <input
                                                    type="time"
                                                    name="appointmentTime"
                                                    required
                                                    onChange={handleChange}
                                                    className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-white focus:border-brand-gold outline-none transition-all shadow-sm"
                                                />
                                            </div>
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                onChange={handleChange}
                                                className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-white focus:border-brand-gold outline-none transition-all shadow-sm"
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Phone Number</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                onChange={handleChange}
                                                className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-white focus:border-brand-gold outline-none transition-all shadow-sm"
                                                placeholder="+91 98765 43210"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">First Name</label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                required
                                                onChange={handleChange}
                                                className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-white focus:border-brand-gold outline-none transition-all shadow-sm"
                                                placeholder="John"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Last Name</label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                required
                                                onChange={handleChange}
                                                className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-white focus:border-brand-gold outline-none transition-all shadow-sm"
                                                placeholder="Doe"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Street Address</label>
                                            <input
                                                type="text"
                                                name="address"
                                                required
                                                onChange={handleChange}
                                                className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-white focus:border-brand-gold outline-none transition-all shadow-sm"
                                                placeholder="House number and street name"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">City</label>
                                            <input
                                                type="text"
                                                name="city"
                                                required
                                                onChange={handleChange}
                                                className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-white focus:border-brand-gold outline-none transition-all shadow-sm"
                                                placeholder="City"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Zip Code</label>
                                            <input
                                                type="text"
                                                name="zipCode"
                                                required
                                                onChange={handleChange}
                                                className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-white focus:border-brand-gold outline-none transition-all shadow-sm"
                                                placeholder="000000"
                                            />
                                        </div>
                                    </div>
                                </section>

                                <Button 
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-5 rounded-2xl text-lg flex items-center justify-center space-x-3 shadow-xl hover:shadow-2xl transition-all"
                                >
                                    {loading ? <Loader2 size={24} className="animate-spin" /> : (
                                        <>
                                            <span>BOOK APPOINTMENT</span>
                                            <CheckCircle2 size={20} />
                                        </>
                                    )}
                                </Button>
                            </form>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-5">
                            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 sticky top-32">
                                <h3 className="text-xl font-serif font-bold text-brand-dark mb-8">Order Summary</h3>
                                <div className="space-y-4 mb-8 max-h-96 overflow-y-auto pr-2">
                                    {cart.map((item) => (
                                        <div key={item.id} className="flex items-center space-x-4">
                                            <div className="w-16 h-16 rounded-xl bg-gray-50 overflow-hidden shrink-0 border border-gray-100">
                                                <img src={item.image || item.image_url} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="grow">
                                                <h4 className="text-sm font-bold text-brand-dark line-clamp-1">{item.name}</h4>
                                                <p className="text-xs text-gray-400">{item.quantity} x ₹{item.price}</p>
                                            </div>
                                            <span className="font-bold text-brand-dark">₹{item.price * item.quantity}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-4 pt-6 border-t border-gray-100">
                                    <div className="flex justify-between text-gray-500">
                                        <span>Subtotal</span>
                                        <span>₹{subtotal}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-500">
                                        <span>Delivery Fee</span>
                                        <span>{deliveryFee === 0 ? <span className="text-green-500 font-bold uppercase text-[10px]">Free</span> : `₹${deliveryFee}`}</span>
                                    </div>
                                    <div className="flex justify-between pt-4 border-t border-gray-100">
                                        <span className="text-xl font-serif font-bold text-brand-dark">Total</span>
                                        <span className="text-2xl font-serif font-bold text-brand-gold">₹{total}</span>
                                    </div>
                                </div>
                                
                                {deliveryFee > 0 && (
                                    <p className="text-xs text-gray-500 mt-2 text-center">
                                        Add <span className="font-bold text-brand-gold">₹{2000 - subtotal}</span> more for <span className="font-bold">FREE DELIVERY</span>
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
