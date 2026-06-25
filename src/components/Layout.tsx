import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { PhoneCall } from 'lucide-react';

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white relative">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />

      {/* Floating Call Us Now Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href="tel:+63282000000"
          className="group flex items-center bg-aa-blue hover:bg-aa-blue-dark text-white p-3.5 sm:p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 relative overflow-hidden"
          title="Call Us Now"
        >
          {/* Pulsing ring animation */}
          <span className="absolute inset-0 rounded-full bg-aa-blue animate-ping opacity-20 group-hover:opacity-0 transition-opacity"></span>
          
          <PhoneCall className="h-6 w-6 relative z-10 animate-bounce" style={{ animationDuration: '3s' }} />
          
          {/* Interactive expanding label */}
          <span className="max-w-0 overflow-hidden group-hover:max-w-64 transition-all duration-500 ease-in-out whitespace-nowrap text-sm font-semibold select-none flex items-center">
            <span className="pl-3 pr-1.5">Call Us Now:</span>
            <span className="text-emerald-400 font-bold pr-1">+63 (2) 8200-0000</span>
          </span>
        </a>
      </div>
    </div>
  );
};

export default Layout;
