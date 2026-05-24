import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import HeartsBackground from './HeartsBackground';

const WelcomeScreen = ({ onOpen }) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const handleOpen = () => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(onOpen, 1200);
  };

  return (
    <div 
      onClick={handleOpen}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden transition-all duration-[1500ms] ease-[cubic-bezier(0.65,0,0.35,1)] cursor-pointer ${isClosing ? 'opacity-0 scale-[1.02] blur-lg' : 'opacity-100 scale-100'}`}
      style={{ 
        background: 'radial-gradient(circle at center, #255a7a 0%, #0f2838 100%)' 
      }}
    >
      {/* خلفية بتأثيرات خفيفة */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      <HeartsBackground />

      {/* الإطار الكرييتف */}
      <div className="absolute inset-8 md:inset-16 border border-[#c8a96e]/20 rounded-[30px] pointer-events-none"></div>

      {/* المحتوى الرئيسي */}
      <div className="relative z-10 text-center flex flex-col items-center px-6 w-full max-w-lg">
        
        {/* أيقونة ذهبية علوية */}
        <div data-aos="zoom-in" data-aos-delay="200" className="text-[#c8a96e] mb-8 animate-pulse">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z"></path>
          </svg>
        </div>
        
        {/* العنوان الخاص بك */}
        <h1 data-aos="fade-up" data-aos-duration="1200" className="font-serif text-4xl md:text-6xl text-[#f5ede0] mb-6 tracking-[0.05em] leading-tight">
          اضغط لفتح الدعوة
        </h1>
        
        {/* الترجمة الخاصة بك */}
        <p data-aos="fade-up" data-aos-delay="400" className="text-[#c8a96e] text-xs md:text-sm tracking-[0.5em] uppercase mb-16 opacity-80">
          Tap to open
        </p>

        {/* زر الفتح المطور */}
        <div data-aos="fade-up" data-aos-delay="600" className="relative group">
          <div className="w-20 h-20 rounded-full border border-[#c8a96e]/30 flex items-center justify-center transition-all duration-500 group-hover:border-[#c8a96e] group-hover:scale-110 backdrop-blur-sm bg-[#c8a96e]/5">
            <span className="text-2xl text-[#c8a96e] animate-bounce">↓</span>
          </div>
          {/* حلقة إضافية للزر */}
          <div className="absolute -inset-2 rounded-full border border-[#c8a96e]/20 animate-ping"></div>
        </div>
      </div>

      {/* الأسماء في الأسفل */}
      <div className="absolute bottom-12 left-0 right-0 text-center px-4">
        <p data-aos="fade-up" data-aos-delay="900" className="text-[#c8a96e] opacity-80 italic text-2xl" style={{ fontFamily: "'Great Vibes', cursive" }}>
          Ali & Maha
        </p>
      </div>

      <style jsx>{`
        .font-serif { font-family: 'Cormorant Garamond', serif; }
      `}</style>
    </div>
  );
};

export default WelcomeScreen;