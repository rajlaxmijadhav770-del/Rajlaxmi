// src/pages/History.jsx
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import QuoteCard from '../components/QuoteCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { getHistory, deleteHistory } from '../services/api';

export default function History() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const response = await getHistory();
        setSessions(response.data.data);
      } catch (err) {
        setError('Failed to load history');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const handleDelete = async (sessionId) => {
    try {
      await deleteHistory(sessionId);
      setSessions(prev => prev.filter(s => s._id !== sessionId));
    } catch (err) {
      setError('Failed to delete session');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="font-display text-3xl text-textPrimary mb-8">Reflection History</h1>
        
        {loading ? (
          <Loader message="Loading history..." />
        ) : sessions.length === 0 ? (
          <EmptyState message="No history yet" subtext="Your past reflections will appear here." />
        ) : (
          <div className="space-y-12 animate-fadeIn">
            {sessions.map(session => (
              <div key={session.id} className="space-y-6">
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-body text-textSecondary text-sm mb-1">
                    {new Date(session.date).toLocaleDateString()}
                  </p>
                  <p className="font-body text-textPrimary italic">"{session.prompt}"</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {session.quotes.map((q, i) => {
                    // Mapping flat fields as requested (BUG 1)
                    const isFlat = typeof q.quoteText !== 'undefined';
                    const translations = isFlat ? { [q.languageCode]: q.quoteText } : q.translations;
                    const quoteItemIds = isFlat ? { [q.languageCode]: q._id || q.id } : q.quoteItemIds;
                    
                    return (
                      <QuoteCard 
                        key={q._id || (q.quoteItemIds ? Object.values(q.quoteItemIds)[0] : i)} 
                        quoteIndex={q.quoteIndex || i + 1} 
                        translations={translations} 
                        quoteItemIds={quoteItemIds}
                        isFavorite={q.isFavorite || false}
                        onCopy={(txt) => navigator.clipboard.writeText(txt)} 
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
