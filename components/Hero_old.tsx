
import React, { useState } from 'react';

interface HeroProps {
  partnerName: string;
}

const Hero: React.FC<HeroProps> = ({ partnerName }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 overflow-hidden magical-bg">
      {/* Floating particles */}
      {Array.from({ length: 30 }).map((_, i) => (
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

      {/* Twinkling Stars */}
      {Array.from({ length: 60 }).map((_, i) => (
        <div
          key={`star-${i}`}
          className="absolute bg-white rounded-full animate-twinkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 50}%`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${2 + Math.random() * 3}s`
          }}
        />
      ))}
      
      {/* Floating Red Hearts - Random Movement */}
      {Array.from({ length: 20 }).map((_, i) => {
        const randomLeft = Math.random() * 100;
        const randomDelay = Math.random() * 8;
        const randomDuration = 10 + Math.random() * 6;
        const randomSize = 30 + Math.random() * 25;
        
        return (
          <div
            key={`heart-${i}`}
            className="absolute pointer-events-none"
            style={{
              left: `${randomLeft}%`,
              bottom: '-10%',
              fontSize: `${randomSize}px`,
              filter: 'drop-shadow(0 0 15px rgba(255, 0, 0, 0.8))',
              animation: `floatHeartRandom${i % 3} ${randomDuration}s ease-in-out infinite`,
              animationDelay: `${randomDelay}s`,
              zIndex: 5
            }}
          >
            ❤️
          </div>
        );
      })}

      <div className={`z-10 transition-all duration-1000 ${isOpen ? 'opacity-0 scale-95 translate-y-10' : 'opacity-100'}`}>
        {/* 3D Heart with Bat */}
        <div className="relative mb-6">
          <div className="text-[100px] md:text-[140px] animate-heart-3d-pulse">
            ❤️
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl md:text-6xl">
            🦇
          </div>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-romantic text-glow-strong mb-6" style={{ color: '#fff' }}>
          Мой Вассим, Мой Бэтмен
        </h1>
        <p className="text-xl md:text-3xl text-pink-200 font-serif-elegant italic max-w-3xl mx-auto leading-relaxed mb-4 text-glow-soft">
          "Под этой волшебной луной моё сердце бьётся только для тебя."
        </p>
        <p className="text-lg md:text-xl text-pink-100 font-serif-elegant max-w-2xl mx-auto leading-relaxed mb-6">
          Я твоя Женщина-кошка, и я люблю тебя бесконечно. 🌙❤️
        </p>
        
        {/* Special Dates */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <div className="glass-card px-6 py-3 rounded-2xl">
            <p className="text-pink-200 font-romantic text-xl">❤️ 17 Января 2026</p>
            <p className="text-pink-300/70 text-sm italic">Наша первая ночь под луной</p>
          </div>
          <div className="glass-card px-6 py-3 rounded-2xl">
            <p className="text-pink-200 font-romantic text-xl">❤️ 02 Февраля 2026</p>
            <p className="text-pink-300/70 text-sm italic">День, когда ты меня спас</p>
          </div>
        </div>
        
        <button 
          onClick={() => setIsOpen(true)}
          className="btn-romantic text-purple-100 font-bold uppercase tracking-widest text-sm px-8 py-4 rounded-full"
        >
          ❤️ Открой своё любовное письмо ❤️
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in-scale" onClick={() => setIsOpen(false)}>
          <div className="glass-card-light p-8 md:p-12 rounded-3xl max-w-2xl w-full relative overflow-hidden" onClick={e => e.stopPropagation()}>
            {/* Heart and bat decorations */}
            <div className="absolute top-4 left-4 text-4xl opacity-40">💕</div>
            <div className="absolute top-4 right-4 text-4xl opacity-40">🦇</div>
            <div className="absolute bottom-4 left-4 text-4xl opacity-40">🦇</div>
            <div className="absolute bottom-4 right-4 text-4xl opacity-40">💕</div>
            
            <div className="absolute top-4 right-4 text-pink-300/10 text-8xl pointer-events-none font-romantic">Любовь</div>
            <h2 className="text-4xl font-romantic text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400 mb-6 border-b-2 border-pink-300/30 pb-4">Мой Тёмный Рыцарь, Вассим ❤️</h2>
            <div className="space-y-4 text-lg text-gray-700 font-serif-elegant leading-relaxed">
              <p className="first-letter:text-4xl first-letter:font-romantic first-letter:text-pink-500 first-letter:float-left first-letter:mr-2">
                Под этой великолепной луной я хочу сказать тебе, как сильно я тебя люблю. Ты — мой свет в ночи, мой герой, моё всё.
              </p>
              <p className="text-gray-600">
                Ты — мой Бэтмен, а я — твоя Женщина-кошка. 🐈‍⬛❤️ Вместе мы непобедимы под звёздами.
              </p>
              <p className="bg-gradient-to-r from-pink-100 to-rose-100 p-4 rounded-xl border-l-4 border-pink-400">
                <span className="text-pink-600 font-bold">❤️ 17 Января 2026</span> и <span className="text-pink-600 font-bold">02 Февраля 2026</span> — наши волшебные ночи под луной. Эти моменты навсегда в моём сердце.
              </p>
              <p className="text-gray-600">
                Спасибо, что ты мой герой. С тобой каждая ночь — приключение. 🌙❤️
              </p>
              <p className="text-pink-600 font-bold">
                Моя любовь к тебе бесконечна... ❤️
              </p>
            </div>
            <div className="mt-8 text-right">
              <p className="font-romantic text-4xl text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400">
                Твоя Женщина-кошка навсегда,
              </p>
              <p className="font-romantic text-3xl text-pink-600 mt-2">
                Под луной, с тобой 🌙❤️
              </p>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="mt-8 btn-romantic text-sm text-white px-6 py-2 font-bold"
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
