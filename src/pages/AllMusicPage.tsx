import React from 'react';
import { musicData } from './musicData';

const AllMusicPage: React.FC = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen pt-24">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-extrabold text-center mb-12">All Music</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {musicData.featured.map(track => (
            <div key={track.id} className="group relative bg-gray-800 rounded-lg shadow-lg overflow-hidden">
              <img src={track.cover} alt={track.title} className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold">{track.title}</h3>
                <p className="text-gray-400">{track.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllMusicPage;
