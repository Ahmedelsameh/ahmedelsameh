
import React from 'react';
import { UserProfile } from '../types';

interface PersonalityViewProps {
  profile: UserProfile;
  onReset: () => void;
}

const PersonalityView: React.FC<PersonalityViewProps> = ({ profile, onReset }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 rtl" dir="rtl">
      <section className="glass rounded-[3rem] p-10 md:p-16 relative overflow-hidden border border-white/10 bg-gradient-to-br from-red-600/[0.03] to-transparent">
        <div className="absolute top-0 right-0 w-2 h-full bg-red-600"></div>
        <h2 className="text-4xl font-black mb-8 text-red-500 tracking-tight">تحليلك السينمائي</h2>
        <div className="text-xl text-gray-300 leading-loose whitespace-pre-wrap font-medium">
          {profile.personalityAnalysis}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="glass rounded-[2rem] p-8 border border-white/10">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
            تصنيفاتك المفضلة
          </h3>
          <div className="flex flex-wrap gap-3">
            {profile.preferredGenres.map(genre => (
              <span key={genre} className="bg-blue-900/20 text-blue-400 px-5 py-2.5 rounded-xl border border-blue-900/30 font-black text-sm uppercase tracking-wider">
                {genre}
              </span>
            ))}
          </div>
        </section>

        <section className="glass rounded-[2rem] p-8 border border-white/10">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"></span>
            أيقوناتك المفضلة
          </h3>
          <div className="flex flex-wrap gap-3">
            {profile.favorites.map(fav => (
              <span key={fav} className="bg-green-900/20 text-green-400 px-5 py-2.5 rounded-xl border border-green-900/30 font-black text-sm uppercase tracking-wider">
                {fav}
              </span>
            ))}
          </div>
        </section>
      </div>

      <div className="flex justify-center pt-12">
        <button 
          onClick={onReset}
          className="text-gray-500 hover:text-red-500 transition-all flex items-center gap-3 text-base font-bold group"
        >
          <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          إعادة تعيين البيانات والبدء من جديد
        </button>
      </div>
    </div>
  );
};

export default PersonalityView;
