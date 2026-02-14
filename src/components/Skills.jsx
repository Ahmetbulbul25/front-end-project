import React, { useContext } from 'react';
import { SiteContext } from '../contexts/SiteContext';

// Skills.jsx
const Skills = () => {
  const { content } = useContext(SiteContext);

  return (
    <section id="skills" className="py-20">
      <h2 className="text-4xl font-bold mb-12">
        {content?.skills?.title || "Skills"} 
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {content?.skills?.list?.map((skill, index) => (
          <div key={index}>
            <h3 className="text-[#4338CA] font-medium">{skill.name}</h3>
            <p className="text-sm text-[#6B7280]">{skill.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Skills;