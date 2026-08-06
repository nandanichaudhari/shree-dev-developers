import React, { useEffect, useState } from 'react';

export const ScrollProgressBar: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] bg-black/5 z-[100] pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-[#143528] via-[#1E4D3A] to-[#C8A96A] transition-all duration-150 ease-out shadow-[0_0_10px_#C8A96A]"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
};
