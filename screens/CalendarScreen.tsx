import React from 'react';
import { useApp } from '../AppContext';
import { ScreenName } from '../types';
import { ChevronLeft } from 'lucide-react';

const CalendarScreen: React.FC = () => {
  const { navigate, workoutHistory, manualCalendarMarks, toggleCalendarMark } = useApp();

  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-indexed

  // Basic Calendar Math
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sun, 1 = Mon
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  // Adjust for Russian week (Mon start)
  // JS getDay(): Sun=0, Mon=1...Sat=6
  // RU: Mon=0...Sun=6
  const startDayOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  const monthNames = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];

  const weekDays = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];

  // Helper to format date key YYYY-MM-DD
  const getDateKey = (day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  // Determine highlights
  const hasWorkout = (dateKey: string) => {
    return workoutHistory.some(w => w.date.startsWith(dateKey));
  };
  
  const isMarked = (dateKey: string) => {
    return manualCalendarMarks.includes(dateKey);
  };

  const getDayStatus = (day: number) => {
    const key = getDateKey(day);
    const hw = hasWorkout(key);
    const mk = isMarked(key);
    
    if (hw) return 'workout';
    if (mk) return 'marked';
    return 'none';
  };

  // Calculate Monthly Stats (Only from real history)
  const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;
  const monthWorkouts = workoutHistory.filter(w => w.date.startsWith(monthPrefix));
  
  const totalWorkouts = monthWorkouts.length;
  const totalSecs = monthWorkouts.reduce((acc, w) => acc + w.durationSeconds, 0);
  const totalCals = monthWorkouts.reduce((acc, w) => acc + w.caloriesBurned, 0);
  
  const hours = Math.floor(totalSecs / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);

  return (
    <div className="p-4 pt-6 h-full flex flex-col bg-slate-900">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button 
          onClick={() => navigate(ScreenName.WORKOUTS)}
          className="bg-slate-800 p-2 rounded-xl text-slate-300 hover:text-white mr-4"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-bold">КАЛЕНДАРЬ ТРЕНИРОВОК</h1>
      </div>

      <div className="text-center text-primary font-medium text-lg mb-6 uppercase tracking-widest">
        {monthNames[month]} {year}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-y-4 gap-x-2 mb-8 px-2">
        {/* Week Headers */}
        {weekDays.map(d => (
          <div key={d} className="text-center text-xs text-slate-500 font-bold">{d}</div>
        ))}

        {/* Empty cells */}
        {Array.from({ length: startDayOffset }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {/* Days */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const status = getDayStatus(day);
          const dateKey = getDateKey(day);
          
          let bgClass = 'bg-transparent text-slate-300 hover:bg-slate-800';
          let borderClass = 'border-transparent';
          
          if (status === 'workout') {
            bgClass = 'bg-primary text-slate-900 font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]';
          } else if (status === 'marked') {
            bgClass = 'bg-transparent text-primary font-bold';
            borderClass = 'border-primary';
          }

          return (
            <div key={day} className="flex justify-center items-center aspect-square">
              <button
                onClick={() => toggleCalendarMark(dateKey)}
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-200 ${bgClass} ${borderClass}`}
              >
                {day}
              </button>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700 mt-auto mb-8">
        <div className="flex justify-between items-center mb-4 border-b border-slate-700 pb-4">
          <span className="text-slate-400">Тренировок</span>
          <span className="text-2xl font-bold text-white">{totalWorkouts}</span>
        </div>
        <div className="flex justify-between items-center mb-4 border-b border-slate-700 pb-4">
          <span className="text-slate-400">Время</span>
          <span className="text-xl font-bold text-white">{hours} ч {mins} мин</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-400">Сожжено</span>
          <span className="text-xl font-bold text-primary">{totalCals} ккал</span>
        </div>
      </div>
    </div>
  );
};

export default CalendarScreen;
