import React, { useState, useEffect } from 'react';
import Loader from './Loader';

// New, simplified, and more flexible data structure for the portfolio
export const portfolioData = [
  { id: 1, title: 'Vibrant Beats', category: 'Music Video', image: 'https://picsum.photos/800/600?random=1' },
  { id: 2, title: 'Future Forward', category: 'Commercial', image: 'https://picsum.photos/800/600?random=2' },
  { id: 3, title: 'The Last Journey', category: 'Film', image: 'https://picsum.photos/800/600?random=3' },
  { id: 4, title: 'Starlight Serenade', category: 'Music Video', image: 'https://picsum.photos/800/600?random=4' },
  { id: 5, title: 'Urban Canvas', category: 'Documentary', image: 'https://picsum.photos/800/600?random=5' },
  { id: 6, title: 'Innovate & Inspire', category: 'Commercial', image: 'https://picsum.photos/800/600?random=6' },
  { id: 7, title: 'Echoes in Time', category: 'Film', image: 'https://picsum.photos/800/600?random=7' },
  { id: 8, title: 'City Limits', category: 'Music Video', image: 'https://picsum.photos/800/600?random=8' },
];

// Automatically get unique categories from the data for the filter buttons
const categories = ['All', ...new Set(portfolioData.map(item => item.category))];

const Portfolio: React.FC = () => {
  // State to manage the active filter and the items displayed
  const [activeFilter, setActiveFilter] = useState('All');
  const [filteredItems, setFilteredItems] = useState(portfolioData);
  const [loading, setLoading] = useState(true);

  // Effect to update the portfolio items when the filter changes
  useEffect(() => {
    if (activeFilter === 'All') {
      setFilteredItems(portfolioData);
    } else {
      setFilteredItems(portfolioData.filter(item => item.category === activeFilter));
    }
  }, [activeFilter]);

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
    <section id="portfolio" className="py-16 bg-gray-900 text-white">
      <div className="container mx-auto px-4 text-center">
        {/* Filter Buttons */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`py-2 px-5 rounded-full text-base font-semibold transition-colors duration-300 ${activeFilter === category
                  ? 'bg-yellow-500 text-black'
                  : 'bg-gray-800 text-white hover:bg-yellow-500/20'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer">
              <img src={item.image} alt={item.title} className="w-full h-72 object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out" />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-500 ease-in-out"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out transform translate-y-4 group-hover:translate-y-0">
                <i className="fa-solid fa-search-plus text-yellow-400 text-3xl mb-4"></i>
                <h3 className="text-2xl font-bold text-white mb-1">{item.title}</h3>
                <p className="text-sm text-gray-300">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;