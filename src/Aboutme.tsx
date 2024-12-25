import React from 'react';
import { motion } from 'framer-motion';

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
            <div className="bg-blue-400 rounded-full p-6 relative aspect-square max-w-[250px] lg:max-w-[300px] mx-auto">
              <motion.div
                animate={floatingAnimation}
                className="relative w-full h-full"
              >
                <div className="absolute inset-0 bg-yellow-400 rounded-full transform -rotate-12 -z-10"></div>
                
                <div className="rounded-full overflow-hidden relative z-10 w-full h-full">
                  <img
                    src="https://res.cloudinary.com/dhw6yweku/image/upload/v1733667418/sasi007_a1qvjo.jpg"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="absolute top-4 left-8 right-4 text-white">
                  {/* <h2 className="text-3xl font-bold mb-2">Hi I'm</h2>
                  <h3 className="text-4xl font-bold">Sasi</h3> */}
                </div>

                <div className="absolute -top-2 -right-2 w-4 h-4 bg-white rounded-full"></div>
                <div className="absolute top-4 -left-2 w-2 h-2 bg-white rounded-full"></div>
                <div className="absolute -top-4 left-8 w-3 h-3 bg-white rounded-full"></div>
              </motion.div>
            </div>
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