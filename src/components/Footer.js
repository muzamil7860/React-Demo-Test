import React, { useState } from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa"; 
import { HiChevronRight } from "react-icons/hi"; 
import footerLogo from '../assets/logo2.png'; 

const Footer = () => {
  const col1 = ['Home', 'How It Works', 'All Apps', 'Pricing', 'Setapp for Teams', 'Blog', 'Podcast', 'Download'];
  const col2 = ['About', 'Support', 'Education Discount', 'Family Plan', 'For Developers', 'Gift Cards', 'Redeem Card or Code', 'Setapp Reviews', 'Affiliate Program', 'Mac Developer Survey 2023'];
  const col3 = ['Getting started with Setapp', 'Remote access to other Mac', 'Fix macOS Ventura problems', 'Best productivity apps', 'Best YouTube downloaders', 'Uninstall apps'];

  // --- STATE FOR DROPDOWN ---
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState({ code: 'us', name: 'English' });

  const languages = [
    { code: 'us', name: 'English' },
    { code: 'de', name: 'Deutsch' },
    { code: 'fr', name: 'Français' },
    { code: 'es', name: 'Español' },
    { code: 'pt', name: 'Português' }
  ];

  const handleLangSelect = (lang) => {
    setSelectedLang(lang);
    setIsLangOpen(false);
  };

  return (
    <footer className="bg-[#26262B] pt-20 pb-10 px-6 text-[#858588] text-[14px] font-sans border-t border-white/5">
      
      {/* --- Main Content Grid --- */}
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mb-20">
        
        {/* Column 1: Brand & Newsletter */}
        <div className="md:col-span-3 pr-4">
          <div className="flex items-center gap-2 text-white text-lg font-bold mb-8 tracking-wide">
             <img src={footerLogo} alt="Setapp" className="w-6 h-6 object-contain" /> 
             <span>SETAPP</span>
          </div>

          <p className="mb-6 text-[#9A9A9E] text-sm font-medium">Updates from our team, written with love ❤️</p>
          
          {/* Search Bar */}
          <div className="flex items-center bg-[#36373B] rounded-lg overflow-hidden mb-8 h-[48px] max-w-[280px]">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-transparent px-4 text-[#9A9A9E] text-[15px] outline-none w-full placeholder-[#6A6A6D]"
            />
            <button className="h-full w-[52px] bg-white hover:bg-gray-200 text-black transition-colors flex items-center justify-center cursor-pointer">
                <HiChevronRight size={20} strokeWidth={1} />
            </button>
          </div>

          {/* DMCA Badge */}
          <div className="inline-flex items-center rounded overflow-hidden">
             <span className="bg-[#565659] text-white px-2 py-1 text-[10px] font-bold">DMCA</span>
             <span className="bg-[#26262B] border border-[#565659] text-white px-2 py-1 text-[10px] font-bold border-l-0">PROTECTED</span>
          </div>
        </div>

        {/* Column 2 */}
        <div className="md:col-span-3 md:pl-8">
          <ul className="space-y-3">
            {col1.map(link => (
              <li key={link}><a href="#" className="hover:text-white transition-colors block leading-tight">{link}</a></li>
            ))}
          </ul>
        </div>
     
        {/* Column 3 */}
        <div className="md:col-span-3">
          <ul className="space-y-3">
            {col2.map(link => (
              <li key={link}><a href="#" className="hover:text-white transition-colors block leading-tight">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Column 4 */}
        <div className="md:col-span-3">
           <ul className="space-y-3">
            {col3.map(link => (
              <li key={link}><a href="#" className="hover:text-white transition-colors block leading-tight">{link}</a></li>
            ))}
          </ul>
        </div>

      </div>

      {/* --- Bottom Bar --- */}
      <div className="max-w-[1200px] mx-auto border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-xs text-[#6A6A6D]">
        
        <div className="flex flex-col lg:flex-row gap-6 mb-6 md:mb-0 items-center text-center md:text-left">
          <span>© 2023 Setapp Limited, 9 Tallow Street, Youghal, Co. Cork, P36YE14, Ireland. Reg. 584165. VAT ID: IE3425001BH</span>
          <div className="flex gap-6">
             <a href="#" className="hover:text-white transition">Terms of Use</a>
             <a href="#" className="hover:text-white transition">Privacy Policy</a>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-6">
           
            <div className="flex gap-3">
                {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map((Icon, idx) => (
                    <div key={idx} className="w-10 h-10 rounded-full bg-[#3F4146] flex items-center justify-center cursor-pointer hover:bg-[#555] transition text-gray-300 hover:text-white">
                        <Icon size={16} />
                    </div>
                ))}
            </div>
            
            {/* --- LANGUAGE DROPDOWN (UPDATED) --- */}
            <div className="relative">
              <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 cursor-pointer hover:text-white ml-2 text-[#9A9A9E] focus:outline-none"
              >
                  <img 
                    src={`https://flagcdn.com/w20/${selectedLang.code}.png`} 
                    alt={selectedLang.name} 
                    className="w-5 rounded-sm" 
                  />
                  <span className="text-sm">{selectedLang.name}</span>
                  {/* Rotating Chevron */}
                  <svg className={`w-3 h-3 ml-1 transition-transform duration-200 ${isLangOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
              </button>

              {/* Dropdown Menu (Opens Upwards because it's footer) */}
              {isLangOpen && (
                <div className="absolute bottom-full mb-3 right-0 w-36 bg-[#3F4146] border border-gray-600 rounded-lg shadow-xl py-2 z-50">
                  {languages.map((lang) => (
                    <div 
                      key={lang.code}
                      onClick={() => handleLangSelect(lang)}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-[#555] cursor-pointer transition-colors"
                    >
                      <img
                        src={`https://flagcdn.com/w20/${lang.code}.png`}
                        alt={lang.name}
                        className="w-5 rounded-sm"
                      />
                      <span className="text-sm text-gray-200">{lang.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
        </div>

      </div>
    </footer>
  );
};

export default Footer;