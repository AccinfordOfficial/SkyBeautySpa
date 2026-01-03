import Navbar from './Navbar';
import Topbar from './Topbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import { Outlet } from 'react-router-dom';

const Layout = ({ onCartClick }) => {
    return (
        <div className="flex flex-col min-h-screen bg-brand-nude selection:bg-brand-pink selection:text-brand-dark">
            <Topbar />
            <Navbar onCartClick={onCartClick} />
            <main className="flex-grow">
                <Outlet />
            </main>
            <WhatsAppButton />
            <Footer />
        </div>
    );
};

export default Layout;
