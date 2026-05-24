import React, { useEffect, useState, useRef } from 'react';

const VenueSection = () => {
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
    <section ref={sectionRef} className={`transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ background: 'rgb(250, 247, 242)' }}>
      
      {/* الجزء العلوي: صورة القاعة مع التدرج */}
      <div className="relative h-[60vw] max-h-[440px] overflow-hidden">
        <img 
          src="https://preview-template-bahr.farhty.online/assets/venue-B0_aObmv.jpg" 
          alt="Venue" 
          className="w-full h-full object-cover" 
          loading="lazy"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(30, 77, 107, 0.88) 0%, rgba(30, 77, 107, 0.25) 60%, transparent 100%)' }}></div>
        
        <div className="absolute inset-0 flex items-end pb-10 sm:pb-14 px-6">
          <div className="max-w-3xl mx-auto w-full text-center">
            <h2 className="mb-3" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'rgb(245, 237, 224)', fontFamily: "'Great Vibes', cursive" }}>By the Sea</h2>
            <p className="text-xl sm:text-2xl mb-1" style={{ color: 'rgb(245, 237, 224)', fontFamily: "'Aref Ruqaa', serif" }}>مجمع قاعات فندق نادى الطيران</p>
            <p className="text-sm tracking-[0.25em] uppercase" style={{ color: 'rgba(245, 237, 224, 0.65)' }}>Flish club hotel · Cairo</p>
          </div>
        </div>
      </div>

      {/* الجزء السفلي: الخريطة */}
      <div className="py-16 px-5">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8 justify-center">
            <span className="w-16 h-[1px] bg-[#c8a96e]"></span>
            <p className="text-2xl sm:text-3xl whitespace-nowrap" style={{ color: 'rgb(30, 77, 107)', fontFamily: "'Aref Ruqaa', serif" }}>موقع القاعة</p>
            <span className="w-16 h-[1px] bg-[#c8a96e]"></span>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border" style={{ borderColor: 'rgba(200, 169, 110, 0.2)' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.336440268574!2d31.33979437533807!3d30.07632617490072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145815fa25d36b85%3A0x6b47c0502c3886f4!2z2YXYr9ix2LPYqSDYp9mE2YjZitin2Kkg2KfZhNij2KfYs9mI2Kkg2KfZhNmE2YjZitin2Kkg2YTYp9ix2YjYsdin2YTYjCDYp9mE2YjZitin2Kkg2YTYs9mG2YjYtNmG2Kkg2KfZhNmC2KfZhdi52Kkg2YTYrtiv2LHZitiq2KfYqQ!5e0!3m2!1sar!2seg!4v1716584288000!5m2!1sar!2seg" 
              width="100%" 
              height="360" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VenueSection;