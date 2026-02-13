import React, { useState, useMemo, useEffect } from 'react';

const App: React.FC = () => {
  const [stage, setStage] = useState<'intro' | 'letter' | 'proposal' | 'celebration'>('intro');
  const [letterOpen, setLetterOpen] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [moveCount, setMoveCount] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [time, setTime] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  const fullText = "Мой Вассим...";

  // Animation continue du temps
  useEffect(() => {
    const animate = () => {
      setTime(Date.now() / 1000);
      requestAnimationFrame(animate);
    };
    const id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, []);

  // Scroll parallax
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Effet de typing
  useEffect(() => {
    if (stage === 'intro') {
      let i = 0;
      const typing = setInterval(() => {
        if (i < fullText.length) {
          setTypedText(fullText.slice(0, i + 1));
          i++;
        } else {
          clearInterval(typing);
        }
      }, 150);
      return () => clearInterval(typing);
    }
  }, [stage]);

  // Curseur clignotant
  useEffect(() => {
    const cursor = setInterval(() => setShowCursor(p => !p), 500);
    return () => clearInterval(cursor);
  }, []);

  // Effet parallaxe souris
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ 
        x: (e.clientX / window.innerWidth - 0.5) * 40, 
        y: (e.clientY / window.innerHeight - 0.5) * 40 
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const moveNoButton = () => {
    const x = Math.random() * 400 - 200;
    const y = Math.random() * 400 - 200;
    setNoButtonPos({ x, y });
    setMoveCount(prev => prev + 1);
  };

  const phrases = ["Нет?", "Правда?", "Подумай...", "Ты уверен?", "💔", "ДА лучше!", "Вассим... 🥺", "Пожалуйста!"];

  // Éléments générés
  const stars = useMemo(() => Array.from({ length: 150 }).map((_, i) => ({
    id: i, left: Math.random() * 100, top: Math.random() * 100,
    size: 0.5 + Math.random() * 2.5, duration: 2 + Math.random() * 4, delay: Math.random() * 5,
    color: Math.random() > 0.8 ? '#ffd700' : '#ffffff'
  })), []);

  const shootingStars = useMemo(() => Array.from({ length: 5 }).map((_, i) => ({
    id: i, startX: Math.random() * 60, startY: Math.random() * 40, delay: i * 3 + Math.random() * 2
  })), []);

  const hearts = useMemo(() => Array.from({ length: 25 }).map((_, i) => ({
    id: i, left: Math.random() * 100, duration: 8 + Math.random() * 12, delay: Math.random() * 15,
    size: 16 + Math.random() * 24, type: ['❤️', '💕', '💖', '💗', '💓'][Math.floor(Math.random() * 5)]
  })), []);

  const fireflies = useMemo(() => Array.from({ length: 30 }).map((_, i) => ({
    id: i, left: Math.random() * 100, top: Math.random() * 100, duration: 3 + Math.random() * 4, delay: Math.random() * 5
  })), []);

  const rosePetals = useMemo(() => Array.from({ length: 20 }).map((_, i) => ({
    id: i, left: Math.random() * 100, delay: Math.random() * 10, duration: 10 + Math.random() * 10,
    rotation: Math.random() * 360, size: 12 + Math.random() * 16
  })), []);

  // ========== INTRO ==========
  if (stage === 'intro') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden cursor-pointer magical-bg"
           onClick={() => setStage('letter')}
           style={{ 
             perspective: '1000px',
             transformStyle: 'preserve-3d'
           }}>
        
        {/* Fond 3D qui bouge */}
        <div className="absolute inset-0 pointer-events-none"
             style={{
               background: `radial-gradient(ellipse at ${50 + Math.sin(time * 0.3) * 20}% ${50 + Math.cos(time * 0.2) * 20}%, #3a1a3a 0%, transparent 50%)`,
               transform: `translateZ(-100px) rotateX(${mousePos.y * 0.05}deg) rotateY(${mousePos.x * 0.05}deg)`
             }} />
        
        {/* Nebuleuse en mouvement */}
        <div className="absolute inset-0 pointer-events-none opacity-40"
             style={{
               background: `radial-gradient(ellipse at ${30 + Math.sin(time * 0.5) * 25}% ${60 + Math.cos(time * 0.4) * 20}%, rgba(255,100,150,0.15) 0%, transparent 40%),
                           radial-gradient(ellipse at ${70 + Math.cos(time * 0.3) * 20}% ${30 + Math.sin(time * 0.6) * 25}%, rgba(255,200,100,0.1) 0%, transparent 35%)`,
               filter: 'blur(40px)',
               transform: `translateZ(-50px)`
             }} />

        {/* Aurora Borealis animée */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-full h-64 opacity-30"
               style={{ 
                 top: `${-20 + Math.sin(time * 0.2) * 10}%`,
                 left: `${Math.cos(time * 0.15) * 10}%`,
                 background: 'linear-gradient(180deg, transparent, #ff6b6b20, #ff385020, transparent)', 
                 filter: 'blur(60px)', 
                 transform: `scaleX(${1 + Math.sin(time * 0.3) * 0.3}) translateZ(-30px)` 
               }} />
          <div className="absolute w-full h-48 opacity-20"
               style={{ 
                 top: `${-10 + Math.cos(time * 0.25) * 15}%`,
                 right: `${Math.sin(time * 0.2) * 10}%`,
                 background: 'linear-gradient(180deg, transparent, #ffd70020, #ff8c0015, transparent)', 
                 filter: 'blur(50px)',
                 transform: `scaleX(${1.2 + Math.cos(time * 0.4) * 0.2}) translateZ(-40px)` 
               }} />
        </div>

        {/* Étoiles 3D en orbite avec parallaxe */}
        {stars.map((star) => {
          const orbitX = Math.sin(time * 0.1 + star.id * 0.5) * (star.size * 3);
          const orbitY = Math.cos(time * 0.08 + star.id * 0.3) * (star.size * 2);
          const depth = Math.sin(time * 0.05 + star.id) * 50;
          return (
            <div key={star.id} className="absolute rounded-full pointer-events-none"
                 style={{
                   left: `${star.left}%`, top: `${star.top}%`,
                   width: `${star.size}px`, height: `${star.size}px`,
                   background: star.color, 
                   boxShadow: `0 0 ${star.size * 3}px ${star.color}, 0 0 ${star.size * 6}px ${star.color}40`,
                   transform: `translate3d(${mousePos.x * (star.size / 2) + orbitX}px, ${mousePos.y * (star.size / 2) + orbitY}px, ${depth}px) scale(${1 + Math.sin(time * 2 + star.id) * 0.3})`,
                   opacity: 0.5 + Math.sin(time * 3 + star.id * 0.7) * 0.5
                 }} />
          );
        })}

        {/* Galaxie spirale en arrière-plan */}
        <div className="absolute pointer-events-none"
             style={{
               left: '10%', top: '20%',
               width: '300px', height: '300px',
               background: 'radial-gradient(ellipse, rgba(255,200,255,0.1) 0%, transparent 70%)',
               borderRadius: '50%',
               transform: `rotate(${time * 10}deg) scale(${1 + Math.sin(time * 0.5) * 0.1}) translateZ(-80px)`,
               filter: 'blur(20px)'
             }} />

        {/* Étoiles filantes avec traînée 3D */}
        {shootingStars.map((ss) => (
          <div key={ss.id} className="absolute pointer-events-none"
               style={{
                 left: `${ss.startX + Math.sin(time + ss.id) * 5}%`, 
                 top: `${ss.startY + Math.cos(time + ss.id) * 3}%`,
                 width: '150px', height: '2px',
                 background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8), white, rgba(255,255,255,0.8), transparent)',
                 boxShadow: '0 0 10px white, 0 0 20px rgba(255,200,100,0.5)',
                 animation: `shootingStar 3s linear infinite`,
                 animationDelay: `${ss.delay}s`,
                 transform: `rotate(${35 + Math.sin(time * 0.5) * 5}deg) translateZ(${20 + ss.id * 10}px)`
               }} />
        ))}

        {/* Lucioles 3D qui dansent */}
        {fireflies.map((ff) => {
          const ffX = Math.sin(time * 1.5 + ff.id) * 30;
          const ffY = Math.cos(time * 1.2 + ff.id * 0.8) * 25;
          const ffZ = Math.sin(time + ff.id * 0.5) * 40;
          return (
            <div key={ff.id} className="absolute w-2 h-2 rounded-full pointer-events-none"
                 style={{
                   left: `${ff.left}%`, top: `${ff.top}%`,
                   background: '#ffd700', 
                   boxShadow: `0 0 ${10 + Math.sin(time * 3 + ff.id) * 5}px #ffd700, 0 0 ${20 + Math.sin(time * 4 + ff.id) * 10}px #ffd700, 0 0 30px rgba(255,200,0,0.5)`,
                   transform: `translate3d(${ffX}px, ${ffY}px, ${ffZ}px)`,
                   opacity: 0.3 + Math.sin(time * 5 + ff.id * 2) * 0.7
                 }} />
          );
        })}

        {/* Lune 3D avec orbite et cratères animés */}
        <div className="absolute top-8 right-8 md:top-12 md:right-16"
             style={{ 
               transform: `translate3d(${-mousePos.x * 0.8 + Math.sin(time * 0.2) * 15}px, ${-mousePos.y * 0.8 + Math.cos(time * 0.15) * 10}px, 50px) rotateY(${Math.sin(time * 0.1) * 10}deg)`,
               transformStyle: 'preserve-3d'
             }}>
          <div className="relative w-28 h-28 md:w-48 md:h-48 rounded-full"
               style={{
                 background: `radial-gradient(circle at ${30 + Math.sin(time * 0.3) * 5}% ${30 + Math.cos(time * 0.2) * 5}%, #fffef5 0%, #f5f0dc 25%, #e8dfc9 50%, #d4c8a5 80%, #b8a880 100%)`,
                 boxShadow: `0 0 ${80 + Math.sin(time) * 20}px rgba(255,255,200,0.5), 0 0 ${150 + Math.cos(time * 0.5) * 30}px rgba(255,255,200,0.3), 0 0 200px rgba(255,200,100,0.2), inset -20px -20px 40px rgba(0,0,0,0.15)`,
                 transform: `rotateY(${time * 5}deg) rotateX(${Math.sin(time * 0.3) * 5}deg)`
               }}>
            {/* Cratères qui bougent avec la rotation */}
            <div className="absolute w-5 h-5 md:w-8 md:h-8 rounded-full"
                 style={{ 
                   top: `${15 + Math.sin(time * 0.5) * 3}%`, 
                   left: `${20 + Math.cos(time * 0.3) * 5}%`,
                   background: 'radial-gradient(circle, rgba(120,115,90,0.5) 0%, transparent 70%)',
                   transform: `translateZ(5px)`
                 }} />
            <div className="absolute w-4 h-4 md:w-6 md:h-6 rounded-full"
                 style={{ 
                   top: `${50 + Math.cos(time * 0.4) * 5}%`, 
                   left: `${55 + Math.sin(time * 0.6) * 3}%`,
                   background: 'radial-gradient(circle, rgba(120,115,90,0.4) 0%, transparent 70%)',
                   transform: `translateZ(3px)`
                 }} />
            <div className="absolute w-6 h-6 md:w-10 md:h-10 rounded-full"
                 style={{ 
                   top: `${65 + Math.sin(time * 0.35) * 4}%`, 
                   left: `${15 + Math.cos(time * 0.45) * 4}%`,
                   background: 'radial-gradient(circle, rgba(120,115,90,0.35) 0%, transparent 70%)',
                   transform: `translateZ(4px)`
                 }} />
          </div>
          {/* Halo lunaire pulsant */}
          <div className="absolute -inset-12 rounded-full pointer-events-none"
               style={{ 
                 background: `radial-gradient(circle, rgba(255,255,200,${0.1 + Math.sin(time) * 0.05}) 0%, transparent 70%)`,
                 transform: `scale(${1 + Math.sin(time * 0.5) * 0.15}) translateZ(-20px)`
               }} />
          {/* Anneaux d'énergie */}
          <div className="absolute -inset-16 rounded-full border pointer-events-none"
               style={{ 
                 borderColor: `rgba(255,255,200,${0.1 + Math.sin(time * 2) * 0.1})`,
                 transform: `scale(${1 + Math.sin(time) * 0.1}) rotateX(75deg) translateZ(-30px)`
               }} />
        </div>

        {/* Cœurs flottants 3D */}
        {hearts.slice(0, 10).map((heart) => {
          const heartZ = Math.sin(time * 0.5 + heart.id) * 60;
          const heartRotate = Math.sin(time + heart.id) * 20;
          return (
            <div key={heart.id} className="absolute pointer-events-none"
                 style={{
                   left: `${heart.left}%`, 
                   fontSize: `${heart.size}px`,
                   animation: `floatHeart ${heart.duration}s ease-in-out infinite`,
                   animationDelay: `${heart.delay}s`,
                   filter: `drop-shadow(0 0 ${10 + Math.sin(time * 2 + heart.id) * 5}px rgba(255,50,100,0.6))`,
                   transform: `translateZ(${heartZ}px) rotateY(${heartRotate}deg) scale(${1 + Math.sin(time * 2 + heart.id) * 0.2})`
                 }}>
              {heart.type}
            </div>
          );
        })}

        {/* Contenu central */}
        <div className="relative z-10 text-center max-w-xl mx-auto">
          {/* Enveloppe 3D animée */}
          <div className="relative mb-12" style={{ perspective: '1000px' }}>
            <div className="relative w-48 h-32 md:w-64 md:h-44 mx-auto"
                 style={{ transformStyle: 'preserve-3d', animation: 'envelopeFloat 4s ease-in-out infinite' }}>
              {/* Corps de l'enveloppe */}
              <div className="absolute inset-0 rounded-lg"
                   style={{
                     background: 'linear-gradient(145deg, #f5e6d3 0%, #e8d4be 50%, #dcc5a8 100%)',
                     boxShadow: '0 20px 60px rgba(0,0,0,0.4), inset 0 2px 0 rgba(255,255,255,0.3)',
                     border: '2px solid rgba(180,150,100,0.3)'
                   }}>
                {/* Motif cœur */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl md:text-6xl" style={{ filter: 'drop-shadow(0 4px 8px rgba(200,50,80,0.4))' }}>💌</span>
                </div>
              </div>
              {/* Rabat avec sceau */}
              <div className="absolute top-0 left-0 right-0 h-20 md:h-28 origin-top"
                   style={{
                     background: 'linear-gradient(180deg, #e8d4be 0%, #dcc5a8 100%)',
                     clipPath: 'polygon(0 100%, 50% 30%, 100% 100%)',
                     animation: 'flapHover 3s ease-in-out infinite',
                     boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                   }}>
                {/* Sceau de cire */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center"
                     style={{
                       background: 'radial-gradient(circle at 35% 35%, #dc2626 0%, #b91c1c 50%, #991b1b 100%)',
                       boxShadow: '0 4px 15px rgba(150,30,30,0.5), inset 0 2px 4px rgba(255,255,255,0.3)'
                     }}>
                  <span className="text-white text-lg md:text-xl">❤️</span>
                </div>
              </div>
            </div>
          </div>

          {/* Texte avec effet typing */}
          <h1 className="font-romantic text-5xl md:text-7xl mb-4 text-glow-strong"
              style={{ color: '#fff' }}>
            {typedText}<span className="cursor-blink" style={{ color: '#ff6b95' }}>|</span>
          </h1>

          <p className="font-serif-elegant text-xl md:text-2xl text-pink-200 italic mb-8 opacity-90">
            У меня есть кое-что особенное для тебя...
          </p>

          {/* Indication de clic */}
          <div className="flex flex-col items-center gap-4">
            <p className="text-pink-300 text-lg animate-gentle-bounce">✨ Нажми, чтобы открыть ✨</p>
            <div className="w-8 h-12 border-2 border-rose-400 rounded-full flex items-start justify-center p-2 opacity-60">
              <div className="w-1.5 h-3 bg-rose-400 rounded-full" style={{ animation: 'scrollDown 1.5s ease-in-out infinite' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========== LETTRE ==========
  if (stage === 'letter' && !letterOpen) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden magical-bg"
           style={{ 
             perspective: '1200px',
             transformStyle: 'preserve-3d'
           }}>
        
        {/* Fond 3D dynamique */}
        <div className="absolute inset-0 pointer-events-none"
             style={{
               background: `radial-gradient(ellipse at ${50 + Math.sin(time * 0.2) * 15}% ${40 + Math.cos(time * 0.3) * 15}%, rgba(255,100,150,0.08) 0%, transparent 50%),
                           radial-gradient(ellipse at ${60 + Math.cos(time * 0.25) * 20}% ${60 + Math.sin(time * 0.35) * 15}%, rgba(255,200,100,0.05) 0%, transparent 45%)`,
               transform: `translateZ(-80px) rotateX(${mousePos.y * 0.03}deg) rotateY(${mousePos.x * 0.03}deg)`
             }} />

        {/* Étoiles 3D en mouvement */}
        {stars.slice(0, 80).map((star) => {
          const orbitX = Math.sin(time * 0.08 + star.id * 0.4) * (star.size * 2);
          const orbitY = Math.cos(time * 0.06 + star.id * 0.3) * (star.size * 1.5);
          const depth = Math.sin(time * 0.04 + star.id) * 30;
          return (
            <div key={star.id} className="absolute rounded-full pointer-events-none"
                 style={{
                   left: `${star.left}%`, top: `${star.top}%`,
                   width: `${star.size}px`, height: `${star.size}px`,
                   background: star.color, 
                   boxShadow: `0 0 ${star.size * 2}px ${star.color}`,
                   transform: `translate3d(${mousePos.x * (star.size / 4) + orbitX}px, ${mousePos.y * (star.size / 4) + orbitY}px, ${depth}px)`,
                   opacity: 0.4 + Math.sin(time * 2 + star.id * 0.5) * 0.6
                 }} />
          );
        })}

        {/* Pétales de rose avec mouvement 3D */}
        {rosePetals.map((petal) => {
          const petalZ = Math.sin(time * 0.3 + petal.id) * 40;
          const petalSway = Math.sin(time * 2 + petal.id * 0.5) * 15;
          return (
            <div key={petal.id} className="absolute pointer-events-none"
                 style={{
                   left: `${petal.left + petalSway * 0.5}%`,
                   width: `${petal.size}px`, height: `${petal.size * 0.7}px`,
                   background: 'linear-gradient(135deg, #ff6b8a 0%, #ff4d6d 50%, #c9184a 100%)',
                   borderRadius: '50% 0 50% 0',
                   animation: `petalFall ${petal.duration}s linear infinite`,
                   animationDelay: `${petal.delay}s`,
                   transform: `rotate(${petal.rotation + Math.sin(time * 3 + petal.id) * 30}deg) translateZ(${petalZ}px)`,
                   filter: `drop-shadow(0 ${2 + Math.sin(time + petal.id) * 2}px ${4 + Math.sin(time + petal.id) * 2}px rgba(200,50,80,0.4))`
                 }} />
          );
        })}

        {/* Lettre ouverte avec animation */}
        <div className="relative z-10 max-w-2xl mx-auto" style={{ perspective: '1500px' }}>
          <div className="relative glass-card-light rounded-3xl p-8 md:p-12 shadow-2xl"
               style={{
                 animation: 'fadeInScale 0.8s ease-out forwards'
               }}>
            
            {/* Texture papier */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-30"
                 style={{ background: 'url("data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%" height="100%" filter="url(%23noiseFilter)"/%3E%3C/svg%3E")' }} />

            {/* Décorations coins */}
            <div className="absolute top-4 left-4 text-3xl opacity-40">🌹</div>
            <div className="absolute top-4 right-4 text-3xl opacity-40">🌹</div>
            <div className="absolute bottom-4 left-4 text-3xl opacity-40">💕</div>
            <div className="absolute bottom-4 right-4 text-3xl opacity-40">💕</div>

            <div className="relative">
              {/* En-tête */}
              <div className="text-center mb-8">
                <p className="text-pink-400 text-sm tracking-widest mb-2 uppercase">💌 ЛЮБОВНОЕ ПИСЬМО 💌</p>
                <h2 className="font-romantic text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500">
                  Мой дорогой Вассим
                </h2>
                <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mt-4" />
              </div>

              {/* Corps de la lettre */}
              <div className="font-serif-elegant text-lg md:text-xl text-gray-700 leading-relaxed space-y-4">
                <p style={{ textIndent: '2em' }}>
                  С <span className="text-rose-600 font-semibold">17 января 2026</span> моё сердце бьётся по-другому. 
                  В тот день ты вошёл в мою жизнь, и всё изменилось. Краски стали ярче, небо голубее, и каждый момент с тобой — это сокровище.
                </p>
                <p style={{ textIndent: '2em' }}>
                  <span className="text-rose-600 font-semibold">2 февраля 2026</span> я поняла, что ты не просто кто-то особенный... 
                  Ты — <em>тот самый</em>. Тот, от кого бьётся моё сердце, о ком я думаю, просыпаясь и засыпая.
                </p>
                <p style={{ textIndent: '2em' }}>
                  Ты — моя луна в ночи, моя путеводная звезда, моё убежище. С тобой я чувствую себя целой, любимой и бесконечно счастливой.
                </p>
                <p className="text-center text-2xl mt-8 mb-4">💕</p>
                <p className="text-right font-romantic text-2xl md:text-3xl text-rose-600">
                  Со всей моей любовью,
                  <br/>
                  <span className="text-3xl md:text-4xl">Твоя Валентинка ❤️</span>
                </p>
              </div>

              {/* Bouton continuer */}
              <div className="text-center mt-10">
                <button onClick={() => { setLetterOpen(true); setStage('proposal'); }}
                        className="px-10 py-4 rounded-full font-bold text-lg text-white btn-romantic">
                  <span className="flex items-center gap-3">
                    <span>У меня есть вопрос к тебе</span>
                    <span>→</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========== PROPOSITION ==========
  if (stage === 'proposal' && !isAccepted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden magical-bg"
           style={{ 
             perspective: '1200px',
             transformStyle: 'preserve-3d'
           }}>
        
        {/* Fond cosmique en mouvement */}
        <div className="absolute inset-0 pointer-events-none"
             style={{
               background: `radial-gradient(ellipse at ${45 + Math.sin(time * 0.25) * 20}% ${35 + Math.cos(time * 0.2) * 20}%, rgba(255,80,120,0.1) 0%, transparent 45%),
                           radial-gradient(ellipse at ${55 + Math.cos(time * 0.3) * 15}% ${65 + Math.sin(time * 0.25) * 15}%, rgba(200,100,255,0.08) 0%, transparent 40%)`,
               transform: `translateZ(-100px)`
             }} />

        {/* Étoiles 3D orbitales */}
        {stars.map((star) => {
          const orbitX = Math.sin(time * 0.12 + star.id * 0.4) * (star.size * 3);
          const orbitY = Math.cos(time * 0.1 + star.id * 0.35) * (star.size * 2);
          const depth = Math.sin(time * 0.06 + star.id * 0.8) * 40;
          const pulse = 1 + Math.sin(time * 2.5 + star.id) * 0.4;
          return (
            <div key={star.id} className="absolute rounded-full pointer-events-none"
                 style={{
                   left: `${star.left}%`, top: `${star.top}%`,
                   width: `${star.size * pulse}px`, height: `${star.size * pulse}px`,
                   background: star.color, 
                   boxShadow: `0 0 ${star.size * 3 * pulse}px ${star.color}`,
                   transform: `translate3d(${mousePos.x * (star.size / 3) + orbitX}px, ${mousePos.y * (star.size / 3) + orbitY}px, ${depth}px)`,
                   opacity: 0.3 + Math.sin(time * 3 + star.id * 0.6) * 0.7
                 }} />
          );
        })}

        {/* Lune 3D en orbite lente */}
        <div className="fixed top-8 right-8 md:top-12 md:right-16 pointer-events-none"
             style={{
               transform: `translate3d(${-mousePos.x * 0.6 + Math.sin(time * 0.15) * 20}px, ${-mousePos.y * 0.6 + Math.cos(time * 0.12) * 15}px, 60px) rotateY(${Math.sin(time * 0.1) * 8}deg)`,
               transformStyle: 'preserve-3d'
             }}>
          <div className="relative w-24 h-24 md:w-36 md:h-36 rounded-full"
               style={{
                 background: `radial-gradient(circle at ${30 + Math.sin(time * 0.4) * 5}% ${30 + Math.cos(time * 0.3) * 5}%, #fffef5 0%, #f5f0dc 30%, #e8dfc9 60%, #d4c8a5 100%)`,
                 boxShadow: `0 0 ${60 + Math.sin(time) * 15}px rgba(255,255,200,0.4), 0 0 ${120 + Math.cos(time * 0.5) * 25}px rgba(255,255,200,0.2)`,
                 transform: `rotateY(${time * 3}deg)`
               }}>
            <div className="absolute w-4 h-4 md:w-6 md:h-6 rounded-full"
                 style={{ 
                   top: `${12 + Math.sin(time * 0.5) * 3}%`, 
                   left: `${20 + Math.cos(time * 0.4) * 4}%`,
                   background: 'radial-gradient(circle, rgba(140,135,110,0.35) 0%, transparent 70%)' 
                 }} />
          </div>
          {/* Halo pulsant */}
          <div className="absolute -inset-8 rounded-full"
               style={{ 
                 background: `radial-gradient(circle, rgba(255,255,200,${0.08 + Math.sin(time) * 0.04}) 0%, transparent 70%)`,
                 transform: `scale(${1.1 + Math.sin(time * 0.6) * 0.15})`
               }} />
        </div>

        {/* Cœurs flottants 3D */}
        {hearts.map((heart) => {
          const heartX = Math.sin(time * 0.8 + heart.id * 0.5) * 20;
          const heartY = Math.cos(time * 0.6 + heart.id * 0.4) * 15;
          const heartZ = Math.sin(time * 0.4 + heart.id) * 50;
          const heartRotate = Math.sin(time + heart.id * 0.3) * 25;
          return (
            <div key={heart.id} className="fixed pointer-events-none"
                 style={{
                   left: `${heart.left}%`, 
                   fontSize: `${heart.size * (1 + Math.sin(time * 2 + heart.id) * 0.2)}px`,
                   animation: `floatHeart ${heart.duration}s ease-in-out infinite`,
                   animationDelay: `${heart.delay}s`,
                   filter: `drop-shadow(0 0 ${8 + Math.sin(time * 3 + heart.id) * 5}px rgba(255,50,100,0.6))`,
                   transform: `translate3d(${heartX}px, ${heartY}px, ${heartZ}px) rotateY(${heartRotate}deg)`
                 }}>
              {heart.type}
            </div>
          );
        })}

        {/* Contenu */}
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          
          {/* Grand cœur animé */}
          <div className="mb-8">
            <div className="text-8xl md:text-[140px] inline-block"
                 style={{ animation: 'heartbeat 1.2s ease-in-out infinite', filter: 'drop-shadow(0 0 40px rgba(255,50,100,0.5))' }}>
              💖
            </div>
          </div>

          <h2 className="font-romantic text-4xl md:text-6xl lg:text-7xl mb-6 text-glow-strong"
              style={{ color: '#fff' }}>
            Вассим, моя любовь...
          </h2>

          <p className="font-serif-elegant text-2xl md:text-4xl text-pink-200 italic mb-4">
            Ты хочешь быть
          </p>
          <p className="font-romantic text-4xl md:text-6xl mb-10 text-glow-soft"
             style={{ color: '#ff85b3' }}>
            моим Валентином навсегда? 💕
          </p>

          {/* Dates */}
          <div className="flex justify-center gap-4 mb-12 text-pink-200 text-sm flex-wrap">
            <span className="px-4 py-2 rounded-full glass-card">
              💕 17 Января 2026
            </span>
            <span className="px-4 py-2 rounded-full glass-card">
              💕 02 Февраля 2026
            </span>
          </div>

          {/* Boutons */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 min-h-[200px] relative">
            <button onClick={() => setIsAccepted(true)}
                    className="px-16 py-6 rounded-full font-bold text-2xl text-white transition-all duration-300 hover:scale-110 btn-romantic"
                    style={{
                      transform: `scale(${1 + moveCount * 0.05})`
                    }}>
              <span className="flex items-center gap-3">
                <span>ДА!</span>
                <span>💕</span>
              </span>
            </button>

            <button onMouseEnter={moveNoButton} onClick={moveNoButton}
                    className="px-10 py-4 rounded-full font-medium text-lg transition-all duration-200"
                    style={{
                      background: 'rgba(60,60,60,0.8)', border: '1px solid rgba(100,100,100,0.5)',
                      color: 'rgba(180,180,180,0.8)',
                      transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                      opacity: Math.max(0.2, 1 - moveCount * 0.1)
                    }}>
              {moveCount === 0 ? "Нет..." : phrases[moveCount % phrases.length]}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ========== CÉLÉBRATION ==========
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden magical-bg">
      
      {/* Feux d'artifice / Confettis */}
      {Array.from({ length: 100 }).map((_, i) => (
        <div key={i} className="fixed pointer-events-none"
             style={{
               left: `${Math.random() * 100}vw`, top: '-20px',
               width: `${8 + Math.random() * 12}px`, height: `${8 + Math.random() * 12}px`,
               background: ['#ff6b9d', '#ff85b3', '#ff4d7d', '#ffb3d9', '#e91e63', '#f8bbd9', '#ffd700', '#ff69b4'][i % 8],
               borderRadius: i % 3 === 0 ? '50%' : i % 3 === 1 ? '0' : '30%',
               animation: 'confettiFall 4s linear forwards',
               animationDelay: `${Math.random() * 4}s`,
               boxShadow: `0 0 10px ${['#ff6b9d', '#ff85b3', '#ff4d7d', '#ffb3d9', '#e91e63', '#f8bbd9', '#ffd700', '#ff69b4'][i % 8]}60`
             }} />
      ))}

      {/* Cœurs explosifs */}
      {hearts.map((heart) => (
        <div key={heart.id} className="fixed pointer-events-none"
             style={{
               left: `${heart.left}%`, fontSize: `${heart.size * 1.5}px`,
               animation: `floatHeart ${heart.duration * 0.7}s ease-in-out infinite`,
               animationDelay: `${heart.delay * 0.5}s`,
               filter: 'drop-shadow(0 0 15px rgba(255,50,100,0.7))'
             }}>
          {heart.type}
        </div>
      ))}

      {/* Étoiles */}
      {stars.map((star) => (
        <div key={star.id} className="absolute rounded-full pointer-events-none"
             style={{
               left: `${star.left}%`, top: `${star.top}%`,
               width: `${star.size}px`, height: `${star.size}px`,
               background: star.color, boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
               animation: `twinkle ${star.duration * 0.7}s ease-in-out infinite`
             }} />
      ))}

      {/* Contenu célébration */}
      <div className="relative z-10 text-center max-w-3xl mx-auto" style={{ animation: 'celebrationPop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards' }}>
        
        {/* Mega cœur */}
        <div className="text-9xl md:text-[200px] mb-8 inline-block"
             style={{ animation: 'heartbeat 0.8s ease-in-out infinite', filter: 'drop-shadow(0 0 60px rgba(255,50,100,0.7))' }}>
          💖
        </div>

        <h1 className="font-romantic text-6xl md:text-8xl lg:text-9xl mb-8 text-glow-strong"
            style={{ color: '#fff' }}>
          ДА!!!
        </h1>

        <p className="font-serif-elegant text-3xl md:text-4xl text-pink-200 mb-8">
          Ты сказал да, мой Вассим! 🥹💕
        </p>

        {/* Emojis dansants */}
        <div className="flex justify-center gap-4 text-5xl md:text-7xl mb-10">
          {['💕', '✨', '💖', '🌙', '💕'].map((emoji, i) => (
            <span key={i} className="inline-block" style={{ animation: `celebrateBounce 0.6s ease-in-out infinite`, animationDelay: `${i * 0.1}s` }}>
              {emoji}
            </span>
          ))}
        </div>

        {/* Message */}
        <div className="mb-10 px-8 py-6 rounded-3xl mx-auto max-w-xl glass-card">
          <p className="font-serif-elegant text-xl md:text-2xl text-pink-100 italic mb-4">
            "Ты — самое прекрасное, что случилось в моей жизни.
            <br/>Я люблю тебя сегодня, завтра и навсегда."
          </p>
          <p className="text-pink-300 font-romantic text-3xl">
            — Твоя Валентинка 💌
          </p>
        </div>

        <div className="flex justify-center gap-4 text-pink-300 text-sm opacity-80 mb-8">
          <span>💕 17 Января 2026</span>
          <span>•</span>
          <span>💕 02 Февраля 2026</span>
        </div>

        <p className="font-romantic text-4xl md:text-5xl text-glow-soft"
           style={{ color: '#ff9dc6' }}>
          Я люблю тебя бесконечно, Вассим 💕
        </p>
      </div>
    </div>
  );
};

export default App;
