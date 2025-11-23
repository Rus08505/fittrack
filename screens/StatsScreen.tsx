import React from 'react';
import { useApp } from '../AppContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const StatsScreen: React.FC = () => {
  const { profile, workoutHistory, exercises } = useApp();

  // Aggregate Stats
  const totalWorkouts = workoutHistory.length;
  const totalSeconds = workoutHistory.reduce((acc, curr) => acc + curr.durationSeconds, 0);
  const totalBurned = workoutHistory.reduce((acc, curr) => acc + curr.caloriesBurned, 0);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  // Active Exercises Average Level
  const activeExercises = exercises.filter(e => e.isActive);
  const avgLevel = activeExercises.length > 0 
    ? Math.round(activeExercises.reduce((a, b) => a + b.lvl, 0) / activeExercises.length) 
    : 0;

  // Data for Chart (Generic since we don't track type per session in this simplified schema, 
  // but prompt asked for "General progress 100%" if data exists)
  const chartData = totalWorkouts > 0 
    ? [{ name: 'Тренировки', value: 100 }] 
    : [];

  const COLORS = ['#06b6d4'];

  const StatBox = ({ label, value }: { label: string, value: string | number }) => (
    <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 flex flex-col items-center justify-center text-center h-24">
      <span className="text-2xl font-bold text-white">{value}</span>
      <span className="text-xs text-slate-400 mt-1">{label}</span>
    </div>
  );

  return (
    <div className="p-4 pt-6 space-y-6">
      <h1 className="text-2xl font-bold text-center mb-6">СТАТИСТИКА</h1>

      {/* Personal Data Block */}
      <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700">
        <h3 className="text-sm font-bold text-slate-500 uppercase mb-4 tracking-wider">Личные данные</h3>
        <div className="grid grid-cols-2 gap-y-4 gap-x-8">
          <div className="flex justify-between border-b border-slate-700 pb-2">
            <span className="text-slate-400">Рост</span>
            <span className="text-white font-medium">{profile.height > 0 ? `${profile.height} см` : '-'}</span>
          </div>
          <div className="flex justify-between border-b border-slate-700 pb-2">
            <span className="text-slate-400">Вес</span>
            <span className="text-white font-medium">{profile.weight > 0 ? `${profile.weight} кг` : '-'}</span>
          </div>
          <div className="flex justify-between border-b border-slate-700 pb-2">
            <span className="text-slate-400">Цель</span>
            <span className="text-white font-medium">{profile.targetWeight > 0 ? `${profile.targetWeight} кг` : '-'}</span>
          </div>
          <div className="flex justify-between border-b border-slate-700 pb-2">
            <span className="text-slate-400">Возраст</span>
            <span className="text-white font-medium">{profile.age > 0 ? profile.age : '-'}</span>
          </div>
        </div>
      </div>

      {/* Progress Block */}
      <div>
        <h3 className="text-sm font-bold text-slate-500 uppercase mb-3 tracking-wider ml-1">Общий прогресс</h3>
        <div className="grid grid-cols-3 gap-3">
          <StatBox label="Тренировок" value={totalWorkouts} />
          <StatBox label="Время" value={`${hours}ч ${minutes}м`} />
          <StatBox label="Ккал" value={totalBurned} />
        </div>
      </div>

      {/* Distribution Chart */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 flex flex-col items-center">
        <h3 className="text-lg font-medium text-white mb-4">Распределение</h3>
        {totalWorkouts === 0 ? (
          <div className="h-40 flex items-center justify-center text-slate-500 italic">
            Данных пока нет
          </div>
        ) : (
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="text-center text-sm text-primary mt-2">Общие тренировки 100%</div>
          </div>
        )}
      </div>

      {/* Avg Level */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
        <h3 className="text-lg font-medium text-white mb-4">Средний уровень</h3>
        {avgLevel === 0 ? (
           <p className="text-slate-500 text-sm">Нет активных упражнений</p>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-end h-12 gap-2">
               {[1, 2, 3, 4, 5].map(lvl => (
                 <div 
                   key={lvl} 
                   className={`flex-1 rounded-t-sm transition-all duration-500 ${lvl <= avgLevel ? 'bg-secondary' : 'bg-slate-700'}`}
                   style={{ height: `${lvl * 20}%` }}
                 />
               ))}
            </div>
            <div className="flex justify-between text-xs text-slate-400 px-1">
              <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
            </div>
            <p className="text-center text-white font-bold mt-2">Уровень {avgLevel}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsScreen;
