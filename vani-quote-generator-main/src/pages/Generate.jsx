// src/pages/Generate.jsx
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import InputField from '../components/InputField';
import Button from '../components/Button';
import QuoteCard from '../components/QuoteCard';
import LanguageChip from '../components/LanguageChip';
import Loader from '../components/Loader';
import ErrorAlert from '../components/ErrorAlert';
import { generateQuotes } from '../services/api';
import { LANGUAGES, DEFAULT_LANGUAGES } from '../utils/languages';

export default function Generate() {
  const [prompt, setPrompt] = useState('');
  const [selectedLanguages, setSelectedLanguages] = useState(DEFAULT_LANGUAGES);
  const [loading, setLoading] = useState(false);
  const [quotes, setQuotes] = useState([]);
  const [error, setError] = useState(null);

  const handleToggleLang = (code) => {
    if (selectedLanguages.includes(code)) {
      if (selectedLanguages.length > 1) {
        setSelectedLanguages(selectedLanguages.filter(l => l !== code));
      }
    } else {
      setSelectedLanguages([...selectedLanguages, code]);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter how you are feeling');
      return;
    }
    const langs = selectedLanguages.length === 0 ? ['en'] : selectedLanguages;
    setLoading(true);
    setError(null);
    try {
      const response = await generateQuotes({
        inputText: prompt.trim(),
        languages: langs
      });
      const { quotes: parsedQuotes, sessionId, emotion } = response.data.data;
      setQuotes(parsedQuotes);
      console.log('quotes state:', parsedQuotes);
    } catch (err) {
      setError('Quote generation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex flex-col lg:flex-row gap-12">
        <div className="lg:w-1/3 flex flex-col space-y-8">
          <div className="space-y-4">
            <h1 className="font-display text-3xl text-textPrimary">Reflect</h1>
            <p className="font-body text-textSecondary">What is on your mind today? Share your thoughts, and we will distill them into wisdom.</p>
          </div>
          
          <ErrorAlert message={error} onDismiss={() => setError(null)} />
          
          <InputField 
            multiline 
            rows={5} 
            placeholder="e.g. I am feeling overwhelmed by the fast pace of modern life..." 
            value={prompt} 
            onChange={e => setPrompt(e.target.value)} 
          />
          
          <div className="space-y-3">
            <span className="font-body text-sm text-textSecondary font-medium">Output Languages</span>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map(lang => (
                <LanguageChip 
                  key={lang.code} 
                  code={lang.code} 
                  label={lang.label} 
                  selected={selectedLanguages.includes(lang.code)} 
                  onToggle={handleToggleLang} 
                />
              ))}
            </div>
          </div>
          
          <Button onClick={handleGenerate} loading={loading} disabled={!prompt.trim() || loading}>
            Generate Insight
          </Button>
        </div>
        
        <div className="lg:w-2/3">
          {loading ? (
             <div className="h-full flex items-center justify-center min-h-[300px]">
               <Loader message="Brewing wisdom..." />
             </div>
          ) : quotes.length > 0 ? (
             <div className="space-y-6">
               {quotes.map(quote => (
                 <QuoteCard
                   key={quote.quoteIndex}
                   quoteIndex={quote.quoteIndex}
                   translations={quote.translations}
                   quoteItemIds={quote.quoteItemIds}
                   isFavorite={false}
                 />
               ))}
             </div>
          ) : (
            <div className="h-full flex items-center justify-center min-h-[300px]">
              <p className="font-display text-2xl text-textSecondary opacity-30 italic text-center">Your sanctuary awaits.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
