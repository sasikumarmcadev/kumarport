import { useEffect, useState } from 'react';

const SkillsSection = () => {
  const [mounted, setMounted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Ensure component is mounted to avoid hydration issues
  useEffect(() => {
    setMounted(true);
    
    // Check for initial theme from localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const initialTheme = savedTheme || systemTheme;
    setIsDarkMode(initialTheme === 'dark');

    // Listen for theme changes from localStorage (navbar changes)
    const handleStorageChange = (e) => {
      if (e.key === 'theme') {
        setIsDarkMode(e.newValue === 'dark');
      }
    };

    // Listen for theme changes in the same tab
    const handleThemeChange = () => {
      const currentTheme = localStorage.getItem('theme');
      setIsDarkMode(currentTheme === 'dark');
    };

    // Listen for DOM class changes (when navbar toggles theme)
    const handleDOMChange = () => {
      const isDark = document.documentElement.classList.contains('dark');
      setIsDarkMode(isDark);
    };

    // Set up observers
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('themeChange', handleThemeChange);
    
    // Observe DOM changes for dark class
    const observer = new MutationObserver(handleDOMChange);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    // Check every 100ms for theme changes (fallback)
    const interval = setInterval(() => {
      const currentTheme = localStorage.getItem('theme');
      const isDark = currentTheme === 'dark';
      if (isDark !== isDarkMode) {
        setIsDarkMode(isDark);
      }
    }, 100);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('themeChange', handleThemeChange);
      observer.disconnect();
      clearInterval(interval);
    };
  }, [isDarkMode]);

  const skillGroups = [
    {
      title: 'Languages',
      skills: [
        {
          name: 'JavaScript',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'
        },
        {
          name: 'TypeScript',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg'
        },
        {
          name: 'C',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg'
        }
      ]
    },
    {
      title: 'Frontend Tools',
      skills: [
        {
          name: 'React',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'
        },
        {
          name: 'Next.js',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg'
        },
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
          name: 'Material UI',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg'
        }
      ]
    },
    {
      title: 'Tools',
      skills: [
        {
          name: 'Git',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg'
        },
        {
          name: 'GitHub',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg'
        },
        
        {
          name: 'Linux commands',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg'
        }
      ]
    }
  ];

  // Render placeholder during SSR to prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="bg-gray-100 p-4 sm:p-6 lg:p-8 relative">
        <h2 className="text-gray-900 text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 sm:mb-10 lg:mb-12 text-center">
          Skills
        </h2>
        <div className="space-y-8 sm:space-y-10 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8 xl:gap-12">
          {skillGroups.map((group, index) => (
            <div key={group.title} className="text-center">
              <h3 className="text-gray-900 text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
                {group.title}
              </h3>
              <div className="flex justify-center items-center gap-4 sm:gap-6 lg:gap-4 xl:gap-6 flex-wrap">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col items-center gap-2 transition-transform hover:scale-110"
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-14 lg:h-14 xl:w-16 xl:h-16 flex items-center justify-center">
                      <img 
                        src={skill.image} 
                        alt={`${skill.name} logo`}
                        className="w-10 h-10 sm:w-11 sm:h-11 lg:w-11 lg:h-11 xl:w-12 xl:h-12"
                      />
                    </div>
                    <span className="text-gray-900 text-sm sm:text-base lg:text-sm xl:text-base">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'} p-4 sm:p-6 lg:p-8 relative transition-colors duration-300`}>
      <h2 className={`${isDarkMode ? 'text-white' : 'text-gray-900'} text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 sm:mb-10 lg:mb-12 text-center transition-colors duration-300`}>
        Skills
      </h2>
      
      <div className="space-y-8 sm:space-y-10 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8 xl:gap-12">
        {skillGroups.map((group, index) => (
          <div key={group.title} className="text-center">
            <h3 className={`${isDarkMode ? 'text-white' : 'text-gray-900'} text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 transition-colors duration-300`}>
              {group.title}
            </h3>
            <div className="flex justify-center items-center gap-4 sm:gap-6 lg:gap-4 xl:gap-6 flex-wrap">
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex flex-col items-center gap-2 transition-transform hover:scale-110"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-14 lg:h-14 xl:w-16 xl:h-16 flex items-center justify-center">
                    <img 
                      src={skill.image} 
                      alt={`${skill.name} logo`}
                      className="w-10 h-10 sm:w-11 sm:h-11 lg:w-11 lg:h-11 xl:w-12 xl:h-12 transition-all duration-300"
                      style={{
                        filter: isDarkMode && !(skill.name === 'C' || skill.name === 'GitHub' || skill.name === 'Next.js' || skill.name === 'Linux') 
                          ? 'brightness(1.2)' 
                          : 'none'
                      }}
                    />
                  </div>
                  <span className={`${isDarkMode ? 'text-white' : 'text-gray-900'} text-sm sm:text-base lg:text-sm xl:text-base transition-colors duration-300`}>
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsSection;