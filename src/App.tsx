/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageContext, type Language } from './language';
import { useEffect, useState } from 'react';
import { Home as HomeIcon, MapPin, Dumbbell, Flame, ShieldPlus, Users } from 'lucide-react';
import Home from './pages/Home';
import Places from './pages/Places';
import Hugo from './pages/Hugo';
import Jackson from './pages/Jackson';
import Levi from './pages/Levi';
import Parents from './pages/Parents';

type Page = 'home' | 'places' | 'hugo' | 'jackson' | 'levi' | 'parents';

const titles = {
    ko: ['빡통 테토 삼형제의', '애지중지 막내입니다'],
    en: ['My Three Meathead Brothers', 'Absolutely Dote on Me'],
    ja: ['脳筋三兄弟に溺愛される', '末っ子です'],
  };

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('bbtt-language');
      return saved === 'en' || saved === 'ja' ? saved : 'ko';
    }
    catch { return 'ko'; }
  });
  const title = titles[language];
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = title.join(language === 'ja' ? '' : ' ');
    try { localStorage.setItem('bbtt-language', language); } catch { /* Storage is optional. */ }
  }, [language, title]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home />;
      case 'places': return <Places />;
      case 'hugo': return <Hugo />;
      case 'jackson': return <Jackson />;
      case 'levi': return <Levi />;
      case 'parents': return <Parents />;
      default: return <Home />;
    }
  };

  const navItems = [
    { id: 'home', label: { ko: '홈', en: 'Home', ja: 'ホーム' }[language], icon: HomeIcon, color: 'text-stone-400', activeColor: 'text-stone-100' },
    { id: 'places', label: { ko: '장소', en: 'Places', ja: '場所' }[language], icon: MapPin, color: 'text-stone-400', activeColor: 'text-stone-100' },
    { id: 'hugo', label: { ko: '휴고', en: 'Hugo', ja: 'ヒューゴ' }[language], icon: Dumbbell, color: 'text-stone-400', activeColor: 'text-white' },
    { id: 'jackson', label: { ko: '잭슨', en: 'Jackson', ja: 'ジャクソン' }[language], icon: Flame, color: 'text-stone-400', activeColor: 'text-emerald-500' },
    { id: 'levi', label: { ko: '레비', en: 'Levi', ja: 'レヴィ' }[language], icon: ShieldPlus, color: 'text-stone-400', activeColor: 'text-sky-400' },
    { id: 'parents', label: { ko: '부모님', en: 'Parents', ja: '両親' }[language], icon: Users, color: 'text-stone-400', activeColor: 'text-amber-500' },
  ] as const;

  return (
    <div className="min-h-screen bg-zinc-950 text-stone-100 font-sans selection:bg-stone-700">
      <div className="max-w-2xl mx-auto bg-zinc-900 min-h-screen relative shadow-2xl overflow-x-hidden">
        
        {/* Header */}
        <header className="sticky top-0 z-10 bg-zinc-900/80 backdrop-blur-md border-b border-stone-800 p-4">
          <div role="group" aria-label={{ ko: '언어 선택', en: 'Language', ja: '言語選択' }[language]} className="flex justify-end gap-1 mb-2">
            {(['ko', 'en', 'ja'] as const).map(code => (
              <button key={code} type="button" lang={code}
                aria-pressed={language === code}
                onClick={() => setLanguage(code)}
                className="rounded px-3 py-2 text-sm font-semibold text-stone-400 aria-pressed:bg-stone-700 aria-pressed:text-white">
                {{ ko: 'Kor', en: 'Eng', ja: 'Jp' }[code]}
              </button>
            ))}
          </div>
          <h1 className="text-center font-black text-lg tracking-tight text-stone-200 leading-tight">
            {title[0]}<br />{title[1]}
          </h1>
        </header>

        {/* Main Content */}
        <main className="w-full">
          <LanguageContext.Provider value={language}>{renderPage()}</LanguageContext.Provider>
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-zinc-900/95 backdrop-blur-lg border-t border-stone-800 pb-2">
          <div className="max-w-2xl mx-auto flex items-center justify-around p-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setCurrentPage(item.id as Page)}
                  className={`flex flex-col items-center justify-center p-2 min-w-0 flex-1 transition-colors duration-200 ${
                    isActive ? item.activeColor : item.color
                  }`}
                >
                  <Icon className={`w-6 h-6 mb-1 ${isActive ? 'scale-110' : 'opacity-70'} transition-transform`} />
                  <span className={`text-[10px] font-bold ${isActive ? 'opacity-100' : 'opacity-70'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
