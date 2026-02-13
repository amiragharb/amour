
import React, { useState } from 'react';
import { generateLovePoem, generateLoveMessage, textToSpeech } from '../services/gemini';
import { playPCM } from '../utils/audio';

const LoveOracle: React.FC<{ partnerName: string }> = ({ partnerName }) => {
  const [traits, setTraits] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [mode, setMode] = useState<'message' | 'poem'>('message');

  const handleGenerate = async () => {
    if (!partnerName) return;
    setLoading(true);
    setResult('');
    try {
      let text = '';
      if (mode === 'message') {
        text = await generateLoveMessage(partnerName, traits || 'ta gentillesse, ton humour, ton intelligence');
      } else {
        text = await generateLovePoem(partnerName);
      }
      setResult(text);
    } catch (e) {
      setResult("Désolé, l'oracle est trop ému pour parler... Mais sache que je t'aime.");
    } finally {
      setLoading(false);
    }
  };

  const handleListen = async () => {
    if (!result || speaking) return;
    setSpeaking(true);
    try {
      const base64Audio = await textToSpeech(result);
      if (base64Audio) {
        await playPCM(base64Audio);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSpeaking(false);
    }
  };

  return (
    <section className="py-20 px-4 max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-t-8 border-rose-400">
        <h2 className="text-4xl font-romantic text-center text-rose-600 mb-4">L'Oracle de l'Amour</h2>
        <p className="text-center text-gray-600 mb-8 font-serif-elegant italic">Laisse l'IA exprimer ce que mon cœur ressent pour toi...</p>
        
        <div className="space-y-6">
          <div className="flex justify-center space-x-4 mb-6">
            <button 
              onClick={() => setMode('message')}
              className={`px-6 py-2 rounded-full transition-all ${mode === 'message' ? 'bg-rose-500 text-white shadow-lg' : 'bg-rose-100 text-rose-600 hover:bg-rose-200'}`}
            >
              Petit Mot Doux
            </button>
            <button 
              onClick={() => setMode('poem')}
              className={`px-6 py-2 rounded-full transition-all ${mode === 'poem' ? 'bg-rose-500 text-white shadow-lg' : 'bg-rose-100 text-rose-600 hover:bg-rose-200'}`}
            >
              Poème Romantique
            </button>
          </div>

          {mode === 'message' && (
            <div className="animate-fade-in">
              <label className="block text-gray-700 font-semibold mb-2">Quelles qualités aimes-tu chez moi ? (Facultatif)</label>
              <input 
                type="text"
                value={traits}
                onChange={(e) => setTraits(e.target.value)}
                placeholder="Ex: ton rire, ta passion, ta douceur..."
                className="w-full px-4 py-3 rounded-xl border-2 border-rose-100 focus:border-rose-300 outline-none transition-all"
              />
            </div>
          )}

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-xl shadow-lg transition-transform hover:scale-[1.02] disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                L'Oracle réfléchit...
              </>
            ) : 'Générer une Surprise'}
          </button>

          {result && (
            <div className="mt-8 p-6 bg-rose-50 rounded-2xl border border-rose-200 animate-fade-in relative group">
              <p className="text-lg text-rose-900 whitespace-pre-line leading-relaxed italic font-serif-elegant">
                {result}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <button 
                  onClick={handleListen}
                  disabled={speaking}
                  className="flex items-center gap-2 text-rose-600 hover:text-rose-800 font-bold transition-all disabled:opacity-50"
                >
                  <span className={`text-2xl ${speaking ? 'animate-pulse' : ''}`}>{speaking ? '🔊' : '🔈'}</span>
                  <span>{speaking ? 'Lecture en cours...' : 'Écouter le message'}</span>
                </button>
                <span className="text-rose-400 font-romantic text-2xl">— Ton Éternel Valentin</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LoveOracle;
