'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Heart, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface Photo {
  src: string;
  alt: string;
  caption?: string;
}

interface PhotoGalleryProps {
  photos: Photo[];
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const openModal = (index: number) => {
    setSelectedPhoto(index);
  };

  const closeModal = () => {
    setSelectedPhoto(null);
  };

  const nextPhoto = () => {
    if (selectedPhoto !== null) {
      setSelectedPhoto((selectedPhoto + 1) % photos.length);
    }
  };

  const prevPhoto = () => {
    if (selectedPhoto !== null) {
      setSelectedPhoto(selectedPhoto === 0 ? photos.length - 1 : selectedPhoto - 1);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {photos.map((photo, index) => (
          <div
            key={index}
            className="group relative cursor-pointer transform transition-all duration-300 hover:scale-105"
            onClick={() => openModal(index)}
          >
            {/* Marco decorativo */}
            <div className="absolute -inset-4 bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 rounded-3xl blur-lg opacity-60 group-hover:opacity-80 transition-opacity animate-pulse-slow"></div>
            
            {/* Foto */}
            <div className="relative bg-white rounded-2xl p-4 shadow-2xl">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={400}
                height={300}
                className="rounded-xl w-full h-64 object-cover shadow-lg"
              />
              
              {/* Elementos decorativos */}
              <div className="absolute -top-2 -right-2 bg-pink-500 text-white p-2 rounded-full shadow-lg animate-bounce">
                <Heart className="w-4 h-4" />
              </div>
              
              {/* Overlay con efecto hover */}
              <div className="absolute inset-4 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-xl flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-center">
                  <p className="text-lg font-semibold">Ver en grande</p>
                </div>
              </div>
              
              {/* Caption */}
              {photo.caption && (
                <div className="mt-3 text-center">
                  <p className="text-gray-700 font-medium">{photo.caption}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal para vista ampliada */}
      {selectedPhoto !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            {/* Botón cerrar */}
            <button
              onClick={closeModal}
              className="absolute -top-4 -right-4 bg-white text-black p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>
            
            {/* Botones de navegación */}
            {photos.length > 1 && (
              <>
                <button
                  onClick={prevPhoto}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 text-black p-3 rounded-full shadow-lg hover:bg-opacity-100 transition-all"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                
                <button
                  onClick={nextPhoto}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 text-black p-3 rounded-full shadow-lg hover:bg-opacity-100 transition-all"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
            
            {/* Imagen ampliada */}
            <div className="bg-white rounded-2xl p-6 shadow-2xl">
              <Image
                src={photos[selectedPhoto].src}
                alt={photos[selectedPhoto].alt}
                width={800}
                height={600}
                className="rounded-xl w-full h-auto object-contain max-h-[70vh]"
              />
              
              {photos[selectedPhoto].caption && (
                <div className="mt-4 text-center">
                  <p className="text-gray-700 text-lg font-medium">
                    {photos[selectedPhoto].caption}
                  </p>
                </div>
              )}
            </div>
            
            {/* Indicador de posición */}
            {photos.length > 1 && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-80 px-4 py-2 rounded-full">
                <span className="text-black font-medium">
                  {selectedPhoto + 1} de {photos.length}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
