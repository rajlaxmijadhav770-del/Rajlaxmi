// src/components/Loader.jsx
import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Loader({ message }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <Loader2 className="w-8 h-8 animate-spin text-primary" />
      {message && <p className="font-body text-textSecondary">{message}</p>}
    </div>
  );
}
