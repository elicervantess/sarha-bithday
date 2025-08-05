'use client';

import { useState, useEffect } from 'react';
import { Heart, Cake, Gift, Star } from 'lucide-react';

const birthdayMessages = [
  {
    text: "¡Feliz Cumpleaños, Sarha! 🎂",
    icon: Cake,
    color: "from-pink-500 to-rose-500"
  },
  {
    text: "Eres la mamá más hermosa del mundo 💕",
    icon: Heart,
    color: "from-purple-500 to-pink-500"
  },
  {
    text: "Gracias por tanto amor y sabiduría ✨",
    icon: Star,
    color: "from-yellow-400 to-orange-500"
  },
  {
    text: "Que tengas un día lleno de bendiciones 🙏",
    icon: Gift,
    color: "from-blue-500 to-purple-500"
  },
  {
    text: "Te amamos infinitamente 💖",
    icon: Heart,
    color: "from-red-500 to-pink-500"
  }
];

export default function RotatingMessages() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % birthdayMessages.length);
        setIsVisible(true);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const currentMessage = birthdayMessages[currentIndex];
  const IconComponent = currentMessage.icon;

  return (
    <div className="flex flex-col items-center justify-center min-h-[120px] px-4">
      <div 
        className={`
          transition-all duration-500 transform
          ${isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'}
        `}
      >
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className={`
            p-3 rounded-full bg-gradient-to-r ${currentMessage.color}
            animate-pulse shadow-lg
          `}>
            <IconComponent className="w-8 h-8 text-white" />
          </div>
        </div>
        
        <h2 className={`
          text-2xl md:text-3xl lg:text-4xl font-bold text-center
          bg-gradient-to-r ${currentMessage.color} bg-clip-text text-transparent
          animate-pulse
        `}>
          {currentMessage.text}
        </h2>
      </div>
      
      {/* Indicadores de progreso */}
      <div className="flex gap-2 mt-6">
        {birthdayMessages.map((_, index) => (
          <div
            key={index}
            className={`
              w-3 h-3 rounded-full transition-all duration-300
              ${index === currentIndex 
                ? `bg-gradient-to-r ${currentMessage.color} scale-125` 
                : 'bg-gray-300 scale-100'
              }
            `}
          />
        ))}
      </div>
    </div>
  );
}
