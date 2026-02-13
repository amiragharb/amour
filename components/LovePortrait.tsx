
import React, { useState } from 'react';
import { generateLovePortrait } from '../services/gemini';

interface LovePortraitProps {
  partnerName: string;
}

const LovePortrait: React.FC<LovePortraitProps> = ({ partnerName }) => {
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState('Studio Ghibli');

  const styles = [
    { name: 'Studio Ghibli', emoji: '🎨' },
    { name: 'Cinematic Oil Painting', emoji: '🖌️' },
    { name: 'Dreamy Watercolor', emoji: '💧' },
    { name: 'Modern Digital Art', emoji: '💻' },
    { name: 'Classic Disney Style', emoji: '🏰' }
  ];

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const url = await generateLovePortrait(partnerName, selectedStyle);
      if (url) {
        setImageUrl(url);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-4 bg-rose-50/50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-romantic text-rose-700 mb-6">Un Portrait de notre Amour</h2>
        <p className="text-gray-600 font-serif-elegant italic mb-12">
          Générons une illustration unique qui représente la beauté de notre lien...
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl">
          <div className="space-y-8 text-left">
            <div>
              <label className="block text-rose-600 font-bold mb-4 uppercase tracking-wider text-sm">Choisir un Style Artistique</label>
              <div className="flex flex-wrap gap-3">
                {styles.map((style) => (
                  <button
                    key={style.name}
                    onClick={() => setSelectedStyle(style.name)}
                    className={`px-4 py-2 rounded-full border-2 transition-all flex items-center gap-2 ${
                      selectedStyle === style.name 
                        ? 'bg-rose-500 border-rose-500 text-white shadow-lg scale-105' 
                        : 'border-rose-100 text-rose-400 hover:border-rose-300'
                    }`}
                  >
                    <span>{style.emoji}</span>
                    <span className="text-sm font-semibold">{style.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-xl shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-3 transform active:scale-95"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Peinture en cours...
                </>
              ) : (
                <>
                  <span>✨</span>
                  Générer le Portrait
                </>
              )}
            </button>
          </div>

          <div className="relative group">
            <div className={`aspect-square rounded-2xl overflow-hidden bg-rose-50 border-4 border-white shadow-inner flex items-center justify-center ${loading ? 'animate-pulse' : ''}`}>
              {imageUrl ? (
                <img src={imageUrl} alt="Romantic Portrait" className="w-full h-full object-cover animate-fade-in" />
              ) : (
                <div className="text-rose-200 text-center p-8">
                  <div className="text-6xl mb-4">🖼️</div>
                  <p className="font-serif-elegant italic">Ton chef-d'œuvre apparaîtra ici...</p>
                </div>
              )}
            </div>
            {imageUrl && !loading && (
              <a 
                href={imageUrl} 
                download={`LovePortrait_${partnerName}.png`}
                className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-colors text-rose-600"
                title="Télécharger"
              >
                💾
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LovePortrait;
