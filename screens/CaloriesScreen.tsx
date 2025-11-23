import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { Trash2, Plus } from 'lucide-react';

const CaloriesScreen: React.FC = () => {
  const { profile, meals, workoutHistory, addMeal, deleteMeal } = useApp();
  
  const [newMealName, setNewMealName] = useState('');
  const [newMealCals, setNewMealCals] = useState('');

  // Calculate today's stats
  const todayStr = new Date().toISOString().split('T')[0];
  
  const eatenToday = meals
    .filter(m => m.date.startsWith(todayStr))
    .reduce((sum, m) => sum + m.calories, 0);

  const burnedToday = workoutHistory
    .filter(w => w.date.startsWith(todayStr))
    .reduce((sum, w) => sum + w.caloriesBurned, 0);

  // Target default is 2000 if not set in profile
  const dailyTarget = profile.dailyCaloriesTarget > 0 ? profile.dailyCaloriesTarget : 2000;
  
  const remaining = dailyTarget - (eatenToday - burnedToday);

  const handleAddMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMealName || !newMealCals) return;
    
    addMeal({
      id: Date.now().toString(),
      name: newMealName,
      calories: parseInt(newMealCals) || 0,
      date: new Date().toISOString()
    });

    setNewMealName('');
    setNewMealCals('');
  };

  const todaysMeals = meals.filter(m => m.date.startsWith(todayStr));

  return (
    <div className="p-4 space-y-6 pt-6">
      <h1 className="text-2xl font-bold text-center mb-4">КАЛОРИИ</h1>

      {/* Main Stats Card */}
      <div className="bg-slate-800 rounded-3xl p-6 text-center shadow-lg border border-slate-700">
        <div className="mb-2 text-slate-400 text-sm uppercase tracking-wide">До цели</div>
        <div className={`text-6xl font-bold mb-6 ${remaining < 0 ? 'text-red-400' : 'text-white'}`}>
          {Math.round(remaining)}
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-slate-700 pt-4">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 mb-1">Сожжено сегодня</span>
            <span className="text-xl font-bold text-primary">{Math.round(burnedToday)}</span>
          </div>
          <div className="flex flex-col border-l border-slate-700">
            <span className="text-xs text-slate-500 mb-1">Съедено сегодня</span>
            <span className="text-xl font-bold text-orange-400">{Math.round(eatenToday)}</span>
          </div>
        </div>
      </div>

      <div className="text-sm text-slate-400 text-center px-4 leading-relaxed">
        Баланс между сожжёнными и съеденными калориями важен для достижения вашей цели.
      </div>

      {/* Add Meal Form */}
      <form onSubmit={handleAddMeal} className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700 space-y-3">
        <h3 className="text-lg font-medium text-white mb-2">Добавить приём пищи</h3>
        <div>
          <input
            type="text"
            placeholder="Название (например, Обед)"
            value={newMealName}
            onChange={(e) => setNewMealName(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-primary placeholder-slate-500"
          />
        </div>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Ккал"
            value={newMealCals}
            onChange={(e) => setNewMealCals(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-primary placeholder-slate-500"
          />
          <button 
            type="submit"
            className="bg-primary hover:bg-cyan-400 text-slate-900 font-bold p-3 rounded-xl flex items-center justify-center w-14 transition-colors"
          >
            <Plus size={24} />
          </button>
        </div>
      </form>

      {/* Today's Meals List */}
      <div className="space-y-3 pb-4">
        <h3 className="text-lg font-medium text-white">Сегодня</h3>
        {todaysMeals.length === 0 ? (
          <p className="text-slate-500 text-center py-4">Нет записей</p>
        ) : (
          todaysMeals.map(meal => (
            <div key={meal.id} className="flex items-center justify-between bg-slate-800 p-4 rounded-xl border border-slate-700/50">
              <div className="flex flex-col">
                <span className="font-medium text-white">{meal.name}</span>
                <span className="text-sm text-primary">{meal.calories} ккал</span>
              </div>
              <button 
                onClick={() => deleteMeal(meal.id)}
                className="text-slate-500 hover:text-red-400 transition-colors p-2"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CaloriesScreen;
