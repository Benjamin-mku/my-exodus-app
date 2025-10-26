import React from 'react';
import { Link } from 'react-router-dom';

const servicesData = [
  {
    icon: 'fa-solid fa-film',
    image: '/images/services/film-production.jpeg',
    title: 'Film Production',
    description: 'Complete film production services from concept to final cut.',
    items: ['Concept Development', 'Cinematography', 'Post-Production', 'Color Grading'],
  },
  {
    icon: 'fa-solid fa-music',
    image: '/images/services/music-production.jpg',
    title: 'Music Production',
    description: 'We craft immersive audio experiences for artists, brands, and media projects.',
    items: ['Recording & Mixing', 'Mastering', 'Original Composition', 'Sound Design'],
  },
  {
    icon: 'fa-solid fa-camera-retro',
    image: '/images/services/photo-studio.jpg',
    title: 'Photo Studio',
    description: 'Create stunning visuals for portraits, products, and fashion shoots.',
    items: ['Portrait Photography', 'Product Photography', 'Fashion Shoots', 'Studio Rental'],
  },
  {
    icon: 'fa-solid fa-calendar-alt',
    image: '/images/services/event-management.png',
    title: 'Event Management',
    description: 'Seamlessly plan and execute memorable events with professional precision.',
    items: ['Corporate Events', 'Private Parties', 'Product Launches', 'Live Streaming'],
  },
  {
    icon: 'fa-solid fa-video',
    image: '/images/services/equipment-rental.jpg',
    title: 'Equipment Rental',
    description: 'Access a wide range of premium production gear for your next creative endeavor.',
    items: ['Cameras & Lenses', 'Lighting Kits', 'Audio Equipment', 'Grip & Rigging'],
  },
];

const Services: React.FC = () => {

  return (
    <section id="services" className="py-12 bg-gray-950 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Our <span className="text-yellow-400">Services</span></h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4 rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <div key={index} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition duration-300">
              <img src={service.image} alt={service.title} className="w-full h-48 object-cover"/>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <i className={`${service.icon} text-yellow-400 text-lg`}></i>
                  <h3 className="text-lg font-bold">{service.title}</h3>
                </div>
                <p className="text-gray-300 leading-relaxed mb-4 text-sm">{service.description}</p>
                <ul className="text-gray-300 space-y-2 mb-6 text-sm">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-2">
                      <i className="fas fa-bolt text-yellow-400"></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to={`/services/${service.title.toLowerCase().replace(/\s+/g, '-')}`} className="group inline-block bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-2 px-4 rounded-full text-sm transition duration-300">
                  Learn More
                  <span className="ml-2 inline-block transform group-hover:translate-x-2 transition-transform duration-300 ease-in-out">
                    <i className="fas fa-arrow-right"></i>
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
