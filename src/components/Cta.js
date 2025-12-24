import React from 'react';
import centralLogo from '../assets/logo2.png';

const Cta = () => {
  return (
    <section className="relative w-full z-40" style={{ background: 'linear-gradient(to bottom, white 50%, #2B2D32 50%)' }}>
         <div className="max-w-5xl mx-auto px-6 py-8">
            <div className="bg-[#F5F5F7] rounded-[24px] md:rounded-[32px] p-8 md:p-20 text-left shadow-sm">
                <div className="mb-8">
                   <img src={centralLogo} alt="Setapp Logo" className="w-16 h-16 md:w-20 md:h-20 object-contain" />
                </div>
                <h2 className="text-[#26262B] mb-10"
                    style={{ 
                        fontFamily: 'Avenir Next, sans-serif',
                        fontWeight: 600,
                        fontSize: '46px',
                        lineHeight: '59.8px',
                        letterSpacing: '1.3px'
                    }}
                >
                   Superpowers starting $9.99/month.<br />
                   Free for 7 days.
                </h2>
                <div className="flex flex-col sm:flex-row items-start gap-4">
                   <button 
                      className="bg-[#26262B] text-white px-8 py-4 rounded-xl hover:bg-black transition-colors w-full sm:w-auto min-w-[180px] active:scale-95"
                      style={{
                        fontFamily: 'Avenir Next, sans-serif',
                        fontWeight: 400,
                        fontSize: '16px',
                        lineHeight: '24px',
                        letterSpacing: '1px',
                        textAlign: 'center'
                      }}
                   >
                      Get started now
                   </button>
                   <button 
                      className="bg-transparent border border-[#26262B] text-[#26262B] px-8 py-4 rounded-xl hover:bg-gray-50 transition-colors w-full sm:w-auto min-w-[180px] active:scale-95"
                      style={{
                        fontFamily: 'Avenir Next, sans-serif',
                        fontWeight: 400,
                        fontSize: '16px',
                        lineHeight: '24px',
                        letterSpacing: '1px',
                        textAlign: 'center'
                      }}
                   >
                      More about Setapp
                   </button>
                </div>
            </div>
         </div>
      </section>
  );
};

export default Cta;