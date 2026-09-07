/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, User, LogIn, UserCheck, LogOut, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import AuthPage from './components/AuthPage';

interface Slide {
  id: string;
  publicId: string;
  videoUrl: string;
  line1: string;
  line2: string;
  line3: string;
  subtitle: string;
}

const SLIDES: Slide[] = [
  {
    id: 'wellness',
    publicId: 'wellness_video_sjowwi',
    videoUrl: 'https://res.cloudinary.com/divndlntm/video/upload/wellness_video_sjowwi.mp4',
    line1: 'Providing',
    line2: 'Healthy and',
    line3: 'Free Care',
    subtitle: 'Integrative therapies and holistic sanctuary programs designed to nurture body and mind.',
  },
  {
    id: 'elder-wellness',
    publicId: 'old_woman_wellness_u8rgsh',
    videoUrl: 'https://res.cloudinary.com/divndlntm/video/upload/old_woman_wellness_u8rgsh.mp4',
    line1: 'Nurturing',
    line2: 'Wisdom and',
    line3: 'Vitality',
    subtitle: 'Tailored longevity care and empathetic support designed with dignity at the core.',
  },
  {
    id: 'restoration',
    publicId: 'Touching_shoulder_warmly_and_str__202608150235_zworb0',
    videoUrl: 'https://res.cloudinary.com/divndlntm/video/upload/Touching_shoulder_warmly_and_str__202608150235_zworb0.mp4',
    line1: 'Gentle',
    line2: 'Touch and',
    line3: 'Restoration',
    subtitle: 'Restorative healing protocols and calm environment for lasting rejuvenation.',
  },
];

const NAV_ITEMS = [
  { id: 'services', label: 'Services' },
  { id: 'care', label: 'Care' },
  { id: 'sanctuary', label: 'Sanctuary' },
  { id: 'journal', label: 'Journal' },
];

const SLIDE_DURATION_SECONDS = 6;

interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
}

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isAuthPageOpen, setIsAuthPageOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Prevent background scrolling and double scrollbar when modal is open
  useEffect(() => {
    if (isAuthPageOpen) {
      document.documentElement.classList.add('modal-open');
      document.body.classList.add('modal-open');
    } else {
      document.documentElement.classList.remove('modal-open');
      document.body.classList.remove('modal-open');
    }
    return () => {
      document.documentElement.classList.remove('modal-open');
      document.body.classList.remove('modal-open');
    };
  }, [isAuthPageOpen]);

  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const activeSlide = SLIDES[currentSlideIndex];

  // Efficient video playback: ensure active video plays without CPU decoder bottleneck
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === currentSlideIndex) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [currentSlideIndex]);

  // Zero-overhead auto-slide timer (Fires only once per 6 seconds)
  useEffect(() => {
    if (isPaused || isAuthPageOpen) return;

    const timer = setTimeout(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_SECONDS * 1000);

    return () => clearTimeout(timer);
  }, [currentSlideIndex, isPaused, isAuthPageOpen]);

  const handleSelectSlide = (index: number) => {
    if (index === currentSlideIndex) return;
    setCurrentSlideIndex(index);
  };

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;

    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;

    if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY) * 1.1) {
      if (deltaX < 0) {
        handleNextSlide();
      } else {
        handlePrevSlide();
      }
    }

    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const handleLoginSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setIsAuthPageOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <main
      id="hero-root-container"
      className="min-h-screen w-full bg-[#f6f3eb] flex flex-col items-center justify-start p-2 sm:p-3 md:p-4 font-sans relative overflow-x-hidden"
    >
      {/* Hero Section Container with rich deep dark background, subtle rounding */}
      <motion.div
        id="hero-card"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        animate={
          isAuthPageOpen
            ? isMobile
              ? { x: '-25%', opacity: 0.35, scale: 0.95 }
              : { scale: 0.96, opacity: 0.35, y: 12, x: 0 }
            : { x: 0, scale: 1, opacity: 1, y: 0 }
        }
        transition={{
          type: 'spring',
          stiffness: 280,
          damping: 30,
          mass: 0.8,
        }}
        className="relative w-full max-w-[1800px] min-h-[calc(100vh-24px)] sm:min-h-[calc(100vh-32px)] bg-[#080c10] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl select-none flex flex-col justify-between touch-pan-y transform-gpu"
      >
        {/* ========================================================================= */}
        {/* BACKGROUND VIDEO & REDUCED BLUR / OVERLAYS FOR CRISP VISIBILITY          */}
        {/* ========================================================================= */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none bg-[#080c10]">
          
          {/* Sized Video Area for Tablet & Desktop with crisp, vivid presentation */}
          <div className="absolute inset-0 md:left-auto md:right-0 md:w-[70%] lg:w-[65%] xl:w-[60%] h-full overflow-hidden">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === currentSlideIndex;
              return (
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isActive ? 1 : 0 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none transform-gpu"
                  style={{ zIndex: isActive ? 2 : 1 }}
                >
                  {/* Native hardware-accelerated video */}
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={slide.videoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    controls={false}
                    disablePictureInPicture
                    className="w-full h-full object-cover pointer-events-none select-none"
                  />
                </motion.div>
              );
            })}

            {/* Minimally feather edges on desktop for maximum video clarity */}
            <div className="hidden md:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#080c10]/80 to-transparent pointer-events-none z-[4]" />
            <div className="hidden md:block absolute top-0 inset-x-0 h-14 bg-gradient-to-b from-[#080c10]/40 to-transparent pointer-events-none z-[4]" />
            <div className="hidden md:block absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#080c10]/50 to-transparent pointer-events-none z-[4]" />
          </div>

          {/* Cinematic Subtle Film Grain */}
          <div className="absolute inset-0 bg-grain pointer-events-none opacity-15 z-[3]" />

          {/* Light Mobile Diffusion Layer (Reduced blur & shadow) */}
          <div className="md:hidden absolute inset-0 bg-gradient-to-r from-black/50 via-black/25 to-transparent pointer-events-none z-[4]" />
          <div className="md:hidden absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/40 to-transparent pointer-events-none z-[4]" />

          {/* Subtle Bottom Vignette for text contrast (No heavy blur covering video) */}
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#080c10]/85 via-[#080c10]/40 to-transparent pointer-events-none z-[4]" />
        </div>

        {/* ========================================================================= */}
        {/* HERO CONTAINER HEADER: NAVIGATION & INTEGRATED LOGIN BUTTON              */}
        {/* ========================================================================= */}
        <header className="relative z-30 w-full p-5 sm:p-7 md:p-10 lg:px-12 pb-0 flex items-center justify-between pointer-events-auto">
          
          {/* Brand Identity / Wordmark */}
          <motion.a
            href="#"
            id="brand-logo"
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="group flex items-center py-1 focus:outline-none cursor-pointer transform-gpu"
          >
            <div className="relative h-8 sm:h-9 md:h-10 w-auto flex items-center justify-start transition-transform duration-200 group-hover:scale-105">
              <img
                src="https://res.cloudinary.com/divndlntm/image/upload/v1786760770/ChatGPT_Image_Aug_15_2026_03_24_45_AM_ppyrj4.png"
                alt="Aura"
                className="h-full w-auto max-h-10 object-contain filter brightness-0 invert opacity-95 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <motion.nav
            id="desktop-navigation"
            aria-label="Main Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden md:flex items-center gap-1 liquid-glass-pill px-2.5 py-1.5 rounded-full transform-gpu"
          >
            <div className="liquid-glass-specular" />
            <div className="liquid-glass-lens-curve" />

            {NAV_ITEMS.map((item) => {
              const isHovered = hoveredNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  className="relative px-5 py-2 text-[13px] font-medium tracking-wide text-neutral-200 hover:text-white transition-colors duration-150 rounded-full select-none"
                >
                  {isHovered && (
                    <motion.span
                      layoutId="navHoverPill"
                      className="absolute inset-0 bg-white/20 backdrop-blur-md rounded-full shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.65),0_2px_8px_rgba(0,0,0,0.3)]"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </motion.nav>

          {/* Integrated Header Actions: Log In / Sign Up Button */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-stone-200 text-xs font-medium shadow-sm">
                <UserCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate max-w-[120px] sm:max-w-[160px] font-medium text-white">
                  {currentUser.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Log Out"
                  className="ml-1 text-stone-400 hover:text-rose-300 transition-colors cursor-pointer p-0.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                id="header-login-btn"
                onClick={() => setIsAuthPageOpen(true)}
                className="group relative overflow-hidden flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full liquid-glass-pill text-stone-200 hover:text-white font-sans font-medium text-xs sm:text-sm border-0 border-transparent hover:border-transparent transition-all duration-300 ease-out cursor-pointer hover:bg-black shadow-md hover:shadow-2xl hover:scale-[1.02]"
              >
                <div className="liquid-glass-specular group-hover:opacity-0 transition-opacity duration-300" />
                <span className="relative z-10 tracking-tight font-medium font-sans">
                  Log In
                </span>
                {/* Smooth Icon Transition to Arrow on Hover */}
                <div className="relative z-10 w-4 h-4 flex items-center justify-center overflow-hidden">
                  <LogIn className="w-3.5 h-3.5 text-stone-300 group-hover:translate-x-5 group-hover:opacity-0 transition-all duration-300 ease-out absolute" />
                  <ArrowUpRight className="w-4 h-4 text-white -translate-x-5 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 ease-out absolute" />
                </div>
              </button>
            )}

            {/* Mobile Menu Toggle Button */}
            <div className="md:hidden">
              <button
                id="mobile-menu-toggle"
                type="button"
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="relative w-10 h-10 rounded-full liquid-glass-pill flex items-center justify-center text-white focus:outline-none cursor-pointer active:scale-90 transition-transform duration-150 transform-gpu"
              >
                <div className="liquid-glass-specular" />
                <div className="liquid-glass-lens-curve" />
                <div className="relative z-10 w-4 h-3.5 flex flex-col justify-between items-center pointer-events-none">
                  <span
                    className={`h-[1.5px] bg-white rounded-full transition-all duration-200 ease-out origin-center ${
                      mobileMenuOpen ? 'w-4 translate-y-[6px] rotate-45' : 'w-4'
                    }`}
                  />
                  <span
                    className={`h-[1.5px] bg-white rounded-full transition-all duration-150 ease-out ${
                      mobileMenuOpen ? 'w-0 opacity-0' : 'w-3 ml-auto'
                    }`}
                  />
                  <span
                    className={`h-[1.5px] bg-white rounded-full transition-all duration-200 ease-out origin-center ${
                      mobileMenuOpen ? 'w-4 -translate-y-[6px] -rotate-45' : 'w-4'
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-dropdown"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-20 inset-x-3.5 z-40 md:hidden liquid-glass-card rounded-2xl p-3.5 shadow-2xl transform-gpu"
            >
              <div className="liquid-glass-specular" />
              <div className="liquid-glass-lens-curve" />

              <div className="relative z-10 flex flex-col space-y-1">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: idx * 0.03,
                      duration: 0.18,
                      ease: 'easeOut',
                    }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-3 text-base font-medium text-neutral-200 hover:text-white rounded-xl hover:bg-white/10 active:bg-white/15 transition-colors duration-150"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50 text-neutral-400" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ========================================================================= */}
        {/* CENTER CONTENT: HEADLINE AND H2 SUBTITLE                                  */}
        {/* ========================================================================= */}
        <div className="relative z-10 w-full px-6 sm:px-10 md:px-14 lg:px-16 py-8 sm:py-12 my-auto max-w-5xl pointer-events-none">
          <AnimatePresence mode="wait">
            <div key={`slide-group-${activeSlide.id}`}>
              
              {/* Main Headline (H1) */}
              <motion.h1 className="font-serif-title text-4xl sm:text-6xl md:text-7xl lg:text-[80px] xl:text-[88px] leading-[1.01] tracking-normal drop-shadow-xl overflow-hidden transform-gpu">
                <motion.span
                  initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                  transition={{ duration: 0.5, delay: 0.02, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-stone-300/80 font-normal tracking-tight"
                >
                  {activeSlide.line1}
                </motion.span>

                <motion.span
                  initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
                  transition={{ duration: 0.52, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-white font-normal"
                >
                  {activeSlide.line2}
                </motion.span>

                <motion.span
                  initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -18, filter: 'blur(4px)' }}
                  transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-white font-normal"
                >
                  {activeSlide.line3}
                </motion.span>
              </motion.h1>

              {/* Smaller H2 Text fitting neatly into dark side of hero */}
              <motion.h2
                initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(2px)' }}
                transition={{ duration: 0.48, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans text-stone-300/80 font-normal tracking-wide text-xs sm:text-sm md:text-base leading-relaxed mt-3 sm:mt-4 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg drop-shadow-md"
              >
                {activeSlide.subtitle}
              </motion.h2>

            </div>
          </AnimatePresence>
        </div>

        {/* ========================================================================= */}
        {/* BOTTOM BAR: ACTION BUTTON (LEFT) + TINY SUBTLE PROGRESS LINES (RIGHT)    */}
        {/* ========================================================================= */}
        <div className="relative z-10 w-full p-6 sm:p-10 md:p-14 lg:px-16 pt-0 flex items-center justify-between gap-4 pointer-events-auto">
          
          {/* Bottom-Left Action Button (Fully white container on hover with text still white using mix-blend-difference) */}
          <button
            id="explore-care-button"
            onClick={() => setIsAuthPageOpen(true)}
            className="group relative flex items-center gap-2.5 px-5 py-3 rounded-full liquid-glass-pill text-white font-sans font-medium text-xs sm:text-sm border-0 border-transparent hover:border-transparent transition-all duration-300 ease-out hover:bg-white cursor-pointer shadow-md hover:shadow-2xl hover:scale-[1.02] transform-gpu overflow-hidden"
          >
            <div className="liquid-glass-specular group-hover:opacity-0 transition-opacity duration-300" />
            <div className="liquid-glass-lens-curve group-hover:opacity-0 transition-opacity duration-300" />
            <ArrowUpRight className="relative z-10 w-4 h-4 stroke-[2.2] text-white mix-blend-difference group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 ease-out" />
            <span className="relative z-10 tracking-tight font-medium text-xs sm:text-sm font-sans text-white mix-blend-difference">
              Discover Care
            </span>
          </button>

          {/* Bottom-Right Tiny, Thin Progress Lines */}
          <div
            id="tiny-horizontal-progress-container"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex items-center gap-2 opacity-50 hover:opacity-95 transition-opacity duration-200 cursor-pointer"
          >
            {SLIDES.map((slide, index) => {
              const isActive = index === currentSlideIndex;

              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  onClick={() => handleSelectSlide(index)}
                  className="relative py-2 focus:outline-none cursor-pointer group/line"
                >
                  <div
                    className={`relative rounded-full overflow-hidden transition-all duration-300 ${
                      isActive
                        ? 'w-12 sm:w-16 md:w-20 h-[2px] bg-white/25'
                        : 'w-7 sm:w-10 md:w-12 h-[1.5px] bg-white/20 group-hover/line:bg-white/40'
                    }`}
                  >
                    {isActive ? (
                      <motion.div
                        key={`active-progress-${currentSlideIndex}`}
                        initial={{ width: '0%' }}
                        animate={{ width: isPaused ? undefined : '100%' }}
                        transition={{
                          duration: SLIDE_DURATION_SECONDS,
                          ease: 'linear',
                        }}
                        className="absolute inset-y-0 left-0 bg-white rounded-full transform-gpu"
                      />
                    ) : (
                      <div
                        className={`absolute inset-0 rounded-full transition-opacity duration-300 ${
                          index < currentSlideIndex ? 'bg-white/50' : 'bg-transparent'
                        }`}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

        </div>
      </motion.div>

      {/* ========================================================================= */}
      {/* FULL-WIDTH ON-BRAND AUTH PAGE                                            */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isAuthPageOpen && (
          <AuthPage
            onClose={() => setIsAuthPageOpen(false)}
            onLoginSuccess={handleLoginSuccess}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
