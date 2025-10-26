import React, { useState, useEffect, useRef } from 'react';
import './Carousel.css';

interface CarouselButtonItem {
  text: string;
  link: string;
  primary: boolean;
  icon?: string;
}

interface CarouselItem {
  image: string;
  title: React.ReactNode;
  description: string;
  buttons: CarouselButtonItem[];
}

interface CarouselProps {
  items: CarouselItem[];
  height?: string;
}

const Carousel: React.FC<CarouselProps> = ({ items, height = '100vh' }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const autoplayInterval = 7000; // ms
  const progressIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    const startProgress = () => {
if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      const startTime = Date.now();
      progressIntervalRef.current = setInterval(() => {
        const elapsedTime = Date.now() - startTime;
        const currentProgress = (elapsedTime / autoplayInterval) * 100;
        if (currentProgress >= 100) {
if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
        } else {
          setProgress(currentProgress);
        }
      }, 50);
    };

    const slideInterval = setInterval(() => {
      handleNext();
    }, autoplayInterval);

    startProgress();

    return () => {
      clearInterval(slideInterval);
if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [activeIndex, items.length]);

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  };

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  const radius = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="carousel-container bg-gray-900" style={{ height }}>
      {/* Slides */}
      {items.map((item, index) => (
        <div
          key={index}
          className={`carousel-slide ${index === activeIndex ? 'active' : ''}`}
          style={{ backgroundImage: `url(${item.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/70 to-black/40"></div>
          <div className="relative z-10 container mx-auto px-4 h-full flex flex-col items-center justify-center text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
              {item.title}
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-200 leading-relaxed" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
              {item.description}
            </p>
            <div className="flex justify-center items-center space-x-4 mt-10">
              {item.buttons.map((button, btnIndex) => (
                <a key={btnIndex} href={button.link} className="group">
                  <button
                    className={button.primary
                      ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold tracking-wider py-3 px-8 rounded-full transition-all duration-300 ease-in-out flex items-center hover:-translate-y-1 hover:shadow-[0_10px_20px_-10px_rgba(255,193,7,0.7)]"
                      : "bg-transparent border-2 border-yellow-400 text-yellow-400 font-bold tracking-wider py-3 px-8 rounded-full transition-colors duration-300 ease-in-out flex items-center hover:bg-yellow-400 hover:text-gray-900"}
                  >
                    {button.icon && <i className={`${button.icon} mr-2`}></i>}
                    {button.text}
                  </button>
                </a>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button onClick={handlePrev} className="absolute top-1/2 left-4 transform -translate-y-1/2 z-20 bg-black/30 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-black/50 transition-colors"><i className="fa-solid fa-chevron-left"></i></button>
      <button onClick={handleNext} className="absolute top-1/2 right-4 transform -translate-y-1/2 z-20 bg-black/30 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-black/50 transition-colors"><i className="fa-solid fa-chevron-right"></i></button>

      {/* Dots with Progress */}
      <div className="carousel-dots">
        {items.map((_, index) => (
          <div key={index} className="dot-container" onClick={() => handleDotClick(index)}>
            <div className={`dot ${index === activeIndex ? 'active' : ''}`}></div>
            {index === activeIndex && (
              <svg className="progress-ring" width="18" height="18">
                <circle
                  className="progress-ring__circle"
                  strokeWidth="2"
                  fill="transparent"
                  r={radius}
                  cx="9"
                  cy="9"
                  style={{ strokeDasharray: circumference, strokeDashoffset }}
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;