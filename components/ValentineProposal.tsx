
import React, { useState, useEffect } from 'react';

interface ValentineProposalProps {
  onAccepted?: () => void;
}

const ValentineProposal: React.FC<ValentineProposalProps> = ({ onAccepted }) => {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [moveCount, setMoveCount] = useState(0);
  const [confetti, setConfetti] = useState<number[]>([]);
  const [showPopup, setShowPopup] = useState(false);

  const moveNoButton = () => {
    const x = Math.random() * 400 - 200;
    const y = Math.random() * 400 - 200;
    setNoButtonPos({ x, y });
    setMoveCount(prev => prev + 1);
  };

  const handleNoClick = () => {
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  const handleYes = () => {
    setIsAccepted(true);
    const newConfetti = Array.from({ length: 50 }).map((_, i) => i);
    setConfetti(newConfetti);
    
    // Avancer automatiquement vers les questions après 5 secondes
    setTimeout(() => {
      if (onAccepted) onAccepted();
    }, 5000);
  };

  const phrases = [
    "Нет?", "Ты уверен?", "Правда?", "Подумай ещё...",
    "Ты разбиваешь мне сердце 💔", "Попробуй зелёную кнопку!",
    "Выхода нет 😈", "ДА красивее...",
    "Вассим... 🥺", "Пожалуйста!"
  ];

  if (isAccepted) {
    const loveMessage = 'Я ЛЮБЛЮ ТЕБЯ ВАССИМ';
    
    return (
      <div className="min-h-screen flex flex-col items-center justify-center relative magical-bg overflow-hidden">
        
        {/* Galaxy background swirl */}
        <div className="absolute" style={{
          top: '50%', left: '50%', width: '800px', height: '800px',
          borderRadius: '50%',
          background: 'conic-gradient(from 0deg, transparent, rgba(255,20,147,0.15), transparent, rgba(186,85,211,0.15), transparent, rgba(255,105,180,0.1), transparent)',
          animation: 'galaxySwirl 12s linear infinite',
        }} />
        <div className="absolute" style={{
          top: '50%', left: '50%', width: '600px', height: '600px',
          borderRadius: '50%',
          background: 'conic-gradient(from 180deg, transparent, rgba(255,215,0,0.1), transparent, rgba(255,105,180,0.15), transparent)',
          animation: 'galaxySwirl 8s linear infinite reverse',
        }} />

        {/* Orbiting hearts - 3 orbits */}
        {[120, 200, 290].map((radius, orbitIdx) => (
          <div key={`orbit-${orbitIdx}`} className="absolute" style={{
            top: '50%', left: '50%', width: '4px', height: '4px',
            animation: `portalSpin ${6 + orbitIdx * 3}s linear infinite`,
            animationDirection: orbitIdx % 2 === 0 ? 'normal' : 'reverse',
          }}>
            {Array.from({ length: 3 + orbitIdx }).map((_, i) => (
              <div key={i} className="absolute text-2xl md:text-3xl" style={{
                '--orbit-radius': `${radius}px`,
                animation: `orbitHeart ${6 + orbitIdx * 3}s linear infinite`,
                animationDelay: `${(i / (3 + orbitIdx)) * (6 + orbitIdx * 3)}s`,
                animationDirection: orbitIdx % 2 === 0 ? 'normal' : 'reverse',
              } as React.CSSProperties}>
                {['❤️', '💖', '💕', '🦇', '💗', '✨', '💘'][i % 7]}
              </div>
            ))}
          </div>
        ))}

        {/* Meteor shower */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={`meteor-${i}`} className="fixed" style={{
            top: `${-5 + i * 15}%`,
            left: `${10 + i * 18}%`,
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #fff, rgba(255,182,193,0.8))',
            animation: `meteorShower ${2.5 + Math.random()}s ease-out infinite`,
            animationDelay: `${i * 1.8}s`,
          }} />
        ))}

        {/* Cosmic dust particles */}
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={`cosmic-${i}`} className="absolute rounded-full" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${1 + Math.random() * 3}px`,
            height: `${1 + Math.random() * 3}px`,
            background: ['#ff69b4', '#ffd700', '#ba55d3', '#fff', '#ff1493'][i % 5],
            boxShadow: `0 0 ${5 + Math.random() * 10}px currentColor`,
            animation: `sparkle ${2 + Math.random() * 3}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 4}s`,
          }} />
        ))}

        {/* Central portal glow */}
        <div className="absolute rounded-full" style={{
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '300px', height: '300px',
          background: 'radial-gradient(circle, rgba(255,20,147,0.3) 0%, rgba(186,85,211,0.15) 40%, transparent 70%)',
          animation: 'cosmicPulse 3s ease-in-out infinite',
        }} />

        {/* Main content */}
        <div className="relative z-10 text-center" style={{ perspective: '1000px' }}>
          
          {/* Rainbow-glowing heart */}
          <div className="mb-6" style={{ animation: 'rainbowGlow 4s linear infinite' }}>
            <div className="text-[8rem] md:text-[12rem] animate-heartbeat">
              💖
            </div>
          </div>
          
          {/* Letter-by-letter reveal */}
          <h2 className="text-6xl md:text-8xl font-romantic mb-6" style={{ color: '#fff' }}>
            {loveMessage.split('').map((char, i) => (
              <span key={i} className="inline-block" style={{
                animation: `letterFloat 0.6s ease-out forwards`,
                animationDelay: `${i * 0.08}s`,
                opacity: 0,
                textShadow: '0 0 20px rgba(255,105,180,0.8), 0 0 40px rgba(186,85,211,0.5)',
              }}>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h2>
          
          <p className="text-3xl md:text-4xl text-pink-200 font-romantic text-glow-soft" style={{
            animation: 'textReveal 1.5s ease-out forwards',
            animationDelay: '2s',
            opacity: 0,
          }}>
            Бэтмен и Женщина-кошка 🦇❤️
          </p>
          
          <div className="flex justify-center gap-4 text-5xl mt-8" style={{
            animation: 'fadeInScale 0.8s ease-out forwards',
            animationDelay: '3s',
            opacity: 0,
          }}>
            {['🌟', '💖', '🦇', '💖', '🌟'].map((e, i) => (
              <span key={i} className="animate-bounce" style={{ animationDelay: `${3 + i * 0.2}s` }}>{e}</span>
            ))}
          </div>

          <div className="glass-card px-10 py-6 rounded-3xl mt-10 max-w-lg mx-auto" style={{
            animation: 'fadeInScale 1s ease-out forwards',
            animationDelay: '3.5s',
            opacity: 0,
          }}>
            <p className="text-2xl md:text-3xl text-pink-100 font-serif-elegant italic text-glow-soft">
              Навсегда в нашей вселенной любви... 🌌✨
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="py-32 text-center relative overflow-hidden magical-bg">
      {/* Floating particles */}
      {Array.from({ length: 25 }).map((_, i) => (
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

      {/* Floating Hearts */}
      {Array.from({ length: 12 }).map((_, i) => {
        const randomLeft = Math.random() * 100;
        const randomDelay = Math.random() * 8;
        const randomDuration = 10 + Math.random() * 6;
        const randomSize = 25 + Math.random() * 20;
        
        return (
          <div
            key={`heart-${i}`}
            className="absolute"
            style={{
              left: `${randomLeft}%`,
              bottom: '-10%',
              fontSize: `${randomSize}px`,
              filter: 'drop-shadow(0 0 10px rgba(255, 0, 0, 0.6))',
              animation: `floatHeartRandom${i % 3} ${randomDuration}s ease-in-out infinite`,
              animationDelay: `${randomDelay}s`
            }}
          >
            ❤️
          </div>
        );
      })}

      {/* Floating red hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['❤️', '💗', '🦇', '❤️', '💖', '🦇'].map((icon, i) => (
          <div
            key={i}
            className="absolute animate-float-heart"
            style={{
              left: `${15 + i * 15}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${12 + i * 2}s`,
              fontSize: `${40 + i * 8}px`,
              filter: icon !== '🦇' ? 'drop-shadow(0 0 8px rgba(255, 0, 0, 0.5))' : 'none'
            }}
          >
            {icon}
          </div>
        ))}
      </div>
      
      {/* Moon glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-yellow-100/5 rounded-full blur-3xl" />
      
      <div className="relative z-10">
        <div className="text-8xl mb-6 animate-heart-3d-pulse relative">
          ❤️
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl">🦇</div>
        </div>
        <h2 className="text-5xl md:text-7xl font-romantic text-glow-strong mb-4 px-4" style={{ color: '#fff' }}>
          Вассим, моя любовь...
        </h2>
        <p className="text-2xl md:text-3xl text-pink-200 font-romantic mb-4 text-glow-soft">
          Под этой волшебной луной, хочешь ли ты быть моим Бэтменом навсегда?
        </p>
        <p className="text-pink-100 font-serif-elegant mb-8 italic text-xl">Твоя Женщина-кошка ждёт тебя под звёздами... 🌙❤️</p>
        <div className="flex justify-center gap-4 mb-8 text-pink-200 text-sm">
          <span className="glass-card px-4 py-2 rounded-full">❤️ 17/01/2026</span>
          <span className="glass-card px-4 py-2 rounded-full">❤️ 02/02/2026</span>
        </div>
        
        <div className="relative flex flex-row items-center justify-center gap-8 mt-8">
          <button 
            onClick={handleYes}
            style={{ scale: `${1 + moveCount * 0.05}` }}
            className="btn-romantic text-white text-3xl font-bold px-14 py-6 rounded-full transform hover:scale-110 active:scale-95 transition-all z-20 flex items-center gap-3 animate-heartbeat" 
          >
            <span>ДА!</span>
            <span>❤️</span>
          </button>
          
          <div className="relative">
            <button 
              onMouseEnter={moveNoButton}
              onClick={handleNoClick}
              style={{ 
                transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                opacity: Math.max(0.3, 1 - moveCount * 0.05)
              }}
              className="bg-gray-800/60 border-2 border-gray-600 text-gray-400 text-xl font-bold px-14 py-6 rounded-full shadow-lg transition-transform duration-200 ease-out whitespace-nowrap"
            >
              {moveCount === 0 ? "Нет" : phrases[moveCount % phrases.length]}
            </button>
          </div>
        </div>
        
        {/* Popup when clicking Non */}
        {showPopup && (
          <div className="fixed inset-0 flex items-center justify-center z-50 animate-fade-in-scale">
            <div className="glass-card-light px-12 py-8 rounded-3xl border-4 border-red-400 shadow-2xl animate-heartbeat">
              <p className="text-3xl md:text-4xl font-romantic text-red-600 text-center">
                😢 Я недовольна! 😢
              </p>
              <p className="text-xl text-gray-700 mt-4 text-center">
                Нажми ДА, пожалуйста! 💕
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ValentineProposal;
