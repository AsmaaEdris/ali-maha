import React, { useEffect, useState, useRef } from 'react';

const InvitationDetails = () => {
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
      className={`py-24 px-5 overflow-hidden transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} 
      style={{ background: 'rgb(232, 242, 248)' }}
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 sm:gap-14 items-center">
        
        {/* الصورة */}
        <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-3xl overflow-hidden shadow-2xl">
          <img 
            src="https://preview-template-bahr.farhty.online/assets/florals-VncizJfV.jpg" 
            alt="Wedding" 
            className="w-full h-full object-cover" 
            loading="lazy"
          />
          <div className="absolute inset-0 border-2 rounded-3xl pointer-events-none" style={{ borderColor: 'rgba(200, 169, 110, 0.3)', margin: '12px' }}></div>
        </div>

        {/* النص والتفاصيل */}
        <div className="text-center md:text-right">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-7">
            <span className="w-16 sm:w-24 h-[1px] bg-[#c8a96e]"></span>
            <svg width="24" height="24" viewBox="0 0 24 24" className="text-[#c8a96e]">
              <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="currentColor"></path>
            </svg>
            <span className="w-16 sm:w-24 h-[1px] bg-[#c8a96e]"></span>
          </div>

          <h2 className="font-arabic text-3xl sm:text-4xl mb-6" style={{ color: 'rgb(30, 77, 107)', fontFamily: "'Aref Ruqaa', serif" }}>
            يتشرّفان بدعوتكم
          </h2>

          <div className="text-lg sm:text-xl leading-loose mb-6" style={{ color: 'rgb(44, 96, 128)', fontFamily: "'Amiri', serif" }}>
            <p>بكل فرحٍ وسرور</p>
            <p>ندعوكم لمشاركتنا فرحة العمر</p>
            <p>وحضور حفل زفافنا على ضفاف البحر</p>
          </div>

          <p className="text-sm italic mb-8" style={{ color: 'rgb(74, 127, 165)', lineHeight: '1.8' }}>
            "Together with their families, they request the honour of your presence at the celebration of their marriage by the sea."
          </p>

          {/* البادجات (التاريخ والوقت) */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {[
              { text: "📅 السبت، ١٨ يوليو ٢٠٢٦" },
              { text: "🕖 19:00" },
              { text: "👔 رسمي" }
            ].map((item, idx) => (
              <span key={idx} className="rounded-full px-5 py-2 text-xs font-semibold" style={{ background: 'rgba(30, 77, 107, 0.12)', color: 'rgb(30, 77, 107)' }}>
                {item.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvitationDetails;