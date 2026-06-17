// src/components/ErrorAlert.jsx
import React from 'react';
import { XCircle, X } from 'lucide-react';

export default function ErrorAlert({ message, onDismiss }) {
  if (!message) return null;
  
  return (
    <div className="flex items-start p-4 bg-[#fff7f6] text-[#752121] rounded-button">
      <XCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
      <div className="flex-1 font-body text-sm leading-relaxed">{message}</div>
      {onDismiss && (
        <button type="button" onClick={onDismiss} className="ml-3 focus:outline-none opacity-70 hover:opacity-100">
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
