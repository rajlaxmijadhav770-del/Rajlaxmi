// src/pages/Favorites.jsx
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import QuoteCard from '../components/QuoteCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { getFavorites, removeFavorite } from '../services/api';

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        setLoading(true);
        const response = await getFavorites();
        const data = response.data.data;
        setFavorites(Array.isArray(data) ? data : []);
      } catch (err) {
        setError('Failed to load favorites');
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  const handleFavoriteToggle = async (quoteItemId) => {
    try {
      await removeFavorite(quoteItemId);
      setFavorites(prev => prev.filter(f => f._id !== quoteItemId));
    } catch (err) {
      setError('Failed to remove favorite');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="font-display text-3xl text-textPrimary mb-8">Favorite Insights</h1>
        
        {loading ? (
          <Loader message="Loading favorites..." />
        ) : favorites.length === 0 ? (
          <EmptyState message="No favorites yet" subtext="Quotes you heart will appear here." />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
             {favorites.map(fav => (
                  <QuoteCard 
                    key={fav.id} 
                    quoteIndex={fav.quoteIndex}
                    translations={fav.translations} 
                    quoteItemIds={{ [fav.languageCode]: fav.id }}
                    isFavorite={true}
                    initialActiveLanguage={fav.languageCode}
                    onFavoriteToggle={() => handleFavoriteToggle(fav.id)}
                    onCopy={(txt) => navigator.clipboard.writeText(txt)} 
                  />
             ))}
          </div>
        )}
      </main>
    </div>
  );
}
