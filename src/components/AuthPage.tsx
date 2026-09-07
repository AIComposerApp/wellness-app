/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ArrowLeft,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Key,
} from 'lucide-react';
import { motion } from 'motion/react';

interface AuthPageProps {
  onClose: () => void;
  onLoginSuccess: (user: { name: string; email: string; avatar?: string }) => void;
}

export default function AuthPage({ onClose, onLoginSuccess }: AuthPageProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signup');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email || !password) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    if (mode === 'signup' && !fullName) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    setIsLoading(true);
    setSelectedProvider('email');

    setTimeout(() => {
      setIsLoading(false);
      const user = {
        name: mode === 'signup' ? fullName : email.split('@')[0].replace('.', ' '),
        email: email,
      };
      onLoginSuccess(user);
    }, 1000);
  };

  const handleSocialAuth = (provider: 'google' | 'apple') => {
    setErrorMessage(null);
    setIsLoading(true);
    setSelectedProvider(provider);

    setTimeout(() => {
      setIsLoading(false);
      let simulatedName = 'Elena Vance';
      let simulatedEmail = 'elena.vance@aura.care';

      if (provider === 'google') {
        simulatedName = 'Mathew Udo';
        simulatedEmail = 'mathewudochukwu656@gmail.com';
      } else if (provider === 'apple') {
        simulatedName = 'Sanctuary Member';
        simulatedEmail = 'member@icloud.com';
      }

      onLoginSuccess({
        name: simulatedName,
        email: simulatedEmail,
      });
    }, 1200);
  };

  return (
    <motion.div
      initial={
        isMobile
          ? { x: '100%', opacity: 1 }
          : { opacity: 0, scale: 1.02 }
      }
      animate={
        isMobile
          ? { x: 0, opacity: 1 }
          : { opacity: 1, scale: 1 }
      }
      exit={
        isMobile
          ? { x: '100%', opacity: 1 }
          : { opacity: 0, scale: 0.98 }
      }
      transition={
        isMobile
          ? { type: 'spring', stiffness: 320, damping: 32, mass: 0.8 }
          : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
      }
      className="fixed inset-0 z-50 h-full w-full bg-[#080c10] text-white overflow-y-auto overflow-x-hidden font-sans flex flex-col justify-between"
    >
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] max-w-full h-[700px] bg-sky-500/10 rounded-full blur-[160px]" />
        <div className="absolute inset-0 bg-grain opacity-15" />
      </div>

      {/* Header */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-6 py-6 sm:py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="https://res.cloudinary.com/divndlntm/image/upload/v1786760770/ChatGPT_Image_Aug_15_2026_03_24_45_AM_ppyrj4.png"
            alt="Aura"
            className="h-8 w-auto filter brightness-0 invert opacity-95"
          />
        </div>

        <button
          type="button"
          onClick={onClose}
          className="group relative flex items-center gap-2 px-4 py-2 rounded-full liquid-glass-pill text-xs sm:text-sm font-medium text-stone-300 hover:text-white transition-all cursor-pointer"
        >
          <div className="liquid-glass-specular" />
          <ArrowLeft className="w-4 h-4 text-stone-400 group-hover:-translate-x-1 transition-transform duration-200" />
          <span>Back</span>
        </button>
      </header>

      {/* Main Centered Minimal Card */}
      <motion.main
        initial={
          isMobile
            ? { x: 50, opacity: 0 }
            : { opacity: 0, y: 32, scale: 0.94 }
        }
        animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
        exit={
          isMobile
            ? { x: 50, opacity: 0 }
            : { opacity: 0, y: 20, scale: 0.95 }
        }
        transition={
          isMobile
            ? { type: 'spring', stiffness: 350, damping: 32, delay: 0.05 }
            : { type: 'spring', stiffness: 300, damping: 26, mass: 0.75, delay: 0.04 }
        }
        className="relative z-10 w-full max-w-md mx-auto px-6 py-6 my-auto"
      >
        <motion.div
          layout
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 28,
            mass: 0.8,
          }}
          className="liquid-glass-card rounded-3xl p-6 sm:p-8 shadow-2xl relative border border-white/20 overflow-hidden"
        >
          <div className="liquid-glass-specular" />
          <div className="liquid-glass-lens-curve" />

          <motion.div layout className="relative z-10 space-y-6">
            
            {/* Mode Switcher with exact spring sliding pill effect */}
            <div className="relative flex p-1 rounded-2xl bg-black/40 border border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setErrorMessage(null);
                }}
                className="relative flex-1 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-200 cursor-pointer text-center z-10"
              >
                {mode === 'signup' && (
                  <motion.span
                    layoutId="authTabPill"
                    className="absolute inset-0 bg-white/20 backdrop-blur-md rounded-xl shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.65),0_2px_8px_rgba(0,0,0,0.3)] border border-white/20"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}
                <span className={`relative z-20 ${mode === 'signup' ? 'text-white font-semibold' : 'text-stone-400 hover:text-stone-200'}`}>
                  Sign Up
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setErrorMessage(null);
                }}
                className="relative flex-1 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors duration-200 cursor-pointer text-center z-10"
              >
                {mode === 'signin' && (
                  <motion.span
                    layoutId="authTabPill"
                    className="absolute inset-0 bg-white/20 backdrop-blur-md rounded-xl shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.65),0_2px_8px_rgba(0,0,0,0.3)] border border-white/20"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}
                <span className={`relative z-20 ${mode === 'signin' ? 'text-white font-semibold' : 'text-stone-400 hover:text-stone-200'}`}>
                  Log In
                </span>
              </button>
            </div>

            {/* Title */}
            <motion.div layout>
              <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-white font-sans">
                {mode === 'signup' ? 'Create Account' : 'Welcome Back'}
              </h2>
            </motion.div>

            {/* Error Message Notice */}
            {errorMessage && (
              <motion.div layout className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs font-sans">
                {errorMessage}
              </motion.div>
            )}

            {/* Quick Auth Options */}
            <motion.div layout className="space-y-3">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleSocialAuth('google')}
                className="w-full relative flex items-center justify-center gap-3 px-4 py-3 rounded-2xl bg-white text-stone-900 font-medium text-sm hover:bg-stone-100 active:scale-[0.98] transition-all cursor-pointer shadow-md disabled:opacity-60"
              >
                {isLoading && selectedProvider === 'google' ? (
                  <div className="w-5 h-5 border-2 border-stone-800 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.15C3.26 21.3 7.31 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.39l3.99-3.15z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.61l3.99 3.15c.95-2.85 3.6-4.96 6.72-4.96z"
                      />
                    </svg>
                    <span>Continue with Google</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleSocialAuth('apple')}
                className="w-full relative flex items-center justify-center gap-3 px-4 py-3 rounded-2xl bg-black/60 border border-white/20 text-white font-medium text-sm hover:bg-white/10 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60"
              >
                {isLoading && selectedProvider === 'apple' ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Key className="w-4 h-4 text-stone-300" />
                    <span>Continue with Apple</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Divider */}
            <motion.div layout className="relative flex items-center justify-center py-1">
              <div className="w-full border-t border-white/15" />
              <span className="absolute bg-[#0b0f16] px-3 text-[11px] font-medium tracking-widest uppercase text-stone-400">
                Or
              </span>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <label className="block text-xs font-medium text-stone-300 mb-1.5 font-sans">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                      type="text"
                      placeholder="Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white placeholder-stone-500 text-sm focus:outline-none focus:border-white/40 font-sans transition-all"
                    />
                  </div>
                </motion.div>
              )}

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1.5 font-sans">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white placeholder-stone-500 text-sm focus:outline-none focus:border-white/40 font-sans transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1.5 font-sans">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-black/40 border border-white/15 text-white placeholder-stone-500 text-sm focus:outline-none focus:border-white/40 font-sans transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-200 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full relative py-3 px-4 rounded-xl bg-white text-stone-900 font-medium text-sm hover:bg-stone-100 active:scale-[0.98] transition-all cursor-pointer shadow-lg flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
              >
                {isLoading && selectedProvider === 'email' ? (
                  <div className="w-5 h-5 border-2 border-stone-900 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <span>{mode === 'signup' ? 'Create Account' : 'Log In'}</span>
                )}
              </button>
            </form>

          </motion.div>
        </motion.div>
      </motion.main>

      <footer className="relative z-10 w-full px-6 py-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} Aura
      </footer>
    </motion.div>
  );
}

