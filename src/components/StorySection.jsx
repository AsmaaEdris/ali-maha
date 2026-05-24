import React, { useEffect, useState, useRef } from 'react';

const StorySection = () => {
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

  const storyEvents = [
    { time: "2024", title: "بداية رحلتنا" },
    { time: "2025", title: "خطوبتنا المباركة" },
    { time: "2026", title: "يوم الزفاف المنتظر" },
  ];

  return (
    <section ref={sectionRef} className={`py-24 px-5 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ background: 'rgb(250, 247, 242)' }}>
      <div className="max-w-2xl mx-auto">
        
        {/* العنوان */}
        <div className="flex items-center gap-4 mb-14 justify-center">
          <span className="w-16 h-[1px] bg-[#c8a96e]"></span>
          <p className="text-3xl sm:text-4xl whitespace-nowrap" style={{ color: 'rgb(30, 77, 107)', fontFamily: "'Aref Ruqaa', serif" }}>قصتنا</p>
          <span className="w-16 h-[1px] bg-[#c8a96e]"></span>
        </div>

        {/* الخط الزمني */}
        <div className="relative">
          {/* الخط الطولي */}
          <div className="absolute right-[3.25rem] sm:right-1/2 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(transparent, rgb(200, 169, 110), transparent)' }}></div>
          
          <div className="space-y-10">
            {storyEvents.map((event, index) => (
              <div key={index} className="flex items-center gap-4 sm:gap-6 flex-row">
                {/* التاريخ */}
                <div className="w-24 sm:w-28 text-right shrink-0">
                  <span className="font-semibold text-sm sm:text-base tabular-nums" style={{ color: 'rgb(200, 169, 110)' }}>
                    {event.time}
                  </span>
                </div>
                
                {/* الدائرة */}
                <div className="shrink-0 z-10 w-4 h-4 rounded-full border-2 shadow-md" 
                     style={{ background: 'rgb(250, 247, 242)', borderColor: 'rgb(200, 169, 110)', boxShadow: 'rgba(200, 169, 110, 0.15) 0px 0px 0px 4px' }}>
                </div>
                
                {/* الحدث */}
                <div className="flex-1">
                  <p className="text-base sm:text-lg" style={{ color: 'rgb(30, 77, 107)', fontFamily: "'Amiri', serif" }}>
                    {event.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;