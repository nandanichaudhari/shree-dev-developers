import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';

export const Preloader: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadingOut(true);
      const removeTimer = setTimeout(() => {
        setLoading(false);
      }, 600);
      return () => clearTimeout(removeTimer);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div
      style={{
        opacity: fadingOut ? 0 : 1,
        transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="fixed inset-0 z-[120] bg-[#143528] flex flex-col items-center justify-center p-6 text-center select-none pointer-events-none"
    >
      {/* Logo Container */}
      <div className="mb-8 transform transition-transform duration-700 ease-out animate-in fade-in zoom-in-95">
        <Logo variant="light" showTagline={true} />
      </div>

      {/* Elegant Loading Line */}
      <div className="w-48 sm:w-64 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-[#C8A96A] to-transparent animate-shimmer" />
      </div>

      <p className="text-[11px] font-bold uppercase tracking-widest text-[#E5D2A8] mt-4 opacity-80">
        Turning Land Into Opportunities
      </p>
    </div>
  );
};

