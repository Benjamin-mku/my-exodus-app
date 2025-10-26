import React, { useState } from 'react';

const GalleryPage: React.FC = () => {
  const images = [
    '/images/artist performing.jpg',
    '/images/Bruce-Melodie.jpg',
    '/images/chris easy.jpg',
    '/images/img2.jpg',
    '/images/img3.jpg',
    '/images/j_comedy_show_1_-f5888.jpg',
    '/images/jj.png',
    '/images/lift image1.jpg',
    '/images/mixing vocals.jpg',
    '/images/Nel Ngabo.jpg',
    '/images/producers at work.jpg',
    '/images/studio1.jpg',
    '/images/stui.jpg',
    '/images/Tasha-Cobbs-Leonard-750x400.jpg',
    '/images/The-Ben.jpg',
    '/images/wizkid.jpg',
  ];

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const openModal = (image: string) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const showNextImage = () => {
    const currentIndex = images.indexOf(selectedImage!);
    const nextIndex = (currentIndex + 1) % images.length;
    setSelectedImage(images[nextIndex]);
  };

  const showPrevImage = () => {
    const currentIndex = images.indexOf(selectedImage!);
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setSelectedImage(images[prevIndex]);
  };

  return (
    <div className="bg-gray-950 text-white min-h-screen">
      <section className="relative h-[60vh] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(https://picsum.photos/seed/gallery-hero/1920/1080)` }}></div>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white">Our Gallery</h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">A glimpse into our world of creativity and passion.</p>
          <button className="mt-8 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105">
            Explore
          </button>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div key={index} className="group relative">
              <img src={image} alt={`Gallery image ${index + 1}`} className="w-full h-64 object-cover rounded-lg shadow-lg" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button onClick={() => openModal(image)} className="text-white text-lg border border-white rounded-full px-4 py-2 hover:bg-white hover:text-black transition-colors duration-300">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={closeModal}>
          <div className="bg-gray-900 rounded-lg shadow-2xl w-full max-w-4xl relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={closeModal} className="absolute -top-3 -right-3 w-8 h-8 bg-white text-black rounded-full z-10 flex items-center justify-center text-xl font-bold">&times;</button>
            <img src={selectedImage} alt="Full size" className="w-full h-full object-contain rounded-lg" />
            <button onClick={showPrevImage} className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-yellow-500 text-black rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold hover:bg-yellow-600 transition-colors duration-300">&larr;</button>
            <button onClick={showNextImage} className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-yellow-500 text-black rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold hover:bg-yellow-600 transition-colors duration-300">&rarr;</button>
            <a href={selectedImage!} download className="absolute bottom-4 right-4 bg-yellow-500 text-black rounded-full w-12 h-12 flex items-center justify-center text-lg font-bold hover:bg-yellow-600 transition-colors duration-300"><i className="fa-solid fa-download"></i></a>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
