import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    LayoutDashboard, 
    Calendar, 
    ShoppingBag, 
    Users, 
    Settings, 
    LogOut,
    TrendingUp,
    Plus,
    Search,
    Edit,
    Trash2,
    CheckCircle2,
    Clock,
    X
} from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const AdminDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                setLoading(true);
                const { data: bData } = await supabase.from('bookings').select('*').order('created_at', { ascending: false });
                const { data: pData } = await supabase.from('products').select('*');
                const { data: oData } = await supabase.from('orders').select('*, profiles(full_name, email)').order('created_at', { ascending: false });
                
                if (bData) setBookings(bData);
                if (pData) setProducts(pData);
                if (oData) setOrders(oData);
                
                // Calculate stats
                const revenue = (oData || []).reduce((sum, order) => sum + (Number(order.total_amount) || 0), 0);
                
                setStats({
                    totalRevenue: revenue,
                    activeBookings: (bData || []).filter(b => b.status === 'pending').length,
                    totalProducts: pData?.length || 0,
                    newCustomers: (new Set((bData || []).map(b => b.customer_email).filter(Boolean))).size
                });
            } catch (error) {
                console.error('Error fetching admin data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchAdminData();
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        setUser(null);
        navigate('/');
    };

    const handleStatusUpdate = async (table, id, newStatus) => {
        // Optimistic update
        if (table === 'bookings') {
            setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
        } else if (table === 'orders') {
            setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
        }

        const { error } = await supabase
            .from(table)
            .update({ status: newStatus })
            .eq('id', id);

        if (error) {
            console.error(`Error updating ${table} status:`, error);
            // Revert on error (could implement proper revert logic)
        }
    };

    const tabs = [
        { id: 'overview', name: 'Overview', icon: LayoutDashboard },
        { id: 'bookings', name: 'Bookings', icon: Calendar },
        { id: 'orders', name: 'Orders', icon: CheckCircle2 },
        { id: 'products', name: 'Inventory', icon: ShoppingBag },
        { id: 'customers', name: 'Customers', icon: Users },
        { id: 'settings', name: 'Settings', icon: Settings },
    ];

    if (loading) {
        return <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">Loading dashboard...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <div className="w-64 bg-brand-dark text-white hidden lg:flex flex-col shrink-0">
                <div className="p-8">
                    <h2 className="text-2xl font-serif font-bold tracking-tight">
                        Sky <span className="text-brand-gold">Admin</span>
                    </h2>
                </div>
                
                <nav className="grow px-4 space-y-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center space-x-4 px-6 py-4 rounded-2xl transition-all ${
                                activeTab === tab.id 
                                ? 'bg-brand-gold text-white shadow-lg shadow-brand-gold/20' 
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                            <tab.icon size={20} />
                            <span className="font-bold text-sm">{tab.name}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-6 border-t border-white/5">
                    <button 
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-4 px-6 py-4 text-gray-400 hover:text-red-400 transition-colors"
                    >
                        <LogOut size={20} />
                        <span className="font-bold text-sm">LOGOUT</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="grow flex flex-col min-h-screen overflow-y-auto">
                <header className="bg-white border-b border-gray-100 p-6 flex justify-between items-center sticky top-0 z-30">
                    <h1 className="text-2xl font-serif font-bold text-brand-dark capitalize">{activeTab} Management</h1>
                    {/* Header Controls (Search, Add New) can stay here */}
                </header>

                <main className="p-8">
                    {activeTab === 'overview' && (
                        <div className="space-y-8">
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {[
                                    { label: 'Total Revenue', value: `₹${stats.totalRevenue}`, icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50' },
                                    { label: 'Pending Bookings', value: stats.activeBookings, icon: Calendar, color: 'text-brand-gold', bg: 'bg-brand-gold/5' },
                                    { label: 'Total Products', value: stats.totalProducts, icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-50' },
                                    { label: 'Total Customers', value: stats.newCustomers, icon: Users, color: 'text-purple-500', bg: 'bg-purple-50' },
                                ].map((stat, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
                                    >
                                        <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                                            <stat.icon size={24} />
                                        </div>
                                        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                                        <h4 className="text-2xl font-serif font-bold text-brand-dark mt-1">{stat.value}</h4>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'bookings' && (
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                            {bookings.length === 0 ? <p className="text-gray-500">No bookings found</p> : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="border-b border-gray-100 text-gray-400 text-xs uppercase tracking-widest">
                                                <th className="px-4 py-4 font-bold">Details</th>
                                                <th className="px-4 py-4 font-bold">Customer</th>
                                                <th className="px-4 py-4 font-bold">Date & Time</th>
                                                <th className="px-4 py-4 font-bold">Status</th>
                                                <th className="px-4 py-4 font-bold text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50">
                                            {bookings.map((booking) => (
                                                <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="px-4 py-4">
                                                        <p className="font-bold text-brand-dark">{booking.service_name || 'Service'}</p>
                                                        <p className="text-xs text-gray-400">ID: {booking.id.slice(0, 8)}</p>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <p className="font-bold text-gray-700">{booking.customer_name || 'Guest'}</p>
                                                        <p className="text-xs text-gray-400">{booking.customer_email}</p>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <div className="flex items-center text-sm text-gray-600">
                                                            <Calendar size={14} className="mr-2 text-brand-gold" />
                                                            {booking.booking_date}
                                                        </div>
                                                        <div className="flex items-center text-xs text-gray-400 mt-1">
                                                            <Clock size={12} className="mr-2" />
                                                            {booking.booking_time}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                                            booking.status === 'confirmed' ? 'bg-green-100 text-green-600' :
                                                            booking.status === 'cancelled' ? 'bg-red-100 text-red-600' : 
                                                            'bg-yellow-100 text-yellow-600'
                                                        }`}>
                                                            {booking.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-4 text-right space-x-2">
                                                        {booking.status === 'pending' && (
                                                            <>
                                                                <button onClick={() => handleStatusUpdate('bookings', booking.id, 'confirmed')} className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-lg hover:bg-green-100 border border-green-200">
                                                                    Approve
                                                                </button>
                                                                <button onClick={() => handleStatusUpdate('bookings', booking.id, 'cancelled')} className="px-3 py-1 bg-red-50 text-red-600 text-xs font-bold rounded-lg hover:bg-red-100 border border-red-200">
                                                                    Reject
                                                                </button>
                                                            </>
                                                        )}
                                                        {booking.status === 'confirmed' && (
                                                            <button onClick={() => handleStatusUpdate('bookings', booking.id, 'completed')} className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg hover:bg-blue-100 border border-blue-200">
                                                                Mark Completed
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'orders' && (
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                            {orders.length === 0 ? <p className="text-gray-500">No orders found</p> : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="border-b border-gray-100 text-gray-400 text-xs uppercase tracking-widest">
                                                <th className="px-4 py-4 font-bold">Order ID</th>
                                                <th className="px-4 py-4 font-bold">Details</th>
                                                <th className="px-4 py-4 font-bold">Amount</th>
                                                <th className="px-4 py-4 font-bold">Status</th>
                                                <th className="px-4 py-4 font-bold text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50">
                                            {orders.map((order) => (
                                                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="px-4 py-4">
                                                        <p className="font-bold text-brand-dark">#{order.id.slice(0, 8)}</p>
                                                        <p className="text-xs text-gray-400">{new Date(order.created_at).toLocaleDateString()}</p>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <p className="text-sm text-gray-600 truncate max-w-[200px]">{order.delivery_address || 'No address'}</p>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <span className="font-bold text-brand-gold font-serif">₹{order.total_amount}</span>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                                            order.status === 'delivered' ? 'bg-green-100 text-green-600' :
                                                            order.status === 'cancelled' ? 'bg-red-100 text-red-600' : 
                                                            'bg-yellow-100 text-yellow-600'
                                                        }`}>
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-4 text-right space-x-2">
                                                        {order.status === 'pending' && (
                                                            <>
                                                                <button onClick={() => handleStatusUpdate('orders', order.id, 'processing')} className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg hover:bg-blue-100 border border-blue-200">
                                                                    Process
                                                                </button>
                                                                <button onClick={() => handleStatusUpdate('orders', order.id, 'cancelled')} className="px-3 py-1 bg-red-50 text-red-600 text-xs font-bold rounded-lg hover:bg-red-100 border border-red-200">
                                                                    Cancel
                                                                </button>
                                                            </>
                                                        )}
                                                        {order.status === 'processing' && (
                                                            <button onClick={() => handleStatusUpdate('orders', order.id, 'delivered')} className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-lg hover:bg-green-100 border border-green-200">
                                                                Deliver
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
