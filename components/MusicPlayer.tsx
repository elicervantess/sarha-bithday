'use client';

import { useState, useEffect, useRef } from 'react';
import { Music, Volume2, VolumeX, Play, Pause, SkipForward } from 'lucide-react';

interface Song {
  title: string;
  emoji: string;
  duration: string;
  file: string;
}

const birthdaySongs: Song[] = [
  { title: "Las Mañanitas", emoji: "🎵", duration: "3:24", file: "/LAS MAÑANITAS - Vicente Fernández (LETRA).mp3" },
];

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(0);
  const [volume, setVolume] = useState(50);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      nextSong();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentSong]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Cambiar la fuente del audio cuando cambie la canción
    audio.src = birthdaySongs[currentSong].file;
    audio.load();
  }, [currentSong]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = isMuted ? 0 : volume / 100;
  }, [volume, isMuted]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      setIsPlaying(false);
    }
    setCurrentSong((prev) => (prev + 1) % birthdaySongs.length);
    setProgress(0);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const song = birthdaySongs[currentSong];

  return (
    <div className="max-w-md mx-auto bg-white bg-opacity-90 backdrop-blur-sm rounded-3xl shadow-2xl border border-pink-200 overflow-hidden">
      {/* Header del reproductor */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-4 text-white text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Music className="w-6 h-6" />
          <h3 className="font-bold text-lg">Las Mañanitas</h3>
        </div>
        <p className="text-pink-100 text-sm">Para celebrar a Sarha</p>
      </div>

      {/* Información de la canción */}
      <div className="p-6 text-center">
        <div className="text-6xl mb-4 animate-bounce">
          {song.emoji}
        </div>
        <h4 className="text-xl font-bold text-gray-800 mb-2">
          {song.title}
        </h4>
        <p className="text-gray-600 mb-4">
          Canción especial • {song.duration}
        </p>

        {/* Barra de progreso */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
          <div 
            className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Controles principales */}
        <div className="flex items-center justify-center gap-6 mb-6">
          <button
            onClick={nextSong}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-3 rounded-full transition-colors"
          >
            <SkipForward className="w-5 h-5" />
          </button>
          
          <button
            onClick={togglePlay}
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white p-4 rounded-full shadow-lg transform hover:scale-105 transition-all"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8" />
            ) : (
              <Play className="w-8 h-8 ml-1" />
            )}
          </button>
          
          <button
            onClick={nextSong}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-3 rounded-full transition-colors"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>

        {/* Control de volumen */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMute}
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>
          
          <div className="flex-1">
            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #ec4899 0%, #ec4899 ${volume}%, #e5e7eb ${volume}%, #e5e7eb 100%)`
              }}
            />
          </div>
          
          <span className="text-sm text-gray-600 w-8">
            {isMuted ? 0 : volume}
          </span>
        </div>
      </div>

      {/* Lista de canciones */}
      <div className="bg-gray-50 px-4 py-3">
        <h5 className="text-sm font-semibold text-gray-700 mb-3">Lista de reproducción</h5>
        <div className="space-y-2">
          {birthdaySongs.map((songItem, index) => (
            <button
              key={index}
              onClick={() => setCurrentSong(index)}
              className={`
                w-full flex items-center gap-3 p-2 rounded-lg text-left transition-colors
                ${index === currentSong 
                  ? 'bg-pink-100 text-pink-700 border border-pink-200' 
                  : 'hover:bg-gray-100 text-gray-700'
                }
              `}
            >
              <span className="text-lg">{songItem.emoji}</span>
              <div className="flex-1">
                <p className="text-sm font-medium">{songItem.title}</p>
                <p className="text-xs opacity-75">{songItem.duration}</p>
              </div>
              {index === currentSong && isPlaying && (
                <div className="flex gap-1">
                  <div className="w-1 h-4 bg-pink-500 animate-pulse"></div>
                  <div className="w-1 h-4 bg-pink-500 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-1 h-4 bg-pink-500 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Nota especial */}
      <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-4 text-center">
        <p className="text-sm text-gray-700">
          🎶 ¡Que la música llene tu corazón de alegría! 🎶
        </p>
      </div>

      {/* Elemento de audio oculto */}
      <audio
        ref={audioRef}
        src={song.file}
        preload="metadata"
        className="hidden"
      />
    </div>
  );
}
