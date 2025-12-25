
import React, { useState } from 'react';
import { MovieItem } from '../types';

interface DiceRollerProps {
  onRoll: (movie: MovieItem) => void;
  recommendations: MovieItem[];
}

const DiceRoller: React.FC<DiceRollerProps> = ({ onRoll, recommendations }) => {
  const [isRolling, setIsRolling] = useState(false);

  const roll = () => {
    if (isRolling || !recommendations.length) return;
    setIsRolling(true);
    
    // Simulate natural throw time
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * recommendations.length);
      onRoll(recommendations[randomIndex]);
      setIsRolling(false);
    }, 850);
  };

  const renderFace = (dots: number[]) => (
    <div className="dots-grid">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className={dots.includes(i) ? 'dot' : ''}></div>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col items-center rtl" dir="rtl">
      <div className="dice-scene" onClick={roll}>
        <div 
          className={`cube ${isRolling ? 'animate-throw' : ''}`} 
          style={!isRolling ? { transform: 'rotateX(-25deg) rotateY(35deg)' } : {}}
        >
          {/* Detailed Faces with dot indices 0-8 mapping to a 3x3 grid */}
          <div className="cube-face front">{renderFace([4])}</div>
          <div className="cube-face back">{renderFace([0, 8])}</div>
          <div className="cube-face right">{renderFace([0, 4, 8])}</div>
          <div className="cube-face left">{renderFace([0, 2, 6, 8])}</div>
          <div className="cube-face top">{renderFace([0, 2, 4, 6, 8])}</div>
          <div className="cube-face bottom">{renderFace([0, 2, 3, 5, 6, 8])}</div>
        </div>
        <div className="dice-shadow"></div>
      </div>
      
      <button 
        onClick={roll}
        className="mt-16 px-16 py-7 bg-white text-black font-black text-2xl rounded-full shadow-[0_20px_40px_rgba(255,255,255,0.15)] hover:bg-gray-100 transition-all transform active:scale-95 relative z-10 group overflow-hidden"
      >
        <span className="relative z-10">{isRolling ? 'جاري الرمي...' : 'ارمي الزهر الآن'}</span>
        <div className="absolute inset-0 bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </button>

      <p className="mt-8 text-gray-500 text-base font-bold italic tracking-wide animate-pulse">
        اضغط على النرد أو الزر لبدء الرحلة
      </p>
    </div>
  );
};

export default DiceRoller;
