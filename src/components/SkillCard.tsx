import React from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

const SkillsSection = () => {
  const { theme, setTheme } = useTheme();
  const skills = [
    {
      name: 'HTML5',
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg'
    },
    {
      name: 'CSS3',
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg'
    },
    {
      name: 'Tailwind',
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg'
    },
    {
      name: 'Bootstrap',
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg'
    },
    {
      name: 'JavaScript',
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'
    },
    {
      name: 'React',
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'
    },
    {
      name: 'Linux',
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg'
    },
    {
      name: 'C',
      image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg'
    }
  ];

  return (
    <div className={`${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'} p-8 relative`}>
      
      <h2 className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'} text-4xl font-bold mb-12 text-center`}>
        Skills
      </h2>
      
      <div className="flex justify-center items-center gap-8 flex-wrap">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center gap-2 transition-transform hover:scale-110"
          >
            <img 
              src={skill.image} 
              alt={`${skill.name} logo`}
              className="w-16 h-16"
            />
            <span className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'} text-lg`}>
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsSection;