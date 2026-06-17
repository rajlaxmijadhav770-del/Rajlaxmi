// src/components/LanguageChip.jsx
import React from 'react';

export default function LanguageChip({ label, code, selected, onToggle }) {
  return (
    <button
      type="button"
      onClick={() => onToggle(code)}
      className={`font-body px-4 py-1.5 rounded-chip text-sm transition duration-300 ${
        selected
          ? 'bg-secondary text-onSecondary'
          : 'bg-surfaceHigh text-textSecondary hover:bg-surfaceMid'
      }`}
    >
      {label}
    </button>
  );
}
