'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Heart, Sparkles, Gift, Cake, Music, Star, Calendar, MapPin } from 'lucide-react';
import ParticleEffect from '../components/ParticleEffect';
import RotatingMessages from '../components/RotatingMessages';
import PhotoGallery from '../components/PhotoGallery';
import PhotoCollage from '../components/PhotoCollage';
import { MagicalButtonCollection } from '../components/MagicalButton';
import MemoryCarousel from '../components/MemoryCarousel';
import MusicPlayer from '../components/MusicPlayer';
import WishesSection from '../components/WishesSection';

export default function HomePage() {
  const [showFireworks, setShowFireworks] = useState(false);
  const [showSpecialMessage, setShowSpecialMessage] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  const photos = [
    { 
      src: '/mamiraquel.jpg', 
      alt: 'Sarha - Momento especial',
      caption: 'Nuestra querida Sarha 💕'
    },
    { 
      src: '/IMG_6519.jpg', 
      alt: 'Sarha - Recuerdo hermoso',
      caption: 'Sonrisas que iluminan nuestros días ✨'
    },
    { 
      src: '/IMG_6520.jpg', 
      alt: 'Sarha - Momento familiar',
      caption: 'Momentos preciosos en familia 💝'
    },
    { 
      src: '/IMG_6521.jpg', 
      alt: 'Sarha - Celebración',
      caption: 'Celebrando la vida y el amor 🎉'
    },
    { 
      src: '/IMG_6522.jpg', 
      alt: 'Sarha - Alegría',
      caption: 'Tu alegría es nuestro tesoro 🌟'
    },
    { 
      src: '/IMG_6523.jpg', 
      alt: 'Sarha - Felicidad',
      caption: 'Radiando felicidad y sabiduría 🌸'
    },
    { 
      src: '/IMG_6524.jpg', 
      alt: 'Sarha - Amor maternal',
      caption: 'El amor más puro y verdadero �'
    },
    { 
      src: '/IMG_6525.jpg', 
      alt: 'Sarha - Bondad',
      caption: 'Tu bondad inspira a todos 🦋'
    },
    { 
      src: '/IMG_6526.jpg', 
      alt: 'Sarha - Sabiduría',
      caption: 'Sabiduría y dulzura en una sola persona 🌺'
    },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCelebrate = () => {
    setShowFireworks(true);
    setShowSpecialMessage(true);
    setTimeout(() => {
      setShowFireworks(false);
      setShowSpecialMessage(false);
    }, 3000);
  };

  useEffect(() => {
    if (!mounted) return;
    
    const timer = setTimeout(() => {
      setShowSpecialMessage(true);
      setTimeout(() => setShowSpecialMessage(false), 2000);
    }, 1000);

    return () => clearTimeout(timer);
  }, [mounted]);

  // Componente decorativo con elementos fijos para evitar hydration issues
  const DecorativeElements = () => {
    if (!mounted) return null;
    
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Elementos de corazones fijos */}
        <div className="absolute top-[10%] left-[20%] animate-float opacity-60">
          <Heart className="text-pink-300 w-4 h-4" />
        </div>
        <div className="absolute top-[30%] left-[80%] animate-float opacity-60" style={{ animationDelay: '1s' }}>
          <Heart className="text-pink-300 w-4 h-4" />
        </div>
        <div className="absolute top-[60%] left-[15%] animate-float opacity-60" style={{ animationDelay: '2s' }}>
          <Heart className="text-pink-300 w-4 h-4" />
        </div>
        <div className="absolute top-[80%] left-[70%] animate-float opacity-60" style={{ animationDelay: '0.5s' }}>
          <Heart className="text-pink-300 w-4 h-4" />
        </div>
        
        {/* Elementos de estrellas fijos */}
        <div className="absolute top-[25%] left-[60%] animate-sparkle opacity-70">
          <Sparkles className="text-yellow-400 w-3 h-3" />
        </div>
        <div className="absolute top-[45%] left-[30%] animate-sparkle opacity-70" style={{ animationDelay: '1.5s' }}>
          <Sparkles className="text-yellow-400 w-3 h-3" />
        </div>
        <div className="absolute top-[70%] left-[85%] animate-sparkle opacity-70" style={{ animationDelay: '3s' }}>
          <Sparkles className="text-yellow-400 w-3 h-3" />
        </div>
        
        {/* Elementos de estrella fijos */}
        <div className="absolute top-[15%] left-[90%] animate-bounce opacity-50">
          <Star className="text-purple-400 w-3 h-3" />
        </div>
        <div className="absolute top-[55%] left-[5%] animate-bounce opacity-50" style={{ animationDelay: '1s' }}>
          <Star className="text-purple-400 w-3 h-3" />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-indigo-100 relative overflow-hidden">
      {/* Efecto de partículas */}
      <ParticleEffect />
      
      {/* Collage de fotos de fondo */}
      <PhotoCollage photos={photos.map(p => ({ src: p.src, alt: p.alt }))} />

      {/* Elementos decorativos de fondo */}
      <DecorativeElements />

      {/* Fuegos artificiales */}
      {showFireworks && (
        <div className="absolute inset-0 pointer-events-none z-20">
          {[...Array(50)].map((_, i) => {
            // Valores fijos predefinidos para evitar problemas de hidratación
            const positions = {
              left: 10 + ((i * 17) % 80),
              top: 10 + ((i * 13) % 80),
              delay: (i % 10) * 0.1
            };
            
            return (
              <div
                key={i}
                className="absolute w-3 h-3 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full animate-firework"
                style={{
                  left: `${positions.left}%`,
                  top: `${positions.top}%`,
                  animationDelay: `${positions.delay}s`
                }}
              />
            );
          })}
        </div>
      )}

      {/* Mensaje especial flotante */}
      {showSpecialMessage && (
        <div className="fixed inset-0 flex items-center justify-center z-30 pointer-events-none">
          <div className="bg-white bg-opacity-95 rounded-3xl p-8 shadow-2xl border-4 border-pink-300 animate-pulse transform scale-110">
            <div className="text-center">
              <div className="text-6xl mb-4">🎂✨</div>
              <h2 className="text-3xl font-bold text-pink-600 mb-2">
                ¡Feliz Cumpleaños!
              </h2>
              <p className="text-xl text-gray-700">
                Sarha, eres muy especial 💖
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header con título principal */}
        <header className="text-center mb-16">
          <div className="inline-flex items-center gap-4 mb-6">
            <Cake className="text-pink-500 w-12 h-12 animate-bounce" />
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent animate-pulse">
              ¡Feliz Cumpleaños!
            </h1>
            <Gift className="text-purple-500 w-12 h-12 animate-bounce" style={{ animationDelay: '0.2s' }} />
          </div>
          
          {/* Información de la celebración */}
          <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-6 mx-auto max-w-md shadow-lg border border-pink-200 mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Calendar className="text-pink-500 w-5 h-5" />
              <span className="text-gray-700 font-semibold">Día Especial</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <MapPin className="text-purple-500 w-5 h-5" />
              <span className="text-gray-700">En nuestros corazones</span>
            </div>
          </div>
          
          {/* Mensajes rotativos */}
          <RotatingMessages />
        </header>

        {/* Sección principal con foto */}
        <main className="space-y-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Columna de la imagen */}
            <div className="relative group">
              <div className="absolute -inset-6 bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 rounded-3xl blur-xl opacity-60 group-hover:opacity-80 transition-opacity animate-pulse-slow"></div>
              <div className="relative bg-white rounded-3xl p-6 shadow-2xl transform group-hover:scale-105 transition-transform duration-500">
                <Image
                  src="/mamiraquel.jpg"
                  alt="Sarha con su hija Raquel"
                  width={600}
                  height={700}
                  className="rounded-2xl w-full h-auto object-cover shadow-lg"
                  priority
                />
                <div className="absolute -top-4 -right-4 bg-pink-500 text-white p-3 rounded-full shadow-lg animate-bounce">
                  <Heart className="w-8 h-8" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-purple-500 text-white p-3 rounded-full shadow-lg animate-bounce" style={{ animationDelay: '0.5s' }}>
                  <Sparkles className="w-8 h-8" />
                </div>
                <div className="absolute top-4 left-4 bg-yellow-400 text-white p-2 rounded-full shadow-lg animate-pulse">
                  <Star className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Columna del mensaje principal */}
            <div className="space-y-8">
              <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-pink-200">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 text-center font-playfair">
                  Para la Mamá más Especial 💕
                </h2>
                
                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                  <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-2xl border-l-4 border-pink-400 shadow-sm">
                    <p className="flex items-start gap-3">
                      <span className="text-2xl">🌹</span>
                      <span><strong>Querida Sarha,</strong> en este día tan especial queremos celebrar todo lo maravillosa que eres.</span>
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-2xl border-l-4 border-purple-400 shadow-sm">
                    <p className="flex items-start gap-3">
                      <span className="text-2xl">✨</span>
                      <span>Tu amor, sabiduría y cariño han sido una bendición para toda nuestra familia.</span>
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-r from-indigo-50 to-pink-50 p-6 rounded-2xl border-l-4 border-indigo-400 shadow-sm">
                    <p className="flex items-start gap-3">
                      <span className="text-2xl">🎈</span>
                      <span>Que este nuevo año de vida esté lleno de salud, alegría y momentos hermosos junto a todos los que te amamos.</span>
                    </p>
                  </div>
                  
                  <div className="text-center mt-10 p-6 bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl">
                    <p className="text-3xl font-bold text-pink-600 mb-3 font-dancing">
                      ¡Te amamos mucho! 💖
                    </p>
                    <p className="text-xl text-gray-600">
                      Con todo nuestro cariño
                    </p>
                  </div>
                </div>
              </div>

              {/* Botones interactivos */}
              <div className="text-center">
                <MagicalButtonCollection onCelebrate={handleCelebrate} />
              </div>
            </div>
          </div>

          {/* Carrusel de recuerdos */}
          <section className="py-16">
            <MemoryCarousel />
          </section>

          {/* Sección de música */}
          <section className="py-16">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold text-gray-800 mb-4 font-playfair">
                Las Mañanitas para Ti 🎵
              </h3>
              <p className="text-xl text-gray-600">
                La canción tradicional llena de amor
              </p>
            </div>
            <MusicPlayer />
          </section>

          {/* Galería de fotos */}
          <section className="py-16">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold text-gray-800 mb-4 font-playfair">
                Momentos Preciosos 📸
              </h3>
              <p className="text-xl text-gray-600">
                Recuerdos que atesoramos para siempre
              </p>
            </div>
            <PhotoGallery photos={photos} />
          </section>

          {/* Sección de deseos especiales */}
          <WishesSection />
        </main>

        {/* Footer decorativo */}
        <footer className="mt-20 text-center">
          <div className="inline-flex items-center gap-3 bg-white bg-opacity-70 backdrop-blur-sm rounded-full px-8 py-4 shadow-lg border border-pink-200">
            <Heart className="text-red-500 w-6 h-6 animate-pulse" />
            <span className="text-gray-700 font-medium text-lg">Hecho con amor infinito para Sarha</span>
            <Heart className="text-red-500 w-6 h-6 animate-pulse" />
          </div>
          
          <div className="mt-6 text-gray-600">
            <p>Una celebración digital llena de cariño 💕</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
