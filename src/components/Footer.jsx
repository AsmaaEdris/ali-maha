import React from 'react';

const Footer = () => {
  // الرقم بدون مسافات أو رموز زائد، مع كود الدولة (20 لمصر)
  const phoneNumber = "201144064313";
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  return (
    <footer className="py-8 px-5 text-center h-[50vh] flex flex-col items-center justify-center" style={{ background: 'rgb(26, 58, 74)' }}>
      {/* الرسالة الإعلانية */}
      <div className="mb-4">
        <p className="text-sm font-medium" style={{ color: 'rgba(245, 237, 224, 0.8)' }}>
          Create a similar digital invitation for your wedding 
        </p>
        
        {/* تحويل الرقم لرابط يفتح الواتساب */}
        <a 
          href={whatsappUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-base font-bold mt-2 block transition-transform hover:scale-105" 
          style={{ color: 'rgb(200, 169, 110)' }}
        >
          WhatsApp: 01144064313
        </a>
      </div>
      
      <p className="text-[10px] opacity-50 mt-4 text-[#f5ede0]">
        © 2026 All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;
