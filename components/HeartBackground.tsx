
import React, { useEffect, useState } from 'react';

const HeartBackground: React.FC = () => {
  const [elements, setElements] = useState<{ id: number; left: string; size: string; duration: string; delay: string; type: string }[]>([]);

  useEffect(() => {
    const types = ['❤️', '💗', '💖', '🦇', '❤️', '💕'];
    const newElements = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * (35 - 15) + 15}px`,
      duration: `${Math.random() * (12 - 6) + 6}s`,
      delay: `${Math.random() * 5}s`,
      type: types[Math.floor(Math.random() * types.length)]
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Night sky gradient */}
      <div className="absolute inset-0 night-sky" />
      
      {/* Stars */}
      {Array.from({ length: 80 }).map((_, i) => (
        <div
          key={`star-${i}`}
          className="absolute bg-white rounded-full animate-twinkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 60}%`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${2 + Math.random() * 3}s`
          }}
        />
      ))}
      
      {/* Floating red hearts and bats */}
      {elements.map((el) => (
        <div
          key={el.id}
          className="heart animate-float-heart"
          style={{
            left: el.left,
            fontSize: el.size,
            animationDuration: el.duration,
            animationDelay: el.delay,
            filter: el.type === '❤️' || el.type === '💗' || el.type === '💖' || el.type === '💕' 
              ? 'drop-shadow(0 0 8px rgba(255, 0, 0, 0.6))' 
              : 'none'
          }}
        >
          {el.type}
        </div>
      ))}
    </div>
  );
};

export default HeartBackground;
