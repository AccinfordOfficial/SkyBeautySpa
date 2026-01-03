import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Package } from 'lucide-react';
import { useStore } from '../store/useStore';
import { supabase } from '../lib/supabaseClient';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import UserDashboardLayout from '../components/UserDashboardLayout';

const Dashboard = () => {
    const { user } = useStore();
    const [bookings, setBookings] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            try {
                // Fetch recent bookings
                const { data: bookingsData } = await supabase
                    .from('bookings')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false })
                    .limit(3);
                
                if (bookingsData) setBookings(bookingsData);

                // Fetch recent orders
                const { data: ordersData } = await supabase
                    .from('orders')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false })
                    .limit(3);

                if (ordersData) setOrders(ordersData);
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user]);

    return (
        <UserDashboardLayout>
             {/* Stats */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-brand-dark text-white p-8 rounded-4xl shadow-xl relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full translate-x-12 -translate-y-12 blur-2xl group-hover:bg-brand-gold/20 transition-all duration-500" />
                    <p className="text-brand-gold font-bold tracking-widest text-[10px] uppercase mb-1">Upcoming Stay</p>
                    <h4 className="text-2xl font-serif font-bold mb-4">
                        {bookings.length > 0 ? `${bookings.length} Bookings` : 'No Bookings Yet'}
                    </h4>
                    <Link to="/services">
                        <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 py-2.5 text-xs">BOOK A TREATMENT</Button>
                    </Link>
                </motion.div>
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-white p-8 rounded-4xl shadow-sm border border-gray-100 flex flex-col justify-center"
                >
                    <p className="text-brand-gold font-bold tracking-widest text-[10px] uppercase mb-1">Wellness Shop</p>
                    <h4 className="text-2xl font-serif font-bold text-brand-dark mb-4">Ready for Bliss?</h4>
                    <Link to="/shop">
                        <Button variant="primary" className="py-2.5 text-xs">VISIT SPA SHOP</Button>
                    </Link>
                </motion.div>
            </div>

            {/* Recent Activity Sections */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-serif font-bold text-brand-dark">Recent Bookings</h3>
                    <Link to="/my-appointments" className="text-xs font-bold text-brand-gold hover:underline tracking-widest uppercase">View All</Link>
                </div>
                
                {bookings.length === 0 ? (
                    <div className="bg-white border border-dashed border-gray-200 rounded-4xl p-12 text-center text-gray-400">
                        <Calendar size={48} className="mx-auto mb-4 opacity-20" />
                        <p className="font-light">Your appointment history will appear here.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {bookings.map(booking => (
                            <div key={booking.id} className="bg-white p-4 rounded-3xl border border-gray-100 flex justify-between items-center">
                                <div>
                                    <p className="font-bold text-brand-dark">{booking.service_name || 'Service'}</p>
                                    <p className="text-xs text-gray-500">{booking.booking_date}</p>
                                </div>
                                <span className="text-xs font-bold uppercase bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">{booking.status}</span>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <section>
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-serif font-bold text-brand-dark">Order History</h3>
                    <Link to="/my-purchases" className="text-xs font-bold text-brand-gold hover:underline tracking-widest uppercase">Shop More</Link>
                </div>
                
                {orders.length === 0 ? (
                    <div className="bg-white border border-dashed border-gray-200 rounded-4xl p-12 text-center text-gray-400">
                        <Package size={48} className="mx-auto mb-4 opacity-20" />
                        <p className="font-light">Your spa products orders will appear here.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                         {orders.map(order => (
                            <div key={order.id} className="bg-white p-4 rounded-3xl border border-gray-100 flex justify-between items-center">
                                <div>
                                    <p className="font-bold text-brand-dark">Order #{order.id.slice(0,8)}</p>
                                    <p className="text-xs text-gray-500">₹{order.total_amount}</p>
                                </div>
                                <span className="text-xs font-bold uppercase bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">{order.status}</span>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </UserDashboardLayout>
    );
};

export default Dashboard;
