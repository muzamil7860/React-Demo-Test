import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import journey1 from '../assets/journey.png';

const Journey = () => {
  const [currentJourneySlide, setCurrentJourneySlide] = useState(0);

  const journeySlides = [
    { id: 1, src: journey1 },
    { id: 2, src: journey1 }, 
    { id: 3, src: journey1 },
    { id: 4, src: journey1 },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentJourneySlide((prev) => (prev === journeySlides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [journeySlides.length]);

  const nextJourneySlide = () => {
    setCurrentJourneySlide((prev) => (prev === journeySlides.length - 1 ? 0 : prev + 1));
  };
  const prevJourneySlide = () => {
    setCurrentJourneySlide((prev) => (prev === 0 ? journeySlides.length - 1 : prev - 1));
  };

  return (
    <section className="relative w-full z-40" style={{ background: 'linear-gradient(to bottom, #2B2D32 60%, white 40%)' }}>
        <div className="max-w-5xl mx-auto px-6 py-10 pb-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6 border-b border-white/10 pb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Your Setapp journey.</h2>
              <p className="text-[#9A9A9E] text-sm md:text-[16px] max-w-xs leading-relaxed text-left">
                 Type in your task into Setapp search and get instant app recommendations.
              </p>
          </div>
          
          <div className="relative w-full group">
              {/* Slider Images */}
              <div className="relative w-full overflow-hidden rounded-[24px]">
                {journeySlides.map((slide, index) => (
                  <div 
                    key={slide.id} 
                    className={`w-full transition-opacity duration-700 ease-in-out ${index === currentJourneySlide ? 'opacity-100 block relative z-10' : 'opacity-0 absolute top-0 left-0 z-0'}`}
                  >
                    <img src={slide.src} alt="Slide" className="w-full h-auto rounded-[24px] shadow-2xl" />
                  </div>
                ))}
                
                {/* --- UPDATED: Navigation Arrows (Top Right, No BG, Always Visible) --- */}
                <div className="absolute top-8 right-8 z-30 flex gap-6">
                    <button 
                        onClick={prevJourneySlide}
                        className="text-white/70 hover:text-white transition-colors cursor-pointer"
                        aria-label="Previous Slide"
                    >
                        <ChevronLeft size={28} />
                    </button>
                    <button 
                        onClick={nextJourneySlide}
                        className="text-white/70 hover:text-white transition-colors cursor-pointer"
                        aria-label="Next Slide"
                    >
                        <ChevronRight size={28} />
                    </button>
                </div>
              </div>

              {/* Pagination Dots */}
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
  );
};

export default Journey;