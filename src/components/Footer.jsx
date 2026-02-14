import React, { useContext } from 'react'; // 1. React ve useContext import edilmiş olmalı
import { SiteContext } from '../contexts/SiteContext'; // 2. Context dosyanız doğru yolda olmalı

const Footer = () => {
  // 3. BURADA: content'i SiteContext'ten çekiyoruz
  const { content } = useContext(SiteContext); 

  return (
    <footer className="w-full bg-[#F9F9F9] dark:bg-[#252128] py-[80px]">
      <div className="max-w-[1140px] mx-auto px-4">
        
        
        <h2 className="max-w-[540px] text-[42px] font-semibold text-[#1F2937] dark:text-[#AEBCCF]">
          {content?.footer?.title || "Let’s work together on your next product."}
        </h2>

        <div className="flex justify-between items-center mt-12">
          <a href={`mailto:${content?.footer?.email}`} className="text-[#AF0C48] dark:text-[#BAB2E7] underline text-[20px] font-medium">
            👉 {content?.footer?.email || "almilasucode@gmail.com"}
          </a>
          
          <nav className="flex gap-5 text-[18px] font-medium">
            <a href="#" className="text-[#0A0A14] dark:text-[#E1E1E1]">Personal Blog</a>
            <a href="#" className="text-[#00AB6B]">Github</a>
            <a href="#" className="text-[#0077B5]">Linkedin</a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;