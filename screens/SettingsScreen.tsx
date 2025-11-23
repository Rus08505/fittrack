import React, { useState, useEffect } from 'react';
import { useApp } from '../AppContext';
import { Save } from 'lucide-react';

const SettingsScreen: React.FC = () => {
  const { profile, setProfile } = useApp();
  
  // Local state for form
  const [formData, setFormData] = useState(profile);
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const handleChange = (field: keyof typeof profile, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    setProfile(formData);
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  const InputField = ({ label, type = "number", value, onChange }: any) => (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-slate-400 uppercase tracking-wide ml-1">{label}</label>
      <input 
        type={type}
        value={value === 0 ? '' : value}
        onChange={(e) => onChange(type === 'checkbox' ? e.target.checked : Number(e.target.value))}
        className="bg-slate-900 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-primary placeholder-slate-600"
        placeholder="0"
      />
    </div>
  );

  return (
    <div className="p-4 pt-6 space-y-8">
      <h1 className="text-2xl font-bold text-center">НАСТРОЙКИ</h1>

      {/* Personal Data */}
      <section className="space-y-4">
        <h2 className="text-lg font-medium text-white border-l-4 border-primary pl-3">Личные данные</h2>
        <div className="grid grid-cols-2 gap-4">
          <InputField 
            label="Рост (см)" 
            value={formData.height} 
            onChange={(v: number) => handleChange('height', v)} 
          />
          <InputField 
            label="Вес (кг)" 
            value={formData.weight} 
            onChange={(v: number) => handleChange('weight', v)} 
          />
          <InputField 
            label="Возраст" 
            value={formData.age} 
            onChange={(v: number) => handleChange('age', v)} 
          />
          <InputField 
            label="Целевой вес (кг)" 
            value={formData.targetWeight} 
            onChange={(v: number) => handleChange('targetWeight', v)} 
          />
        </div>
      </section>

      {/* Goals */}
      <section className="space-y-4">
        <h2 className="text-lg font-medium text-white border-l-4 border-orange-500 pl-3">Цели</h2>
        <InputField 
          label="Дневная норма калорий" 
          value={formData.dailyCaloriesTarget} 
          onChange={(v: number) => handleChange('dailyCaloriesTarget', v)} 
        />
      </section>

      {/* Interface */}
      <section className="space-y-4">
        <h2 className="text-lg font-medium text-white border-l-4 border-purple-500 pl-3">Интерфейс</h2>
        
        <div className="flex items-center justify-between bg-slate-800 p-4 rounded-xl border border-slate-700">
          <span className="text-white">Напоминать о тренировках</span>
          <button 
            onClick={() => handleChange('remindersEnabled', !formData.remindersEnabled)}
            className={`w-12 h-7 rounded-full transition-colors relative ${formData.remindersEnabled ? 'bg-primary' : 'bg-slate-600'}`}
          >
             <div className={`absolute top-1 left-1 bg-white w-5 h-5 rounded-full transition-transform ${formData.remindersEnabled ? 'translate-x-5' : ''}`} />
          </button>
        </div>

        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 space-y-2">
           <span className="text-white block mb-2">Размер шрифта</span>
           <div className="flex bg-slate-900 rounded-lg p-1">
             <button className="flex-1 py-2 text-xs text-slate-400 hover:text-white">Маленький</button>
             <button className="flex-1 py-2 text-sm bg-slate-700 rounded text-white shadow">Средний</button>
             <button className="flex-1 py-2 text-lg text-slate-400 hover:text-white">Крупный</button>
           </div>
        </div>
      </section>

      <button 
        onClick={handleSave}
        className="w-full bg-secondary hover:bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20 active:scale-95 transition-all"
      >
        <Save size={20} />
        {showSaved ? 'СОХРАНЕНО!' : 'СОХРАНИТЬ ИЗМЕНЕНИЯ'}
      </button>

      <div className="h-8"></div>
    </div>
  );
};

export default SettingsScreen;
