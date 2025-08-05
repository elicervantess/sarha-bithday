'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Photo {
  src: string;
  alt: string;
}

interface PhotoCollageProps {
  photos: Photo[];
}

export default function PhotoCollage({ photos }: PhotoCollageProps) {
  const [mounted, setMounted] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || photos.length === 0) return;

    const interval = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [mounted, photos.length]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-0 opacity-20">
      {/* Collage de fotos flotantes */}
      <div className="absolute inset-0 overflow-hidden">
        {photos.map((photo, index) => {
          const isActive = index === currentPhotoIndex;
          const position = {
            top: `${Math.sin(index * 0.5) * 20 + 50}%`,
            left: `${Math.cos(index * 0.7) * 30 + 50}%`,
            transform: `translate(-50%, -50%) rotate(${Math.sin(index) * 15}deg) scale(${isActive ? 1.2 : 0.8})`,
          };

          return (
            <div
              key={index}
              className={`absolute transition-all duration-1000 ${
                isActive ? 'opacity-100 z-10' : 'opacity-30'
              }`}
              style={position}
            >
              <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden shadow-lg border-4 border-white/50">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover filter blur-sm"
                  sizes="(max-width: 768px) 128px, 160px"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-purple-500/20" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Efectos de brillo adicionales */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => {
          // Valores fijos predefinidos para evitar problemas de hidratación
          const sparkles = [
            { top: 20, left: 15, duration: 2.5 },
            { top: 60, left: 80, duration: 3.2 },
            { top: 30, left: 45, duration: 2.8 },
            { top: 80, left: 25, duration: 3.5 },
            { top: 45, left: 70, duration: 2.2 }
          ];
          
          const sparkle = sparkles[i] || sparkles[0];
          
          return (
            <div
              key={i}
              className={`absolute w-2 h-2 bg-yellow-300 rounded-full animate-pulse`}
              style={{
                top: `${sparkle.top}%`,
                left: `${sparkle.left}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${sparkle.duration}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
