// src/components/Button.jsx
import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Button({ variant = 'primary', children, onClick, disabled, loading, className = '', type = 'button' }) {
  const baseStyles = "inline-flex items-center justify-center font-body rounded-button px-6 py-3 transition duration-300 ease-out focus:outline-none";
  const variants = {
    primary: "bg-primary text-onPrimary hover:bg-primaryHover disabled:opacity-50",
    secondary: "bg-secondaryContainer text-textPrimary hover:bg-surfaceMid disabled:opacity-50",
    ghost: "bg-transparent text-textSecondary hover:bg-surfaceHigh disabled:opacity-50"
  };
  
  return (
    <button 
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
      {children}
    </button>
  );
}
