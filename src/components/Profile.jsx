import React, { useContext } from 'react';
import { SiteContext } from '../contexts/SiteContext';

const Profile = () => {
  const { content } = useContext(SiteContext);

  return (
    <section className="w-full py-20 border-t border-[#BAB2E7] dark:border-[#252128] bg-white dark:bg-[#1F2937]">
      <div className="max-w-[1140px] mx-auto px-4">
        
        {/* Ana Başlık: Profile (48px) */}
        <h2 className="text-[48px] font-semibold text-[#1F2937] dark:text-[#AEBCCF] mb-10">
          {content?.profile?.title || "Profile"}
        </h2>

        <div className="flex flex-col md:flex-row gap-16">
          
          {/* Sol Kolon: Profile Box */}
          <div className="flex-1">
            <h3 className="text-[30px] font-medium text-[#4338CA] dark:text-[#B7A9FF] mb-8">
              {content?.profile?.basicInfoTitle || "Profile"}
            </h3>
            
            <div className="flex gap-10">
              {/* Etiketler (Sol) */}
              <div className="text-[18px] font-semibold text-[#000000] dark:text-white leading-[200%] space-y-1">
                <p>{content?.profile?.labels?.birthDate || "Doğum tarihi"}</p>
                <p>{content?.profile?.labels?.city || "İkamet Şehri"}</p>
                <p>{content?.profile?.labels?.education || "Eğitim Durumu"}</p>
                <p>{content?.profile?.labels?.role || "Tercih Ettiği Rol"}</p>
              </div>
              
              {/* Değerler (Sağ) */}
              <div className="text-[18px] font-normal text-[#000000] dark:text-white leading-[200%] space-y-1">
                <p>{content?.profile?.values?.birthDate || "24.03.1996"}</p>
                <p>{content?.profile?.values?.city || "Ankara"}</p>
                <p className="max-w-[230px]">
                  {content?.profile?.values?.education || "Hacettepe Ünv. Biyoloji Lisans, 2016"}
                </p>
                <p>{content?.profile?.values?.role || "Frontend, UI"}</p>
              </div>
            </div>
          </div>

          {/* Sağ Kolon: About Me Box */}
          <div className="flex-1">
            <h3 className="text-[30px] font-medium text-[#4338CA] dark:text-[#B7A9FF] mb-8">
              {content?.profile?.aboutMeTitle || "About Me"}
            </h3>
            <p className="text-[18px] font-normal text-[#6B7280] dark:text-[#AEBCCF] leading-[150%]">
              {content?.profile?.aboutMeText || "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam aut, odit laborum aliquam voluptatum nisi mollitia."}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Profile;