import React, { useContext } from 'react';
import { SiteContext } from '../contexts/SiteContext';

const Hero = () => {
  const { content } = useContext(SiteContext);

  return (
    <section className="w-full bg-white dark:bg-[#1F2937] pt-20 pb-24 overflow-hidden">
      <div className="max-w-[1140px] mx-auto px-4 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12">
        
        {/* SOL KISIM: Metinler ve Butonlar */}
        <div className="flex-1 max-w-[596px]">
          {/* İsim Alanı ve Yan Çizgi */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-[102px] h-0 border-t-[2px] border-[#3730A3] dark:border-[#BAB2E7]"></div>
            <span className="text-[20px] font-medium text-[#4338CA] dark:text-[#BAB2E7]">
              Almila Su
            </span>
          </div>

          {/* Devasa Başlık: 72px */}
          <h1 className="text-[72px] leading-[72px] font-bold text-[#1F2937] dark:text-[#AEBCCF] mb-8">
            {content?.hero?.title || "Creative thinker Minimalism lover"}
          </h1>

          {/* Açıklama Metni */}
          <p className="text-[18px] leading-[28px] text-[#6B7280] dark:text-[#AEBCCF] mb-10 max-w-[553px]">
            {content?.hero?.description || "Hi, I’m Almila. I’m a full-stack developer. If you are looking for a Developer who to craft solid and scalable frontend products with great user experiences. Let’s shake hands with me."}
          </p>

          {/* BUTONLAR */}
          <div className="flex flex-wrap items-center gap-3">
            <a 
              href="mailto:almilasucode@gmail.com" 
              className="px-[32px] py-[12px] bg-[#3730A3] text-white text-[18px] font-medium rounded-[6px]"
            >
              {content?.hireMe || "Hire me"}
            </a>

            <a 
              href="https://github.com" 
              className="flex items-center gap-2 px-[20px] py-[12px] bg-white dark:bg-transparent border border-[#3730A3] dark:border-[#BAB2E7] text-[#3730A3] dark:text-[#BAB2E7] text-[18px] font-medium rounded-[6px]"
            >
              Github
            </a>

            <a 
              href="https://linkedin.com" 
              className="flex items-center gap-2 px-[20px] py-[12px] bg-white dark:bg-transparent border border-[#3730A3] dark:border-[#BAB2E7] text-[#3730A3] dark:text-[#BAB2E7] text-[18px] font-medium rounded-[6px]"
            >
              Linkedin
            </a>
          </div>
        </div>

        {/* SAĞ KISIM: Hero Görseli */}
        <div className="relative">
          <div className="w-[476px] h-[375px] rounded-[18px] shadow-2xl overflow-hidden">
            <img 
              src="image.png" 
              alt="Hero" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;