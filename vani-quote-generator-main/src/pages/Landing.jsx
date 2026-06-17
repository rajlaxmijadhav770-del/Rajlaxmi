// src/pages/Landing.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="font-display text-4xl md:text-6xl text-textPrimary leading-tight max-w-4xl tracking-tight mb-6 animate-fadeIn">
          Find your center, in any language.
        </h1>
        <p className="font-body text-xl text-textSecondary max-w-2xl mb-12 leading-relaxed animate-fadeIn" style={{ animationDelay: '0.1s' }}>
          Vani generates timeless wisdom and insight tailored to your emotional state, perfectly translated into English, Hindi, and Marathi.
        </p>
        <Link to="/generate" className="bg-primary text-onPrimary font-body text-lg px-8 py-4 rounded-button hover:bg-primaryHover transition transform hover:-translate-y-1 shadow-floating animate-fadeIn" style={{ animationDelay: '0.2s' }}>
          Begin Reflection
        </Link>
      </main>
    </div>
  );
}
