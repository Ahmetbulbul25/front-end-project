import React, { useContext } from 'react';
import { SiteContext } from '../contexts/SiteContext';

const Projects = () => {
  const { content } = useContext(SiteContext);

  return (
    <section id="projects" className="py-20 border-t border-[#BAB2E7] dark:border-[#252128]">
      <div className="max-w-[1140px] mx-auto px-4">
        
        
        <h2 className="text-[48px] font-semibold text-[#1F2937] dark:text-[#AEBCCF] mb-10">
          {content?.projects?.title || "Projects"}
        </h2>

        
        <div className="flex flex-wrap lg:flex-nowrap gap-[120px] justify-center lg:justify-start">
          {content?.projects?.list?.map((project, index) => (
            <div key={index} className="w-[300px] flex flex-col gap-[18px]">
              
              
              <div className="w-[300px] h-[180px] overflow-hidden rounded-lg shadow-md">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover"
                />
              </div>

              
              <h3 className="text-[30px] font-medium text-[#4338CA] dark:text-[#B7A9FF] leading-[28px]">
                {project.title}
              </h3>

              
              <p className="text-[14px] leading-[125%] text-[#6B7280] dark:text-[#AEBCCF]">
                {project.description}
              </p>

              
              <div className="flex flex-wrap gap-[6px]">
                {project.techs?.map((tech, i) => (
                  <span 
                    key={i} 
                    className="px-[18px] py-[6px] border border-[#3730A3] dark:border-[#B7A9FF] rounded-[4px] text-[14px] font-medium text-[#3730A3] dark:text-[#B7A9FF] bg-white dark:bg-transparent"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              
              <div className="flex justify-between mt-auto">
                <a 
                  href={project.github} 
                  className="text-[16px] font-medium text-[#3730A3] dark:text-[#B7A9FF] underline"
                >
                  Github
                </a>
                <a 
                  href={project.site} 
                  className="text-[16px] font-medium text-[#3730A3] dark:text-[#B7A9FF] underline"
                >
                  View Site
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;