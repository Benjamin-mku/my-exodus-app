import React, { useState, useEffect } from 'react';
import Loader from './Loader';

const ContactUs: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <section id="contact" className="py-12 bg-gray-950 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-1 bg-gray-900 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">Contact Information</h3>
            
            <div className="flex items-start gap-4 mb-4">
              <i className="fa-solid fa-map-marker-alt text-yellow-400 text-lg mt-1"></i>
              <div>
                <h4 className="font-semibold">Our Location</h4>
                <p className="text-gray-400 text-sm">KG 9 Ave, Kigali, Rwanda</p>
              </div>
            </div>

            <div className="flex items-start gap-4 mb-4">
              <i className="fa-solid fa-envelope text-yellow-400 text-lg mt-1"></i>
              <div>
                <h4 className="font-semibold">Email Us</h4>
                <p className="text-gray-400 text-sm">info@exodushub.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4 mb-6">
              <i className="fa-solid fa-phone text-yellow-400 text-lg mt-1"></i>
              <div>
                <h4 className="font-semibold">Call Us</h4>
                <p className="text-gray-400 text-sm">+250 784 254 741</p>
              </div>
            </div>

            <h3 className="text-xl font-bold text-yellow-400 mb-4 border-t border-gray-800 pt-4">Follow Us</h3>
            <div className="flex space-x-3">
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

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-2 bg-gray-900 p-6 rounded-xl">
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    placeholder="John Doe"
                    className="w-full py-2 px-4 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="john.doe@example.com"
                    className="w-full py-2 px-4 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  placeholder="Regarding a project..."
                  className="w-full py-2 px-4 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">Message</label>
                <textarea
                  id="message"
                  placeholder="Your message here..."
                  rows={4}
                  className="w-full py-2 px-4 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-3 px-6 rounded-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 flex items-center justify-center text-base"
              >
                <i className="fa-solid fa-paper-plane mr-2"></i>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;