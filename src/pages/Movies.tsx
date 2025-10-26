import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { movieData } from './moviesData';
import Loader from '../components/Loader';


const Movies: React.FC = () => {
  // State for all filters and sorting
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [genreFilter, setGenreFilter] = useState('All');
  const [yearFilter, setYearFilter] = useState('All');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [loading, setLoading] = useState(true);
  
  // State for the video modal

  const [selectedMovie, setSelectedMovie] = useState<any | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Memoized lists for filter dropdowns
  const categories = useMemo(() => ['All', ...new Set(movieData.map((m) => m.category))], []);
  const genres = useMemo(() => ['All', ...new Set(movieData.map((m) => m.genre))], []);
  const years = useMemo(() => ['All', ...new Set(movieData.map((m) => m.releaseYear.toString()))].sort((a, b) => b.localeCompare(a)), []);
  const languages = useMemo(() => ['All', ...new Set(movieData.map((m) => m.language))], []);

  // Process and group movies based on filters
  const groupedMovies = useMemo(() => {
    let items = [...movieData];

    // Filter logic
    if (searchTerm) {
      items = items.filter(m => m.title.toLowerCase().includes(searchTerm.toLowerCase()) || m.genre.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    if (categoryFilter !== 'All') {
      items = items.filter(m => m.category === categoryFilter);
    }
    if (genreFilter !== 'All') {
      items = items.filter(m => m.genre === genreFilter);
    }
    if (yearFilter !== 'All') {
      items = items.filter(m => m.releaseYear.toString() === yearFilter);
    }
    if (languageFilter !== 'All') {
      items = items.filter(m => m.language === languageFilter);
    }

    // Sorting logic
    if (sortOrder === 'newest') {
      items.sort((a, b) => b.releaseYear - a.releaseYear);
    } else if (sortOrder === 'popular') {
      items.sort((a, b) => b.rating - a.rating);
    } else if (sortOrder === 'az') {
      items.sort((a, b) => a.title.localeCompare(b.title));
    }

    // Group the final filtered and sorted list
    return items.reduce((acc, movie) => {
      const key = movie.category;
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(movie);
      return acc;
    }, {} as Record<string, any[]>);
  }, [searchTerm, categoryFilter, genreFilter, yearFilter, languageFilter, sortOrder]);

  const handleCardClick = (movie: any) => {
    if (movie.category === 'Series') {
      navigate(`/series/${movie.id}`);
    } else {
      setSelectedMovie(movie);
    }
  };

  const handleCloseModal = () => setSelectedMovie(null);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white pt-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold mb-4">Movies & <span className="text-yellow-400">Series</span></h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">Explore all our productions — from short films to full-length series.</p>
        </header>

        {/* Search and Filter Bar */}
        <div className="bg-gray-900 p-4 rounded-lg shadow-lg mb-12 sticky top-20 z-30">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
             <div className="lg:col-span-2">
              <label htmlFor="search" className="block text-sm font-medium text-gray-300 mb-1">Search</label>
              <input
                id="search"
                type="text"
                placeholder="Search by title, genre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>
            {[ { id: 'category', label: 'Category', value: categoryFilter, setter: setCategoryFilter, options: categories },
              { id: 'genre', label: 'Genre', value: genreFilter, setter: setGenreFilter, options: genres },
              { id: 'year', label: 'Year', value: yearFilter, setter: setYearFilter, options: years },
              { id: 'language', label: 'Language', value: languageFilter, setter: setLanguageFilter, options: languages },
            ].map(filter => (
              <div key={filter.id}>
                <label htmlFor={filter.id} className="block text-sm font-medium text-gray-300 mb-1">{filter.label}</label>
                <select
                  id={filter.id}
                  value={filter.value}
                  onChange={(e) => filter.setter(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  {filter.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
            ))}
             <div className="lg:col-span-2 md:col-span-3 sm:col-span-2">
              <label htmlFor="sort" className="block text-sm font-medium text-gray-300 mb-1">Sort by</label>
              <select
                id="sort"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                <option value="newest">Newest Release</option>
                <option value="popular">Most Popular</option>
                <option value="az">A–Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Sections for each category */}
        <div className="space-y-16">
          {Object.keys(groupedMovies).length > 0 ? (
            ['Series', 'Short Film', 'Documentary'].map(category => {
              const moviesInCategory = groupedMovies[category];
              if (!moviesInCategory) return null;

              return (
                <section key={category}>
                  <h2 className="text-3xl font-bold text-white mb-6">{category}</h2>
                  <div className="flex overflow-x-auto space-x-6 pb-4">
                    {moviesInCategory.map(movie => (
                      <div key={movie.id} className="group relative flex-shrink-0 w-64 rounded-lg overflow-hidden shadow-lg cursor-pointer" onClick={() => handleCardClick(movie)}>
                        <img src={movie.thumbnail} alt={movie.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300" />
                        <div className="absolute top-2 right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-md z-10">{movie.category}</div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 p-4">
                          <h3 className="font-bold text-white">{movie.title}</h3>
                          <p className="text-xs text-gray-300">{movie.releaseYear}</p>
                        </div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center bg-black/50 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300">
                          <i className="fa-solid fa-play text-white text-2xl"></i>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500">No movies found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Video Modal */}
      {selectedMovie && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={handleCloseModal}>
          <div className="bg-gray-900 rounded-lg shadow-2xl w-full max-w-4xl aspect-video relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={handleCloseModal} className="absolute -top-3 -right-3 w-8 h-8 bg-white text-black rounded-full z-10 flex items-center justify-center text-xl font-bold">&times;</button>
            <iframe
              src={selectedMovie.trailerUrl}
              title={`${selectedMovie.title} Trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full rounded-lg"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default Movies;