
import React, { useState } from 'react';
import { generateLoveVideo } from '../services/gemini';

const VideoMoment: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState("");

  const messages = [
    "Initialisation de la magie...",
    "Peinture des pixels romantiques...",
    "Capture de l'essence de notre amour...",
    "Ceci peut prendre une minute, la perfection demande du temps...",
    "Presque prêt, mon cœur bat la chamade..."
  ];

  const handleGenerate = async (mood: string) => {
    // Vérification de la clé API (flux aistudio obligatoire pour Veo)
    if (!(await (window as any).aistudio.hasSelectedApiKey())) {
      await (window as any).aistudio.openSelectKey();
      return;
    }

    setLoading(true);
    setError(null);
    setVideoUrl(null);
    
    let msgIndex = 0;
    const interval = setInterval(() => {
      setLoadingMessage(messages[msgIndex % messages.length]);
      msgIndex++;
    }, 12000);

    try {
      setLoadingMessage(messages[0]);
      const url = await generateLoveVideo(mood);
      if (url) {
        setVideoUrl(url);
      }
    } catch (err: any) {
      if (err.message?.includes("entity was not found")) {
        setError("Veuillez sélectionner une clé API valide liée à un projet avec facturation active.");
        await (window as any).aistudio.openSelectKey();
      } else {
        setError("Oups, la magie a eu un petit hoquet. Réessayons ?");
      }
    } finally {
      setLoading(false);
      clearInterval(interval);
    }
  };

  return (
    <section className="py-24 px-4 max-w-5xl mx-auto text-center">
      <div className="bg-rose-900 text-white rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>
        
        <h2 className="text-4xl md:text-6xl font-romantic mb-6">Cinéma de l'Amour</h2>
        <p className="text-rose-200 font-serif-elegant italic mb-12 text-lg">
          Crée une scène de film unique pour célébrer notre histoire...
        </p>

        {!videoUrl && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <button onClick={() => handleGenerate('magic')} className="group bg-white/10 hover:bg-white/20 p-6 rounded-2xl transition-all border border-white/20">
              <span className="text-4xl block mb-3">✨</span>
              <span className="font-bold">Nuit Magique</span>
            </button>
            <button onClick={() => handleGenerate('ocean')} className="group bg-white/10 hover:bg-white/20 p-6 rounded-2xl transition-all border border-white/20">
              <span className="text-4xl block mb-3">🌊</span>
              <span className="font-bold">Vagues d'Amour</span>
            </button>
            <button onClick={() => handleGenerate('garden')} className="group bg-white/10 hover:bg-white/20 p-6 rounded-2xl transition-all border border-white/20">
              <span className="text-4xl block mb-3">🌸</span>
              <span className="font-bold">Jardin Secret</span>
            </button>
          </div>
        )}

        {loading && (
          <div className="py-12 space-y-6">
            <div className="w-24 h-24 border-4 border-rose-400 border-t-white rounded-full animate-spin mx-auto"></div>
            <p className="text-xl font-romantic animate-pulse">{loadingMessage}</p>
            <p className="text-xs text-rose-400">Note: Les vidéos Veo nécessitent un compte avec facturation active sur Google AI Studio.</p>
          </div>
        )}

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 p-4 rounded-xl text-red-200 mb-8">
            {error}
          </div>
        )}

        {videoUrl && (
          <div className="animate-fade-in space-y-8">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 aspect-video bg-black">
              <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover" />
            </div>
            <button 
              onClick={() => setVideoUrl(null)}
              className="text-rose-300 hover:text-white underline font-bold"
            >
              Générer un autre moment
            </button>
          </div>
        )}

        <div className="mt-8 text-xs text-rose-400 italic">
          <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="underline hover:text-rose-200">En savoir plus sur la facturation pour Veo</a>
        </div>
      </div>
    </section>
  );
};

export default VideoMoment;
