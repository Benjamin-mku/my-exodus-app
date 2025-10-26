import React, { useState } from 'react';
import Services from '../components/Services';

const faqData = [
  { question: 'What is the typical turnaround time for a project?', answer: 'The timeline varies depending on the scope of the project. We work closely with you to establish a realistic schedule.' },
  { question: 'How do you handle revisions?', answer: 'We have a structured revision process to ensure your feedback is incorporated effectively.' },
  { question: 'Do you offer custom packages?', answer: 'Yes, we can create a custom package tailored to your specific needs and budget.' },
  { question: 'What kind of equipment do you use?', answer: 'We use state-of-the-art equipment to ensure the highest quality for all our productions.' },
];

const ServicesPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="bg-gray-950 text-white">
      {/* Hero Section with Video */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <video autoPlay loop muted className="absolute z-0 w-auto min-w-full min-h-full max-w-none">
          <source src="https://picsum.photos/id/10/1920/1080" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white">Our <span className="text-yellow-400">Services</span></h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">From concept to completion, we offer a comprehensive suite of services to bring your creative vision to life.</p>
        </div>
      </section>

      <Services />

      {/* How It Works Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12 text-yellow-400">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center animate-fade-in-up">
              <div className="w-24 h-24 flex items-center justify-center bg-gray-800 rounded-full text-yellow-400 text-4xl mb-4">1</div>
              <h3 className="text-2xl font-semibold mb-2">Consultation</h3>
              <p className="text-gray-400">We start by understanding your vision, goals, and requirements to ensure we are aligned from the beginning.</p>
            </div>
            <div className="flex flex-col items-center animate-fade-in-up animation-delay-200">
              <div className="w-24 h-24 flex items-center justify-center bg-gray-800 rounded-full text-yellow-400 text-4xl mb-4">2</div>
              <h3 className="text-2xl font-semibold mb-2">Production</h3>
              <p className="text-gray-400">Our team of experts gets to work, using their creativity and technical skills to bring your project to life.</p>
            </div>
            <div className="flex flex-col items-center animate-fade-in-up animation-delay-400">
              <div className="w-24 h-24 flex items-center justify-center bg-gray-800 rounded-full text-yellow-400 text-4xl mb-4">3</div>
              <h3 className="text-2xl font-semibold mb-2">Delivery</h3>
              <p className="text-gray-400">We deliver the final product, ensuring it meets your expectations and is ready for your audience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-yellow-400">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto">
            {faqData.map((faq, index) => (
              <div key={index} className="border-b border-gray-700 py-4">
                <button onClick={() => toggleFaq(index)} className="w-full flex justify-between items-center text-left">
                  <span className="text-lg font-semibold">{faq.question}</span>
                  <i className={`fa-solid fa-chevron-down transition-transform ${openFaq === index ? 'rotate-180' : ''}`}></i>
                </button>
                {openFaq === index && (
                  <div className="mt-4 text-gray-400 animate-fade-in">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
