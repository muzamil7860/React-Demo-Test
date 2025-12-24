import React from "react";

// --- 1. IMAGE IMPORT ---
import headerLogo from "../assets/logo2.png";

const Header = () => {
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
          <div className="cursor-pointer hover:opacity-80 flex items-center">
            <img
              src="https://flagcdn.com/w20/us.png"
              alt="US"
              className="w-5 rounded-[2px]"
            />
          </div>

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
