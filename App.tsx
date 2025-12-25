
import React, { useState, useEffect } from 'react';
import { UserProfile, MovieItem } from './types';
import { analyzeUserTastes } from './geminiService';
import Onboarding from './components/Onboarding';
import DiceRoller from './components/DiceRoller';
import MovieCard from './components/MovieCard';
import PersonalityView from './components/PersonalityView';
import Mixer from './components/Mixer';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<MovieItem | null>(null);
  const [view, setView] = useState<'dice' | 'profile' | 'mixer'>('dice');
  const [contentLang, setContentLang] = useState<'ar' | 'en'>('ar');

  useEffect(() => {
    const saved = localStorage.getItem('alSamehMovieProfile');
    const savedLang = localStorage.getItem('alSamehMovieContentLang') as 'ar' | 'en';
    if (savedLang) setContentLang(savedLang);
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem('alSamehMovieProfile');
      }
    }
  }, []);

  const handleOnboarding = async (favorites: string[]) => {
    setIsLoading(true);
    setError(null);
    try {
      const analysis = await analyzeUserTastes(favorites, contentLang);
      const newProfile: UserProfile = {
        name: "المستخدم",
        favorites,
        personalityAnalysis: analysis.analysis,
        preferredGenres: analysis.genres,
        recommendations: analysis.recommendations,
      };
      setProfile(newProfile);
      localStorage.setItem('alSamehMovieProfile', JSON.stringify(newProfile));
    } catch (err) {
      console.error(err);
      setError("عذراً، لم نستطع تحليل ذوقك حالياً. يرجى المحاولة مرة أخرى.");
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const resetApp = () => {
    localStorage.removeItem('alSamehMovieProfile');
    setProfile(null);
    setSelectedMovie(null);
    setError(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-300 rtl" dir="rtl">
        <div className="relative mb-12">
          <div className="w-24 h-24 border-4 border-red-600/20 rounded-full animate-ping absolute inset-0"></div>
          <div className="w-24 h-24 border-4 border-red-600 border-t-transparent rounded-full animate-spin shadow-[0_0_40px_rgba(220,38,38,0.5)] relative bg-black"></div>
        </div>
        <h2 className="text-4xl font-black text-white mb-4 tracking-tight">جاري التحميل...</h2>
        <p className="text-gray-400 max-w-sm text-lg leading-relaxed">نقوم الآن بتحليل شخصيتك السينمائية وجلب أفضل التوصيات لك.</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="relative rtl" dir="rtl">
        {error && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-red-600 text-white px-6 py-3 rounded-xl shadow-2xl font-bold animate-bounce">
            {error}
          </div>
        )}
        <Onboarding onSubmit={handleOnboarding} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white relative overflow-hidden pb-20 rtl" dir="rtl">
      {/* Background decoration */}
      <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] bg-red-900/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[150px] rounded-full pointer-events-none"></div>

      {/* Header - Always Arabic */}
      <header className="p-6 md:px-12 flex flex-col md:flex-row justify-between items-center relative z-20 border-b border-white/5 glass sticky top-0 gap-4">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => { setView('dice'); setSelectedMovie(null); }}>
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-800 rounded-xl flex items-center justify-center font-black text-2xl shadow-xl shadow-red-600/30 ring-1 ring-white/10">س</div>
          <h1 className="text-3xl font-black tracking-tighter">السامح<span className="text-red-500"> موڤي</span></h1>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <button 
            onClick={() => { setView('dice'); setSelectedMovie(null); }}
            className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all duration-300 border ${view === 'dice' ? 'bg-red-600 border-red-500 shadow-lg shadow-red-600/30' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
          >
            رمي الزهر
          </button>
          <button 
            onClick={() => { setView('mixer'); setSelectedMovie(null); }}
            className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all duration-300 border ${view === 'mixer' ? 'bg-orange-600 border-orange-500 shadow-lg shadow-orange-600/30' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
          >
            الخلاط
          </button>
          <button 
            onClick={() => { setView('profile'); setSelectedMovie(null); }}
            className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all duration-300 border ${view === 'profile' ? 'bg-red-600 border-red-500 shadow-lg shadow-red-600/30' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
          >
            تحليلي
          </button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 relative z-10 max-w-6xl">
        {view === 'dice' && (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            {!selectedMovie ? (
              <div className="text-center w-full animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="mb-12">
                  <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">ماذا سنشاهد الليلة؟</h2>
                  <p className="text-gray-400 text-xl md:text-2xl max-w-2xl mx-auto font-medium">ارمي الزهر ليقوم "السامح موڤي" باختيار تحفة فنية تناسب ذوقك</p>
                </div>
                <DiceRoller onRoll={(movie) => setSelectedMovie(movie)} recommendations={profile.recommendations} />
              </div>
            ) : (
              <div className="w-full animate-in zoom-in-95 fade-in duration-300">
                <MovieCard 
                  movie={selectedMovie} 
                  onClose={() => setSelectedMovie(null)} 
                  onReroll={() => setSelectedMovie(null)} 
                  contentLang={contentLang}
                />
              </div>
            )}
          </div>
        )}

        {view === 'mixer' && <Mixer contentLang={contentLang} />}

        {view === 'profile' && <PersonalityView profile={profile} onReset={resetApp} />}
      </main>

      {/* Mobile Nav */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[85%] max-w-sm glass rounded-2xl border border-white/10 flex justify-around items-center px-4 h-16 md:hidden z-50 shadow-2xl backdrop-blur-2xl">
         <button onClick={() => setView('dice')} className={`flex flex-col items-center gap-1 transition-colors ${view === 'dice' ? 'text-red-500' : 'text-gray-400'}`}>
           <span className="text-[11px] font-black">النرد</span>
         </button>
         <button onClick={() => setView('mixer')} className={`flex flex-col items-center gap-1 transition-colors ${view === 'mixer' ? 'text-orange-500' : 'text-gray-400'}`}>
           <span className="text-[11px] font-black">الخلاط</span>
         </button>
         <button onClick={() => setView('profile')} className={`flex flex-col items-center gap-1 transition-colors ${view === 'profile' ? 'text-red-500' : 'text-gray-400'}`}>
           <span className="text-[11px] font-black">تحليلي</span>
         </button>
      </nav>
    </div>
  );
};

export default App;
