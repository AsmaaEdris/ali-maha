import React from 'react';

const HeartsBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <div 
          key={i} 
          className="absolute animate-fall text-lg" 
          style={{ 
            left: `${Math.random() * 100}%`, // توزيع عشوائي أفقياً
            animationDelay: `${Math.random() * 10}s`, // تأخير عشوائي للبداية
            animationDuration: `${10 + Math.random() * 10}s`, // سرعات مختلفة للسقوط
            color: i % 2 === 0 ? '#c8eefe' : '#f9e1b6',
            opacity: 0.2 + Math.random() * 0.3 // شفافية عشوائية لإعطاء عمق
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
};

export default HeartsBackground;