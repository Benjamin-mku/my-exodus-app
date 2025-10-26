import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { musicData } from './musicData';

const MusicPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [genreFilter, setGenreFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');

  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTrack, setCurrentTrack] = useState(musicData.featured[currentTrackIndex]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const [discoCat, setDiscoCat] = useState('All');
  const [discoYear, setDiscoYear] = useState('All');

  const audioRef = useRef<HTMLAudioElement>(null);

  const genres = useMemo(() => ['All', ...new Set(musicData.featured.map((t) => t.genre))], []);
  const discoYears = useMemo(() => ['All', ...new Set(musicData.discography.map((d) => d.year.toString()))], []);
  const discoCats = ['All', 'Album', 'EP', 'Single'];

  const filteredMusic = useMemo(() => {
    let items = [...musicData.featured];

    if (searchTerm) {
      items = items.filter(t => t.title.toLowerCase().includes(searchTerm.toLowerCase()) || t.artist.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (genreFilter !== 'All') {
      items = items.filter(t => t.genre === genreFilter);
    }

    if (sortOrder === 'newest') {
      // Assuming higher id is newer
      items.sort((a, b) => b.id - a.id);
    } else if (sortOrder === 'az') {
      items.sort((a, b) => a.title.localeCompare(b.title));
    }

    return items;
  }, [searchTerm, genreFilter, sortOrder]);

  const filteredDiscography = useMemo(() => {
    let items = [...musicData.discography];

    if (discoCat !== 'All') {
      items = items.filter(d => d.type === discoCat);
    }

    if (discoYear !== 'All') {
      items = items.filter(d => d.year.toString() === discoYear);
    }

    return items;
  }, [discoCat, discoYear]);

  const recommendedTracks = useMemo(() => {
    return musicData.featured.filter(
      (track) => track.genre === currentTrack.genre && track.id !== currentTrack.id
    );
  }, [currentTrack]);

  useEffect(() => {
    setCurrentTrack(filteredMusic[currentTrackIndex]);
  }, [currentTrackIndex, filteredMusic]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNextTrack = () => {
    setCurrentTrackIndex((prevIndex) => (prevIndex + 1) % filteredMusic.length);
  };

  const handlePrevTrack = () => {
    setCurrentTrackIndex((prevIndex) => (prevIndex - 1 + filteredMusic.length) % filteredMusic.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    handleNextTrack();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      audioRef.current.currentTime = Number(e.target.value);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="bg-gray-950 text-white">
      <audio ref={audioRef} src={currentTrack.url} onTimeUpdate={handleTimeUpdate} onEnded={handleEnded} />
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(/images/Music1.jpg)` }}></div>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white">Where <span className="text-yellow-400">Rhythm</span> Meets <span className="text-yellow-400">Emotion</span></h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">Explore our world of sound, where every note tells a story. We are dedicated to producing high-quality music that resonates with your soul.</p>
          <button className="mt-8 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105">
            Explore Tracks
          </button>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="bg-gray-800 p-4 rounded-lg shadow-lg flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Search by title or artist..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-1/3 bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <select
              value={genreFilter}
              onChange={(e) => setGenreFilter(e.target.value)}
              className="w-full md:w-1/4 bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              {genres.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full md:w-1/4 bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              <option value="newest">Newest</option>
              <option value="az">A-Z</option>
            </select>
            <button onClick={() => { setSearchTerm(''); setGenreFilter('All'); setSortOrder('newest'); }} className="w-full md:w-auto bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-md">
              Reset
            </button>
          </div>
        </div>
      </section>

      {/* Featured Music Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl font-bold text-yellow-400">Featured Tracks</h2>
            <Link to="/music/all" className="text-yellow-400 hover:underline">View All Music</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredMusic.map(track => {
              const artist = musicData.artists.find(a => a.name === track.artist);
              return (
                <div key={track.id} className="group bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col">
                  <img src={artist ? artist.image : track.cover} alt={track.title} className="w-full h-32 object-cover" />
                  <div className="p-4 flex flex-col flex-grow">
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold">{track.title}</h3>
                      <p className="text-gray-400">{track.artist}</p>
                      <p className="text-gray-500 text-sm">{track.genre} - {track.year}</p>
                      <p className="text-gray-400 mt-2 text-sm">{track.description}</p>
                    </div>
                    <div className="flex items-center mt-4">
                      <button onClick={() => { setCurrentTrack(track); setIsPlaying(true); }} className="bg-yellow-500 text-black font-bold py-2 px-4 rounded-full self-start flex items-center">
                        <i className="fa-solid fa-play mr-2"></i>
                        Listen Now
                      </button>
                      <a href={track.url} download className="bg-gray-700 text-white rounded-full w-10 h-10 flex items-center justify-center ml-4 hover:bg-gray-600 transition-colors duration-300"><i className="fa-solid fa-download"></i></a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Artist Collaboration Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl font-bold text-yellow-400 text-center">Our Artists</h2>
            <Link to="/music/artists" className="text-yellow-400 hover:underline">View All Artists</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {musicData.artists.map(artist => (
              <div key={artist.name} className="text-center">
                <img src={artist.image} alt={artist.name} className="w-48 h-48 rounded-full mx-auto shadow-lg mb-4" />
                <h3 className="text-2xl font-bold">{artist.name}</h3>
                <p className="text-gray-400">{artist.genre}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Highlights */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-5xl font-bold text-yellow-400">150+</h3>
              <p className="text-gray-400">Tracks Produced</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold text-yellow-400">50+</h3>
              <p className="text-gray-400">Artists Recorded</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold text-yellow-400">10+</h3>
              <p className="text-gray-400">Awards Won</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold text-yellow-400">1M+</h3>
              <p className="text-gray-400">Streams Achieved</p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Integration Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8">Listen On</h2>
          <div className="flex justify-center gap-8">
            <a href="#" className="text-6xl text-green-500 hover:text-green-400"><i className="fa-brands fa-spotify"></i></a>
            <a href="#" className="text-6xl text-purple-500 hover:text-purple-400"><i className="fa-brands fa-apple"></i></a>
            <a href="#" className="text-6xl text-red-500 hover:text-red-400"><i className="fa-brands fa-youtube"></i></a>
            <a href="#" className="text-6xl text-orange-500 hover:text-orange-400"><i className="fa-brands fa-soundcloud"></i></a>
          </div>
        </div>
      </section>

      {/* Discography Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8">Discography</h2>
          <div className="flex justify-center gap-4 mb-8">
            {discoCats.map(cat => (
              <button key={cat} onClick={() => setDiscoCat(cat)} className={`py-2 px-5 rounded-full text-base font-semibold transition-colors duration-300 ${discoCat === cat ? 'bg-yellow-500 text-black' : 'bg-gray-800 text-white hover:bg-yellow-500/20'}`}>
                {cat}
              </button>
            ))}
            <select value={discoYear} onChange={(e) => setDiscoYear(e.target.value)} className="bg-gray-800 border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500">
              {discoYears.map(year => <option key={year} value={year}>{year}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredDiscography.map(item => (
              <div key={item.id} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <img src={item.cover} alt={item.title} className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-gray-400">{item.artist} - {item.year}</p>
                  <p className="text-gray-500 text-sm">{item.credits}</p>
                  <div className="flex gap-4 mt-4">
                    <a href={item.links.spotify} target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-400"><i className="fa-brands fa-spotify fa-2x"></i></a>
                    <a href={item.links.apple} target="_blank" rel="noopener noreferrer" className="text-red-500 hover:text-red-400"><i className="fa-brands fa-apple fa-2x"></i></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Behind the Scenes */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8 text-center">Behind the Scenes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {musicData.behindTheScenes.map((item, index) => (
              <div key={index} className="relative">
                {item.type === 'image' ? (
                  <img src={item.src} alt={item.caption} className="rounded-lg shadow-lg" />
                ) : (
                  <iframe src={item.src} title={item.caption} className="w-full h-64 rounded-lg" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-4 text-white">
                  <p>{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Tracks Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {recommendedTracks.map(track => (
              <div key={track.id} className="group bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col">
                <img src={track.cover} alt={track.title} className="w-full h-32 object-cover" />
                <div className="p-4 flex flex-col flex-grow">
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold">{track.title}</h3>
                    <p className="text-gray-400">{track.artist}</p>
                  </div>
                  <button onClick={() => { setCurrentTrack(track); setIsPlaying(true); }} className="bg-yellow-500 text-black font-bold py-2 px-4 rounded-full mt-4 self-start flex items-center">
                    <i className="fa-solid fa-play mr-2"></i>
                    Listen Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8 text-center">What Artists Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {musicData.testimonials.map((testimonial, index) => (
              <blockquote key={index} className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <p className="text-lg italic text-gray-300">"{testimonial.quote}"</p>
                <cite className="block text-right mt-4 not-italic text-yellow-400">- {testimonial.author}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white">Ready to Record Your Next Hit?</h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">Work with our award-winning producers to bring your music to life.</p>
          <Link to="/contact">
            <button className="mt-8 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105">
              Book a Session
            </button>
          </Link>
        </div>
      </section>

      {/* Sticky Music Player */}
      <div className="sticky bottom-0 left-0 right-0 bg-gray-800 p-4 shadow-lg flex items-center justify-between z-50">
        <div className="flex items-center gap-4">
          <img src={currentTrack.cover} alt={currentTrack.title} className="w-16 h-16 rounded-md" />
          <div>
            <h3 className="text-lg font-bold">{currentTrack.title}</h3>
            <p className="text-gray-400">{currentTrack.artist} - {currentTrack.album}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 w-1/2">
          <button onClick={handlePrevTrack} className="text-white">
            <i className="fa-solid fa-backward text-2xl"></i>
          </button>
          <button onClick={handlePlayPause} className="text-white">
            <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'} text-2xl`}></i>
          </button>
          <button onClick={handleNextTrack} className="text-white">
            <i className="fa-solid fa-forward text-2xl"></i>
          </button>
          <span>{formatTime(currentTime)}</span>
          <input type="range" min="0" max={duration || 0} value={currentTime} onChange={handleSeek} className="w-full" />
          <span>{formatTime(duration)}</span>
          <i className="fa-solid fa-volume-down"></i>
          <input type="range" min="0" max="1" step="0.1" defaultValue="1" onChange={(e) => { if (audioRef.current) { audioRef.current.volume = Number(e.target.value); } }} className="w-1/4" />
          <i className="fa-solid fa-volume-up"></i>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default MusicPage;
