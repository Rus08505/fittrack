import React, { useState, useEffect, useCallback } from 'react';
import { useApp } from '../AppContext';
import { ScreenName } from '../types';
import { Play, Square, Calendar as CalendarIcon, Activity } from 'lucide-react';

const WorkoutsScreen: React.FC = () => {
  const { exercises, toggleExercise, addWorkoutSession, navigate } = useApp();
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);

  // Determine active exercise for display
  const activeExercises = exercises.filter(e => e.isActive);
  const primaryExercise = activeExercises.length > 0 ? activeExercises[0] : null;

  // Timer logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStop = useCallback(() => {
    setIsRunning(false);
    if (time > 0) {
      // Calculate burned calories
      // Base: 4 kcal/min. Active: +1 per active exercise * 6 (simplified logic from prompt)
      // Prompt logic: "active: 6 + count, else 4"
      const kcalPerMin = activeExercises.length > 0 
        ? (6 + activeExercises.length) 
        : 4;
      const durationMin = time / 60;
      const burned = Math.round(durationMin * kcalPerMin);

      addWorkoutSession({
        id: Date.now().toString(),
        date: new Date().toISOString(),
        durationSeconds: time,
        caloriesBurned: burned
      });
      setTime(0);
    }
  }, [time, activeExercises.length, addWorkoutSession]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    const pad = (n: number) => n.toString().padStart(2, '0');
    return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center pt-2">
        <h1 className="text-2xl font-bold tracking-tight">ТРЕНИРОВКИ</h1>
        <button 
          onClick={() => navigate(ScreenName.CALENDAR)}
          className="bg-slate-800 hover:bg-slate-700 p-2 rounded-full transition-colors"
        >
          <CalendarIcon size={24} className="text-primary" />
        </button>
      </div>

      {/* Timer Card */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-3xl p-8 flex flex-col items-center justify-center relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
        
        <h2 className="text-xl font-medium text-slate-300 mb-2 text-center">
          {primaryExercise ? primaryExercise.name : 'Нет выбранного упражнения'}
        </h2>
        
        <div className="text-6xl font-mono font-bold text-white mb-4 tracking-wider">
          {formatTime(time)}
        </div>
        
        <p className="text-sm text-slate-400 mb-8">
           {primaryExercise ? `LVL ${primaryExercise.lvl} / 30 мин` : 'Выберите упражнение'}
        </p>

        <div className="flex gap-4 w-full justify-center">
          {!isRunning ? (
            <button 
              onClick={() => setIsRunning(true)}
              className="flex items-center justify-center gap-2 bg-primary hover:bg-cyan-400 text-slate-900 font-bold py-4 px-12 rounded-2xl w-full transition-all active:scale-95"
            >
              <Play fill="currentColor" size={20} />
              СТАРТ
            </button>
          ) : (
            <button 
              onClick={handleStop}
              className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-400 text-white font-bold py-4 px-12 rounded-2xl w-full transition-all active:scale-95"
            >
              <Square fill="currentColor" size={20} />
              СТОП
            </button>
          )}
        </div>
      </div>

      {/* Exercise List */}
      <div className="space-y-3">
        {exercises.map(ex => (
          <div 
            key={ex.id}
            className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-200 ${
              ex.isActive 
                ? 'bg-slate-800 border-primary/50 shadow-[0_0_15px_rgba(6,182,212,0.15)]' 
                : 'bg-slate-800/30 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <div className="flex flex-col">
              <span className={`text-lg font-medium ${ex.isActive ? 'text-white' : 'text-slate-400'}`}>
                {ex.name}
              </span>
              <span className="text-xs text-slate-500">
                Базовая нагрузка
              </span>
            </div>
            
            <button
              onClick={() => !isRunning && toggleExercise(ex.id)}
              disabled={isRunning}
              className={`w-14 h-8 rounded-full flex items-center transition-colors px-1 ${
                ex.isActive ? 'bg-primary' : 'bg-slate-600'
              } ${isRunning ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div 
                className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform ${
                  ex.isActive ? 'translate-x-6' : 'translate-x-0'
                }`} 
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkoutsScreen;
