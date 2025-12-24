import React, { useState } from 'react';
import { ArrowRight, Facebook, Twitter, Instagram, Youtube, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Cta from './components/Cta';
import feature1 from './assets/feature1.png'; 
import feature2 from './assets/feature2.png'; 
import feature3 from './assets/feature3.png'; 
import cleanIcon from './assets/clean-icon.png';
import codeIcon from './assets/code-icon.png';
import meetingIcon from './assets/meeting-icon.png';

export default function App() {
  const [testimIndex, setTestimIndex] = useState(0);

  const testimonials = [
    { id: 1, text: "Have been using Setapp for almost two years, and I have to say it's the best and the most cost-effective way of having apps on Mac.", name: "Arash Pourhabibi", handle: "@ArashPourhabibi", bg: "bg-[#717296]", icon: <Twitter size={20} fill="#1DA1F2" className="text-[#1DA1F2]" strokeWidth={0} /> },
    { id: 2, text: "My favorites ❤️ from @Setapp Ulysses, CleanMyMac X, Paste, MindNode, Swift Publisher.", name: "Mauricio Sanchez", handle: "@m741s", bg: "bg-[#EBBFA7]", icon: <Instagram size={20} className="text-[#E1306C]" strokeWidth={2.5} /> },
    { id: 3, text: "For those of you that wonder where I discover/get all the awesome apps for my Mac that I use, a lot of them are from Setapp!", name: "Meredith Sweet", handle: "@meredith.sweet", bg: "bg-[#855E71]", icon: <Facebook size={20} fill="#3B5998" className="text-[#3B5998]" strokeWidth={0} /> },
    { id: 4, text: "Setapp has completely revolutionized my workflow. The sheer number of quality apps available is mind-blowing.", name: "John Doe", handle: "@johndoe_dev", bg: "bg-[#4A7B9D]", icon: <Twitter size={20} fill="#1DA1F2" className="text-[#1DA1F2]" strokeWidth={0} /> },
    { id: 5, text: "I can't imagine using my Mac without Setapp now. It pays for itself ten times over every month.", name: "Sarah Smith", handle: "@sarah_creative", bg: "bg-[#2EA868]", icon: <Youtube size={20} fill="#FF0000" className="text-[#FF0000]" strokeWidth={0} /> },
    { id: 6, text: "The best subscription service for Mac users, hands down. Highly recommended for productivity.", name: "Alex Johnson", handle: "@alexj", bg: "bg-[#DFA586]", icon: <Instagram size={20} className="text-[#E1306C]" strokeWidth={2.5} /> }
  ];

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

      <Hero />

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

      <Journey />

      <section className="bg-white w-full py-12 pb-24 text-[#26262B]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                 <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#26262B]">
                   Setapp in your words.
                 </h2>
              </div>
            </div>
            
            <div className="flex flex-col items-start md:items-end gap-6 w-full md:w-auto">
               <div className="flex items-center gap-6">
                    <p className="text-gray-500 text-sm md:text-base hidden md:block text-right">
                      What you say about how Setapp<br/>powers you up.
                    </p>
                    
                    <div className="flex gap-2">
                        <div className="w-9 h-9 rounded-full bg-[#3B5998] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                            <Facebook size={16} className="text-white" fill="white" strokeWidth={0} />
                        </div>
                        <div className="w-9 h-9 rounded-full bg-[#55ACEE] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                            <Twitter size={16} className="text-white" fill="white" strokeWidth={0} />
                        </div>
                        <div className="w-9 h-9 rounded-full bg-[#E4405F] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                            <Instagram size={16} className="text-white" />
                        </div>
                         <div className="w-9 h-9 rounded-full bg-[#CD201F] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
                            <Youtube size={16} className="text-white" fill="white" strokeWidth={0} />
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

      <Cta />

      <div className="relative z-50"><Footer /></div>
    </div>
  );
}