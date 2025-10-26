import React from 'react';
import { musicData } from './musicData';

const AllArtistsPage: React.FC = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen pt-24">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-extrabold text-center mb-12">All Artists</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {musicData.artists.map(artist => (
            <div key={artist.name} className="text-center">
              <img src={artist.image} alt={artist.name} className="w-48 h-48 rounded-full mx-auto shadow-lg mb-4" />
              <h3 className="text-2xl font-bold">{artist.name}</h3>
              <p className="text-gray-400">{artist.genre}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllArtistsPage;
