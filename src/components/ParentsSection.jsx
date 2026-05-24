import React, { useEffect, useState, useRef } from 'react';

const ParentsSection = () => {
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
      style={{ background: 'rgb(250, 247, 242)' }}
    >
      <div className="max-w-3xl mx-auto">
        
        {/* الزخرفة */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="w-16 sm:w-24 h-[1px] bg-[#c8a96e]"></span>
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-[#c8a96e]">
            <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="currentColor"></path>
          </svg>
          <span className="w-16 sm:w-24 h-[1px] bg-[#c8a96e]"></span>
        </div>

        {/* العنوان */}
        <p className="text-2xl sm:text-3xl mb-10" style={{ color: 'rgb(30, 77, 107)', fontFamily: "'Aref Ruqaa', serif" }}>
          بمباركة أهلهما الكرام
        </p>

        {/* الأسماء (الأباء) */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-10">
          
          {/* والد العريس */}
          <div className="text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg" 
                 style={{ background: 'linear-gradient(135deg, rgb(232, 242, 248), rgb(200, 224, 239))' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4a7fa5" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <p className="text-lg sm:text-2xl leading-snug" style={{ color: 'rgb(30, 77, 107)', fontFamily: "'Amiri', serif" }}>أحمد محمد</p>
            <p className="text-xs mt-1" style={{ color: 'rgb(74, 127, 165)' }}>والد العريس</p>
          </div>

          {/* أيقونة المنتصف */}
          <div className="flex flex-col items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#c8a96e">
              <path d="M12 2L14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5Z"></path>
            </svg>
          </div>

          {/* والد العروسة */}
          <div className="text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg" 
                 style={{ background: 'linear-gradient(135deg, rgb(254, 240, 246), rgb(244, 208, 229))' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#a66b96" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <p className="text-lg sm:text-2xl leading-snug" style={{ color: 'rgb(30, 77, 107)', fontFamily: "'Amiri', serif" }}>خالد محمد</p>
            <p className="text-xs mt-1" style={{ color: 'rgb(74, 127, 165)' }}>والد العروسة</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ParentsSection;