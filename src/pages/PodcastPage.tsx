import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { podcastData } from './podcastData';

import CountdownTimer from '../components/CountdownTimer';

export const PodcastPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('latest');



  const categories = useMemo(() => ['All', ...new Set(podcastData.featured.map((p) => p.category))], []);

  const filteredPodcasts = useMemo(() => {
    let items = [...podcastData.featured];

    if (searchTerm) {
      items = items.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.host.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (categoryFilter !== 'All') {
      items = items.filter(p => p.category === categoryFilter);
    }

    if (sortOrder === 'latest') {
      // Assuming higher id is newer
      items.sort((a, b) => b.id - a.id);
    }

    return items;
  }, [searchTerm, categoryFilter, sortOrder]);



  useEffect(() => {
    const countDownDate = new Date("Oct 30, 2025 15:37:25").getTime();

    const x = setInterval(function() {
      const now = new Date().getTime();
      const distance = countDownDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      const daysEl = document.getElementById("days");
      const hoursEl = document.getElementById("hours");
      const minutesEl = document.getElementById("minutes");
      const secondsEl = document.getElementById("seconds");

      if (daysEl && hoursEl && minutesEl && secondsEl) {
        daysEl.innerHTML = days.toString();
        hoursEl.innerHTML = hours.toString();
        minutesEl.innerHTML = minutes.toString();
        secondsEl.innerHTML = seconds.toString();
      }

      if (distance < 0) {
        clearInterval(x);
        if (daysEl && hoursEl && minutesEl && secondsEl) {
          daysEl.innerHTML = "0";
          hoursEl.innerHTML = "0";
          minutesEl.innerHTML = "0";
          secondsEl.innerHTML = "0";
        }
      }
    }, 1000);

    return () => {
      clearInterval(x);
    };
  }, []);

  return (
    <div className="bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(https://picsum.photos/seed/p-hero/1920/1080)` }}></div>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white">Voices That <span className="text-yellow-400">Inspire</span>. Stories That <span className="text-yellow-400">Resonate</span>.</h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">Welcome to our podcast hub, where we explore the worlds of music, film, and creativity. Tune in for insightful conversations, expert interviews, and behind-the-scenes stories.</p>
          <button className="mt-8 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105">
            Browse Episodes
          </button>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="bg-gray-800 p-4 rounded-lg shadow-lg flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Search by title, guest, or topic..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-1/3 bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full md:w-1/4 bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full md:w-1/4 bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
            >
              <option value="latest">Latest</option>
            </select>
            <button onClick={() => { setSearchTerm(''); setCategoryFilter('All'); setSortOrder('latest'); }} className="w-full md:w-auto bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-md">
              Reset
            </button>
          </div>
        </div>
      </section>

      {/* Featured Podcast Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8">Featured Episodes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPodcasts.map(podcast => (
              <div key={podcast.id} className="group bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <iframe src={podcast.url} title={podcast.title} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-48"></iframe>
                <div className="p-4">
                  <h3 className="text-xl font-bold">{podcast.title}</h3>
                  <p className="text-gray-400">{podcast.host}</p>
                  <p className="text-gray-500 text-sm">{podcast.category} - {podcast.duration}</p>
                  <p className="text-gray-400 mt-2 text-sm">{podcast.description}</p>
                  <button className="mt-4 bg-yellow-500 text-black font-bold py-2 px-4 rounded-full text-sm">
                    Watch Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Podcast Categories Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8 text-center">Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {podcastData.categories.map(category => (
              <div key={category.name} className="group relative bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <img src={category.cover} alt={category.name} className="w-full h-48 object-cover" />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <h3 className="text-2xl font-bold text-white">{category.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hosts Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8 text-center">Our Hosts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {podcastData.hosts.map(host => (
              <div key={host.name} className="bg-gray-800 rounded-lg shadow-lg p-4 text-center transform hover:scale-105 transition-transform duration-300">
                <img src={host.image} alt={host.name} className="w-32 h-32 rounded-full mx-auto shadow-lg mb-4" />
                <h3 className="text-xl font-bold">{host.name}</h3>
                <p className="text-gray-400">{host.role}</p>
                <div className="flex justify-center gap-4 mt-4">
                  <a href={host.social.twitter} className="text-gray-400 hover:text-white"><i className="fa-brands fa-twitter fa-lg"></i></a>
                  <a href={host.social.instagram} className="text-gray-400 hover:text-white"><i className="fa-brands fa-instagram fa-lg"></i></a>
                  <a href={host.social.linkedin} className="text-gray-400 hover:text-white"><i className="fa-brands fa-linkedin fa-lg"></i></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Upcoming Episodes Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8 text-center">Upcoming Episodes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {podcastData.upcoming.map(episode => (
              <div key={episode.id} className="bg-gray-800 rounded-lg shadow-lg p-6 text-center">
                <img src={episode.cover} alt={episode.title} className="w-full h-48 object-cover rounded-lg mb-4" />
                <h3 className="text-xl font-bold">{episode.title}</h3>
                <p className="text-gray-400">with {episode.guest}</p>
                <CountdownTimer targetDate={episode.date} />
                <button className="mt-4 bg-yellow-500 text-black font-bold py-2 px-4 rounded-full text-sm">
                  Notify Me
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-5xl font-bold text-yellow-400">100+</h3>
              <p className="text-gray-400">Episodes Published</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold text-yellow-400">50K+</h3>
              <p className="text-gray-400">Total Streams</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold text-yellow-400">20+</h3>
              <p className="text-gray-400">Guests Featured</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold text-yellow-400">50+</h3>
              <p className="text-gray-400">Countries Reached</p>
            </div>
          </div>
        </div>
      </section>



      {/* Newsletter Subscription Section */}
      <section id="newsletter" className="py-12 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8">Subscribe for New Episode Alerts</h2>
          <form className="max-w-xl mx-auto">
            <div className="flex items-center">
              <input type="email" placeholder="Enter your email" className="w-full bg-gray-800 border border-gray-700 rounded-l-md py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500" />
              <button type="submit" className="bg-yellow-500 text-black font-bold py-3 px-6 rounded-r-md">Subscribe</button>
            </div>
          </form>
        </div>
      </section>

      {/* Behind the Scenes Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8 text-center">Behind the Scenes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {podcastData.behindTheScenes.map((item, index) => (
              <div key={index} className="relative">
                <img src={item.image} alt={item.caption} className="rounded-lg shadow-lg" />
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-4 text-white">
                  <p>{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-yellow-400 mb-8 text-center">What Listeners Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {podcastData.testimonials.map((testimonial, index) => (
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
          <h2 className="text-4xl font-bold text-white">Have a Story to Tell?</h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">Be our next guest or start your podcast with us.</p>
          <Link to="/contact">
            <button className="mt-8 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105">
              Become a Guest
            </button>
          </Link>
        </div>
      </section>


    </div>
  );
};
