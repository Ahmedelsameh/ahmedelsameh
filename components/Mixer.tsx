
import React, { useState } from 'react';
import { MovieItem } from '../types';
import { mixMovies } from '../geminiService';
import MovieCard from './MovieCard';

interface MixerProps {
  contentLang: 'ar' | 'en';
}

const Mixer: React.FC<MixerProps> = ({ contentLang }) => {
  const [title1, setTitle1] = useState('');
  const [title2, setTitle2] = useState('');
  const [isMixing, setIsMixing] = useState(false);
  const [result, setResult] = useState<MovieItem | null>(null);

  const handleMix = async () => {
    if (!title1 || !title2) return;
    setIsMixing(true);
    setResult(null);
    try {
      // Passes current contentLang to generate the result in the right language
      const mixed = await mixMovies(title1, title2, contentLang);
      setResult(mixed);
    } catch (error) {
      alert("عذراً، الخلاط تعطل أثناء الخلط. حاول مرة أخرى!");
    } finally {
      setIsMixing(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-12 rtl" dir="rtl">
      {!result ? (
        <div className="glass p-10 md:p-16 rounded-[3rem] border border-white/10 relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-[80px]"></div>
          
          <div className="mb-12">
            <div className="w-24 h-24 bg-gradient-to-tr from-orange-500 to-red-600 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-2xl shadow-red-600/20 rotate-12 transition-transform hover:rotate-0">
               <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.628.288a2 2 0 01-1.645.033l-2.257-.903a2 2 0 00-1.247.02l-2.006.802a2 2 0 01-1.248-.02l-1.408-.563a2 2 0 00-1.248.02l-2.006.802a2 2 0 01-1.248-.02l-1.408-.563" /></svg>
            </div>
            <h2 className="text-4xl font-black mb-4 tracking-tight">خلاط السامح</h2>
            <p className="text-gray-400 text-lg leading-relaxed">أدخل اسم عملين وسنقوم بدمج "روحهما" لنخرج لك بعمل ثالث يجمع بينهما</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 mb-12">
            <div className="flex-1 w-full">
              <input 
                type="text" 
                placeholder="اسم العمل الأول..."
                value={title1}
                onChange={(e) => setTitle1(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:ring-2 focus:ring-red-600 focus:outline-none transition-all text-center text-xl font-bold"
              />
            </div>
            <div className="text-4xl font-black text-red-600 animate-pulse">+</div>
            <div className="flex-1 w-full">
              <input 
                type="text" 
                placeholder="اسم العمل الثاني..."
                value={title2}
                onChange={(e) => setTitle2(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:ring-2 focus:ring-red-600 focus:outline-none transition-all text-center text-xl font-bold"
              />
            </div>
          </div>

          <button 
            disabled={!title1 || !title2 || isMixing}
            onClick={handleMix}
            className={`w-full max-w-xs mx-auto py-5 rounded-2xl font-black text-xl transition-all shadow-xl flex items-center justify-center gap-3 ${
              title1 && title2 && !isMixing 
              ? 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 shadow-red-600/30 text-white transform active:scale-95' 
              : 'bg-white/10 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isMixing ? (
              <>
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                جاري الخلط...
              </>
            ) : 'ابدأ الخلط الآن'}
          </button>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="flex justify-between items-center mb-4">
             <button 
               onClick={() => setResult(null)}
               className="bg-white/5 hover:bg-white/10 px-6 py-2 rounded-xl text-sm font-bold border border-white/10 transition-all"
             >
               الرجوع للخلاط
             </button>
             <h3 className="text-xl font-black text-red-500">نتيجة الخلط المذهلة:</h3>
          </div>
          <MovieCard 
            movie={result} 
            onClose={() => setResult(null)} 
            onReroll={handleMix} 
            contentLang={contentLang}
          />
        </div>
      )}
    </div>
  );
};

export default Mixer;
