import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { movieData } from './moviesData';
import Loader from '../components/Loader';



const SeriesDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const seriesId = parseInt(id || '', 10);
  const series = movieData.find((m) => m.id === seriesId && m.category === 'Series');
  const [loading, setLoading] = useState(true);

  const videoRefs = useRef<HTMLIFrameElement[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (!series) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Series Not Found</h1>
        <Link to="/movies" className="text-yellow-400 hover:underline text-lg">&larr; Back to Movies</Link>
      </div>
    );
  }

  const handleWatchNow = (index: number) => {
    if (videoRefs.current[index]) {
      videoRefs.current[index].requestFullscreen();
    }
  };

  return (
    <div className="bg-gray-950 text-white">
      {/* Hero Section with Background Image */}
      <section className="relative h-[60vh] w-full bg-cover bg-center" style={{ backgroundImage: `url(${series.thumbnail})` }}>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-2 text-shadow-lg">{series.title}</h1>
          <p className="text-lg text-gray-200 font-semibold text-shadow">{series.tagline}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Details & Synopsis */}
        <section className="mb-10 flex flex-col md:flex-row gap-8">
            <p className="text-gray-300 leading-relaxed md:w-2/3">{series.synopsis}</p>
            <div className="text-sm md:w-1/3 bg-gray-900 p-4 rounded-lg">
                <div><strong className="text-gray-400">Genre:</strong> {series.genre}</div>
                <div><strong className="text-gray-400">Released:</strong> {series.releaseYear}</div>
                <div><strong className="text-gray-400">Rating:</strong> {series.rating} ★</div>
                <div><strong className="text-gray-400">Episodes:</strong> {series.episodes?.length}</div>
            </div>
        </section>

        {/* Episode List */}
        <section>
          <h2 className="text-3xl font-bold mb-6 text-yellow-400 border-b-2 border-gray-800 pb-2">Episodes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {series.episodes?.map((episode, index) => (
              <div key={episode.episode} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
                <div className="relative">
                  <iframe ref={el => { if (el) videoRefs.current[index] = el; }} src={episode.videoUrl} title={episode.title} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-40"></iframe>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-base text-white">
                    {series.title} {episode.episode}: {episode.title}
                  </h3>
                  <button onClick={() => handleWatchNow(index)} className="mt-4 bg-yellow-500 text-black font-bold py-2 px-4 rounded-full text-sm flex items-center justify-center">
                    <i className="fa-solid fa-play mr-2"></i>
                    Watch Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

         <div className="text-center my-12">
          <Link to="/movies" className="text-yellow-400 hover:underline text-lg">&larr; Back to Movies</Link>
        </div>
      </div>
    </div>
  );
};

export default SeriesDetailPage;