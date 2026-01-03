import { Navigate, Outlet } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';

const ProtectedRoute = ({ adminOnly = false }) => {
    const user = useStore((state) => state.user);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        // Simple artificial delay or check if store is hydrated
        const timer = setTimeout(() => setChecking(false), 500);
        return () => clearTimeout(timer);
    }, []);

    if (checking) {
        return (
            <div className="h-screen flex items-center justify-center bg-brand-nude">
                <Loader2 className="w-12 h-12 text-brand-gold animate-spin" />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly) {
        // Allow role check OR specific whitelisted emails
        const isAdmin = (user.user_metadata?.role === 'admin') || 
                       (user.email === 'admin@skyfamilyspa.com') || 
                       (user.email === 'becozr@gmail.com');
                       
        if (!isAdmin) {
            return <Navigate to="/" replace />;
        }
    }

    return <Outlet />;
};

export default ProtectedRoute;
