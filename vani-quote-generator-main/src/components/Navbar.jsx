// src/components/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Feather, LogOut } from 'lucide-react';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-borderGhost">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <Feather className="w-6 h-6 text-primary" />
            <span className="font-display font-bold text-xl text-textPrimary">Vani</span>
          </Link>
          
          <div className="flex items-center space-x-6">
            {isAuthenticated ? (
              <>
                <Link to="/generate" className="text-sm font-body text-textSecondary hover:text-textPrimary transition">Generate</Link>
                <Link to="/history" className="text-sm font-body text-textSecondary hover:text-textPrimary transition">History</Link>
                <Link to="/favorites" className="text-sm font-body text-textSecondary hover:text-textPrimary transition">Favorites</Link>
                <div className="h-6 w-px bg-borderGhost mx-2"></div>
                <span className="text-sm font-body text-primary font-medium">{user?.name || 'Explorer'}</span>
                <button onClick={handleLogout} className="text-textSecondary hover:text-primary transition focus:outline-none" title="Logout">
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-body text-textSecondary hover:text-textPrimary transition">Log in</Link>
                <Link to="/signup" className="text-sm font-body bg-primary text-onPrimary px-4 py-2 rounded-button hover:bg-primaryHover transition">Sign up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
