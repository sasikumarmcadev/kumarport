import { useEffect, useState, useRef } from 'react';

interface Skill {
  name: string;
  image: string;
}

interface SkillGroup {
  title: string;
  skills: Skill[];
}

interface IsVisible {
  title: boolean;
  languages: boolean;
  frontend: boolean;
  backend: boolean;
  database: boolean;
  tools: boolean;
}

const SkillsSection = () => {
  const [mounted, setMounted] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<IsVisible>({
    title: false,
    languages: false,
    frontend: false,
    backend: false,
    database: false,
    tools: false
  });

  const titleRef = useRef<HTMLHeadingElement>(null);
  const languagesRef = useRef<HTMLDivElement>(null);
  const frontendRef = useRef<HTMLDivElement>(null);
  const backendRef = useRef<HTMLDivElement>(null);
  const databaseRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);

  // Scroll animation setup
  useEffect(() => {
    if (!mounted) return;

    const observerOptions: IntersectionObserverInit = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const targetElement = entry.target as HTMLElement;
          const targetId = targetElement.dataset.animateId as keyof IsVisible;
          if (targetId) {
            setIsVisible(prev => ({
              ...prev,
              [targetId]: true
            }));
          }
        }
      });
    }, observerOptions);

    const refs = [
      { ref: titleRef, id: 'title' as keyof IsVisible },
      { ref: languagesRef, id: 'languages' as keyof IsVisible },
      { ref: frontendRef, id: 'frontend' as keyof IsVisible },
      { ref: backendRef, id: 'backend' as keyof IsVisible },
      { ref: databaseRef, id: 'database' as keyof IsVisible },
      { ref: toolsRef, id: 'tools' as keyof IsVisible }
    ];

    refs.forEach(({ ref, id }) => {
      if (ref.current) {
        const element = ref.current as HTMLElement;
        element.dataset.animateId = id;
        observer.observe(element);
      }
    });

    return () => {
      refs.forEach(({ ref }) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, [mounted]);

  // Ensure component is mounted to avoid hydration issues
  useEffect(() => {
    setMounted(true);

    // Check for initial theme from localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const initialTheme = savedTheme || systemTheme;
    setIsDarkMode(initialTheme === 'dark');

    // Listen for theme changes from localStorage (navbar changes)
    const handleStorageChange = (e: StorageEvent) => {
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

  const skillGroups: SkillGroup[] = [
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
          image: 'https://cdn.jsdelivr.net/npm/@programming-languages-logos/c/c.svg'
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
      title: 'Backend',
      skills: [
        {
          name: 'Node.js',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg'
        },
        {
          name: 'Express',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg'
        }
      ]
    },
    {
      title: 'Database',
      skills: [
        {
          name: 'MongoDB',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg'
        },
        {
          name: 'Firebase',
          image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg'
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
          name: 'commands',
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
        <div className="space-y-8 sm:space-y-10 lg:space-y-0 lg:grid lg:grid-cols-2 xl:grid-cols-5 lg:gap-8 xl:gap-12">
          {skillGroups.map((group) => (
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
      <h2
        ref={titleRef}
        className={`${isDarkMode ? 'text-white' : 'text-gray-900'} text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 sm:mb-10 lg:mb-12 text-center transition-all duration-1000 ease-out ${isVisible.title
          ? 'opacity-100 transform translate-y-0'
          : 'opacity-0 transform translate-y-8'
          }`}
      >
        Skills
      </h2>

      <div className="space-y-8 sm:space-y-10 lg:space-y-0 lg:grid lg:grid-cols-2 xl:grid-cols-5 lg:gap-8 xl:gap-12">
        {skillGroups.map((group, index) => {
          const refMap: Record<number, React.RefObject<HTMLDivElement>> = {
            0: languagesRef,
            1: frontendRef,
            2: backendRef,
            3: databaseRef,
            4: toolsRef
          };
          const visibilityMap: Record<number, keyof IsVisible> = {
            0: 'languages',
            1: 'frontend',
            2: 'backend',
            3: 'database',
            4: 'tools'
          };
          const delayMap: Record<number, string> = {
            0: 'delay-100',
            1: 'delay-200',
            2: 'delay-300',
            3: 'delay-400',
            4: 'delay-500'
          };

          const currentRef = refMap[index];
          const visibilityKey = visibilityMap[index];
          const delayClass = delayMap[index];

          return (
            <div
              key={group.title}
              ref={currentRef}
              className={`text-center transition-all duration-1000 ease-out ${delayClass} ${isVisible[visibilityKey]
                ? 'opacity-100 transform translate-y-0'
                : 'opacity-0 transform translate-y-12'
                }`}
            >
              <h3 className={`${isDarkMode ? 'text-white' : 'text-gray-900'} text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 transition-colors duration-300`}>
                {group.title}
              </h3>
              <div className="flex justify-center items-center gap-4 sm:gap-6 lg:gap-4 xl:gap-6 flex-wrap">
                {group.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className={`flex flex-col items-center gap-2 transition-all duration-700 ease-out hover:scale-110 ${isVisible[visibilityKey]
                      ? 'opacity-100 transform translate-y-0'
                      : 'opacity-0 transform translate-y-4'
                      }`}
                    style={{
                      transitionDelay: isVisible[visibilityKey]
                        ? `${(index * 200) + (skillIndex * 100) + 400}ms`
                        : '0ms'
                    }}
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-14 lg:h-14 xl:w-16 xl:h-16 flex items-center justify-center">
                      <img
                        src={skill.image}
                        alt={`${skill.name} logo`}
                        className="w-10 h-10 sm:w-11 sm:h-11 lg:w-11 lg:h-11 xl:w-12 xl:h-12 transition-all duration-300"
                        style={{
                          filter: isDarkMode && !(skill.name === 'C' || skill.name === 'GitHub' || skill.name === 'Next.js' || skill.name === 'Linux' || skill.name === 'Express' || skill.name === 'Firebase')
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
          );
        })}
      </div>
    </div>
  );
};

export default SkillsSection;