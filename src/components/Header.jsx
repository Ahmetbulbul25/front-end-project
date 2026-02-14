import React, { useContext } from 'react';
import { SiteContext } from '../contexts/SiteContext';

const Header = () => {
  const { content, lang, toggleLang, darkMode, toggleDarkMode } = useContext(SiteContext);

  return (
    <header className="w-full bg-white dark:bg-[#1F2937] pt-6 pb-12">
      <div className="max-w-[1140px] mx-auto px-4">
        
        {/* Üst Kısım: Dil ve Tema Seçici (Figma'daki top: 23px alanı) */}
        <div className="flex justify-end items-center gap-4 mb-8 text-[15px] font-bold tracking-widest uppercase">
          {/* Gece Modu Switch */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={toggleDarkMode}>
            <div className={`relative w-[55px] h-[24px] rounded-full transition-colors ${darkMode ? 'bg-[#3A3A3A]' : 'bg-[#4731D3]'}`}>
              <div className={`absolute top-1 w-[15px] h-[16px] rounded-full transition-all ${darkMode ? 'left-1 bg-[#FFE86E]' : 'right-1 bg-[#FFE86E]'}`}>
                {/* Gece modunda küçük nokta detayları eklenebilir */}
              </div>
            </div>
            <span className="text-[#777777] dark:text-[#D9D9D9]">
              {darkMode ? "LIGHT MODE" : "DARK MODE"}
            </span>
          </div>

          <span className="text-[#777777]">|</span>

          {/* Dil Seçimi */}
          <button 
            onClick={toggleLang} 
            className="text-[#4731D3] dark:text-[#BAB2E7] hover:underline"
          >
            {lang === 'tr' ? "ENGLISH'S SWITCH" : "TÜRKÇE'YE GEÇ"}
          </button>
        </div>

        {/* Alt Kısım: Logo ve Navigasyon (Figma'daki top: 87px alanı) */}
        <div className="flex justify-between items-center">
          
          {/* LOGO: A Harfi ve Elips */}
          <div className="relative w-[63.68px] h-[62px]">
            {/* Arka plandaki elips */}
            <div className="absolute inset-0 bg-[#EEEBFF] dark:bg-[#4731D3] rounded-full rotate-[-12deg]"></div>
            {/* "A" Harfi: Figma'daki matrix dönüşümü ve renk (#7B61FF) */}
            <span className="absolute left-[18px] top-[14px] text-[24px] font-semibold text-[#7B61FF] dark:text-[#BAB2E7] transform rotate-[29deg] skew-x-[-15deg]">
              A
            </span>
          </div>

          {/* NAVİGASYON */}
          <nav className="flex items-center gap-12 text-[18px] font-medium">
            <a href="#skills" className="text-[#6B7280] dark:text-[#AEBCCF] hover:text-[#4338CA]">
              {content?.skills?.title || "Skills"}
            </a>
            <a href="#projects" className="text-[#6B7280] dark:text-[#AEBCCF] hover:text-[#4338CA]">
              {content?.projects?.title || "Projects"}
            </a>
            <a 
              href="mailto:almilasucode@gmail.com" 
              className="px-8 py-3 bg-white dark:bg-transparent border border-[#3730A3] dark:border-[#BAB2E7] text-[#3730A3] dark:text-[#BAB2E7] rounded-md hover:bg-[#3730A3] hover:text-white transition-all"
            >
              {content?.hireMe || "Hire Me"}
            </a>
          </nav>

        </div>
      </div>
    </header>
  );
};

export default Header;