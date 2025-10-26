import React from 'react';
import ContactUs from '../components/ContactUs';

const ContactUsPage: React.FC = () => {
  return (
    <div className="bg-gray-950 text-white">
      {/* Hero Section */}
      <section
        className="relative h-[70vh] bg-cover bg-center flex items-center justify-center text-center"
        style={{ backgroundImage: "url('/images/contact.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/70 z-10"></div>
        <div className="relative z-20 animate-fade-in-up p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
            Get In <span className="text-yellow-400">Touch</span>
          </h1>
          <p className="text-base md:text-lg text-gray-200 max-w-3xl mx-auto mb-8" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
            We're here to answer your questions and help bring your vision to life. Let's create something amazing together.
          </p>
          <button
            onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
          >
            Send a Message
          </button>
        </div>
      </section>
      <div id="contact-form">
        <ContactUs />
      </div>
    </div>
  );
};

export default ContactUsPage;