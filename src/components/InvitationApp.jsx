import React, { useEffect, useState, useRef } from 'react';
import videoFile from '../assets/video.mp4';
import musicFile from '../assets/sound.mp3'; // تأكدي من وجود هذا الملف
import hero22 from '../assets/hero22.png';
import VerseSection from './VerseSection';
import HeartsBackground from './HeartsBackground';

const InvitationApp = () => {
  const [step, setStep] = useState('video');
  const audioRef = useRef(null); // تعريف المرجع للأغنية

  useEffect(() => {
    // الانتقال من الفيديو للدعوة بعد 6 ثوانٍ
    const timer = setTimeout(() => {
      setStep('invitation');
      // محاولة تشغيل الأغنية فور الانتقال
      if (audioRef.current) {
        audioRef.current.play().catch(e => console.log("User interaction required for audio"));
      }
    }, 6000); 
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      
      {/* عنصر الصوت مخفي */}
      <audio ref={audioRef} src={musicFile} loop />

      {/* 1. الفيديو الافتتاحي */}
      {step === 'video' && (
        <div className="fixed inset-0 z-50">
          <video autoPlay muted playsInline className="w-full h-full object-cover">
            <source src={videoFile} type="video/mp4" />
          </video>
        </div>
      )}

      {/* 2. شاشة الدعوة */}
      {step === 'invitation' && (
        <main dir="rtl" className="relative animate-fade-in-slow">
          <HeartsBackground /> {/* القلوب هنا ستظهر تلقائياً */}
    
          <section className="relative min-h-[100svh] flex items-center justify-center text-center px-4">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${hero22})`, opacity: 0.55 }}></div>
            
            <div className="absolute inset-0 z-10" style={{ background: "linear-gradient(rgba(30, 77, 107, 0.4) 0%, rgba(30, 77, 107, 0.7) 60%, rgba(30, 77, 107, 0.95) 100%)" }}></div>

            <div className="relative z-30 text-center px-4 text-[#f5ede0] w-full max-w-2xl">
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s', fontFamily: "'Amiri', serif" }}>
                <p className="text-lg sm:text-xl mb-6">بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ</p>
              </div>

              <div className="opacity-0 animate-fade-in-up flex justify-center mb-6 sm:mb-8" style={{ animationDelay: '0.8s' }}>
                <div className="flex items-center gap-3 text-[#c8a96e]">
                  <span className="w-16 h-[1px] bg-[#c8a96e]"></span>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z"></path></svg>
                  <span className="w-16 h-[1px] bg-[#c8a96e]"></span>
                </div>
              </div>

              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.1s', fontFamily: "'Aref Ruqaa', serif" }}>
                <h1 className="leading-tight mb-2 text-[#f5ede0]" style={{ fontSize: "clamp(3.5rem, 10vw, 7rem)" }}>
                  علي <span className="mx-4 text-[#c8a96e]" style={{ fontSize: "0.8em" }}>و</span> مها
                </h1>
              </div>

              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '1.4s', fontFamily: "'Great Vibes', cursive" }}>
                <h2 className="mb-6 sm:mb-8 text-[#c8a96e]" style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}>Ali & Maha</h2>
              </div>

              <p className="tracking-[0.4em] text-sm opacity-70 uppercase">JULY 18, 2026</p>

              <div className="mt-12 flex justify-center animate-bounce">
                <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
                </svg>
              </div>
            </div>
          </section>

      

        </main>
      )}

      <style jsx>{`
        .animate-fade-in-slow { animation: fadeIn 1.5s ease forwards; }
        .animate-fade-in-up { animation: fade-in-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default InvitationApp;