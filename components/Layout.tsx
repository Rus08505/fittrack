import React from 'react';
import { useApp } from '../AppContext';
import { ScreenName } from '../types';
import { Dumbbell, Flame, HelpCircle, BarChart2, Settings } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentScreen, navigate } = useApp();

  const isFullScreen = currentScreen === ScreenName.CALENDAR || currentScreen === ScreenName.NOTES;

  const navItems = [
    { id: ScreenName.WORKOUTS, label: 'Тренировки', icon: <Dumbbell size={20} /> },
    { id: ScreenName.CALORIES, label: 'Калории', icon: <Flame size={20} /> },
    { id: ScreenName.GUIDE, label: 'Справка', icon: <HelpCircle size={20} /> },
    { id: ScreenName.STATS, label: 'Статистика', icon: <BarChart2 size={20} /> },
    { id: ScreenName.SETTINGS, label: 'Настройки', icon: <Settings size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Content Area */}
      <main className={`flex-1 overflow-y-auto no-scrollbar pb-24 ${isFullScreen ? 'z-20 bg-slate-900' : ''}`}>
        {children}
      </main>

      {/* Bottom Navigation */}
      {!isFullScreen && (
        <nav className="fixed bottom-0 left-0 w-full bg-slate-900/90 backdrop-blur-md border-t border-slate-800 pb-safe z-50">
          <div className="flex justify-around items-center h-16">
            {navItems.map((item) => {
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${
                    isActive ? 'text-primary' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <div className={`mb-1 ${isActive ? 'scale-110' : ''} transition-transform`}>
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};

export default Layout;
