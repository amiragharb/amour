
import React, { useState } from 'react';

interface HeroProps {
  partnerName: string;
}

const Hero: React.FC<HeroProps> = ({ partnerName }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 overflow-hidden magical-bg">
      {/* Floating particles */}
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          className="floating-particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${10 + Math.random() * 10}s`
          }}
        />
      ))}

      {/* Floating Red Hearts - Random Movement */}
      {Array.from({ length: 25 }).map((_, i) => {
        const randomLeft = Math.random() * 100;
        const randomDelay = Math.random() * 8;
        const randomDuration = 10 + Math.random() * 6;
        const randomSize = 35 + Math.random() * 30;
        
        return (
          <div
            key={`heart-${i}`}
            className="absolute pointer-events-none"
            style={{
              left: `${randomLeft}%`,
              bottom: '-10%',
              fontSize: `${randomSize}px`,
              filter: 'drop-shadow(0 0 20px rgba(236, 72, 153, 0.8))',
              animation: `floatHeartRandom${i % 3} ${randomDuration}s ease-in-out infinite`,
              animationDelay: `${randomDelay}s`,
              zIndex: 5
            }}
          >
            ❤️
          </div>
        );
      })}

      <div className={`z-10 transition-all duration-1000 max-w-5xl mx-auto ${isOpen ? 'opacity-0 scale-95 translate-y-10' : 'opacity-100'}`}>
        {/* Large Heart with Glow */}
        <div className="relative mb-12">
          <div className="text-9xl md:text-[10rem] animate-heartbeat" 
               style={{ 
                 filter: 'drop-shadow(0 0 40px rgba(236, 72, 153, 0.8)) drop-shadow(0 0 80px rgba(168, 85, 247, 0.6))'
               }}>
            ❤️
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl md:text-7xl">
            🦇
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-romantic text-glow-strong mb-8 leading-tight" 
            style={{ color: '#fff' }}>
          Вассим
        </h1>
        
        <div className="glass-card rounded-3xl px-8 md:px-12 py-8 mb-8 max-w-3xl mx-auto">
          <p className="text-xl md:text-2xl lg:text-3xl text-pink-200 font-serif-elegant italic leading-relaxed mb-4">
            « Под этой волшебной луной моё сердце бьётся только для тебя. » »
          </p>
          <p className="text-lg md:text-xl text-pink-100 font-serif-elegant">
            Я твоя Женщина-кошка и безумно тебя люблю. 🌙❤️
          </p>
        </div>
        
        {/* Special Dates */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <div className="glass-card px-6 py-4 rounded-2xl hover:scale-105 transition-transform">
            <p className="text-pink-200 font-romantic text-2xl">❤️ 17 января 2026</p>
            <p className="text-pink-300/80 text-sm italic">Наша первая ночь под луной</p>
          </div>
          <div className="glass-card px-6 py-4 rounded-2xl hover:scale-105 transition-transform">
            <p className="text-pink-200 font-romantic text-2xl">❤️ 2 февраля 2026</p>
            <p className="text-pink-300/80 text-sm italic">День, когда ты меня спас</p>
          </div>
        </div>
        
        <button 
          onClick={() => setIsOpen(true)}
          className="btn-romantic text-white font-bold uppercase tracking-widest text-lg px-12 py-5 rounded-full hover:scale-105 transition-transform"
        >
          💕 ОТКРОЙ ПИСЬМО ЛЮБВИ 💕
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in-scale" onClick={() => setIsOpen(false)}>
          <div className="glass-card-light p-8 md:p-12 rounded-3xl max-w-2xl w-full relative overflow-hidden" onClick={e => e.stopPropagation()}>
            {/* Decorations */}
            <div className="absolute top-4 left-4 text-5xl opacity-30 animate-pulse">💕</div>
            <div className="absolute top-4 right-4 text-5xl opacity-30 animate-pulse">🦇</div>
            <div className="absolute bottom-4 left-4 text-5xl opacity-30 animate-pulse">🦇</div>
            <div className="absolute bottom-4 right-4 text-5xl opacity-30 animate-pulse">💕</div>
            
            <h2 className="text-4xl md:text-5xl font-romantic bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-6 border-b-2 border-pink-300/30 pb-4">
              Мой Рыцарь Ночи, Вассим ❤️
            </h2>
            <div className="space-y-5 text-base md:text-lg text-gray-700 font-serif-elegant leading-relaxed">
              <p className="first-letter:text-5xl first-letter:font-romantic first-letter:text-pink-500 first-letter:float-left first-letter:mr-2">
                Под этой волшебной луной я хочу сказать тебе, как сильно я тебя люблю. Ты мой свет в ночи, мой герой, моё всё.
              </p>
              <p className="text-gray-600">
                Ты мой Бэтмен, а я твоя Женщина-кошка. 🐈‍⬛❤️ Вместе мы непобедимы под звёздами.
              </p>
              <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-5 rounded-xl border-l-4 border-pink-400">
                <p className="text-pink-600 font-bold">
                  ❤️ 17 января 2026 и 02 февраля 2026
                </p>
                <p className="text-gray-700 mt-2">
                  Наши волшебные ночи под луной. Эти моменты навсегда запечатлены в моём сердце.
                </p>
              </div>
              <p className="text-gray-600">
                Спасибо, что ты мой герой. С тобой каждая ночь — это приключение. 🌙❤️
              </p>
              <p className="text-pink-600 font-bold text-xl">
                Моя любовь к тебе бесконечна... ❤️
              </p>
            </div>
            <div className="mt-8 text-right">
              <p className="font-romantic text-4xl bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                Твоя Женщина-кошка навсегда,
              </p>
              <p className="font-romantic text-3xl text-pink-600 mt-2">
                Под луной, с тобой 🌙❤️
              </p>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="mt-8 btn-romantic text-sm text-white px-8 py-3 rounded-full font-bold"
            >
              Закрыть письмо ❤️
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;
