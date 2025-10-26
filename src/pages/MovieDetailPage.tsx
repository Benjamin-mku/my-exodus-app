import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { movieData } from './moviesData';
import Loader from '../components/Loader';


const MovieDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const movieId = parseInt(id || '', 10);
  const movie = movieData.find((m) => m.id === movieId);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, [movieId]);

  if (loading) {
    return <Loader />;
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Movie Not Found</h1>
        <Link to="/movies" className="text-yellow-400 hover:underline text-lg">&larr; Back to Movies</Link>
      </div>
    );
  }

  const relatedMovies = movieData.filter((m) => movie.relatedMovies.includes(m.id) && m.id !== movie.id);

  return (
    <div className="bg-gray-950 text-white">
      {/* Trailer Hero Section */}
      <section className="relative h-[70vh] w-full bg-black">
        <iframe
          src={movie.trailerUrl}
          title={`${movie.title} Trailer`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        ></iframe>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-2 text-shadow-lg">{movie.title}</h1>
          <p className="text-lg text-gray-200 font-semibold text-shadow">{movie.tagline}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Left Column: Sticky Poster */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <img src={movie.thumbnail} alt={`${movie.title} Poster`} className="rounded-lg shadow-xl w-full" />
              <button className="mt-6 w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-3 px-6 rounded-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 flex items-center justify-center text-lg">
                <i className="fa-solid fa-ticket mr-2"></i>
                Watch Now
              </button>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-3">
            {/* Synopsis */}
            <section className="mb-10">
              <h2 className="text-3xl font-bold mb-4 text-yellow-400 border-b-2 border-gray-800 pb-2">Synopsis</h2>
              <p className="text-gray-300 leading-relaxed">{movie.synopsis}</p>
            </section>

            {/* Details */}
            <section className="mb-10">
              <h2 className="text-3xl font-bold mb-4 text-yellow-400 border-b-2 border-gray-800 pb-2">Details</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4 text-sm">
                <div><strong className="block text-gray-400">Genre:</strong> {movie.genre}</div>
                <div><strong className="block text-gray-400">Release Year:</strong> {movie.releaseYear}</div>
                <div><strong className="block text-gray-400">Rating:</strong> {movie.rating} ★</div>
                <div><strong className="block text-gray-400">Duration:</strong> {movie.duration}</div>
                <div><strong className="block text-gray-400">Language:</strong> {movie.language}</div>
              </div>
            </section>

            {/* Cast & Crew */}
            <section className="mb-10">
              <h2 className="text-3xl font-bold mb-4 text-yellow-400 border-b-2 border-gray-800 pb-2">Cast & Crew</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4 text-sm">
                <div><strong className="block text-gray-400">Director:</strong> {movie.director}</div>
                <div><strong className="block text-gray-400">Producer:</strong> {movie.producer}</div>
              </div>
              <div className="mt-4">
                <strong className="block text-gray-400 mb-2">Main Cast:</strong>
                <p>{movie.cast.join(', ')}</p>
              </div>
            </section>

            {/* Behind the Scenes */}
            <section className="mb-10">
              <h2 className="text-3xl font-bold mb-4 text-yellow-400 border-b-2 border-gray-800 pb-2">Behind the Scenes</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                  <img key={i} src={`https://picsum.photos/400/300?random=${movie.id + i + 10}`} alt={`Behind the scenes ${i + 1}`} className="rounded-lg shadow-md w-full h-auto object-cover" />
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Related Movies */}
        {relatedMovies.length > 0 && (
          <section className="mt-16 pt-8 border-t border-gray-800">
            <h2 className="text-3xl font-bold mb-8 text-yellow-400">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {relatedMovies.map((relatedMovie) => (
                <div key={relatedMovie.id} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300">
                  <Link to={`/movies/${relatedMovie.id}`}>
                    <img src={relatedMovie.thumbnail} alt={relatedMovie.title} className="w-full h-64 object-cover" />
                    <div className="p-4">
                      <h3 className="text-base font-bold truncate">{relatedMovie.title}</h3>
                      <p className="text-gray-400 text-sm">{relatedMovie.releaseYear}</p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="text-center my-12">
          <Link to="/movies" className="text-yellow-400 hover:underline text-lg">&larr; Back to Movies</Link>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;