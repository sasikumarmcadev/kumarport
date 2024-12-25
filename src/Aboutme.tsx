import React from 'react';
import { motion } from 'framer-motion';
import DecayCard from './components/DecayCard';
const AboutMe = () => {
  const floatingAnimation = {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <section id="about" className="min-h-screen bg-gray-100 dark:bg-slate-800 p-10 transition-colors duration-300 mt-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
          About Me
        </h1>
        
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2 relative">
          <DecayCard width={200} height={300} image="https://...">
  <h2>The<br/>Open Sea</h2>
</DecayCard>
          </div>

          <div className="w-full md:w-1/2">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Who I am ?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                I'm a passionate Frontend Developer with expertise in front-end
                development, focused on creating visually appealing and functional
                web applications. Skilled in HTML, CSS, JavaScript, and React.js, I enjoy
                transforming ideas into engaging digital experiences.
              </p>
              {/* <div className="italic text-gray-500 dark:text-gray-400">
                'Code is like humor. When you have to explain it, it's bad.'
              </div> */}
              <button 
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors duration-300 font-semibold"
                onClick={() => window.open('/path-to-cv.pdf', '_blank')}
              >
                Download CV
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;