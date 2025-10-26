import React, { useState, useEffect, useRef } from 'react';

interface StatProps {
  end: number;
  label: string;
  duration?: number; // in milliseconds
  icon?: string; // Emoji or icon class
}

const AnimatedNumber: React.FC<StatProps> = ({ end, label, duration = 2000, icon }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Disconnect once visible
        }
      },
      { threshold: 0.5 } // Trigger when 50% of the element is visible
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const increment = end / (duration / 10);
      const timer = setInterval(() => {
        start += increment;
        if (start > end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 10);

      return () => clearInterval(timer);
    }
  }, [end, duration, isVisible]);

  return (
    <div ref={ref} className="flex flex-col items-center p-4">
      {icon && <div className="text-5xl text-yellow-400 mb-4"><i className={icon}></i></div>}
      <div className="text-6xl font-extrabold text-white">{count}+</div>
      <div className="text-xl text-gray-300 mt-2">{label}</div>
    </div>
  );
};

const statsData = [
  { end: 150, label: 'Projects Completed', icon: 'fa-solid fa-check-circle' }, // Replace with actual icon class
  { end: 20, label: 'Years in Business', icon: 'fa-solid fa-calendar-alt' }, // Replace with actual icon class
  { end: 500, label: 'Happy Clients', icon: 'fa-solid fa-users' }, // Replace with actual icon class
  { end: 100, label: 'Awards Won', icon: 'fa-solid fa-trophy' }, // Replace with actual icon class
];

const Stats: React.FC = () => {
  return (
    <section id="stats" className="py-12 bg-gray-900 text-white animate-fade-in">
      <div className="container mx-auto px-4 text-center">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">Our <span className="text-yellow-400">Achievements</span></h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4 rounded"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, index) => (
            <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
              <AnimatedNumber {...stat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
