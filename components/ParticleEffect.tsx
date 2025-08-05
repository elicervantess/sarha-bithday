'use client';

import { useEffect, useState } from 'react';
import { Heart, Star, Sparkles } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  type: 'heart' | 'star' | 'sparkle';
  color: string;
}

export default function ParticleEffect() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const colors = ['#ff6b9d', '#c44569', '#f8b500', '#ff9ff3', '#ee5a6f'];
    let particleId = 0;

    const createParticle = (): Particle => {
      const types: ('heart' | 'star' | 'sparkle')[] = ['heart', 'star', 'sparkle'];
      return {
        id: particleId++,
        x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
        y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 20,
        vx: (Math.random() - 0.5) * 2,
        vy: -Math.random() * 3 - 1,
        life: 1,
        type: types[Math.floor(Math.random() * types.length)],
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    };

    const updateParticles = () => {
      setParticles(prevParticles => {
        return prevParticles
          .map(particle => ({
            ...particle,
            x: particle.x + particle.vx,
            y: particle.y + particle.vy,
            life: particle.life - 0.01
          }))
          .filter(particle => particle.life > 0 && particle.y > -50);
      });
    };

    const addParticle = () => {
      if (Math.random() < 0.2) {
        setParticles(prevParticles => [...prevParticles, createParticle()]);
      }
    };

    const interval = setInterval(() => {
      updateParticles();
      addParticle();
    }, 100);

    return () => clearInterval(interval);
  }, [mounted]);

  const renderIcon = (particle: Particle) => {
    // Usar el ID de la partícula para generar un tamaño determinístico
    const fontSize = 12 + ((particle.id % 5) * 2);
    
    const style = {
      color: particle.color,
      opacity: particle.life,
      fontSize: `${fontSize}px`
    };

    switch (particle.type) {
      case 'heart':
        return <Heart style={style} className="w-4 h-4" />;
      case 'star':
        return <Star style={style} className="w-3 h-3" />;
      case 'sparkle':
        return <Sparkles style={style} className="w-3 h-3" />;
      default:
        return <Heart style={style} className="w-4 h-4" />;
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute animate-float"
          style={{
            left: particle.x,
            top: particle.y,
            transform: `translate(-50%, -50%) rotate(${particle.x * 0.1}deg)`
          }}
        >
          {renderIcon(particle)}
        </div>
      ))}
    </div>
  );
}
