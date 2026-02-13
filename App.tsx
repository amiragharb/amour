import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import ValentineProposal from './components/ValentineProposal';
import DatePlanner from './components/DatePlanner';

type Stage = 'intro' | 'letter' | 'proposal' | 'celebration' | 'questions';

// Celebration component with auto-transition
function CelebrationStage({ onNext }: { onNext: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onNext, 6000);
    return () => clearTimeout(timer);
  }, [onNext]);

  const message = 'ДА!!!';
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center magical-bg px-4 relative overflow-hidden">
      {/* Double galaxy swirl */}
      <div className="absolute" style={{
        top: '50%', left: '50%', width: '1000px', height: '1000px',
        borderRadius: '50%',
        background: 'conic-gradient(from 0deg, transparent, rgba(255,20,147,0.12), transparent, rgba(186,85,211,0.12), transparent, rgba(255,215,0,0.08), transparent)',
        animation: 'galaxySwirl 15s linear infinite',
      }} />
      <div className="absolute" style={{
        top: '50%', left: '50%', width: '700px', height: '700px',
        borderRadius: '50%',
        background: 'conic-gradient(from 180deg, transparent, rgba(255,105,180,0.1), transparent, rgba(255,215,0,0.08), transparent)',
        animation: 'galaxySwirl 10s linear infinite reverse',
      }} />

      {/* Orbiting hearts */}
      {[140, 220, 310].map((radius, orbitIdx) => (
        <div key={`orbit-${orbitIdx}`} className="absolute" style={{
          top: '50%', left: '50%', width: '4px', height: '4px',
          animation: `portalSpin ${5 + orbitIdx * 2}s linear infinite`,
          animationDirection: orbitIdx % 2 === 0 ? 'normal' : 'reverse',
        }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="absolute text-2xl" style={{
              '--orbit-radius': `${radius}px`,
              animation: `orbitHeart ${5 + orbitIdx * 2}s linear infinite`,
              animationDelay: `${(i / 4) * (5 + orbitIdx * 2)}s`,
              animationDirection: orbitIdx % 2 === 0 ? 'normal' : 'reverse',
            } as React.CSSProperties}>
              {['❤️', '💖', '🦇', '✨', '💕', '🌙', '💗', '💘', '🥰', '💜', '🫶', '🔥'][((orbitIdx * 4) + i) % 12]}
            </div>
          ))}
        </div>
      ))}

      {/* Meteor shower */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={`meteor-${i}`} className="fixed" style={{
          top: `${-5 + i * 15}%`, left: `${5 + i * 16}%`,
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #fff, rgba(255,182,193,0.8))',
          animation: `meteorShower ${2 + Math.random()}s ease-out infinite`,
          animationDelay: `${i * 1.5}s`,
        }} />
      ))}

      {/* Rose petals */}
      {Array.from({ length: 15 }).map((_, i) => (
        <div key={`petal-${i}`} className="rose-petal" style={{
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${5 + Math.random() * 5}s`,
        }} />
      ))}

      {/* Cosmic dust */}
      {Array.from({ length: 50 }).map((_, i) => (
        <div key={`dust-${i}`} className="absolute rounded-full" style={{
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

      {/* Portal glow */}
      <div className="absolute rounded-full" style={{
        top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '350px', height: '350px',
        background: 'radial-gradient(circle, rgba(255,20,147,0.25) 0%, rgba(186,85,211,0.1) 40%, transparent 70%)',
        animation: 'cosmicPulse 3s ease-in-out infinite',
      }} />

      <div className="relative z-10 text-center" style={{ perspective: '1000px' }}>
        {/* Rainbow heart */}
        <div className="mb-6" style={{ animation: 'rainbowGlow 3s linear infinite' }}>
          <div className="text-[8rem] md:text-[12rem] animate-heartbeat">💜</div>
        </div>
        
        {/* Letter reveal */}
        <h1 className="font-romantic text-7xl md:text-9xl mb-6" style={{ color: '#fff' }}>
          {message.split('').map((char, i) => (
            <span key={i} className="inline-block" style={{
              animation: 'letterFloat 0.6s ease-out forwards',
              animationDelay: `${i * 0.1}s`,
              opacity: 0,
              textShadow: '0 0 20px rgba(255,105,180,0.8), 0 0 40px rgba(186,85,211,0.5), 0 0 60px rgba(255,20,147,0.3)',
            }}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        <p className="font-serif-elegant text-3xl md:text-4xl text-purple-200 mb-6" style={{
          animation: 'textReveal 1.5s ease-out forwards',
          animationDelay: '1s', opacity: 0,
        }}>
          Ты сказал да, мой Вассим! 🦇❤️
        </p>

        <div className="glass-card px-8 py-6 rounded-3xl mx-auto max-w-xl mb-8" style={{
          animation: 'fadeInScale 1s ease-out forwards',
          animationDelay: '2s', opacity: 0,
        }}>
          <p className="font-serif-elegant text-xl md:text-2xl text-purple-100 italic mb-4">
            "Ты — самое прекрасное, что случилось в моей жизни.
            <br/>Я люблю тебя сегодня, завтра и навсегда."
          </p>
          <p className="text-purple-300 font-romantic text-3xl">
            — Твоя Женщина-кошка 🌙❤️
          </p>
        </div>

        <p className="font-romantic text-4xl md:text-5xl text-glow-soft" style={{
          color: '#c084fc',
          animation: 'fadeInScale 1s ease-out forwards',
          animationDelay: '3s', opacity: 0,
        }}>
          Я люблю тебя бесконечно, Вассим 💕
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [stage, setStage] = useState<Stage>('intro');
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = "Мой Вассим...";

  // Typing effect
  useEffect(() => {
    if (stage === 'intro') {
      let i = 0;
      const timer = setInterval(() => {
        if (i <= fullText.length) {
          setTypedText(fullText.slice(0, i));
          i++;
        } else {
          clearInterval(timer);
        }
      }, 150);
      return () => clearInterval(timer);
    }
  }, [stage]);

  // Cursor blink
  useEffect(() => {
    const cursor = setInterval(() => setShowCursor(p => !p), 500);
    return () => clearInterval(cursor);
  }, []);

  // ========== INTRO STAGE ==========
  if (stage === 'intro') {
    return (
      <div className="min-h-screen flex items-center justify-center magical-bg px-4 relative overflow-hidden cursor-pointer"
           onClick={() => setStage('letter')}>
        
        {/* Galaxy swirl background */}
        <div className="absolute" style={{
          top: '50%', left: '50%', width: '900px', height: '900px',
          borderRadius: '50%',
          background: 'conic-gradient(from 0deg, transparent, rgba(255,20,147,0.08), transparent, rgba(186,85,211,0.08), transparent)',
          animation: 'galaxySwirl 20s linear infinite',
        }} />

        {/* Meteor showers */}
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={`meteor-${i}`} className="fixed" style={{
            top: `${5 + i * 25}%`, left: `${10 + i * 30}%`,
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #fff, rgba(255,182,193,0.8))',
            animation: `meteorShower ${3 + Math.random()}s ease-out infinite`,
            animationDelay: `${i * 2.5}s`,
          }} />
        ))}

        {/* Rose petals */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={`petal-${i}`} className="rose-petal" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${8 + Math.random() * 6}s`,
          }} />
        ))}

        {/* Floating emojis orbit */}
        {['❤️', '🦇', '💖', '🌙', '✨', '💕'].map((emoji, i) => (
          <div key={`orbit-${i}`} className="absolute text-3xl md:text-4xl" style={{
            left: `${8 + i * 16}%`,
            bottom: '-8%',
            animation: `floatHeartRandom${i % 3} ${10 + i * 2}s ease-in-out infinite`,
            animationDelay: `${i * 1.2}s`,
            filter: 'drop-shadow(0 0 15px rgba(255,105,180,0.6))',
          }}>{emoji}</div>
        ))}

        {/* Pulse rings from center */}
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={`ring-${i}`} className="pulse-ring" style={{
            top: '50%', left: '50%',
            width: '120px', height: '120px',
            marginTop: '-60px', marginLeft: '-60px',
            animationDelay: `${i * 0.6}s`,
            borderColor: `rgba(255,105,180,${0.3 - i * 0.05})`,
          }} />
        ))}

        {/* Golden dust */}
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={`dust-${i}`} className="golden-dust" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
          }} />
        ))}

        <div className="relative z-10 text-center space-y-10">
          {/* Heart with rainbow glow */}
          <div style={{ animation: 'rainbowGlow 4s linear infinite' }}>
            <div className="text-9xl md:text-[12rem] animate-heartbeat">
              💜
            </div>
          </div>

          {/* Typing Text */}
          <h1 className="text-5xl md:text-8xl font-romantic text-glow-strong px-4" style={{ color: '#fff' }}>
            {typedText}
            <span className={showCursor ? 'cursor-blink' : ''} style={{ opacity: showCursor ? 1 : 0 }}>|</span>
          </h1>

          {/* Hint */}
          <p className="text-xl md:text-2xl text-purple-200 font-serif-elegant italic animate-gentle-bounce">
            У меня есть кое-что особенное для тебя...
          </p>
          
          <p className="text-lg md:text-xl text-purple-300/70">
            ✨ Нажми, чтобы открыть ✨
          </p>
        </div>
      </div>
    );
  }

  // ========== LETTER STAGE ==========
  if (stage === 'letter') {
    return (
      <div className="min-h-screen magical-bg flex flex-col">
        <Hero partnerName="Вассим" />
        <div className="text-center py-20 mt-12 relative z-20">
          <div className="animate-gentle-bounce">
            <button 
              onClick={() => setStage('proposal')}
              className="btn-romantic text-white text-2xl md:text-3xl px-16 py-6 rounded-full font-bold shadow-2xl animate-heartbeat"
              style={{ boxShadow: '0 20px 60px rgba(138, 43, 226, 0.6), 0 0 40px rgba(186, 85, 211, 0.5)' }}
            >
              💕 Продолжить 💕
            </button>
          </div>
          <p className="text-purple-200 mt-6 text-lg animate-pulse">
            ⬇ Нажми здесь! ⬇
          </p>
        </div>
      </div>
    );
  }

  // ========== PROPOSAL STAGE ==========
  if (stage === 'proposal') {
    return (
      <div className="min-h-screen magical-bg">
        <ValentineProposal onAccepted={() => setStage('celebration')} />
      </div>
    );
  }

  // ========== CELEBRATION STAGE ==========
  if (stage === 'celebration') {
    return (
      <CelebrationStage onNext={() => setStage('questions')} />
    );
  }

  // ========== QUESTIONS STAGE ==========
  if (stage === 'questions') {
    return (
      <div className="min-h-screen magical-bg">
        <DatePlanner partnerName="Вассим" />
      </div>
    );
  }

  return null;
}
