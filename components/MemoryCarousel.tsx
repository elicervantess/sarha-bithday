'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Heart, Star } from 'lucide-react';

interface Memory {
  title: string;
  message: string;
  emoji: string;
  color: string;
}

const memories: Memory[] = [
  {
    title: "Tu Sonrisa",
    message: "Cada sonrisa tuya ilumina nuestros días y nos llena de alegría. Eres la luz de nuestra familia, querida Sarha.",
    emoji: "😊",
    color: "from-yellow-400 to-orange-500"
  },
  {
    title: "Tus Consejos",
    message: "Tus palabras sabias nos han guiado a través de la vida. Gracias por compartir tu sabiduría con tanto amor.",
    emoji: "💡",
    color: "from-blue-400 to-purple-500"
  },
  {
    title: "Tus Abrazos",
    message: "No hay lugar más seguro y cálido que tus brazos. Tus abrazos curan cualquier tristeza y multiplican las alegrías.",
    emoji: "🤗",
    color: "from-pink-400 to-red-500"
  },
  {
    title: "Tu Fortaleza",
    message: "Eres el ejemplo de fortaleza y perseverancia. Nos has enseñado que con amor todo es posible.",
    emoji: "💪",
    color: "from-green-400 to-teal-500"
  },
  {
    title: "Tu Amor Infinito",
    message: "Tu amor incondicional es el regalo más hermoso que hemos recibido. Te amamos tanto como tú nos amas a nosotros.",
    emoji: "💖",
    color: "from-purple-400 to-pink-500"
  }
];

export default function MemoryCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextMemory = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % memories.length);
  };

  const prevMemory = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + memories.length) % memories.length);
  };

  const goToMemory = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextMemory();
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const currentMemory = memories[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto p-6">
      {/* Título de la sección */}
      <div className="text-center mb-8">
        <h3 className="text-4xl font-bold text-gray-800 mb-2">
          Recuerdos Hermosos 💕
        </h3>
        <p className="text-lg text-gray-600">
          Momentos especiales que atesoramos en nuestros corazones
        </p>
      </div>

      {/* Carrusel principal */}
      <div 
        className="relative bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[400px]"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        {/* Fondo con gradiente */}
        <div className={`absolute inset-0 bg-gradient-to-br ${currentMemory.color} opacity-10`}></div>
        
        {/* Elementos decorativos de fondo */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 10 }).map((_, i) => {
            // Valores fijos predefinidos para evitar problemas de hidratación
            const positions = [
              { left: 15, top: 20, delay: 0.5, duration: 4 },
              { left: 85, top: 30, delay: 1.2, duration: 3.5 },
              { left: 25, top: 70, delay: 2.0, duration: 4.2 },
              { left: 75, top: 15, delay: 0.8, duration: 3.8 },
              { left: 45, top: 80, delay: 1.5, duration: 4.5 },
              { left: 90, top: 60, delay: 2.5, duration: 3.2 },
              { left: 10, top: 50, delay: 0.3, duration: 4.1 },
              { left: 60, top: 25, delay: 1.8, duration: 3.7 },
              { left: 35, top: 90, delay: 2.2, duration: 4.3 },
              { left: 70, top: 45, delay: 1.0, duration: 3.9 }
            ];
            
            const pos = positions[i] || positions[0];
            
            return (
              <div
                key={i}
                className="absolute animate-float opacity-20"
                style={{
                  left: `${pos.left}%`,
                  top: `${pos.top}%`,
                  animationDelay: `${pos.delay}s`,
                  animationDuration: `${pos.duration}s`
                }}
              >
                {i % 2 === 0 ? (
                  <Heart className="text-pink-400 w-6 h-6" />
                ) : (
                  <Star className="text-yellow-400 w-5 h-5" />
                )}
              </div>
            );
          })}
        </div>

        {/* Contenido principal */}
        <div className="relative z-10 p-8 md:p-12 flex flex-col items-center justify-center min-h-[400px] text-center">
          {/* Emoji grande */}
          <div className="text-8xl mb-6 animate-bounce">
            {currentMemory.emoji}
          </div>
          
          {/* Título */}
          <h4 className={`
            text-3xl md:text-4xl font-bold mb-6
            bg-gradient-to-r ${currentMemory.color} bg-clip-text text-transparent
          `}>
            {currentMemory.title}
          </h4>
          
          {/* Mensaje */}
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl">
            {currentMemory.message}
          </p>
        </div>

        {/* Botones de navegación */}
        <button
          onClick={prevMemory}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button
          onClick={nextMemory}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Indicadores de navegación */}
      <div className="flex justify-center gap-3 mt-6">
        {memories.map((memory, index) => (
          <button
            key={index}
            onClick={() => goToMemory(index)}
            className={`
              w-4 h-4 rounded-full transition-all duration-300
              ${index === currentIndex 
                ? `bg-gradient-to-r ${memory.color} scale-125 shadow-lg` 
                : 'bg-gray-300 hover:bg-gray-400 scale-100'
              }
            `}
          />
        ))}
      </div>

      {/* Contador de progreso */}
      <div className="text-center mt-4">
        <span className="text-gray-600 font-medium">
          {currentIndex + 1} de {memories.length}
        </span>
      </div>
    </div>
  );
}
