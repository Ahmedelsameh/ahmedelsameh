
import React, { useState } from 'react';

interface OnboardingProps {
  onSubmit: (favorites: string[]) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onSubmit }) => {
  // Reduced from 5 to 3 slots
  const [favorites, setFavorites] = useState<string[]>(['', '', '']);

  const handleChange = (index: number, value: string) => {
    const newFavs = [...favorites];
    newFavs[index] = value;
    setFavorites(newFavs);
  };

  const isComplete = favorites.every(f => f.trim().length > 1);

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6 rtl" dir="rtl">
      <div className="max-w-xl w-full glass p-8 md:p-12 rounded-[3rem] shadow-2xl border border-white/10">
        <div className="text-center mb-10">
          <div className="w-24 h-24 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-xl shadow-red-600/20 rotate-3 transition-transform hover:rotate-0">
            <span className="text-5xl font-black text-white">س</span>
          </div>
          <h1 className="text-4xl font-black mb-4 tracking-tight text-white">السامح موڤي</h1>
          <p className="text-gray-400 text-lg leading-relaxed">أخبرنا بـ 3 أعمال تعشقها لنحلل شخصيتك ونقترح لك الأفضل في مكتبتنا</p>
        </div>

        <div className="space-y-4 mb-10">
          {favorites.map((fav, i) => (
            <div key={i} className="relative group">
              <input
                type="text"
                placeholder={`فيلم أو مسلسل تحبه #${i + 1}`}
                value={fav}
                onChange={(e) => handleChange(i, e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:ring-2 focus:ring-red-600 focus:outline-none transition-all group-hover:border-white/20 text-center text-lg font-bold text-white placeholder:text-gray-600"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/10 font-black text-xl">{i+1}</span>
            </div>
          ))}
        </div>

        <button
          disabled={!isComplete}
          onClick={() => onSubmit(favorites)}
          className={`w-full py-6 rounded-[1.5rem] font-black text-2xl transition-all shadow-xl ${
            isComplete 
            ? 'bg-red-600 hover:bg-red-700 shadow-red-600/30 text-white transform active:scale-95' 
            : 'bg-white/10 text-gray-500 cursor-not-allowed'
          }`}
        >
          اكتشف شخصيتك السينمائية
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
