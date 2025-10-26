import React, { useState, useEffect } from 'react';
import Loader from './Loader';

const teamMembers = [
  { name: 'John Doe', role: 'CEO & Founder', image: 'https://picsum.photos/400/400?random=1', social: { twitter: '#', linkedin: '#' } },
  { name: 'Jane Smith', role: 'Head of Production', image: 'https://picsum.photos/400/400?random=2', social: { twitter: '#', linkedin: '#' } },
  { name: 'Peter Jones', role: 'Lead Sound Engineer', image: 'https://picsum.photos/400/400?random=3', social: { twitter: '#', linkedin: '#' } },
  { name: 'Mary Williams', role: 'Creative Director', image: 'https://picsum.photos/400/400?random=4', social: { twitter: '#', linkedin: '#' } },
];

const timelineEvents = [
  { year: '2018', title: 'The Genesis', description: 'Exodus Hub Studio was founded with a mission to revolutionize creative production.' },
  { year: '2020', title: 'First Major Production', description: 'Successfully produced our first feature film, winning critical acclaim.' },
  { year: '2022', title: 'Studio Expansion', description: 'Expanded our facilities to include a state-of-the-art sound engineering suite.' },
  { year: '2024', title: 'Going Global', description: 'Partnered with international artists and production houses to take our work to a global audience.' },
];

const AboutUs: React.FC = () => {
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
    <div className="bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('/images/studio1.jpg')" }}>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white">About <span className="text-yellow-400">Exodus Hub</span></h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">We are the architects of awe-inspiring narratives and groundbreaking productions.</p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h2 className="text-4xl font-bold text-yellow-400 mb-4">Our Mission</h2>
              <p className="text-gray-300 leading-relaxed">To empower creators by providing them with the tools, expertise, and platform to bring their most ambitious visions to life. We are committed to pushing the boundaries of storytelling and technical excellence.</p>
            </div>
            <div className="animate-fade-in-up animation-delay-200">
              <h2 className="text-4xl font-bold text-yellow-400 mb-4">Our Vision</h2>
              <p className="text-gray-300 leading-relaxed">To be a global epicenter of creative production, known for our innovation, quality, and unwavering support for the artistic community. We envision a world where every great idea has the opportunity to become a masterpiece.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-yellow-400">Our Journey</h2>
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 w-1 bg-gray-700 h-full transform -translate-x-1/2"></div>
            {timelineEvents.map((event, index) => (
              <div key={index} className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                <div className="w-5/12"></div>
                <div className="z-10 flex items-center justify-center w-8 h-8 bg-yellow-400 rounded-full text-black font-bold">{index + 1}</div>
                <div className="w-5/12 bg-gray-800 p-6 rounded-lg shadow-lg animate-fade-in-up">
                  <p className="text-yellow-400 font-bold text-lg">{event.year}</p>
                  <h3 className="text-xl font-semibold mt-1">{event.title}</h3>
                  <p className="text-gray-400 mt-2 text-sm">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12 text-yellow-400">Meet the Masterminds</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="group relative text-center animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden shadow-lg mb-4 transform group-hover:scale-105 transition-transform duration-300">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex space-x-4">
                      <a href={member.social.twitter} className="text-white hover:text-yellow-400"><i className="fab fa-twitter fa-lg"></i></a>
                      <a href={member.social.linkedin} className="text-white hover:text-yellow-400"><i className="fab fa-linkedin-in fa-lg"></i></a>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-yellow-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white">Have a Project in Mind?</h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">Let's collaborate to create something extraordinary. Reach out to us and let the magic begin.</p>
          <button className="mt-8 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105">
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
