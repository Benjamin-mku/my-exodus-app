import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Loader from './Loader';

const Layout: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <div className="min-h-0 bg-gray-900">
      <Navbar />
      <main>
        {loading ? <Loader /> : <Outlet />}
      </main>
      <Footer />
    </div>
  );
};

export { Layout };
