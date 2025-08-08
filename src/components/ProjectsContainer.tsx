      import React, { useRef, useEffect, useState } from 'react';
      import { ChevronLeft, ChevronRight } from 'lucide-react';
      import { motion } from 'framer-motion';
      import ProjectCard from './ProjectCard';

      interface Project {
        title: string;
        description: string;
        image: string;
        demoLink: string;
        githubLink: string;
      }

      interface ProjectsContainerProps {
        projects: Project[];
        onProjectSelect: (project: Project) => void;
      }

      const ProjectsContainer: React.FC<ProjectsContainerProps> = ({ projects, onProjectSelect }) => {
        const containerRef = useRef<HTMLDivElement>(null);
        const [showLeftArrow, setShowLeftArrow] = useState(false);
        const [showRightArrow, setShowRightArrow] = useState(true);
        const [isAutoScrolling, setIsAutoScrolling] = useState(true);

        const scroll = (direction: 'left' | 'right') => {
          if (containerRef.current) {
            const scrollAmount = direction === 'left' ? -400 : 400;
            containerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
          }
        };

        const checkScrollButtons = () => {
          if (containerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
          }
        };

        useEffect(() => {
          const container = containerRef.current;
          if (container) {
            container.addEventListener('scroll', checkScrollButtons);
            checkScrollButtons();
          }

          return () => {
            if (container) {
              container.removeEventListener('scroll', checkScrollButtons);
            }
          };
        }, []);

        useEffect(() => {
          let intervalId: NodeJS.Timeout;

          if (isAutoScrolling) {
            intervalId = setInterval(() => {
              if (containerRef.current) {
                const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
                if (scrollLeft >= scrollWidth - clientWidth - 10) {
                  containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                  scroll('right');
                }
              }
            }, 5000);
          }

          return () => {
            if (intervalId) {
              clearInterval(intervalId);
            }
          };
        }, [isAutoScrolling]);

        return (
          <div className="relative group">
            <div
              ref={containerRef}
              className="flex overflow-x-auto gap-6 scroll-smooth no-scrollbar"
              onMouseEnter={() => setIsAutoScrolling(false)}
              onMouseLeave={() => setIsAutoScrolling(true)}
            >
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  className="flex-none w-[300px] md:w-[350px]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProjectCard 
                    project={project} 
                    onView={() => onProjectSelect(project)} 
                  />
                </motion.div>
              ))}
            </div>

            {/* Navigation Arrows */}
            {showLeftArrow && (
              <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-gray-800/90 p-2 rounded-full shadow-lg transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronLeft className="w-6 h-6 text-gray-800 dark:text-white" />
              </button>
            )}
            {showRightArrow && (
              <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-gray-800/90 p-2 rounded-full shadow-lg transform translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronRight className="w-6 h-6 text-gray-800 dark:text-white" />
              </button>
            )}
          </div>
        );
      };

      export default ProjectsContainer;