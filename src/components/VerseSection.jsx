import React, { useEffect, useState, useRef } from 'react';
import HeartsBackground from './HeartsBackground';

const VerseSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const verseRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.3 }
    );
    if (verseRef.current) observer.observe(verseRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={verseRef} 
      className={`py-28 px-6 text-center relative transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      style={{ background: 'rgb(250, 247, 242)' }}
    >
      <HeartsBackground />
      
      <div className="max-w-3xl mx-auto relative z-10">
        {/* الزخرفة والخط */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="w-16 sm:w-24 h-[1px] bg-[#c8a96e]"></span>
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-[#c8a96e]">
            <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="currentColor"></path>
          </svg>
          <span className="w-16 sm:w-24 h-[1px] bg-[#c8a96e]"></span>
        </div>

        {/* الآية */}
        <p className="leading-loose text-2xl sm:text-3xl text-[#1e4d6b]" style={{ fontFamily: "'Amiri', serif" }}>
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا<br/>
          لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
        </p>

        {/* الترجمة */}
        <p className="mt-6 text-sm italic text-[#4a7fa5]" style={{ lineHeight: '1.8' }}>
          "And among His signs is that He created for you mates from yourselves, that you may find tranquility in them;<br/>
          and He placed between you affection and mercy."
        </p>
      </div>
    </section>
  );
};

export default VerseSection;