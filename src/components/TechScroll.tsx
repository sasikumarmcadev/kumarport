import React from "react";
import { useTheme } from "next-themes";
import {
  FaJsSquare,
  FaBootstrap,
  FaHtml5,
  FaReact,
  FaGithub,
  FaLinux,
} from "react-icons/fa";
import { SiTailwindcss, SiJquery } from "react-icons/si";
import { FaC } from "react-icons/fa6";

// Add required styles to your global CSS file
const styles = `
@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

@keyframes scroll-reverse {
  0% {
    transform: translateX(-50%);
  }
  100% {
    transform: translateX(0);
  }
}

.animate-scroll {
  animation: scroll 30s linear infinite;
}

.animate-scroll-reverse {
  animation: scroll-reverse 30s linear infinite;
}
`;

const TechScroll = () => {
  const { theme } = useTheme();

  const row1Logos = [
    { name: "JavaScript", Icon: FaJsSquare },
    { name: "Bootstrap", Icon: FaBootstrap },
    { name: "Tailwind CSS", Icon: SiTailwindcss },
    { name: "React.js", Icon: FaReact },
    { name: "Linux", Icon: FaLinux },
  ];

  const row2Logos = [
    { name: "HTML5", Icon: FaHtml5 },
    { name: "GitHub", Icon: FaGithub },
    { name: "Linux", Icon: FaLinux },
    { name: "React.js", Icon: FaReact },
    { name: "Tailwind CSS", Icon: SiTailwindcss },
  ];

  const ScrollingRow = ({ logos, reverse = false }) => (
    <div className="flex overflow-hidden py-4 w-full relative">
      {/* Reduced blur effect for mobile */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 z-10">
        <div className="w-full h-full bg-gradient-to-r from-[rgba(249,250,251,0.8)] via-[rgba(249,250,251,0.6)] to-transparent dark:from-[rgba(17,24,39,0.8)] dark:via-[rgba(17,24,39,0.6)]" />
      </div>
      <div
        className={`flex gap-8 md:gap-16 whitespace-nowrap ${
          reverse ? "animate-scroll-reverse" : "animate-scroll"
        }`}
        style={{ flexShrink: 0 }}
      >
        {[...logos, ...logos].map((logo, index) => (
          <div
            key={index}
            className="flex items-center gap-2 md:gap-3 transition-colors duration-200"
          >
            <div className="w-8 h-8 md:w-12 md:h-12 flex items-center justify-center">
              <logo.Icon className="w-6 h-6 md:w-10 md:h-10 text-gray-800 dark:text-gray-200" />
            </div>
            <span className="text-gray-900 dark:text-white font-medium text-xs md:text-base">
              {logo.name}
            </span>
          </div>
        ))}
      </div>
      {/* Reduced blur effect for mobile */}
      <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 z-10">
        <div className="w-full h-full bg-gradient-to-l from-[rgba(249,250,251,0.8)] via-[rgba(249,250,251,0.6)] to-transparent dark:from-[rgba(17,24,39,0.8)] dark:via-[rgba(17,24,39,0.6)]" />
      </div>
    </div>
  );

  return (
    <div className="w-full bg-gray-50 dark:bg-gray-900 py-4 md:py-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 lg:px-24">
        <ScrollingRow logos={row1Logos} />
        <ScrollingRow logos={row2Logos} reverse={true} />
      </div>
    </div>
  );
};

export default TechScroll;