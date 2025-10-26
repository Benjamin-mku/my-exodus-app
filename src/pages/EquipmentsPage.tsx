import React, { useState, useMemo } from 'react';
import { equipmentsData } from './equipmentsData';

const EquipmentsPage: React.FC = () => {

  const [selectedEquipment, setSelectedEquipment] = useState<any | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [brandFilter, setBrandFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('Alphabetical (A-Z)');

  const allBrands = useMemo(() => {
    const brands = new Set<string>();
    equipmentsData.categories.forEach(category => {
      category.items.forEach(item => {
        brands.add(item.brand);
      });
    });
    return ['All', ...Array.from(brands)];
  }, []);


  const openModal = (equipment: any) => {
    setSelectedEquipment(equipment);
  };

  const closeModal = () => {
    setSelectedEquipment(null);
  };

  const filteredEquipments = useMemo(() => {
    let items: any[] = [];
    equipmentsData.categories.forEach(category => {
      if (categoryFilter === 'All' || categoryFilter === category.name) {
        items = [...items, ...category.items];
      }
    });

    if (brandFilter !== 'All') {
      items = items.filter(item => item.brand === brandFilter);
    }

    if (searchTerm) {
      items = items.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    switch (sortOrder) {
      case 'Alphabetical (A-Z)':
        items.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'Alphabetical (Z-A)':
        items.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'Newest':
        items.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
        break;
      default:
        break;
    }

    return items;
  }, [searchTerm, categoryFilter, brandFilter, sortOrder]);

  const getAvailabilityClass = (availability: string) => {
    switch (availability) {
      case 'Available':
        return 'bg-green-500';
      case 'In Use':
        return 'bg-yellow-500';
      case 'Available for Rent':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-gray-950 text-white min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[70vh] bg-cover bg-center flex items-center justify-center text-center"
        style={{ backgroundImage: "url('/images/services/equipment-rental.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/75 z-10"></div>
        <div className="relative z-20 animate-fade-in-up p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
            Professional-Grade <span className="text-yellow-400">Equipment</span>
          </h1>
          <p className="text-base md:text-lg text-gray-200 max-w-3xl mx-auto mb-8" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
            Access our extensive inventory of industry-standard gear to bring your creative vision to life.
          </p>
          <button
            onClick={() => document.getElementById('equipment-grid')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
          >
            Browse Our Gear
          </button>
        </div>
      </section>

      <div id="equipment-grid" className="container mx-auto px-4 py-12">
        {/* Search and Filter Section */}
        <section className="mb-12">
          <div className="bg-gray-800 p-4 rounded-lg shadow-lg flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-1/3 bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full md:w-1/4 bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              <option value="All">All Categories</option>
              {equipmentsData.categories.map(category => (
                <option key={category.name} value={category.name}>{category.name}</option>
              ))}
            </select>
            <select
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              className="w-full md:w-1/4 bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              {allBrands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full md:w-1/4 bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              <option>Alphabetical (A-Z)</option>
              <option>Alphabetical (Z-A)</option>
              <option>Newest</option>
            </select>
          </div>
        </section>

        {/* Equipment Grid */}
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredEquipments.map(item => (
              <div key={item.id} className="bg-gray-700 rounded-lg shadow-lg p-4 cursor-pointer flex flex-col" onClick={() => openModal(item)}>
                <img src={item.image} alt={item.name} className="w-full h-40 object-cover rounded-lg mb-4" />
                <div className="flex-grow">
                  <h4 className="text-xl font-bold">{item.name}</h4>
                  <p className="text-gray-400 mb-2 text-sm">{item.description}</p>
                </div>
                {item.availability === 'Available for Rent' && (
                  <a href="/contact" onClick={(e) => e.stopPropagation()} className="mt-2 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-2 px-4 rounded-full text-sm transition duration-300 text-center">
                    Rent Now
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Studio Setup Showcase */}
        <section className="mt-16">
          <h2 className="text-4xl font-bold text-center mb-12">Studio Setup Showcase</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-lg shadow-lg p-6">
              <img src="/images/studio1.jpg" alt="Vocal Booth" className="w-full h-64 object-cover rounded-lg mb-4" />
              <h3 className="text-2xl font-bold">Vocal Booth</h3>
              <p className="text-gray-400">Our isolated vocal booth is perfect for recording crystal-clear vocals.</p>
            </div>
            <div className="bg-gray-800 rounded-lg shadow-lg p-6">
              <img src="/images/producers at work.jpg" alt="Control Room" className="w-full h-64 object-cover rounded-lg mb-4" />
              <h3 className="text-2xl font-bold">Control Room</h3>
              <p className="text-gray-400">The heart of our studio, equipped with top-tier mixing and monitoring gear.</p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mt-16">
          <h2 className="text-4xl font-bold text-center mb-12">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-800 rounded-lg shadow-lg p-6">
              <p className="text-gray-400 mb-4">"The quality of the equipment here is top-notch. It made a huge difference in the sound of our album."</p>
              <p className="text-white font-bold">- Artist A</p>
            </div>
            <div className="bg-gray-800 rounded-lg shadow-lg p-6">
              <p className="text-gray-400 mb-4">"I always rent my gear from here for my film projects. They have everything I need and the staff is incredibly helpful."</p>
              <p className="text-white font-bold">- Director B</p>
            </div>
            <div className="bg-gray-800 rounded-lg shadow-lg p-6">
              <p className="text-gray-400 mb-4">"The best studio in town, hands down. The gear is amazing and the environment is perfect for creativity."</p>
              <p className="text-white font-bold">- Producer C</p>
            </div>
          </div>
        </section>

        {/* Brand Logos */}
        <section className="mt-16">
          <h2 className="text-4xl font-bold text-center mb-12">Trusted by the Best</h2>
          <div className="flex flex-wrap items-center justify-center gap-8">
            <img src="/images/partners/genz.jpg" alt="GENZ" className="h-12" />
            <img src="/images/partners/RDB2.jpg" alt="RDB" className="h-12" />
            <img src="/images/partners/rura.jpg" alt="RURA" className="h-12" />
            <img src="/images/partners/talent.png" alt="Talent" className="h-12" />
            <img src="/images/partners/visit-rwanda.jpg" alt="Visit Rwanda" className="h-12" />
            <img src="/images/partners/youth.jpg" alt="Youth" className="h-12" />
          </div>
        </section>

        {/* Downloadable Equipment List */}
        <section className="mt-16 text-center">
          <h2 className="text-4xl font-bold text-center mb-8">Full Gear List</h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto text-center mb-8">Download a PDF version of our full equipment inventory.</p>
          <a href="/gear-list.pdf" download className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-6 rounded-full text-lg transition duration-300 transform hover:scale-105">
            Download Full Gear List
          </a>
        </section>

        {/* Contact / Booking Section */}
        <section className="mt-16 text-center">
          <h2 className="text-4xl font-bold text-center mb-8">Interested?</h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto text-center mb-8">
            Ready to use our world-class equipment for your next project? Get in touch with us to book studio time or request specific gear.
          </p>
          <a href="/contact" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-6 rounded-full text-lg transition duration-300 transform hover:scale-105">
            Book Studio Time
          </a>
        </section>
      </div>

      {selectedEquipment && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={closeModal}>
          <div className="bg-gray-900 rounded-lg shadow-2xl w-full max-w-4xl relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={closeModal} className="absolute -top-3 -right-3 w-8 h-8 bg-white text-black rounded-full z-10 flex items-center justify-center text-xl font-bold">&times;</button>
            <div className="p-8">
              <img src={selectedEquipment.image} alt={selectedEquipment.name} className="w-full h-64 object-cover rounded-lg mb-4" />
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-3xl font-bold">{selectedEquipment.name}</h2>
                <span className={`text-white text-sm font-semibold px-3 py-1 rounded-full ${getAvailabilityClass(selectedEquipment.availability)}`}>
                  {selectedEquipment.availability}
                </span>
              </div>
              <p className="text-yellow-500 font-semibold mb-4">{selectedEquipment.category}</p>
              <p className="text-gray-300 mb-4">{selectedEquipment.description}</p>
              <h3 className="text-2xl font-bold mb-2">Technical Specs</h3>
              <ul className="list-disc list-inside">
                {Object.entries(selectedEquipment.specs).map(([key, value]) => (
                  <li key={key}><strong className="capitalize">{key.replace(/([A-Z])/g, ' $1')}:</strong> {value as React.ReactNode}</li>
                ))}
              </ul>
              {selectedEquipment.availability === 'Available for Rent' && (
                <div className="mt-6 text-center">
                  <a href="/contact" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-6 rounded-full text-lg transition duration-300 transform hover:scale-105">
                    Rent Now
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Force cache refresh
export default EquipmentsPage;