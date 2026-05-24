import React, { useEffect, useState, useRef } from 'react';

const ClosingSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className={`py-24 px-5 text-center transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} 
      style={{ background: 'linear-gradient(rgb(30, 77, 107), rgb(44, 96, 128))' }}
    >
      <div className="max-w-2xl mx-auto">
        
        {/* الزخرفة */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#c8a96e] to-transparent"></span>
          <svg width="24" height="24" viewBox="0 0 24 24" style={{ color: '#c8a96e' }}>
            <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="currentColor"></path>
          </svg>
          <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#c8a96e] to-transparent"></span>
        </div>

        {/* النص العربي */}
        <p className="text-2xl sm:text-3xl mb-4" style={{ color: 'rgb(245, 237, 224)', fontFamily: "'Aref Ruqaa', serif" }}>
          بانتظاركم لمشاركتنا الفرح
        </p>

        {/* الأسماء */}
        <p className="mb-6" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', color: 'rgb(200, 169, 110)', fontFamily: "'Great Vibes', cursive" }}>
          Ali & Maha
        </p>

        {/* التاريخ */}
        <p className="text-xs tracking-[0.4em] uppercase" style={{ color: 'rgba(245, 237, 224, 0.45)' }}>
          Saturday, July 18, 2026
        </p>
      </div>
    </section>
  );
};

export default ClosingSection;