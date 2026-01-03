import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useStore } from '../store/useStore';
import UserDashboardLayout from '../components/UserDashboardLayout';
import { Calendar, Clock, MapPin, Loader2, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const MyAppointments = () => {
    const { user } = useStore();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBooking, setSelectedBooking] = useState(null);

    useEffect(() => {
        const fetchBookings = async () => {
            if (!user) return;
            try {
                const { data, error } = await supabase
                    .from('bookings')
                    .select('*, services(name, image_url, duration)')
                    .eq('user_id', user.id)
                    .order('booking_date', { ascending: false }); 

                if (error) throw error;
                if (data) setBookings(data);
            } catch (err) {
                console.error('Error fetching bookings:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [user]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return 'bg-green-100 text-green-700';
            case 'completed': return 'bg-blue-100 text-blue-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-yellow-100 text-yellow-700';
        }
    };

    return (
        <UserDashboardLayout>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-serif font-bold text-brand-dark">My Appointments</h2>
                <div className="flex space-x-2">
                    <button className="bg-white p-2 rounded-xl text-gray-400 hover:text-brand-dark border border-gray-100">
                        <Filter size={18} />
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center p-12">
                    <Loader2 className="animate-spin text-brand-gold" />
                </div>
            ) : bookings.length === 0 ? (
                <div className="bg-white border border-dashed border-gray-200 rounded-4xl p-16 text-center text-gray-400">
                    <Calendar size={64} className="mx-auto mb-6 opacity-20" />
                    <h3 className="text-lg font-bold text-brand-dark mb-2">No Appointments Yet</h3>
                    <p className="font-light mb-6">You haven't booked any spa treatments yet.</p>
                    <Link to="/services">
                        <Button>BOOK A SERVICE</Button>
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {bookings.map((booking) => (
                        <div 
                            key={booking.id} 
                            onClick={() => setSelectedBooking(booking)}
                            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col md:flex-row gap-6 cursor-pointer group"
                        >
                            {/* Date Badge */}
                            <div className="flex-shrink-0 flex flex-col items-center justify-center bg-brand-gold/5 rounded-2xl w-20 h-20 text-brand-gold border border-brand-gold/10 group-hover:bg-brand-gold group-hover:text-white transition-colors">
                                <span className="text-xs font-bold uppercase tracking-wider text-inherit">{new Date(booking.booking_date).toLocaleString('default', { month: 'short' })}</span>
                                <span className="text-2xl font-bold font-serif text-inherit">{new Date(booking.booking_date).getDate()}</span>
                            </div>

                            {/* Details */}
                            <div className="flex-grow">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="font-serif font-bold text-lg text-brand-dark group-hover:text-brand-gold transition-colors">{booking.service_name || booking.services?.name || 'Spa Service'}</h3>
                                        <p className="text-xs text-gray-400 font-bold tracking-widest uppercase">ID: #{booking.id.slice(0, 8)}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusColor(booking.status)}`}>
                                        {booking.status}
                                    </span>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-sm text-gray-500">
                                    <div className="flex items-center">
                                        <Clock size={16} className="mr-2 text-brand-gold" />
                                        <span>{booking.booking_time} {booking.services?.duration && `• ${booking.services.duration}`}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <MapPin size={16} className="mr-2 text-brand-gold" />
                                        <span className="truncate max-w-[200px]">{booking.customer_address || 'Clinic Visit'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Appointment Details Modal */}
            {selectedBooking && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedBooking(null)}>
                    <div className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-200" onClick={e => e.stopPropagation()}>
                        {/* Header */}
                        <div className="bg-brand-dark text-white p-8 relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/20 rounded-full translate-x-10 -translate-y-10 blur-xl" />
                             <h3 className="text-2xl font-serif font-bold relative z-10">{selectedBooking.service_name || 'Spa Service'}</h3>
                             <p className="text-white/60 text-sm relative z-10">Booking ID: #{selectedBooking.id.slice(0, 8)}</p>
                        </div>

                        {/* Content */}
                        <div className="p-8 space-y-6">
                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                <div className="text-center px-4 border-r border-gray-200">
                                    <p className="text-brand-gold font-bold text-xl">{new Date(selectedBooking.booking_date).getDate()}</p>
                                    <p className="text-xs uppercase text-gray-500 font-bold">{new Date(selectedBooking.booking_date).toLocaleString('default', { month: 'short' })}</p>
                                </div>
                                <div className="text-center px-4 border-r border-gray-200">
                                    <p className="text-brand-dark font-bold text-lg">{selectedBooking.booking_time.slice(0,5)}</p>
                                    <p className="text-xs uppercase text-gray-500 font-bold">Time</p>
                                </div>
                                <div className="text-center px-4">
                                     <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusColor(selectedBooking.status)}`}>
                                        {selectedBooking.status}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Customer Details</label>
                                    <p className="font-bold text-brand-dark">{selectedBooking.customer_name}</p>
                                    <p className="text-sm text-gray-500">{selectedBooking.customer_email}</p>
                                    <p className="text-sm text-gray-500">{selectedBooking.customer_phone}</p>
                                </div>
                                <div className="h-px bg-gray-100" />
                                <div>
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Location</label>
                                    <p className="text-sm text-gray-500 flex items-start">
                                        <MapPin size={16} className="mr-2 text-brand-gold mt-0.5 shrink-0" />
                                        {selectedBooking.customer_address || 'Clinic Visit'}
                                    </p>
                                </div>
                                 <div className="h-px bg-gray-100" />
                                 <div className="flex justify-between items-center bg-brand-gold/5 p-4 rounded-xl border border-brand-gold/10">
                                    <span className="font-bold text-brand-dark">Total Price</span>
                                    <span className="font-serif font-bold text-2xl text-brand-gold">₹{selectedBooking.total_price || selectedBooking.services?.price || '0'}</span>
                                 </div>
                            </div>

                            <Button onClick={() => setSelectedBooking(null)} className="w-full py-4">Close Details</Button>
                        </div>
                    </div>
                </div>
            )}
        </UserDashboardLayout>
    );
};

export default MyAppointments;
