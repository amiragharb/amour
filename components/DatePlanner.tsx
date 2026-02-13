
import React, { useState } from 'react';
import { generateDateIdeas } from '../services/gemini';

interface DatePlannerProps {
  partnerName: string;
}

const DatePlanner: React.FC<DatePlannerProps> = ({ partnerName }) => {
  const [mood, setMood] = useState('');
  const [location, setLocation] = useState('');
  const [ideas, setIdeas] = useState('');
  const [links, setLinks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const moods = [
    { id: 'adventure', label: 'Приключение', icon: '🧗', desc: 'Адреналин и открытия' },
    { id: 'cozy', label: 'Уют', icon: '☕', desc: 'Тепло и нежность' },
    { id: 'chic', label: 'Шик и Элегантность', icon: '🥂', desc: 'Роскошный вечер' },
    { id: 'unusual', label: 'Необычное', icon: '🎡', desc: 'Сюрпризы и чудеса' }
  ];

  const handlePlan = async (selectedMood: string) => {
    setMood(selectedMood);
    setLoading(true);
    setIdeas('');
    setLinks([]);
    try {
      const result = await generateDateIdeas(selectedMood, location);
      setIdeas(result.text);
      setLinks(result.links);
    } catch (e) {
      setIdeas("А что если довериться судьбе и пойти куда глаза глядят? ✨");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen py-16 px-4 relative overflow-hidden">
      {/* Cosmic particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} className="absolute rounded-full" style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: `${2 + Math.random() * 3}px`,
          height: `${2 + Math.random() * 3}px`,
          background: ['#ff69b4', '#ffd700', '#ba55d3', '#fff'][i % 4],
          boxShadow: `0 0 ${8 + Math.random() * 12}px currentColor`,
          animation: `sparkle ${2 + Math.random() * 3}s ease-in-out infinite`,
          animationDelay: `${Math.random() * 4}s`,
        }} />
      ))}

      {/* Floating emojis */}
      {['✨', '🌙', '💫', '⭐', '🦇'].map((emoji, i) => (
        <div key={`float-${i}`} className="absolute text-3xl" style={{
          left: `${10 + i * 20}%`,
          bottom: '-5%',
          animation: `floatHeartRandom${i % 3} ${12 + i * 2}s ease-in-out infinite`,
          animationDelay: `${i * 1.5}s`,
          opacity: 0.4,
        }}>{emoji}</div>
      ))}

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-7xl mb-4" style={{ animation: 'rainbowGlow 4s linear infinite' }}>🌙</div>
          <h2 className="text-5xl md:text-7xl font-romantic text-glow-strong mb-4" style={{ color: '#fff' }}>
            Планируем наш вечер
          </h2>
          <p className="text-xl text-pink-200/80 font-serif-elegant italic">
            Скажи мне, {partnerName}, какое настроение у нашей ночи... ✨
          </p>
        </div>

        {/* Location input */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative glass-card rounded-2xl overflow-hidden" style={{
            boxShadow: '0 0 30px rgba(255,105,180,0.15), inset 0 1px 0 rgba(255,255,255,0.1)'
          }}>
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl">📍</span>
            <input 
              type="text"
              placeholder="Город или место (напр.: Москва, Париж...)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full pl-14 pr-4 py-5 bg-transparent text-pink-100 placeholder-pink-300/40 outline-none border-none text-lg"
            />
          </div>
        </div>

        {/* Mood selection - magical cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-14">
          {moods.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => handlePlan(m.label)}
              disabled={loading}
              className={`relative p-7 rounded-3xl transition-all duration-500 flex flex-col items-center gap-3 group ${
                mood === m.label ? 'scale-105' : 'hover:scale-105'
              }`}
              style={{
                background: mood === m.label 
                  ? 'linear-gradient(135deg, rgba(255,105,180,0.2), rgba(186,85,211,0.2))'
                  : 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(20px)',
                border: mood === m.label 
                  ? '2px solid rgba(255,105,180,0.5)' 
                  : '1px solid rgba(255,255,255,0.08)',
                boxShadow: mood === m.label 
                  ? '0 0 40px rgba(255,105,180,0.3), 0 0 80px rgba(186,85,211,0.15)' 
                  : '0 8px 32px rgba(0,0,0,0.2)',
                animationDelay: `${idx * 0.1}s`,
              }}
            >
              <span className="text-5xl group-hover:scale-125 transition-transform duration-300" 
                    style={{ filter: mood === m.label ? 'drop-shadow(0 0 15px rgba(255,105,180,0.8))' : 'none' }}>
                {m.icon}
              </span>
              <span className="font-bold text-pink-100 text-lg">{m.label}</span>
              <span className="text-pink-300/50 text-xs">{m.desc}</span>
              
              {/* Selected glow effect */}
              {mood === m.label && (
                <div className="absolute inset-0 rounded-3xl" style={{
                  background: 'radial-gradient(circle at center, rgba(255,105,180,0.1), transparent 70%)',
                  animation: 'cosmicPulse 3s ease-in-out infinite',
                }} />
              )}
            </button>
          ))}
        </div>

        {/* Loading - magical */}
        {loading && (
          <div className="flex flex-col items-center py-20">
            <div className="relative">
              <div className="text-7xl" style={{ animation: 'rainbowGlow 2s linear infinite' }}>🔮</div>
              {/* Orbiting sparkles */}
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="absolute" style={{
                  top: '50%', left: '50%',
                  animation: `portalSpin ${3}s linear infinite`,
                  animationDelay: `${i * 0.5}s`,
                }}>
                  <div style={{
                    transform: `rotate(${i * 60}deg) translateX(50px)`,
                    fontSize: '16px',
                  }}>✨</div>
                </div>
              ))}
            </div>
            <p className="text-pink-200 italic mt-8 text-xl font-serif-elegant text-glow-soft">
              Ищу лучшие места для нас... 🌙
            </p>
          </div>
        )}

        {/* Results - magical card */}
        {ideas && !loading && (
          <div className="relative rounded-3xl overflow-hidden animate-fade-in-scale"
               style={{
                 background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
                 backdropFilter: 'blur(20px)',
                 border: '1px solid rgba(255,255,255,0.1)',
                 borderLeft: '4px solid rgba(255,105,180,0.6)',
                 boxShadow: '0 25px 60px rgba(0,0,0,0.3), 0 0 40px rgba(255,105,180,0.1)',
               }}>
            
            {/* Decorative corners */}
            <div className="absolute top-3 right-4 text-4xl opacity-15 animate-pulse">🌙</div>
            <div className="absolute bottom-3 left-4 text-4xl opacity-15 animate-pulse">✨</div>
            <div className="absolute top-3 left-4 text-3xl opacity-10">🦇</div>
            
            <div className="p-8 md:p-12 relative z-10">
              <div className="text-pink-100 leading-relaxed font-serif-elegant whitespace-pre-wrap text-lg">
                {ideas}
              </div>
            </div>
            
            {links.length > 0 && (
              <div className="px-8 md:px-12 pb-4 pt-4 border-t border-pink-300/10">
                <h4 className="text-pink-200 font-bold mb-4 flex items-center gap-2">
                  <span>🔗</span> Найденные источники:
                </h4>
                <div className="flex flex-wrap gap-3">
                  {links.map((chunk, idx) => chunk.web && (
                    <a key={idx} href={chunk.web.uri} target="_blank" rel="noopener noreferrer"
                       className="glass-card text-pink-200 px-4 py-2 rounded-full text-sm hover:scale-105 transition-all border border-pink-300/20">
                      {chunk.web.title || "Посмотреть"}
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="px-8 md:px-12 pb-8 pt-6 border-t border-pink-300/10 flex justify-between items-center">
              <span className="text-pink-300/40 italic text-sm">Предложения на основе реальных данных ✨</span>
              <button 
                onClick={() => { setIdeas(''); setLinks([]); setMood(''); }}
                className="btn-romantic text-pink-100 text-sm font-semibold px-6 py-2 rounded-full"
              >
                Другое настроение? 🌙
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DatePlanner;
