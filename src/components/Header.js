import React, { useState } from "react";
import { ChevronDown } from "lucide-react"; // Arrow icon import

// --- 1. IMAGE IMPORT ---
import headerLogo from "../assets/logo2.png";

const Header = () => {
  // State for Dropdown visibility
  const [isLangOpen, setIsLangOpen] = useState(false);
  // State for Selected Language
  const [selectedLang, setSelectedLang] = useState({ code: 'us', name: 'English' });

  // Language List Data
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
    <nav className="flex items-center justify-between px-6 py-4 bg-[#2B2D32] border-b border-white/5 sticky top-0 z-50 text-[15px] font-sans">
      <div className="flex items-center cursor-pointer hover:opacity-80 transition">
        <img
          src={headerLogo}
          alt="Brand Logo"
          className="w-8 h-8 object-contain"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-6 text-[#E5E5E5] font-medium tracking-wide text-sm">
          {[
            "How it works",
            "All apps",
            "Pricing",
            "For Teams",
            "Blog",
            "Podcast",
          ].map((item) => (
            <a
              key={item}
              href="#"
              className="hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="hidden lg:block h-5 w-[1px] bg-gray-600 mx-2"></div>

        <div className="flex items-center gap-6 font-medium text-sm text-[#E5E5E5]">
          
          {/* --- LANGUAGE DROPDOWN START --- */}
          <div className="relative">
            <button 
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1 cursor-pointer hover:opacity-80 focus:outline-none"
            >
              <img
                src={`https://flagcdn.com/w20/${selectedLang.code}.png`}
                alt={selectedLang.name}
                className="w-5 rounded-[2px]"
              />
              <ChevronDown size={14} className={`text-gray-400 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {isLangOpen && (
              <div className="absolute right-0 top-full mt-3 w-40 bg-[#3B3D42] border border-gray-600 rounded-lg shadow-xl py-2 z-50">
                {languages.map((lang) => (
                  <div 
                    key={lang.code}
                    onClick={() => handleLangSelect(lang)}
                    className="flex items-center gap-3 px-4 py-2 hover:bg-[#4A4A4D] cursor-pointer transition-colors"
                  >
                    <img
                      src={`https://flagcdn.com/w20/${lang.code}.png`}
                      alt={lang.name}
                      className="w-5 rounded-[2px]"
                    />
                    <span className="text-sm text-gray-200">{lang.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* --- LANGUAGE DROPDOWN END --- */}

          <a href="#" className="hover:text-white transition-colors">
            Sign In
          </a>

          <button className="border border-gray-400 text-white px-5 py-2 rounded-lg hover:border-white hover:bg-white/5 transition-all">
            Try free
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;