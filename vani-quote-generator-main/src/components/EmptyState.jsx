// src/components/EmptyState.jsx
import React from 'react';

export default function EmptyState({ message, subtext }) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-12 bg-surfaceLow rounded-card border border-borderGhost shadow-floating max-w-md mx-auto">
      <h3 className="font-display text-xl text-textPrimary mb-2">{message}</h3>
      {subtext && <p className="font-body text-textSecondary">{subtext}</p>}
    </div>
  );
}
