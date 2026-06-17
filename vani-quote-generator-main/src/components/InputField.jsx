// src/components/InputField.jsx
import React from 'react';

export default function InputField({ placeholder, value, onChange, multiline, rows, type = 'text', className = '', required }) {
  const baseStyles = "w-full font-body bg-surfaceLowest border border-border text-textPrimary rounded-button px-4 py-3 placeholder:opacity-60 placeholder:text-textSecondary placeholder:italic focus:outline-none focus:border-primary transition duration-300";
  
  if (multiline) {
    return (
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows || 4}
        required={required}
        className={`${baseStyles} resize-none rounded-card ${className}`}
      />
    );
  }
  
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className={`${baseStyles} ${className}`}
    />
  );
}
