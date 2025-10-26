import React from 'react';
import Carousel from '../components/Carousel';
import Testimonials from '../components/Testimonials';
import Partners from '../components/Partners';
import Stats from '../components/Stats';
import Services from '../components/Services';
import { portfolioData } from '../components/Portfolio'; // Import portfolioData

// NOTE: Type definitions are now in Home.tsx to resolve a previous import issue.
interface CarouselButtonItem {
  text: string;
  link: string;
  primary: boolean;
}

interface CarouselItem {
  image: string;
  title: React.ReactNode;
  description: string;
  buttons: CarouselButtonItem[];
}

const Home: React.FC = () => {
  // Define items for the hero carousel
  const heroCarouselItems: CarouselItem[] = [
    {
      image: '/images/img2.jpg',
      title: (<>Your Vision, Our <span className="text-yellow-400">Craft</span></>),
      description: 'Crafting unparalleled audio and visual experiences that captivate and inspire. Let us bring your ideas to life.',
      buttons: [
        { text: 'Discover Our Work', link: '/portfolio', primary: true },
        { text: 'Start Your Project', link: '/contact', primary: false },
      ],
    },
    {
      image: '/images/img3.jpg',
      title: (<>Unleash Your <span className="text-yellow-400">Potential</span></>),
      description: 'State-of-the-art facilities and a passionate team ready to bring your unique story to life. Explore our services.',
      buttons: [
        { text: 'Explore Services', link: '/services', primary: true },
        { text: 'Get a Free Quote', link: '/contact', primary: false },
      ],
    },
    {
      image: '/images/studio1.jpg',
      title: (<>Precision in Every <span className="text-yellow-400">Detail</span></>),
      description: 'Experience the pinnacle of audio and video production with our world-class equipment and seasoned engineers.',
      buttons: [
        { text: 'View Equipment', link: '/equipments', primary: true },
        { text: 'Book a Session', link: '/contact', primary: false },
      ],
    },
    {
      image: '/images/stui.jpg',
      title: (<>Stories That <span className="text-yellow-400">Move</span></>),
      description: 'From cinematic masterpieces to compelling commercials, we produce visuals that leave a lasting impact. Collaborate with us.',
      buttons: [
        { text: 'Our Film Projects', link: '/movies', primary: true },
        { text: 'Collaborate With Us', link: '/contact', primary: false },
      ],
    },
  ];

  // Map portfolioData to CarouselItem format for the Portfolio Showcase section
  const portfolioCarouselItems: CarouselItem[] = portfolioData.map(item => ({
    image: item.image,
    title: item.title,
    description: `Category: ${item.category}. Explore this project and more.`, // Placeholder description
    buttons: [
      {
        text: 'View Project',
        link: '/portfolio', // Link to the general portfolio page for now
        primary: true,
      },
    ],
  }));

  return (
    <div className="bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="relative z-20 w-full h-full flex items-center justify-center">
          <Carousel items={heroCarouselItems} />
        </div>
      </section>

      <main className="container mx-auto px-4 py-16">
        {/* Services Section */}
        <Services />

        {/* Why Choose Us Section */}
        <section className="py-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Why Choose <span className="text-yellow-400">Us?</span></h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4 rounded"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg">
              <div className="text-yellow-500 mb-4"><i className="fas fa-cogs fa-3x"></i></div>
              <h3 className="text-2xl font-bold mb-2">World-Class Gear</h3>
              <p className="text-gray-400">Access our extensive inventory of industry-standard equipment for unparalleled quality.</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg">
              <div className="text-yellow-500 mb-4"><i className="fas fa-users fa-3x"></i></div>
              <h3 className="text-2xl font-bold mb-2">Expert Team</h3>
              <p className="text-gray-400">Our team of seasoned producers, engineers, and creatives are here to guide your project.</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg">
              <div className="text-yellow-500 mb-4"><i className="fas fa-trophy fa-3x"></i></div>
              <h3 className="text-2xl font-bold mb-2">Proven Results</h3>
              <p className="text-gray-400">We have a track record of delivering exceptional results for a diverse range of clients.</p>
            </div>
          </div>
        </section>

        {/* Portfolio Showcase */}
        <section className="py-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Our <span className="text-yellow-400">Work</span></h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4 rounded"></div>
          </div>
          <Carousel items={portfolioCarouselItems} height="70vh" />
        </section>

        {/* Stats Section */}
        <Stats />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Partners Section */}
        <Partners />

        {/* Final CTA Section */}
        <section className="py-16 mt-16 bg-gray-800 rounded-lg shadow-lg text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to start your next <span className="text-yellow-400">project?</span></h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-8">Let's collaborate to bring your creative vision to life. Contact us today to get started.</p>
          <a href="/contact" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105">
            Get in Touch
          </a>
        </section>
      </main>
    </div>
  );
};

export default Home;
