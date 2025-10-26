import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import Loader from '../components/Loader';

const servicesData = [
  {
    icon: '🎬',
    image: '/images/services/film-production.jpeg',
    title: 'Film Production',
    description: 'Our full-service film production package takes your project from initial concept to final cut. We pride ourselves on our meticulous attention to detail and our commitment to bringing your vision to life on the big screen. Whether you\'re creating a feature film, a short film, a documentary, or a commercial, our team of experienced professionals will guide you through every step of the process.',
    overview: 'At Exodus Hub Studio, we specialize in delivering high-quality film production services that bring your creative vision to life. Whether you’re an artist, a brand, or a media project, we focus on creating immersive cinematic experiences that captivate audiences. From scriptwriting to post-production, we ensure every frame resonates with clarity, emotion, and professionalism.',
    subServices: [
      { title: 'Concept Development', icon: 'fa-solid fa-lightbulb', description: ['Brainstorming and scriptwriting to develop a clear, engaging story.', 'Storyboarding and shot planning to visualize every scene before filming.', 'Collaborative process to ensure your vision and goals are captured effectively.'] },
      { title: 'Cinematography', icon: 'fa-solid fa-video', description: ['High-quality filming with professional cameras, lenses, and lighting.', 'Creative camera angles, movement, and framing to enhance storytelling.', 'On-location or studio filming tailored to your project’s style and needs.'] },
      { title: 'Post-Production', icon: 'fa-solid fa-wand-magic-sparkles', description: ['Editing, sound design, and visual effects to bring your project to life.', 'Seamless integration of audio, visuals, and graphics for a polished final product.', 'Delivery in multiple formats for online platforms, broadcast, or cinema.'] },
      { title: 'Color Grading', icon: 'fa-solid fa-palette', description: ['Professional color correction to enhance mood, tone, and consistency.', 'Adjusting lighting, contrast, and hues for cinematic quality.', 'Ensures your film looks visually stunning on any screen or medium.'] },
    ],
    portfolio: {
      callToAction: 'Check out our latest film projects!',
      videoReels: [
        { title: 'Project A Reel', url: 'https://www.youtube.com/embed/8VmRUOmVed0' },
        { title: 'Project B Reel', url: 'https://www.youtube.com/embed/fKKJRfyvueo' },
        { title: 'Project C Reel', url: 'https://www.youtube.com/embed/1bKN7NeXV6g' },
        { title: 'Project D Reel', url: 'https://www.youtube.com/embed/fvPUju4SiAo' },
      ],
      audioSamples: [],
      beforeAfter: [],
      clientProjects: [
        { title: 'Client Project 1', description: 'A short film about a journey of self-discovery.' },
        { title: 'Client Project 2', description: 'A promotional video for a new tech startup.' },
      ],
    },
    testimonials: [
      { quote: 'Working with Exodus Hub was a game-changer. The film quality and creativity exceeded our expectations!', author: 'Client C' },
      { quote: 'Their professionalism and attention to detail made the filming process seamless.', author: 'Client D' },
    ],
    whyChooseUs: [
      'Experienced film producers and directors.',
      'Industry-standard equipment and software.',
      'Personalized approach to every project.',
      'Commitment to delivering exceptional video that elevates your brand or story.',
    ],
  },
  {
    icon: '🎵',
    image: '/images/services/music-production.jpg',
    title: 'Music Production',
    description: 'Crafting immersive audio experiences for artists, brands, and media projects, from recording to mastering.',
    overview: 'At Exodus Hub Studio, we specialize in delivering high-quality music production services that bring your creative vision to life. Whether you’re an artist, a brand, or a media project, we focus on creating immersive audio experiences that captivate audiences. From recording to mixing, mastering, and sound design, we ensure every note and beat resonates with clarity, emotion, and professionalism.',
    subServices: [
      { title: 'Audio Recording', icon: 'fa-solid fa-microphone', description: ['Professional recording of vocals, instruments, and ensembles.', 'State-of-the-art equipment and acoustic treatment for clean, polished sound.', 'Flexible recording sessions tailored to your schedule and project needs.'] },
      { title: 'Mixing & Mastering', icon: 'fa-solid fa-sliders', description: ['Balancing audio levels, EQ, compression, and effects for a cohesive track.', 'Mastering ensures your music sounds perfect on all platforms, from streaming services to broadcast media.', 'Attention to detail to enhance dynamics, clarity, and impact.'] },
      { title: 'Sound Design', icon: 'fa-solid fa-volume-high', description: ['Custom sound effects, textures, and atmospheres for music, film, and media projects.', 'Original sonic elements tailored to match the mood and style of your project.', 'Creative collaboration to make your project stand out sonically.'] },
      { title: 'Original Composition', icon: 'fa-solid fa-music', description: ['Writing and producing original music for films, advertisements, games, and personal projects.', 'Collaborative process to capture the intended emotion, style, and branding of your work.', 'Delivering compositions that are unique, memorable, and professionally produced.'] },
    ],
    portfolio: {
      callToAction: 'See our work in action!',
      videoReels: [],
      audioSamples: [
        { title: 'The Lighthouse', url: '/Brothers of the Heart - The Lighthouse (Live At Columbia, TN_2020) - GaitherVEVO.mp3' },
        { title: 'Lean On Me', url: '/Lean On Me  PASSION GOSPEL CHOIR  Stralend Kerstfeest - EO.mp3' },
        { title: 'Song Title 3', url: '#' },
        { title: 'Song Title 4', url: '#' },
      ],
      beforeAfter: [
        { title: 'Before and After: Mixing', beforeUrl: '#', afterUrl: '#' },
      ],
      clientProjects: [
        { title: 'Client Project 1', url: '#' },
      ],
    },
    testimonials: [
      { quote: 'Working with Exodus Hub was a game-changer. The sound quality and creativity exceeded our expectations!', author: 'Client A' },
      { quote: 'Their professionalism and attention to detail made the recording process seamless.', author: 'Client B' },
    ],
    whyChooseUs: [
      'Experienced music producers and sound engineers.',
      'Industry-standard equipment and software.',
      'Personalized approach to every project.',
      'Commitment to delivering exceptional audio that elevates your brand or music.',
    ],
  },
  {
    icon: '⚙️',
    image: '/images/services/equipment-rental.jpg',
    title: 'Equipment Rental',
    overview: 'Description for Equipment Rental',
    subServices: [],
    portfolio: {
      callToAction: '',
      videoReels: [],
      audioSamples: [],
      beforeAfter: [],
      clientProjects: [],
    },
    testimonials: [],
    whyChooseUs: [],
  },
  {
    icon: '🗓️',
    image: '/images/services/event-management.png',
    title: 'Event Management',
    overview: 'Description for Event Management',
    subServices: [],
    portfolio: {
      callToAction: '',
      videoReels: [],
      audioSamples: [],
      beforeAfter: [],
      clientProjects: [],
    },
    testimonials: [],
    whyChooseUs: [],
  },
  {
    icon: '📸',
    image: '/images/services/photo-studio.jpg',
    title: 'Photo Studio Services',
    description: 'Our state-of-the-art photo studio is the perfect place to bring your creative vision to life. We offer a wide range of services, including portrait photography, product photography, and fashion shoots. Our team of experienced photographers will work with you to create stunning images that will capture your unique style.',
    overview: 'Description for Photo Studio Services',
    subServices: [],
    portfolio: {
      callToAction: '',
      videoReels: [],
      audioSamples: [],
      beforeAfter: [],
      clientProjects: [],
    },
    testimonials: [],
    whyChooseUs: [],
  },
];

const ServiceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const service = servicesData.find((s) => s.title.toLowerCase().replace(/\s+/g, '-') === id);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('videos');

  const audioRef = useRef<HTMLAudioElement>(null);
  const [nowPlaying, setNowPlaying] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, [id]);

  const playAudio = (url: string) => {
    if (audioRef.current) {
      if (nowPlaying === url) {
        audioRef.current.pause();
        setNowPlaying(null);
      } else {
        audioRef.current.src = url;
        audioRef.current.play();
        setNowPlaying(url);
      }
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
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

  if (loading) {
    return <Loader />;
  }

  if (!service) {
    return <div>Service not found</div>;
  }

  return (
    <div className="bg-gray-950 text-white">
      <audio ref={audioRef} onTimeUpdate={handleTimeUpdate} onLoadedMetadata={handleLoadedMetadata} />
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden">
        {service.title === 'Film Production' ? (
          <video autoPlay loop muted className="absolute z-0 w-auto min-w-full min-h-full max-w-none">
            <source src="https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${service.image})` }}></div>
        )}
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white">
            {service.title === 'Music Production' ? (
              <>Music <span className="text-yellow-400">Production</span></>
            ) : service.title === 'Film Production' ? (
              <>Cinematic <span className="text-yellow-400">Storytelling</span></>
            ) : (
              service.title
            )}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">{service.description}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sticky Nav */}
          <aside className="lg:col-span-1 lg:sticky top-24 h-max">
            <nav className="bg-gray-900 p-6 rounded-lg shadow-lg">
              <ul className="space-y-4">
                <li><a href="#overview" className="block text-lg text-gray-300 hover:text-yellow-400 transition-colors">Overview</a></li>
                <li><a href="#services" className="block text-lg text-gray-300 hover:text-yellow-400 transition-colors">Services</a></li>
                <li><a href="#portfolio" className="block text-lg text-gray-300 hover:text-yellow-400 transition-colors">Portfolio</a></li>
                <li><a href="#testimonials" className="block text-lg text-gray-300 hover:text-yellow-400 transition-colors">Testimonials</a></li>
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            <section id="overview" className="mb-16 animate-fade-in-up">
              <h2 className="text-4xl font-bold text-yellow-400 mb-6">Overview</h2>
              <p className="text-gray-300 leading-relaxed">{service.overview}</p>
            </section>

            <section id="services" className="mb-16 animate-fade-in-up">
              <h2 className="text-4xl font-bold text-yellow-400 mb-6">What We Offer</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {service.subServices.map((sub, index) => (
                  <div key={index} className="bg-gray-900 p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
                    <h3 className="text-2xl font-bold mb-3 flex items-center"><i className={`fa-solid ${sub.icon} text-yellow-400 mr-3`}></i>{sub.title}</h3>
                    <ul className="space-y-2">
                      {sub.description.map((item, i) => <li key={i} className="flex items-start"><i className="fa-solid fa-check text-yellow-400 mr-3 mt-1"></i><span className="text-gray-400">{item}</span></li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section id="portfolio" className="mb-16 animate-fade-in-up">
              <h2 className="text-4xl font-bold text-yellow-400 mb-6">Our Work</h2>
              <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
                <div className="flex border-b border-gray-700 mb-6">
                  {service.portfolio.videoReels.length > 0 && <button onClick={() => setActiveTab('videos')} className={`py-2 px-4 text-lg ${activeTab === 'videos' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-400'}`}>Videos</button>}
                  {service.portfolio.audioSamples.length > 0 && <button onClick={() => setActiveTab('audio')} className={`py-2 px-4 text-lg ${activeTab === 'audio' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-400'}`}>Audio</button>}
                </div>
                <div>
                  {activeTab === 'videos' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {service.portfolio.videoReels.map((reel, index) => (
                        <div key={index}>
                          <iframe src={reel.url} title={reel.title} className="w-full h-64 rounded-lg" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                          <h4 className="mt-2 text-lg font-semibold">{reel.title}</h4>
                        </div>
                      ))}
                    </div>
                  )}
                  {activeTab === 'audio' && (
                    <div className="space-y-4">
                      {service.portfolio.audioSamples.map((sample, index) => (
                        <div key={index} className="bg-gray-800 p-4 rounded-lg">
                          <div className="flex items-center justify-between">
                            <p>{sample.title}</p>
                            <button onClick={() => playAudio(sample.url)} className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded-full">
                              <i className={`fa-solid ${nowPlaying === sample.url ? 'fa-pause' : 'fa-play'}`}></i>
                            </button>
                          </div>
                          {nowPlaying === sample.url && (
                            <div className="mt-4">
                              <div className="flex items-center gap-4">
                                <span>{formatTime(currentTime)}</span>
                                <input type="range" min="0" max={duration || 0} value={currentTime} onChange={handleSeek} className="w-full" />
                                <span>{formatTime(duration)}</span>
                              </div>
                              <div className="flex items-center gap-4 mt-2">
                                <i className="fa-solid fa-volume-down"></i>
                                <input type="range" min="0" max="1" step="0.1" defaultValue="1" onChange={(e) => { if (audioRef.current) { audioRef.current.volume = Number(e.target.value); } }} className="w-full" />
                                <i className="fa-solid fa-volume-up"></i>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>

            <section id="testimonials" className="animate-fade-in-up">
              <h2 className="text-4xl font-bold text-yellow-400 mb-6">What Our Clients Say</h2>
              <div className="space-y-6">
                {service.testimonials.map((testimonial, index) => (
                  <blockquote key={index} className="bg-gray-900 p-6 rounded-lg shadow-lg border-l-4 border-yellow-400">
                    <p className="text-gray-300 italic">"{testimonial.quote}"</p>
                    <cite className="block text-right mt-4 not-italic text-yellow-400">- {testimonial.author}</cite>
                  </blockquote>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 mt-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white">Ready to Start Your Project?</h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">Let's discuss how we can bring your vision to life. Contact us for a free consultation.</p>
          <Link to="/contact" className="mt-8 inline-block bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;
