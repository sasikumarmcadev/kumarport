import { useEffect, useRef, useState } from 'react';
import {
  FaJsSquare,
  FaBootstrap,
  FaHtml5,
  FaReact,
  FaGithub,
  FaLinux,
  FaCss3,
  FaNodeJs,
} from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiMongodb, SiExpress, SiFirebase } from "react-icons/si";

// Define the Logo type
interface Logo {
  name: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const TechScroll = () => {
  const [scrollPosition, setScrollPosition] = useState<number>(0);
  const requestRef = useRef<number | null>(null);
  const previousTimeRef = useRef<number | undefined>(undefined);
  const autoScrollRef = useRef<number>(0);

  const row1Logos: Logo[] = [
    { name: "JavaScript", Icon: FaJsSquare },
    { name: "Bootstrap", Icon: FaBootstrap },
    { name: "Tailwind CSS", Icon: SiTailwindcss },
    { name: "Reactjs", Icon: FaReact },
    { name: "Linux", Icon: FaLinux },
    { name: "Typescript", Icon: SiTypescript },
    { name: "Node.js", Icon: FaNodeJs },
    { name: "MongoDB", Icon: SiMongodb },
  ];

  const row2Logos: Logo[] = [
    { name: "Tailwind CSS", Icon: SiTailwindcss },
    { name: "Linux", Icon: FaLinux },
    { name: "CSS3", Icon: FaCss3 },
    { name: "HTML5", Icon: FaHtml5 },
    { name: "GitHub", Icon: FaGithub },
    { name: "Next.Js", Icon: SiNextdotjs },
    { name: "Express", Icon: SiExpress },
    { name: "Firebase", Icon: SiFirebase },
  ];

  const animate = (time: number) => {
    if (previousTimeRef.current !== undefined) {
      const targetScrollPosition = window.scrollY;
      const scrollDelta = (targetScrollPosition - scrollPosition) * 0.5;

      // Add auto-scroll functionality
      autoScrollRef.current += 0.5;
      const newPosition = scrollPosition + scrollDelta + 0.5;

      setScrollPosition(newPosition);
    }
    previousTimeRef.current = time;
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [scrollPosition]);

  const ScrollingRow = ({ logos, reverse = false }: { logos: Logo[]; reverse?: boolean }) => {
    const calculateTransform = () => {
      const baseSpeed = reverse ? -0.3 : 0.3;
      const scrollOffset = (scrollPosition + autoScrollRef.current) * baseSpeed;
      const maxOffset = 1000;
      let loopedOffset = scrollOffset % maxOffset;

      // Ensure content appears from left side
      if (!reverse && loopedOffset > 0) {
        loopedOffset = -maxOffset + loopedOffset;
      }

      return loopedOffset;
    };

    const rowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const row = rowRef.current;
      if (!row) return;

      const resetPosition = () => {
        const rowWidth = row.scrollWidth / 2;
        if (Math.abs(calculateTransform()) > rowWidth) {
          setScrollPosition(0);
          autoScrollRef.current = 0;
        }
      };

      resetPosition();
    }, [scrollPosition]);

    return (
      <div className="flex overflow-hidden py-2 w-full relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 z-10">
          <div className="w-full h-full bg      bg-gradient-to-r from-gray-50/90 via-gray-50/70 to-transparent dark:from-gray-900/90 dark:via-gray-900/70" />
        </div>

        <div
          ref={rowRef}
          className="flex gap-8 md:gap-16 whitespace-nowrap will-change-transform"
          style={{
            transform: `translateX(${calculateTransform()}px)`,
            transition: 'transform 0.1s linear',
            flexShrink: 0
          }}
        >
          {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex items-center gap-2 md:gap-3 transition-colors duration-200"
            >
              <div className="w-8 h-8 md:w-12 md:h-12 flex items-center justify-center">
                <logo.Icon
                  className="w-6 h-6 md:w-10 md:h-10 text-gray-800 dark:text-gray-200 transform hover:scale-110 transition-transform duration-200"
                />
              </div>
              <span className="text-gray-900 dark:text-white font-medium text-xs md:text-base whitespace-nowrap">
                {logo.name}
              </span>
            </div>
          ))}
        </div>

        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 z-10">
          <div className="w-full h-full bg-gradient-to-l from-gray-50/90 via-gray-50/70 to-transparent dark:from-gray-900/90 dark:via-gray-900/70" />
        </div>
      </div>
    );
  };

  return (
    <div className="w-full bg-gray-50 dark:bg-gray-900 py-4 md:py-6 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 lg:px-24">
        <div className="space-y-2">
          <ScrollingRow logos={row1Logos} />
          <ScrollingRow logos={row2Logos} reverse={true} />
        </div>
      </div>
    </div>
  );
};

export default TechScroll;