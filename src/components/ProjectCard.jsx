import React from 'react';

const ProjectCard = ({ project, content }) => {
  return (
    <div className="flex flex-col gap-[18px] w-full max-w-[300px] group">
      
      <div 
        className="w-full h-[180px] rounded-lg bg-cover bg-center transition-transform group-hover:scale-105"
        style={{ backgroundImage: `url(${project.img})` }}
      />
      
     
      <h3 className="text-[30px] font-medium leading-[28px] text-[#4338CA] dark:text-[#CFCBFF]">
        {project.title}
      </h3>
      
      
      <p className="text-[14px] leading-[125%] text-[#6B7280] dark:text-white h-[126px] overflow-hidden">
        {project.description}
      </p>
      
      
      <div className="flex flex-wrap gap-[6px]">
        {project.tags.map((tag, index) => (
          <span key={index} className="px-[18px] py-[6px] border border-[#3730A3] dark:border-[#8F88FF] rounded-[4px] text-[14px] font-medium text-[#3730A3] dark:text-[#8F88FF]">
            {tag}
          </span>
        ))}
      </div>
      
      
      <div className="flex justify-between items-center text-[16px] font-medium underline text-[#3730A3] dark:text-[#8F88FF]">
        <a href={project.github} target="_blank" rel="noreferrer">Github</a>
        <a href={project.site} target="_blank" rel="noreferrer">{content.viewSite}</a>
      </div>
    </div>
  );
};

export default ProjectCard;