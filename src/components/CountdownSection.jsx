import React, { useState, useEffect } from 'react';

const CountdownSection = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('July 18, 2026 19:00:00').getTime();
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: 'يوم', value: timeLeft.days },
    { label: 'ساعة', value: timeLeft.hours },
    { label: 'دقيقة', value: timeLeft.minutes },
    { label: 'ثانية', value: timeLeft.seconds },
  ];

  return (
    <section className="py-24 px-5 text-center" style={{ background: 'rgb(250, 247, 242)' }}>
      <div className="max-w-3xl mx-auto">
        <p className="text-3xl sm:text-4xl mb-2" style={{ color: 'rgb(30, 77, 107)', fontFamily: "'Aref Ruqaa', serif" }}>
          العدّ التنازلي
        </p>
        <p className="text-xs tracking-[0.4em] uppercase mb-12" style={{ color: 'rgb(74, 127, 165)' }}>
          Counting the days
        </p>

        <div className="grid grid-cols-4 gap-3 sm:gap-5">
          {timeUnits.map((unit, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-full rounded-2xl py-5 sm:py-7 shadow-lg border" 
                   style={{ 
                     background: 'rgba(255, 255, 255, 0.8)', 
                     backdropFilter: 'blur(12px)', 
                     borderColor: 'rgba(200, 169, 110, 0.25)' 
                   }}>
                <div className="tabular-nums text-3xl sm:text-5xl font-bold" 
                     style={{ color: 'rgb(30, 77, 107)', fontFamily: "'Cormorant Garamond', serif" }}>
                  {String(unit.value).padStart(2, '0')}
                </div>
              </div>
              <p className="text-xs sm:text-sm mt-2" style={{ color: 'rgb(74, 127, 165)', fontFamily: "'Amiri', serif" }}>
                {unit.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountdownSection;