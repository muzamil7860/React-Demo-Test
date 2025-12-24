import React, { useState, useEffect } from 'react'; 
import { Apple, ArrowRight, Twitter, Instagram, Facebook, Youtube, ChevronLeft, ChevronRight, Linkedin } from 'lucide-react'; 

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Assets
import img1 from './assets/img1.png'; 
import img2 from './assets/img2.png'; 
import img3 from './assets/img3.png'; 
import img4 from './assets/img4.png'; 
import img5 from './assets/img5.png'; 
import img6 from './assets/img6.png'; 
import img7 from './assets/img7.png'; 
import img8 from './assets/img8.png';
import img9 from './assets/img9.png';
import img10 from './assets/img10.png'; 
import centralLogo from './assets/logo2.png'; 

// UI Images
import feature1 from './assets/feature1.png'; 
import feature2 from './assets/feature2.png'; 
import feature3 from './assets/feature3.png'; 
import journey1 from './assets/journey.png'; 

// ICONS IMPORT
import cleanIcon from './assets/clean-icon.png';   
import codeIcon from './assets/code-icon.png';     
import meetingIcon from './assets/meeting-icon.png'; 

export default function App() {

  // --- State Management ---
  const [currentJourneySlide, setCurrentJourneySlide] = useState(0);
  const [testimIndex, setTestimIndex] = useState(0);

  // --- Data: Journey Slider ---
  const journeySlides = [
    { id: 1, src: journey1 },
    { id: 2, src: journey1 }, 
    { id: 3, src: journey1 },
    { id: 4, src: journey1 },
  ];

  // --- Data: Testimonials ---
  const testimonials = [
    { id: 1, text: "Have been using Setapp for almost two years, and I have to say it's the best and the most cost-effective way of having apps on Mac.", name: "Arash Pourhabibi", handle: "@ArashPourhabibi", bg: "bg-[#6B6B98]", icon: <Twitter size={16} className="text-blue-400" /> },
    { id: 2, text: "My favorites ❤️ from @Setapp Ulysses, CleanMyMac X, Paste, MindNode, Swift Publisher.", name: "Mauricio Sanchez", handle: "@m741s", bg: "bg-[#EBBFA7]", icon: <Instagram size={16} className="text-pink-600" /> },
    { id: 3, text: "For those of you that wonder where I discover/get all the awesome apps for my Mac that I use, a lot of them are from Setapp!", name: "Meredith Sweet", handle: "@meredith.sweet", bg: "bg-[#855e71]", icon: <Facebook size={16} className="text-blue-600" /> },
    { id: 4, text: "Setapp has completely revolutionized my workflow. The sheer number of quality apps available is mind-blowing.", name: "John Doe", handle: "@johndoe_dev", bg: "bg-[#4A7B9D]", icon: <Linkedin size={16} className="text-blue-700" /> },
    { id: 5, text: "I can't imagine using my Mac without Setapp now. It pays for itself ten times over every month.", name: "Sarah Smith", handle: "@sarah_creative", bg: "bg-[#2EA868]", icon: <Twitter size={16} className="text-blue-400" /> },
    { id: 6, text: "The best subscription service for Mac users, hands down. Highly recommended for productivity.", name: "Alex Johnson", handle: "@alexj", bg: "bg-[#DFA586]", icon: <Youtube size={16} className="text-red-600" /> }
  ];

  // --- Data: Hero Floating Images ---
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

  // --- Effects ---
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentJourneySlide((prev) => (prev === journeySlides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [journeySlides.length]);

  // --- Handlers ---
  const nextTestimonial = () => {
    setTestimIndex((prev) => (prev >= testimonials.length - 3 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setTestimIndex((prev) => (prev === 0 ? testimonials.length - 3 : prev - 1));
  };

  return (
    <div 
      className="min-h-screen text-white overflow-x-hidden relative selection:bg-orange-500 selection:text-white flex flex-col" 
      style={{ backgroundColor: '#2B2D32', fontFamily: '"Avenir Next", "Segoe UI", sans-serif' }}
    >
      
      <div className="relative z-50"><Header /></div>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center pt-12 md:pt-24 pb-0 text-center w-full max-w-7xl mx-auto z-40 px-4">
        <div className="mb-6 md:mb-10 p-4 md:p-6 bg-black rounded-[2rem] md:rounded-[2.5rem] border border-white/10 shadow-2xl inline-block relative z-50">
             <img src={centralLogo} alt="Setapp Logo" className="w-12 h-12 md:w-20 md:h-20 object-contain" />
        </div>
        
        <div className="relative z-50 mx-auto w-full max-w-[90%] md:max-w-[800px]">
          <h1 className="mb-6 md:mb-8 text-white text-[40px] leading-[1.1] md:text-[50px] lg:text-[64px] lg:leading-[67.84px]" 
              style={{ 
                fontFamily: 'Avenir Next', 
                fontWeight: '700', 
                letterSpacing: '1px', 
                textAlign: 'center' 
              }}>
            Dozens of apps.<br />One subscription.<br />
            <span className="relative inline-block">
              $9.99
            </span>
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

        {/* Divider Line */}
        <div className="w-full max-w-5xl mx-auto px-6 relative z-50 mt-20">
            <div className="h-[1px] bg-white/10 w-full"></div>
        </div>

        {/* Floating Images */}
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

     <section className="relative z-40 w-full max-w-5xl mx-auto px-6 py-12 md:pt-16 md:pb-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">What you get on Setapp.</h2>
            <p className="text-[#9A9A9E] text-base md:text-lg max-w-md leading-relaxed text-left">
               With a single monthly subscription at $9.99, you get 240+ apps for your Mac.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
           
            <div className="col-span-1 md:col-span-2 bg-[#DE92A3] rounded-[32px] p-8 md:p-10 flex flex-col relative overflow-hidden transition-transform hover:scale-[1.005]">
                <div className="flex flex-row items-center justify-start gap-5 mb-8 relative z-10">
                    <div className="shrink-0 bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                         <img src={cleanIcon} alt="Clean Icon" className="w-10 h-10 object-contain" />
                    </div>
                    <div className="text-left">
                        <h3 style={{ fontFamily: 'Avenir Next', fontWeight: '600', fontSize: '26px', lineHeight: '40.04px', color: '#2C2C2E' }}>
                            Keep your Mac clean
                        </h3>
                        <p style={{ fontFamily: 'Avenir Next', fontWeight: '400', fontSize: '18px', lineHeight: '32.04px', color: '#2C2C2E', opacity: 0.8 }}>
                            Remove junk, scan for malware, wipe email attachments
                        </p>
                    </div>
                </div>
                <div className="w-full flex justify-center mt-auto">
                    <img src={feature1} alt="UI" className="w-full max-w-4xl h-auto shadow-2xl rounded-t-xl" />
                </div>
            </div>

         
            <div className="bg-[#FAF4E8] rounded-[32px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden transition-transform hover:scale-[1.005]">
                
              
                <div className="w-full flex justify-center mb-6">
                    <img src={feature2} alt="Code UI" className="w-full h-auto shadow-2xl rounded-lg" />
                </div>

               
                <div className="flex flex-col items-start gap-4 relative z-10 mt-auto">
                  
                    <div className="shrink-0 bg-blue-100 w-14 h-14 rounded-2xl flex items-center justify-center">
                         <img src={codeIcon} alt="Code Icon" className="w-7 h-7 object-contain" />
                    </div>
                
                    <div className="text-left">
                        <h3 style={{ fontFamily: 'Avenir Next', fontWeight: '600', fontSize: '26px', lineHeight: '36px', color: '#2C2C2E' }}>
                            Write code
                        </h3>
                        <p style={{ fontFamily: 'Avenir Next', fontWeight: '400', fontSize: '18px', lineHeight: '28px', color: '#2C2C2E', opacity: 0.8 }}>
                            Create applications in more than 25 languages
                        </p>
                    </div>
                </div>
            </div>

             <div className="bg-[#324B72] rounded-[32px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden transition-transform hover:scale-[1.005]">
                
              
                <div className="flex flex-col items-start gap-4 mb-6 relative z-10">
                   
                    <div className="shrink-0 bg-white/10 w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-sm">
                         <img src={meetingIcon} alt="Meeting Icon" className="w-7 h-7 object-contain" />
                    </div>
                    
                    <div className="text-left">
                        <h3 style={{ fontFamily: 'Avenir Next', fontWeight: '600', fontSize: '26px', lineHeight: '36px', color: '#FFFFFF' }}>
                            Join meetings in a click
                        </h3>
                        <p style={{ fontFamily: 'Avenir Next', fontWeight: '400', fontSize: '18px', lineHeight: '28px', color: '#FFFFFF', opacity: 0.8 }}>
                            Quickly access links to your meetings from menu bar
                        </p>
                    </div>
                </div>

                {/* Image Area - BOTTOM */}
                <div className="w-full flex justify-center mt-auto">
                    <img src={feature3} alt="Meeting UI" className="w-full h-auto shadow-2xl rounded-t-xl" />
                </div>
            </div>

        </div>
        
        <div className="flex justify-center mt-12 mb-12">
        <a href="#" className="flex items-center gap-2 text-white font-medium hover:text-gray-300 transition-colors">
    <ArrowRight size={18} /> View all superpowers
</a>
        </div>
      </section>

      {/* Journey Section */}
      <section className="relative w-full z-40" style={{ background: 'linear-gradient(to bottom, #2B2D32 60%, white 40%)' }}>
        <div className="max-w-5xl mx-auto px-6 py-10 pb-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6 border-b border-white/10 pb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Your Setapp journey.</h2>
              <p className="text-[#9A9A9E] text-sm md:text-[16px] max-w-xs leading-relaxed text-left">
                 Type in your task into Setapp search and get instant app recommendations.
              </p>
          </div>
          <div className="relative w-full group">
              <div className="relative w-full overflow-hidden rounded-[24px]">
                {journeySlides.map((slide, index) => (
                  <div 
                    key={slide.id} 
                    className={`w-full transition-opacity duration-700 ease-in-out ${index === currentJourneySlide ? 'opacity-100 block relative z-10' : 'opacity-0 absolute top-0 left-0 z-0'}`}
                  >
                    <img src={slide.src} alt="Slide" className="w-full h-auto rounded-[24px] shadow-2xl" />
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-3 mt-8">
                  {journeySlides.map((_, index) => (
                    <div 
                      key={index} 
                      onClick={() => setCurrentJourneySlide(index)} 
                      className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all duration-300 ${index === currentJourneySlide ? 'bg-black scale-125' : 'bg-gray-300 hover:bg-gray-400'}`}
                    ></div>
                  ))}
              </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white w-full py-12 pb-24 text-[#26262B]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
               
                 <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#26262B]">Setapp in your words.</h2>
              </div>
            </div>
            
            <div className="flex flex-col items-start md:items-end gap-6 w-full md:w-auto">
               <div className="flex items-center gap-6">
                    <p className="text-gray-500 text-sm md:text-base hidden md:block text-right">What you say about how Setapp<br/>powers you up.</p>
                    
                    {/* Header Social Icons */}
                    <div className="flex gap-2">
                        <div className="w-9 h-9 rounded-full bg-[#3B5998] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                            <Facebook size={16} className="text-white" fill="white" />
                        </div>
                        <div className="w-9 h-9 rounded-full bg-[#55ACEE] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                            <Twitter size={16} className="text-white" fill="white" />
                        </div>
                        <div className="w-9 h-9 rounded-full bg-[#E4405F] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                            <Instagram size={16} className="text-white" />
                        </div>
                         <div className="w-9 h-9 rounded-full bg-[#CD201F] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                            <Youtube size={16} className="text-white" fill="white" />
                        </div>
                    </div>
               </div>

               <div className="flex gap-4 text-gray-400 self-end">
                  <ChevronLeft 
                    onClick={prevTestimonial} 
                    className="cursor-pointer hover:text-gray-700 transition transform active:scale-90" 
                    size={24} 
                  />
                  <ChevronRight 
                    onClick={nextTestimonial} 
                    className="cursor-pointer hover:text-gray-700 transition transform active:scale-90" 
                    size={24} 
                  />
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {testimonials.slice(testimIndex, testimIndex + 3).map((card) => (
              
               <div key={card.id} className="flex flex-col rounded-[5px] overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-[360px] cursor-pointer group">
               
                 <div className={`${card.bg} p-8 flex-grow flex flex-col justify-center`}>
                    <p className="text-white text-[17px] md:text-[19px] font-medium leading-relaxed font-['Avenir_Next']">
                        {card.text}
                    </p>
                 </div>
                 
                 {/* Bottom White/Gray Section */}
                 <div className="bg-[#F5F5F7] p-6 h-[90px] flex items-center justify-between border-t border-gray-100">
                    <div className="text-left">
                      <h4 className="text-[#26262B] font-bold text-sm mb-0.5">{card.name}</h4>
                      <span className="text-gray-400 text-xs">{card.handle}</span>
                    </div>
                    <div>
                        {card.icon}
                    </div>
                 </div>
               </div>
             ))}
          </div>

          <div className="flex justify-center gap-2 mt-12">
              {[0, 1, 2, 3].map((index) => (
                <div 
                  key={index} 
                  onClick={() => setTestimIndex(index)}
                  className={`w-2 h-2 rounded-full cursor-pointer transition-colors ${testimIndex === index ? 'bg-black scale-125' : 'bg-gray-300 hover:bg-gray-400'}`}
                ></div>
              ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="relative w-full z-40" style={{ background: 'linear-gradient(to bottom, white 50%, #2B2D32 50%)' }}>
         <div className="max-w-5xl mx-auto px-6 py-8">
            <div className="bg-[#F5F5F7] rounded-[24px] md:rounded-[32px] p-8 md:p-20 text-left shadow-sm">
                
                {/* Logo */}
                <div className="mb-8">
               
                   <img src={centralLogo} alt="Setapp Logo" className="w-16 h-16 md:w-20 md:h-20 object-contain" />
                </div>
                
                {/* Heading with Specific Font Styles */}
                <h2 className="text-[#26262B] mb-10"
                    style={{ 
                        fontFamily: 'Avenir Next, sans-serif',
                        fontWeight: 600,            // Demi Bold
                        fontSize: '46px',           // 46px
                        lineHeight: '59.8px',       // 59.8px
                        letterSpacing: '1.3px'      // 1.3px
                    }}
                >
                   Superpowers starting $9.99/month.<br />
                   Free for 7 days.
                </h2>
                
                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-start gap-4">
                   {/* Black Button */}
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

      <div className="relative z-50"><Footer /></div>
      
    </div>
  );
}