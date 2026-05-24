import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 px-5 text-center" style={{ background: 'rgb(26, 58, 74)' }}>
      {/* الرسالة الإعلانية */}
      <div className="mb-4">
        <p className="text-sm font-medium" style={{ color: 'rgba(245, 237, 224, 0.8)' }}>
          Create a similar digital invitation for your wedding 
        </p>
        <p className="text-base font-bold mt-1" style={{ color: 'rgb(200, 169, 110)' }}>
          WhatsApp: 01144064313
        </p>
      </div>

     
    </footer>
  );
};

export default Footer;