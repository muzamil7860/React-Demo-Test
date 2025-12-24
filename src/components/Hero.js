import React from 'react';
import { Apple } from 'lucide-react';
import centralLogo from '../assets/logo2.png';
import img1 from '../assets/img1.png'; 
import img2 from '../assets/img2.png'; 
import img3 from '../assets/img3.png'; 
import img4 from '../assets/img4.png'; 
import img5 from '../assets/img5.png'; 
import img6 from '../assets/img6.png'; 
import img7 from '../assets/img7.png'; 
import img8 from '../assets/img8.png';
import img9 from '../assets/img9.png';
import img10 from '../assets/img10.png'; 

const Hero = () => {
  const heroImages = [
    { id: 1, src: img1, style: { top: '12%', left: '12%', transform: 'rotate(-15deg)', width: '135px' } },
    { id: 2, src: img2, style: { top: '25%', left: '18%', transform: 'rotate(5deg)', width: '125px' } },
    { id: 99, src: img10, style: { top: '27%', left: '12%', transform: 'rotate(5deg)', width: '50px' } },
    { id: 3, src: img3, style: { top: '44%' ,bottom: '22%', left: '12%', transform: 'rotate(5deg)', width: '145px' } },
    { id: 4, src: img4, style: { top: '51%' , bottom: '2%', left: '12%', transform: 'rotate(2deg)', width: '135px' } },
    { id: 5, src: img5, style: { top: '16%', right: '11%', transform: 'rotate(12deg)', width: '135px' } },
    { id: 6, src: img6, style: { top: '22%', right: '16%', transform: 'rotate(-8deg)', width: '130px' } },
    { id: 7, src: img7, style: { top: '35%',bottom: '24%', right: '8%', transform: 'rotate(8deg)', width: '140px' } },
    { id: 11, src: img9, style: { top: '51%',bottom: '4%', right: '10%', transform: 'rotate(10deg)', width: '150px' } },
    { id: 8, src: img8, style: { top: '60%',bottom: '4%', right: '13%', transform: 'rotate(10deg)', width: '150px' } },
  ];

  return (
    <section className="relative flex flex-col items-center justify-center pt-12 md:pt-24 pb-0 text-center w-full max-w-7xl mx-auto z-40 px-4">
        {/* UPDATED CONTAINER PADDING AND IMAGE SIZE */}
        <div className="mb-6 md:mb-10 p-3 md:p-5 bg-black rounded-[2rem] md:rounded-[2.5rem] border border-white/10 shadow-2xl inline-block relative z-50">
             {/* Reduced size slightly to prevent stretching low-res images */}
             <img src={centralLogo} alt="Setapp Logo" className="w-10 h-10 md:w-16 md:h-16 object-contain" />
        </div>
        
        <div className="relative z-50 mx-auto w-full max-w-[90%] md:max-w-[800px]">
          <h1 className="mb-6 md:mb-8 text-white text-[40px] leading-[1.1] md:text-[50px] lg:text-[64px] lg:leading-[67.84px]" 
              style={{ fontFamily: 'Avenir Next', fontWeight: '700', letterSpacing: '1px', textAlign: 'center' }}>
            Dozens of apps.<br />One subscription.<br />
            <span className="relative inline-block">$9.99</span>
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-4 md:mt-8 relative z-50 w-full sm:w-auto">
          <button className="bg-white text-black rounded-lg hover:bg-gray-100 transition-colors active:scale-95 h-[52px] px-8 text-base font-semibold border-none cursor-pointer w-full sm:w-auto">
            Try free for 7 days
          </button>
          
          <div className="flex gap-3">
            <div className="bg-white rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors w-[52px] h-[52px]">
                <Apple size={22} color="black" fill="black" />
            </div>
            <div className="bg-white rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors w-[52px] h-[52px]">
                <svg width="22" height="22" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            </div>
          </div>
        </div>

        <p className="text-center mt-6 relative z-50 px-4" style={{ color: '#E5E7EB', fontSize: '18px', lineHeight: '1.5', fontWeight: '400' }}>
          Power up your workflow with Setapp, a<br className="hidden sm:block"/> smart way to get apps.
        </p>

        <div className="w-full max-w-5xl mx-auto px-6 relative z-50 mt-20">
            <div className="h-[1px] bg-white/10 w-full"></div>
        </div>

        <div className="absolute inset-0 pointer-events-none hidden xl:block overflow-hidden w-full h-full">
            {heroImages.map((img) => (
            <img 
                key={img.id} 
                src={img.src} 
                alt="App Sticker" 
                className="absolute shadow-2xl rounded-xl transition-transform duration-500 hover:scale-110 hover:z-40" 
                style={{ ...img.style, height: 'auto' }} 
            />
            ))}
        </div>
      </section>
  );
};

export default Hero;