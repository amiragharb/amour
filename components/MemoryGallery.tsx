
import React, { useState, useEffect } from 'react';
import { Memory } from '../types';

const MemoryGallery: React.FC = () => {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newMemory, setNewMemory] = useState({ title: '', description: '', date: '', imageUrl: '' });

  useEffect(() => {
    const saved = localStorage.getItem('valentine_memories');
    if (saved) {
      setMemories(JSON.parse(saved));
    } else {
      setMemories([
        {
          id: '1',
          title: "Notre Premier Regard",
          description: "Le moment où tout a commencé. Je savais déjà que tu étais spéciale.",
          imageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800",
          date: "Début de l'histoire"
        },
        {
          id: '2',
          title: "Nos Voyages",
          description: "Explorer le monde à tes côtés est mon aventure préférée.",
          imageUrl: "https://images.unsplash.com/photo-1516589174184-c685266d4301?auto=format&fit=crop&q=80&w=800",
          date: "En vadrouille"
        }
      ]);
    }
  }, []);

  const saveMemories = (updated: Memory[]) => {
    setMemories(updated);
    localStorage.setItem('valentine_memories', JSON.stringify(updated));
  };

  const handleAdd = () => {
    if (!newMemory.title || !newMemory.imageUrl) return;
    const memory: Memory = {
      ...newMemory,
      id: Date.now().toString()
    };
    saveMemories([memory, ...memories]);
    setNewMemory({ title: '', description: '', date: '', imageUrl: '' });
    setIsAdding(false);
  };

  const removeMemory = (id: string) => {
    saveMemories(memories.filter(m => m.id !== id));
  };

  return (
    <section className="py-24 px-4 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-romantic text-rose-700 mb-4">Notre Galerie de Souvenirs</h2>
            <p className="text-gray-500 font-serif-elegant italic text-lg">Ces instants qui font battre mon cœur...</p>
          </div>
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-rose-100 text-rose-600 px-8 py-3 rounded-full font-bold hover:bg-rose-200 transition-all flex items-center gap-2 border border-rose-200"
          >
            <span>➕</span> Ajouter un Souvenir
          </button>
        </div>

        {isAdding && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-4">
              <h3 className="text-2xl font-romantic text-rose-600">Nouveau Souvenir</h3>
              <input 
                placeholder="Titre de l'instant" 
                className="w-full p-3 border rounded-xl"
                value={newMemory.title}
                onChange={e => setNewMemory({...newMemory, title: e.target.value})}
              />
              <input 
                placeholder="URL de l'image (Unsplash, etc.)" 
                className="w-full p-3 border rounded-xl"
                value={newMemory.imageUrl}
                onChange={e => setNewMemory({...newMemory, imageUrl: e.target.value})}
              />
              <textarea 
                placeholder="Petite description..." 
                className="w-full p-3 border rounded-xl h-24"
                value={newMemory.description}
                onChange={e => setNewMemory({...newMemory, description: e.target.value})}
              />
              <input 
                placeholder="Date ou occasion" 
                className="w-full p-3 border rounded-xl"
                value={newMemory.date}
                onChange={e => setNewMemory({...newMemory, date: e.target.value})}
              />
              <div className="flex gap-4 pt-4">
                <button onClick={handleAdd} className="flex-1 bg-rose-600 text-white py-3 rounded-xl font-bold">Sauvegarder</button>
                <button onClick={() => setIsAdding(false)} className="flex-1 bg-gray-100 text-gray-500 py-3 rounded-xl font-bold">Annuler</button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {memories.map((memory) => (
            <div key={memory.id} className="group relative bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-rose-50">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={memory.imageUrl} 
                  alt={memory.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-rose-500/80 backdrop-blur-md text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                  {memory.date}
                </div>
                <button 
                  onClick={() => removeMemory(memory.id)}
                  className="absolute bottom-4 right-4 bg-white/20 hover:bg-red-500/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm"
                >
                  🗑️
                </button>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif-elegant font-bold text-gray-800 mb-3">{memory.title}</h3>
                <p className="text-gray-500 leading-relaxed font-light">{memory.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoryGallery;
