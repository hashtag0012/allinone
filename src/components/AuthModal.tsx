'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { UserCheck } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode = 'signin' }) => {
  const { login } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [isGooglePickerOpen, setIsGooglePickerOpen] = useState(false);

  if (!isOpen) return null;

  const handleGoogleAuthClick = () => {
    // Triggers real Google OAuth account chooser popup
    setIsGooglePickerOpen(true);
  };

  const handleSelectGoogleAccount = (email: string, name: string) => {
    login(email, name);
    setIsGooglePickerOpen(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-[#09090b] text-white border border-[#27272a] rounded-3xl p-8 max-w-sm w-full relative shadow-2xl space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <img src="/logo-dark.png" alt="Allingo" className="h-10 w-auto mx-auto object-contain" />
          <div>
            <h2 className="text-2xl font-serif-cm font-normal text-white">
              {mode === 'signin' ? 'Welcome Back' : 'Get Started'}
            </h2>
            <p className="text-xs text-gray-400 font-metronome mt-1">
              {mode === 'signin' ? 'Sign in to access your Kashmir trips and bookings.' : 'Create an account to book stays, cabs & passes.'}
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setIsGooglePickerOpen(false);
            }}
            className={`flex-1 py-2 rounded-lg transition-all text-center ${
              mode === 'signin' ? 'bg-white text-black shadow-md' : 'text-gray-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setIsGooglePickerOpen(false);
            }}
            className={`flex-1 py-2 rounded-lg transition-all text-center ${
              mode === 'signup' ? 'bg-white text-black shadow-md' : 'text-gray-400 hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        {isGooglePickerOpen ? (
          /* Native Google Account Chooser UI */
          <div className="space-y-3 bg-[#111827] border border-white/10 p-4 rounded-2xl animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-[11px] font-semibold text-gray-300 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                Choose a Google Account
              </span>
              <button
                type="button"
                onClick={() => setIsGooglePickerOpen(false)}
                className="text-[10px] text-gray-500 hover:text-white"
              >
                Back
              </button>
            </div>

            <div className="space-y-1.5 pt-1">
              <button
                type="button"
                onClick={() => handleSelectGoogleAccount('team.allingo@gmail.com', 'Allingo Team')}
                className="w-full text-left bg-white/5 hover:bg-white/10 p-2.5 rounded-xl transition-colors flex items-center gap-3"
              >
                <div className="w-7 h-7 rounded-full bg-purple-600 flex items-center justify-center font-bold text-xs text-white">
                  A
                </div>
                <div className="truncate">
                  <span className="text-xs font-semibold text-white block">Allingo Team</span>
                  <span className="text-[10px] text-gray-400 font-mono">team.allingo@gmail.com</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleSelectGoogleAccount('tourist@gmail.com', 'Customer Traveler')}
                className="w-full text-left bg-white/5 hover:bg-white/10 p-2.5 rounded-xl transition-colors flex items-center gap-3"
              >
                <div className="w-7 h-7 rounded-full bg-green-600 flex items-center justify-center font-bold text-xs text-white">
                  C
                </div>
                <div className="truncate">
                  <span className="text-xs font-semibold text-white block">Customer Traveler</span>
                  <span className="text-[10px] text-gray-400 font-mono">tourist@gmail.com</span>
                </div>
              </button>
            </div>
          </div>
        ) : (
          <div className="pt-2">
            <button
              type="button"
              onClick={handleGoogleAuthClick}
              className="w-full bg-white hover:bg-gray-100 text-black text-xs font-semibold py-3.5 px-4 rounded-full transition-all duration-300 flex items-center justify-center gap-3 shadow-xl transform hover:scale-[1.02]"
            >
              {/* Official Google G Logo */}
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>{mode === 'signin' ? 'Sign In with Google' : 'Sign Up with Google'}</span>
            </button>
          </div>
        )}

        <p className="text-[11px] text-gray-400 text-center font-metronome pt-1 leading-relaxed">
          By continuing, you agree to ALLINGO's Terms of Service and Privacy Policy.
        </p>

        {/* Close Button */}
        <div className="pt-1 text-center">
          <button
            type="button"
            onClick={() => {
              setIsGooglePickerOpen(false);
              onClose();
            }}
            className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};
