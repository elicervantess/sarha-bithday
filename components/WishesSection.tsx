'use client';

import { useState } from 'react';
import { Heart, Star, Sparkles, Gift } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

interface WishCardProps {
  title: string;
  message: string;
  icon: React.ReactNode;
  gradient: string;
  delay?: number;
}

const WishCard = ({ title, message, icon, gradient, delay = 0 }: WishCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card 
      className={cn(
        'group relative overflow-hidden border-0 shadow-2xl transition-all duration-700 hover:scale-105',
        `bg-gradient-to-br ${gradient}`,
        'animate-fade-in-up'
      )}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Efectos de fondo animados */}
      <div className="absolute inset-0 bg-white/20 backdrop-blur-sm" />
      
      {/* Partículas decorativas */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => {
          // Valores fijos predefinidos para evitar problemas de hidratación
          const durations = [2.5, 2.8, 2.3, 2.9, 2.6, 2.4];
          
          return (
            <div
              key={i}
              className={cn(
                'absolute w-2 h-2 bg-white/40 rounded-full',
                'animate-float opacity-60',
                isHovered ? 'animate-sparkle' : ''
              )}
              style={{
                left: `${20 + i * 15}%`,
                top: `${10 + (i % 3) * 30}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${durations[i]}s`
              }}
            />
          );
        })}
      </div>

      <CardHeader className="relative z-10 text-center pb-3">
        <div className="mx-auto mb-4 p-4 bg-white/30 rounded-full backdrop-blur-sm shadow-lg">
          <div className="text-4xl animate-bounce">
            {icon}
          </div>
        </div>
        <CardTitle className="text-white text-xl font-bold font-playfair">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="relative z-10 text-center">
        <p className="text-white/90 leading-relaxed mb-6 text-sm">
          {message}
        </p>
        
        <Button 
          variant="outline" 
          size="sm"
          className="bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm"
        >
          <Heart className="w-4 h-4 mr-2" />
          Enviar Amor
        </Button>
      </CardContent>

      {/* Efecto de brillo en hover */}
      <div className={cn(
        'absolute inset-0 opacity-0 transition-opacity duration-500',
        'bg-gradient-to-r from-transparent via-white/20 to-transparent',
        'transform -skew-x-12 -translate-x-full',
        isHovered ? 'opacity-100 translate-x-full' : ''
      )} />
    </Card>
  );
};

export default function WishesSection() {
  const wishes = [
    {
      title: "Salud y Vitalidad",
      message: "Que tengas muchos años más de salud y energía para disfrutar con todos los que te amamos.",
      icon: "🌟",
      gradient: "from-emerald-400 to-cyan-500"
    },
    {
      title: "Alegría Infinita",
      message: "Que cada día esté lleno de sonrisas, risas y momentos felices que iluminen tu corazón.",
      icon: "😊",
      gradient: "from-yellow-400 to-orange-500"
    },
    {
      title: "Amor Familiar",
      message: "Que siempre estemos unidos compartiendo amor, creando recuerdos y celebrando la vida juntos.",
      icon: "👨‍👩‍👧‍👦",
      gradient: "from-pink-400 to-rose-500"
    },
    {
      title: "Bendiciones",
      message: "Que cada nuevo día traiga bendiciones especiales y momentos mágicos para tu vida.",
      icon: "🙏",
      gradient: "from-purple-400 to-indigo-500"
    }
  ];

  return (
    <section className="py-20 relative">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-purple-500 animate-pulse" />
            <h2 className="text-5xl font-bold font-playfair bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Nuestros Deseos para Ti
            </h2>
            <Star className="w-8 h-8 text-yellow-500 animate-pulse" />
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Cada deseo viene del corazón, querida Sarha 💖
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishes.map((wish, index) => (
            <WishCard
              key={index}
              title={wish.title}
              message={wish.message}
              icon={wish.icon}
              gradient={wish.gradient}
              delay={index * 200}
            />
          ))}
        </div>

        {/* Mensaje final */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-pink-500 to-purple-500 border-0 text-white">
            <CardContent className="p-8">
              <div className="text-4xl mb-4">✨💖✨</div>
              <h3 className="text-2xl font-bold font-playfair mb-4">
                Con Todo Nuestro Amor
              </h3>
              <p className="text-lg text-white/90">
                Que este día especial sea el inicio de un año lleno de bendiciones, 
                alegría y momentos hermosos. ¡Te amamos mucho, Sarha!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
