import React from 'react';

const partnersData = [
  { name: 'Gen Z Initiative', logo: '/images/partners/genz.jpg' },
  { name: 'Rwanda Development Board', logo: '/images/partners/RDB2.jpg' },
  { name: 'RURA', logo: '/images/partners/rura.jpg' },
  { name: 'Talents Rwanda', logo: '/images/partners/talents.png' },
  { name: 'Visit Rwanda', logo: '/images/partners/visit-rwanda.jpg' },
  { name: 'Youth Empowerment', logo: '/images/partners/youth.jpg' },
];

const Partners: React.FC = () => {
  return (
    <section id="partners" className="py-16 bg-gray-950">
      <div className="container mx-auto px-4 text-center">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Trusted By The <span className="text-yellow-400">Best</span></h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4 rounded"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {partnersData.map((partner, index) => (
            <div
              key={index}
              className="bg-black/20 p-6 rounded-xl border border-white/10 backdrop-blur-sm transition-all duration-300 ease-in-out hover:border-yellow-400/50 hover:-translate-y-2 cursor-pointer"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-16 w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
