
import React, { useState, useEffect } from 'react';
import { GALLERY_IMAGES } from '../constants';
import type { GalleryImage } from '../types';

const XIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

const GalleryPage: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching images from an API to demonstrate the loader
    setLoading(true);
    const timer = setTimeout(() => {
      setImages(GALLERY_IMAGES);
      setLoading(false);
    }, 1500); // Simulate a 1.5 second network delay

    return () => clearTimeout(timer); // Cleanup timer on component unmount
  }, []);

  const openModal = (image: GalleryImage) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const SkeletonLoader = () => (
    <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
      {[...Array(8)].map((_, index) => (
        <div key={index} className="bg-gray-200 rounded-lg animate-pulse break-inside-avoid">
          {/* Use padding-top to create an aspect ratio box, varying heights for masonry effect */}
          <div style={{ paddingTop: `${[100, 150, 125, 80][index % 4]}%` }} />
        </div>
      ))}
    </div>
  );

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif text-primary font-bold">Floral Inspirations</h1>
        <p className="mt-2 text-lg text-text/80 max-w-2xl mx-auto">A collection of beautiful moments and arrangements to inspire you.</p>
      </div>
      
      {loading ? (
        <SkeletonLoader />
      ) : (
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((image) => (
            <div 
              key={image.id} 
              className="group cursor-pointer overflow-hidden rounded-lg shadow-md break-inside-avoid animate-fade-in"
              onClick={() => openModal(image)}
              role="button"
              aria-label={`View image: ${image.alt}`}
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && openModal(image)}
            >
              <img 
                src={image.src}
                alt={image.alt}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      )}

      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="image-modal-description"
        >
          <div 
            className="relative bg-background rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col" 
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={closeModal}
              className="absolute -top-4 -right-4 text-white bg-primary rounded-full p-2 z-10 hover:bg-primary/80 transition-colors"
              aria-label="Close image view"
            >
              <XIcon className="w-6 h-6" />
            </button>
            <div className="overflow-auto">
                <img 
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="w-full h-auto object-contain rounded-t-lg"
                />
                <div className="p-6">
                    <p id="image-modal-description" className="text-text/90 text-center">{selectedImage.description}</p>
                </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
