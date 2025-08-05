'use client';

import { useState } from 'react';
import { Music, Sparkles, Gift, Heart } from 'lucide-react';

interface MagicalButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'heart' | 'sparkle';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export default function MagicalButton({ 
  onClick, 
  children, 
  variant = 'primary',
  size = 'md',
  icon 
}: MagicalButtonProps) {
  const [isClicked, setIsClicked] = useState(false);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setIsClicked(true);
    
    // Crear partículas en la posición del click
    const rect = e.currentTarget.getBoundingClientRect();
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    }));
    
    setParticles(newParticles);
    
    // Limpiar partículas después de la animación
    setTimeout(() => setParticles([]), 1000);
    
    // Resetear el estado del click
    setTimeout(() => setIsClicked(false), 200);
    
    onClick?.();
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600';
      case 'secondary':
        return 'bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 hover:from-yellow-500 hover:via-orange-600 hover:to-red-600';
      case 'heart':
        return 'bg-gradient-to-r from-red-400 via-pink-500 to-rose-500 hover:from-red-500 hover:via-pink-600 hover:to-rose-600';
      case 'sparkle':
        return 'bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 hover:from-blue-500 hover:via-purple-600 hover:to-pink-600';
      default:
        return 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-4 py-2 text-sm';
      case 'md':
        return 'px-6 py-3 text-base';
      case 'lg':
        return 'px-8 py-4 text-lg';
      default:
        return 'px-6 py-3 text-base';
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        relative overflow-hidden
        ${getVariantClasses()}
        ${getSizeClasses()}
        text-white font-bold rounded-full
        shadow-lg hover:shadow-xl
        transform transition-all duration-300
        hover:scale-105 active:scale-95
        ${isClicked ? 'animate-pulse' : ''}
        focus:outline-none focus:ring-4 focus:ring-purple-300
      `}
    >
      {/* Efecto de brillo */}
      <div className="absolute inset-0 opacity-0 hover:opacity-30 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 -translate-x-full hover:translate-x-full transition-transform duration-700"></div>
      </div>
      
      {/* Contenido del botón */}
      <div className="relative flex items-center gap-2 z-10">
        {icon}
        {children}
      </div>
      
      {/* Partículas de click */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute pointer-events-none animate-ping"
          style={{
            left: particle.x - 2,
            top: particle.y - 2,
          }}
        >
          <div className="w-1 h-1 bg-white rounded-full opacity-80"></div>
        </div>
      ))}
      
      {/* Efectos de fondo animados */}
      <div className="absolute inset-0 opacity-20">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full animate-bounce"
            style={{
              left: `${20 + i * 30}%`,
              top: `${30 + i * 20}%`,
              animationDelay: `${i * 0.2}s`,
              animationDuration: '2s'
            }}
          />
        ))}
      </div>
    </button>
  );
}

// Componente de colección de botones predefinidos
export function MagicalButtonCollection({ onCelebrate }: { onCelebrate: () => void }) {
  const playMusic = () => {
    // Aquí podrías agregar lógica para reproducir música
    console.log('¡Reproduciendo música de cumpleaños!');
  };

  const showFireworks = () => {
    onCelebrate();
  };

  const sendLove = () => {
    // Efecto especial de corazones
    console.log('¡Enviando amor!');
  };

  return (
    <div className="flex flex-wrap gap-4 justify-center items-center">
      <MagicalButton
        variant="primary"
        size="lg"
        onClick={showFireworks}
        icon={<Sparkles className="w-6 h-6" />}
      >
        ¡Celebrar! 🎉
      </MagicalButton>
      
      <MagicalButton
        variant="secondary"
        size="md"
        onClick={playMusic}
        icon={<Music className="w-5 h-5" />}
      >
        Música 🎵
      </MagicalButton>
      
      <MagicalButton
        variant="heart"
        size="md"
        onClick={sendLove}
        icon={<Heart className="w-5 h-5" />}
      >
        Enviar Amor 💕
      </MagicalButton>
      
      <MagicalButton
        variant="sparkle"
        size="sm"
        icon={<Gift className="w-4 h-4" />}
      >
        Sorpresa 🎁
      </MagicalButton>
    </div>
  );
}
