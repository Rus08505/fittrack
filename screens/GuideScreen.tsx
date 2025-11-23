import React from 'react';
import { useApp } from '../AppContext';
import { ScreenName } from '../types';
import { ChevronRight, Calendar, BookOpen, Flame, Apple } from 'lucide-react';

const GuideScreen: React.FC = () => {
  const { navigate } = useApp();

  const cards = [
    { 
      title: 'Питание', 
      desc: 'Советы по правильному питанию', 
      icon: <Apple className="text-green-400" size={24} />,
      action: null 
    },
    { 
      title: 'Калории', 
      desc: 'Управление дневником калорий', 
      icon: <Flame className="text-orange-400" size={24} />,
      action: () => navigate(ScreenName.CALORIES)
    },
    { 
      title: 'Календарь тренировок', 
      desc: 'История вашей активности', 
      icon: <Calendar className="text-blue-400" size={24} />,
      action: () => navigate(ScreenName.CALENDAR)
    },
    { 
      title: 'Заметки', 
      desc: 'Ваши идеи и планы', 
      icon: <BookOpen className="text-purple-400" size={24} />,
      action: () => navigate(ScreenName.NOTES)
    },
  ];

  return (
    <div className="p-4 pt-6 space-y-6">
      <h1 className="text-2xl font-bold text-center mb-6">СПРАВКА</h1>

      <div className="grid gap-4">
        {cards.map((card, idx) => (
          <div 
            key={idx}
            onClick={() => card.action && card.action()}
            className={`bg-slate-800 p-4 rounded-2xl flex items-center gap-4 border border-slate-700 transition-all ${card.action ? 'cursor-pointer hover:bg-slate-750 hover:border-slate-600 active:scale-[0.98]' : 'opacity-80'}`}
          >
            <div className="bg-slate-900 p-3 rounded-full">
              {card.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-white text-lg">{card.title}</h3>
              <p className="text-sm text-slate-400">{card.desc}</p>
            </div>
            {card.action && <ChevronRight className="text-slate-500" size={20} />}
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-slate-800/30 rounded-xl border border-dashed border-slate-700 text-center">
        <p className="text-slate-500 text-sm">
          Версия приложения: 1.0.0<br/>
          Данные хранятся только на вашем устройстве.
        </p>
      </div>
    </div>
  );
};

export default GuideScreen;
