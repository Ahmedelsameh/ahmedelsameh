
import React from 'react';
import { MovieItem } from '../types';

interface MovieCardProps {
  movie: MovieItem;
  onClose: () => void;
  onReroll: () => void;
  contentLang: 'ar' | 'en';
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onClose, onReroll, contentLang }) => {
  // UI is always Arabic per request
  const labels = {
    movie: 'فيلم سينمائي',
    series: 'مسلسل درامي',
    rating: 'التقييم',
    year: 'السنة',
    reroll: 'رمية أخرى للتغيير',
    langNote: contentLang === 'en' ? '(المحتوى بالإنجليزية)' : ''
  };

  const isContentEnglish = contentLang === 'en';

  return (
    <div className="glass rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl border border-white/20 animate-in zoom-in-95 duration-500 max-w-5xl mx-auto relative bg-gradient-to-br from-white/[0.05] to-transparent">
      
      {/* Poster Section */}
      <div className="md:w-1/3 relative h-[400px] md:h-auto overflow-hidden group">
        <img 
          src={movie.posterUrl} 
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/600x900?text=No+Poster';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent md:hidden"></div>
        
        {/* Type Badge - Mobile Overlay */}
        <div className="absolute top-6 right-6 md:hidden">
           <div className="bg-red-600 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl ring-2 ring-white/10 z-10">
            {movie.type === 'movie' ? labels.movie : labels.series}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="md:w-2/3 p-8 md:p-12 flex flex-col justify-center text-right">
        {/* Header Badges - Desktop */}
        <div className="hidden md:flex justify-between items-center mb-6">
          <div className="bg-red-600 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl ring-2 ring-white/10">
            {movie.type === 'movie' ? labels.movie : labels.series}
          </div>
          <div className="flex gap-2">
            {movie.genre.slice(0, 3).map(g => (
              <span key={g} className="text-[10px] font-black border border-white/10 px-3 py-1.5 rounded-lg text-gray-400 bg-white/5 uppercase tracking-wider">
                {g}
              </span>
            ))}
          </div>
        </div>

        <h2 className={`text-3xl md:text-5xl font-black mb-6 leading-tight text-white tracking-tight ${isContentEnglish ? 'text-left font-sans' : 'text-right'}`}>
          {movie.title}
        </h2>
        
        <div className={`flex items-center gap-4 mb-6 text-gray-400 font-bold ${isContentEnglish ? 'justify-start' : 'justify-end'}`}>
          <div className="flex items-center gap-2 bg-yellow-500/10 px-3 py-1.5 rounded-xl border border-yellow-500/20">
            <span className="text-yellow-500 font-black">⭐ {movie.rating}</span>
          </div>
          <span className="w-1.5 h-1.5 bg-white/20 rounded-full"></span>
          <span className="bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 text-white/80">{movie.year}</span>
          {labels.langNote && <span className="text-red-500 text-xs mr-auto">{labels.langNote}</span>}
        </div>

        <p className={`text-gray-300 text-lg md:text-xl mb-10 leading-relaxed font-medium ${isContentEnglish ? 'text-left font-sans' : 'text-right'}`}>
          {movie.description}
        </p>
        
        <div className="mt-auto">
          <button 
            onClick={onReroll}
            className="w-full bg-gradient-to-r from-red-600 to-red-800 text-white py-5 rounded-[1.5rem] font-black text-xl hover:from-red-500 hover:to-red-700 transition-all shadow-[0_15px_30px_-10px_rgba(220,38,38,0.5)] transform active:scale-[0.98]"
          >
            {labels.reroll}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
