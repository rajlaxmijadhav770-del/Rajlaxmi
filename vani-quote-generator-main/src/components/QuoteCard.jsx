import React, { useState, useEffect } from 'react';
import { Copy, Heart, Volume2, VolumeX } from 'lucide-react';
import { LANGUAGES } from '../utils/languages';
import { useTTS } from '../hooks/useTTS';
import { addFavorite, removeFavorite } from '../services/api';

export default function QuoteCard({ quoteIndex, translations, quoteItemIds, isFavorite = false, onFavoriteToggle, onCopy, initialActiveLanguage }) {
  const availableCodes = Object.keys(translations || {});
  const [activeLang, setActiveLang] = useState(initialActiveLanguage || (availableCodes.includes('en') ? 'en' : availableCodes[0]));
  const [isFavLocal, setIsFavLocal] = useState(isFavorite);
  const { speak, stop, isSpeaking } = useTTS();

  useEffect(() => {
    setIsFavLocal(isFavorite);
  }, [isFavorite]);

  if (!availableCodes.length) return null;

  const currentText = translations[activeLang];

  const handleFavoriteClick = async () => {
    if (onFavoriteToggle) {
      onFavoriteToggle();
      return;
    }

    const targetId = quoteItemIds && quoteItemIds[activeLang];
    if (!targetId) return;

    const newState = !isFavLocal;
    setIsFavLocal(newState);

    try {
      if (newState) {
        await addFavorite(targetId);
      } else {
        await removeFavorite(targetId);
      }
    } catch (err) {
      setIsFavLocal(!newState);
    }
  };

  const handleCopy = async () => {
    try {
      if (onCopy) {
        await onCopy(currentText);
      } else {
        await navigator.clipboard.writeText(currentText);
      }
    } catch (err) {
      // Fail silently if clipboard permission is denied
    }
  };

  return (
    <div className="bg-surfaceLowest rounded-card p-8 shadow-floating flex flex-col justify-between animate-fadeIn border border-borderGhost h-full">
      <div className="flex-1 flex items-center justify-center py-6">
        <blockquote className="font-display text-2xl md:text-3xl text-textPrimary text-center leading-relaxed">
          "{currentText}"
        </blockquote>
      </div>
      
      <div className="mt-8 space-y-6">
        <div className="flex flex-wrap justify-center gap-2">
          {availableCodes.map(code => {
            const langDef = LANGUAGES.find(l => l.code === code);
            const label = langDef ? langDef.label : code.toUpperCase();
            return (
              <button
                key={code}
                onClick={() => setActiveLang(code)}
                className={`font-body text-xs px-3 py-1.5 rounded-chip transition duration-300 ${
                  activeLang === code
                    ? 'bg-secondary text-onSecondary'
                    : 'bg-surfaceHigh text-textSecondary hover:bg-surfaceMid'
                }`}
              >
                {label}
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-borderGhost">
          <span className="font-body text-sm text-textSecondary opacity-60">
            {quoteIndex ? `Quote #${quoteIndex}` : 'Insight'}
          </span>
          <div className="flex items-center space-x-3">
            <button onClick={handleCopy} title="Copy" className="p-2 text-textSecondary hover:text-primary transition rounded-full hover:bg-surfaceLow focus:outline-none">
              <Copy className="w-5 h-5" />
            </button>
            <button 
              onClick={() => isSpeaking ? stop() : speak(currentText, activeLang)} 
              title={isSpeaking ? "Stop" : "Listen"} 
              className="p-2 text-textSecondary hover:text-primary transition rounded-full hover:bg-surfaceLow focus:outline-none"
            >
              {isSpeaking ? <VolumeX className="w-5 h-5 text-primary" /> : <Volume2 className="w-5 h-5" />}
            </button>
            <button 
              onClick={handleFavoriteClick} 
              title={isFavLocal ? "Remove favorite" : "Add favorite"} 
              className={`p-2 transition rounded-full focus:outline-none ${isFavLocal ? 'text-primary bg-primaryContainer hover:bg-primaryHover hover:text-onPrimary' : 'text-textSecondary hover:text-primary hover:bg-surfaceLow'}`}
            >
              <Heart 
                className={`transition-all duration-200 w-5 h-5 ${isFavLocal ? 'fill-primary text-primary scale-110' : 'text-textSecondary'}`} 
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
