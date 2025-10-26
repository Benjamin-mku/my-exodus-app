import React, { useState, useEffect } from 'react';

const testimonialsData = [
  {
    quote: "Exodus Hub Studio transformed our vision into a breathtaking reality. Their professionalism and creativity are unmatched!",
    name: "Jane Doe",
    title: "CEO, Creative Solutions",
    image: "https://picsum.photos/100/100?random=1"
  },
  {
    quote: "The team at Exodus Hub is incredibly talented. They delivered an outstanding music video that exceeded all our expectations.",
    name: "John Smith",
    title: "Musician",
    image: "https://picsum.photos/100/100?random=2"
  },
  {
    quote: "From concept to execution, Exodus Hub Studio provided exceptional service. Our event was a huge success thanks to their meticulous planning.",
    name: "Emily White",
    title: "Event Organizer",
    image: "https://picsum.photos/100/100?random=3"
  },
  {
    quote: "Working with Exodus Hub was a dream. Their attention to detail and commitment to quality is second to none.",
    name: "Michael Brown",
    title: "Film Director",
    image: "https://picsum.photos/100/100?random=4"
  },
  {
    quote: "The best production studio I have ever worked with. Their equipment is top-notch and the staff is incredibly supportive.",
    name: "Sarah Green",
    title: "Independent Artist",
    image: "https://picsum.photos/100/100?random=5"
  },
  {
    quote: "Exodus Hub helped us create a podcast that has reached thousands of listeners. Their expertise in audio production is phenomenal.",
    name: "David Lee",
    title: "Podcast Host",
    image: "https://picsum.photos/100/100?random=6"
  },
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const testimonials = [testimonialsData[testimonialsData.length - 1], ...testimonialsData, testimonialsData[0]];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (currentIndex === testimonials.length - 1) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(1);
      }, 500);
    } else if (currentIndex === 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(testimonials.length - 2);
      }, 500);
    }
    if (currentIndex === 1 || currentIndex === testimonials.length - 2) {
        setTimeout(() => {
            setIsTransitioning(true);
        }, 50);
    }
  }, [currentIndex, testimonials.length]);

  return (
    <section id="testimonials" className="py-12 bg-gray-950 text-white animate-fade-in">
      <div className="container mx-auto px-4 text-center">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">What Our <span className="text-yellow-400">Clients Say</span></h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4 rounded"></div>
        </div>
        <div className="overflow-hidden relative">
          <div
            className={`flex ${isTransitioning ? 'transition-transform duration-500 ease-in-out' : ''}`}
            style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 p-3"
              >
                <div className="bg-gray-800 p-6 rounded-xl shadow-lg transition-all duration-500 hover:shadow-xl transform hover:scale-103 border-t-4 border-yellow-500 flex flex-col items-center h-full">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-20 h-20 rounded-full object-cover mb-4 border-4 border-yellow-500"
                  />
                  <p className="text-base italic mb-4 flex-grow">"{testimonial.quote}"</p>
                  <h3 className="text-lg font-bold text-yellow-400">{testimonial.name}</h3>
                  <p className="text-gray-400 text-base">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
