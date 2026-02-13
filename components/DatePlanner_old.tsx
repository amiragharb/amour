
import React, { useState } from 'react';
import { generateLoveMessage, generateDateIdeas } from '../services/gemini';

const DatePlanner: React.FC = () => {
  const [mood, setMood] = useState('');
  const [location, setLocation] = useState('');
  const [ideas, setIdeas] = useState('');
  const [links, setLinks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const moods = [
    { id: 'aventureux', label: 'Aventuriers', icon: '🧗' },
    { id: 'cocooning', label: 'Cocooning', icon: '☕' },
    { id: 'chic', label: 'Chic & Élégant', icon: '🥂' },
    { id: 'insolite', label: 'Insolite', icon: '🎡' }
  ];

  const handlePlan = async (selectedMood: string) => {
    setMood(selectedMood);
    setLoading(true);
    setIdeas('');
    setLinks([]);
    try {
      const result = await generateDateIdeas(selectedMood, location);
      setIdeas(result.text);
      setLinks(result.links);
    } catch (e) {
      setIdeas("Et si on se laissait porter par le hasard ?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-romantic text-rose-700 mb-4">Planifions notre Soirée</h2>
        <p className="text-gray-600 font-serif-elegant italic">Dis-moi où tu es et l'ambiance que tu souhaites...</p>
      </div>

      <div className="max-w-md mx-auto mb-10">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">📍</span>
          <input 
            type="text"
            placeholder="Ville ou lieu (ex: Paris, Lyon...)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-rose-100 focus:border-rose-400 outline-none transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {moods.map((m) => (
          <button
            key={m.id}
            onClick={() => handlePlan(m.label)}
            disabled={loading}
            className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
              mood === m.label ? 'border-rose-500 bg-rose-50 scale-105 shadow-md' : 'border-rose-100 hover:border-rose-300 bg-white'
            }`}
          >
            <span className="text-4xl group-hover:scale-110 transition-transform">{m.icon}</span>
            <span className="font-bold text-rose-800">{m.label}</span>
          </button>
        ))}
      </div>

      {loading && (
        <div className="flex flex-col items-center py-10 animate-pulse">
          <div className="text-4xl mb-4 animate-bounce">✨</div>
          <p className="text-rose-400 italic">Recherche des meilleurs endroits...</p>
        </div>
      )}

      {ideas && !loading && (
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border-l-[12px] border-rose-500 animate-fade-in relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 text-8xl font-romantic">Date</div>
          <div className="prose prose-rose max-w-none relative z-10">
            <div className="text-rose-900 leading-relaxed font-serif-elegant whitespace-pre-wrap text-lg">
              {ideas}
            </div>
          </div>
          
          {links.length > 0 && (
            <div className="mt-10 pt-8 border-t border-rose-100">
              <h4 className="text-rose-700 font-bold mb-4 flex items-center gap-2">
                <span>🔗</span> Sources et lieux trouvés :
              </h4>
              <div className="flex flex-wrap gap-3">
                {links.map((chunk, idx) => chunk.web && (
                  <a 
                    key={idx} 
                    href={chunk.web.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-rose-50 text-rose-600 px-4 py-2 rounded-full text-sm hover:bg-rose-100 transition-colors border border-rose-200"
                  >
                    {chunk.web.title || "Voir le site"}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-rose-100 flex justify-between items-center">
            <span className="text-rose-300 italic text-sm">Suggestions basées sur des recherches réelles</span>
            <button 
              onClick={() => { setIdeas(''); setLinks([]); setMood(''); }}
              className="text-rose-400 hover:text-rose-600 hover:underline text-sm font-semibold"
            >
              Autre ambiance ?
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default DatePlanner;
