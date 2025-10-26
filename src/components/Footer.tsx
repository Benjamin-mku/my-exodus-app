// Force cache refresh
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-950 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* About & Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">Exodus Hub Studio</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Transforming your creative vision into breathtaking realities. We offer comprehensive services from film and music production to immersive studio experiences.
            </p>
            <p className="text-gray-400 text-sm mb-2">Email: info@exodushub.com</p>
            <p className="text-gray-400 text-sm mb-4">Phone: +250 784 254 741</p>
            <div className="flex space-x-3 mt-4">
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full text-white hover:bg-yellow-500 hover:text-black transition-colors duration-300">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full text-white hover:bg-yellow-500 hover:text-black transition-colors duration-300">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full text-white hover:bg-yellow-500 hover:text-black transition-colors duration-300">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full text-white hover:bg-yellow-500 hover:text-black transition-colors duration-300">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-yellow-400 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li className="flex items-center"><i className="fa-solid fa-chevron-right text-yellow-400 text-xs mr-2"></i><a href="#home" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">Home</a></li>
              <li className="flex items-center"><i className="fa-solid fa-chevron-right text-yellow-400 text-xs mr-2"></i><a href="#services" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">Services</a></li>
              <li className="flex items-center"><i className="fa-solid fa-chevron-right text-yellow-400 text-xs mr-2"></i><a href="#about" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">About Us</a></li>
              <li className="flex items-center"><i className="fa-solid fa-chevron-right text-yellow-400 text-xs mr-2"></i><a href="#portfolio" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">Portfolio</a></li>
              <li className="flex items-center"><i className="fa-solid fa-chevron-right text-yellow-400 text-xs mr-2"></i><a href="#testimonials" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">Clients Say</a></li>
              <li className="flex items-center"><i className="fa-solid fa-chevron-right text-yellow-400 text-xs mr-2"></i><a href="#contact" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">Contact Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold text-yellow-400 mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li className="flex items-center"><i className="fa-solid fa-chevron-right text-yellow-400 text-xs mr-2"></i><a href="#services" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">Film Production</a></li>
              <li className="flex items-center"><i className="fa-solid fa-chevron-right text-yellow-400 text-xs mr-2"></i><a href="#services" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">Music Production</a></li>
              <li className="flex items-center"><i className="fa-solid fa-chevron-right text-yellow-400 text-xs mr-2"></i><a href="#services" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">Equipment Rental</a></li>
              <li className="flex items-center"><i className="fa-solid fa-chevron-right text-yellow-400 text-xs mr-2"></i><a href="#services" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">Event Management</a></li>
              <li className="flex items-center"><i className="fa-solid fa-chevron-right text-yellow-400 text-xs mr-2"></i><a href="#services" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">Photo Studio</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold text-yellow-400 mb-4">Join Our Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">Get news, updates, and special offers delivered directly to your inbox.</p>
            <form>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full py-2 px-4 rounded-lg bg-gray-800 border border-gray-700 mb-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-2 px-6 rounded-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 flex items-center justify-center"
              >
                <i className="fa-solid fa-paper-plane mr-2"></i>
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          &copy; 2025 Exodus Hub Studio. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;