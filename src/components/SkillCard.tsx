import React from 'react';

interface SkillCardProps {
  skill: string;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  const getSkillImage = () => {
    const logoMap: { [key: string]: string } = {
      'html5': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
      'css3': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
      'bootstrap': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
      'javascript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      'react.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      'linux': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
      
      'tailwind css': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg'
    };

    const logoUrl = logoMap[skill.toLowerCase()];
    
    if (!logoUrl) {
      // Fallback placeholder for unknown skills
      return <img 
        src="/api/placeholder/24/24"
        alt={skill}
        className="w-6 h-6"
      />;
    }

    return (
      <img 
        src={logoUrl}
        alt={`${skill} logo`}
        className="w-6 h-6"
      />
    );
  };

  return (
    <div className="bg-white dark:bg-gray-700 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col items-center gap-2">
        {getSkillImage()}
        <span className="text-gray-800 dark:text-gray-200 text-sm font-medium">
          {skill}
        </span>
      </div>
    </div>
  );
};

export default SkillCard; 