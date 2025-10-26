import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const servicesMenuRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (servicesMenuRef.current && !servicesMenuRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `relative text-base transition duration-300 ease-in-out ${
      isActive ? 'text-yellow-400 after:scale-x-100' : 'text-gray-300 hover:text-yellow-400'
    } after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-full after:bg-yellow-400 after:scale-x-0 after:origin-center after:transition-transform after:duration-300 hover:after:scale-x-100`;

  return (
    <nav className={`shadow-lg p-4 fixed w-full z-50 top-0 transition-colors duration-300 ${isScrolled || isMenuOpen ? 'bg-gray-900' : 'bg-transparent'}`}>
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group" title="Exodus Hub Home">
          {/* Icon with glowing border effect */}
          <div className="relative w-12 h-12 flex-shrink-0">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full transition-all duration-300 opacity-75 group-hover:opacity-100 blur group-hover:blur-md"></div>
            <div className="relative w-full h-full bg-gray-900 rounded-full flex items-center justify-center border-2 border-gray-800">
              {/* New 'play' icon, slightly indented to appear centered */}
              <i className="fa-solid fa-play text-yellow-400 text-xl transition-transform duration-300 group-hover:scale-110 ml-1"></i>
            </div>
          </div>
          {/* Two-line wordmark with heavier font weight */}
          <div>
            <span className="block text-xl font-extrabold tracking-wide text-white leading-none">EXODUS</span>
            <span className="block text-lg font-medium tracking-wider text-yellow-400 leading-none mt-1">HUB</span>
          </div>
        </Link>
        
        <div className="hidden md:flex flex-grow justify-center">
          <ul className="flex justify-center space-x-8 items-center">
            <li><NavLink to="/" className={navLinkClasses} end>Home</NavLink></li>
            <li className="relative" ref={servicesMenuRef}>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="relative text-base text-gray-300 hover:text-yellow-400 transition duration-300 ease-in-out flex items-center after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-full after:bg-yellow-400 after:scale-x-0 after:origin-center after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                Services <i className={`fa-solid fa-chevron-down ml-2 text-xs transition-transform ${isServicesOpen ? 'rotate-180' : ''}`}></i>
              </button>
              <ul className={`absolute left-0 mt-4 w-56 bg-gray-800 rounded-md shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${isServicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                <li><Link to="/services/music-production" className="block px-5 py-3 text-gray-300 hover:bg-gray-700 hover:text-yellow-400 transition-colors">Music Production</Link></li>
                <li><Link to="/services/film-production" className="block px-5 py-3 text-gray-300 hover:bg-gray-700 hover:text-yellow-400 transition-colors">Film Production</Link></li>
                <li><Link to="/services/sound-design" className="block px-5 py-3 text-gray-300 hover:bg-gray-700 hover:text-yellow-400 transition-colors">Sound Design</Link></li>
                <li><Link to="/services/talent-management" className="block px-5 py-3 text-gray-300 hover:bg-gray-700 hover:text-yellow-400 transition-colors">Talent Management</Link></li>
                <li><Link to="/services/event-management" className="block px-5 py-3 text-gray-300 hover:bg-gray-700 hover:text-yellow-400 transition-colors">Event Management</Link></li>
                <li><Link to="/services/equipment-rental" className="block px-5 py-3 text-gray-300 hover:bg-gray-700 hover:text-yellow-400 transition-colors">Equipment Rental</Link></li>
              </ul>
            </li>
            <li><NavLink to="/portfolio" className={navLinkClasses}>Portfolio</NavLink></li>
            <li><NavLink to="/about" className={navLinkClasses}>About</NavLink></li>
            <li><NavLink to="/equipments" className={navLinkClasses}>Equipment</NavLink></li>
            <li><NavLink to="/movies" className={navLinkClasses}>Movies</NavLink></li>
            <li><NavLink to="/music" className={navLinkClasses}>Music</NavLink></li>
            <li><NavLink to="/contact" className={navLinkClasses}>Contact</NavLink></li>
          </ul>
        </div>

        <div className="hidden md:flex items-center">
          <Link to="/dashboard" className="bg-yellow-500 text-gray-900 hover:bg-yellow-600 font-bold py-2 px-5 rounded-full text-base transition duration-300 ease-in-out flex items-center transform hover:scale-105">
            <i className="fa-solid fa-user mr-2"></i>
            Dashboard
          </Link>
        </div>

        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white z-50">
            <i className={`fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden fixed inset-0 bg-gray-900 bg-opacity-95 z-40 transition-opacity duration-300 ease-in-out ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <ul className="flex flex-col items-center justify-center h-full space-y-8">
          <li><NavLink to="/" className={navLinkClasses} onClick={() => setIsMenuOpen(false)} end>Home</NavLink></li>
          {/* Mobile Services Dropdown would be complex, linking to main services page instead */}
          <li><NavLink to="/services" className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>Services</NavLink></li>
          <li><NavLink to="/portfolio" className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>Portfolio</NavLink></li>
          <li><NavLink to="/about" className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>About</NavLink></li>
          <li><NavLink to="/equipments" className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>Equipment</NavLink></li>
          <li><NavLink to="/movies" className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>Movies</NavLink></li>
          <li><NavLink to="/music" className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>Music</NavLink></li>
          <li><NavLink to="/contact" className={navLinkClasses} onClick={() => setIsMenuOpen(false)}>Contact</NavLink></li>
          <li>
            <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="bg-yellow-500 text-gray-900 hover:bg-yellow-600 font-bold py-3 px-6 rounded-full text-lg transition duration-300 ease-in-out flex items-center transform hover:scale-105 mt-4">
              <i className="fa-solid fa-user mr-2"></i>
              Dashboard
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
