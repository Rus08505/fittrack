import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { ScreenName, NoteCategory } from '../types';
import { NOTE_CATEGORIES } from '../constants';
import { ChevronLeft, Plus, X } from 'lucide-react';

const NotesScreen: React.FC = () => {
  const { navigate, notes, addNote } = useApp();
  const [activeCategory, setActiveCategory] = useState<NoteCategory>('Идеи');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const filteredNotes = notes.filter(n => n.category === activeCategory);

  const handleSave = () => {
    if (!title.trim()) return;
    
    addNote({
      id: Date.now().toString(),
      title,
      body,
      date: new Date().toLocaleDateString('ru-RU'),
      category: activeCategory
    });
    
    setTitle('');
    setBody('');
    setIsModalOpen(false);
  };

  return (
    <div className="p-4 pt-6 h-full flex flex-col bg-slate-900 relative">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button 
          onClick={() => navigate(ScreenName.GUIDE)}
          className="bg-slate-800 p-2 rounded-xl text-slate-300 hover:text-white mr-4"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-bold">ЗАМЕТКИ</h1>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6 pb-2">
        {NOTE_CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl whitespace-nowrap text-sm font-medium transition-colors border ${
              activeCategory === cat 
                ? 'bg-slate-800 border-primary text-white shadow-[0_0_10px_rgba(6,182,212,0.2)]' 
                : 'bg-transparent border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="flex-1 space-y-3 overflow-y-auto no-scrollbar pb-24">
        {filteredNotes.length === 0 ? (
          <div className="text-center text-slate-500 mt-20">
            Заметок пока нет
          </div>
        ) : (
          filteredNotes.map(note => (
            <div key={note.id} className="bg-slate-800 p-4 rounded-2xl border border-slate-700/50">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-white text-lg">{note.title}</h3>
                <span className="text-xs text-slate-500">{note.date}</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">
                {note.body}
              </p>
            </div>
          ))
        )}
      </div>

      {/* FAB */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-8 right-6 w-14 h-14 bg-primary text-slate-900 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30 hover:bg-cyan-400 transition-transform active:scale-95 z-30"
      >
        <Plus size={28} />
      </button>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="absolute inset-0 z-40 bg-slate-900/95 backdrop-blur-sm flex items-center justify-center p-4">
           <div className="bg-slate-800 w-full max-w-sm rounded-3xl p-6 border border-slate-700 shadow-2xl animate-in fade-in zoom-in duration-200">
             <div className="flex justify-between items-center mb-6">
               <h2 className="text-xl font-bold text-white">Новая заметка</h2>
               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                 <X size={24} />
               </button>
             </div>
             
             <div className="space-y-4">
               <div>
                 <label className="text-xs text-slate-400 uppercase ml-1">Заголовок</label>
                 <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-primary"
                    placeholder="..."
                 />
               </div>
               <div>
                 <label className="text-xs text-slate-400 uppercase ml-1">Текст</label>
                 <textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-primary h-32 resize-none"
                    placeholder="..."
                 />
               </div>
               
               <div className="flex gap-3 mt-4">
                 <button 
                   onClick={() => setIsModalOpen(false)}
                   className="flex-1 py-3 rounded-xl bg-slate-700 text-white font-medium hover:bg-slate-600 transition-colors"
                 >
                   Отмена
                 </button>
                 <button 
                   onClick={handleSave}
                   className="flex-1 py-3 rounded-xl bg-primary text-slate-900 font-bold hover:bg-cyan-400 transition-colors"
                 >
                   Сохранить
                 </button>
               </div>
             </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default NotesScreen;
