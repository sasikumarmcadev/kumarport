import { useState } from 'react';
import DecayCard from './components/DecayCard';

const AboutMe = () => {
  const [showError, setShowError] = useState(false);

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    
    try {
      // Try multiple possible paths for the resume
      const possiblePaths = [
        './assets/sasikumar.pdf',
        '/assets/sasikumar.pdf',
        './assets/SasiResume (1).pdf',
        '/assets/SasiResume (1).pdf',
        './public/assets/sasikumar.pdf',
        '/public/assets/sasikumar.pdf'
      ];

      let response = null;
      let workingPath = null;

      // Try each path until we find one that works
      for (const path of possiblePaths) {
        try {
          response = await fetch(path);
          if (response.ok) {
            workingPath = path;
            break;
          }
        } catch (err) {
          continue;
        }
      }

      if (!response || !response.ok || !workingPath) {
        throw new Error('Resume file not found');
      }

      // Get the file as a blob
      const blob = await response.blob();
      
      // Create a download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Sasikumar_Resume.pdf';
      
      // Trigger download
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('Download error:', error);
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    }
  };

  return (
    <section id="about" className=" bg-gray-100 dark:bg-slate-800 p-10 transition-colors duration-300 mt-10">
      <div className="max-w-6xl mx-auto">
      {showError && (
  <div className="fixed top-4 right-4 z-50 w-full max-w-[320px] sm:max-w-[384px] mx-4 sm:mx-0 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded shadow-lg">
    <div className="flex items-center">
      <svg className="h-5 w-5 sm:h-6 sm:w-6 text-red-500 mr-3 sm:mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <div>
        <div className="font-bold text-sm sm:text-base">Error</div>
        <div className="text-xs sm:text-sm">Resume download failed. Please try again later.</div>
      </div>
    </div>
  </div>
)}

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
          About Me
        </h1>
        
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2 relative">
            <DecayCard width={200} height={300} image="/assets/profile.jpg">
              <h2>The<br/>Open Sea</h2>
            </DecayCard>
          </div>

          <div className="w-full md:w-1/2">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Who I am?
              </h2>
              <div className="text-lg text-gray-600 dark:text-gray-300">
                I'm a passionate Frontend Developer with expertise in front-end
                development, focused on creating visually appealing and functional
                web applications. Skilled in HTML, CSS, JavaScript, and React.js, I enjoy
                transforming ideas into engaging digital experiences.
              </div>
              
              <div className="relative inline-block">
                <a 
                  href="#"
                  onClick={handleDownload}
                  className="group relative w-[150px] h-[40px] cursor-pointer flex items-center border-2 border-[#323232] shadow-[4px_4px_#323232] bg-[#eee] rounded-lg overflow-hidden hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-300"
                >
                  <span className="transform translate-x-[22px] text-[#323232] font-semibold transition-all duration-300 group-hover:text-transparent">
                    Resume
                  </span>
                  <span className="absolute transform translate-x-[109px] h-full w-[39px] bg-[#dedede] flex items-center justify-center transition-all duration-300 group-hover:w-[148px] group-hover:translate-x-0">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 35 35" 
                      className="w-5 fill-[#323232]"
                    >
                      <path d="M17.5,22.131a1.249,1.249,0,0,1-1.25-1.25V2.187a1.25,1.25,0,0,1,2.5,0V20.881   V20.881A1.25,1.25,0,0,1,17.5,22.131Z" />
                      <path d="M17.5,22.693a3.189,3.189,0,0,1-2.262-.936L8.487,15.006a1.249,1.249,0,0,1,1.767-1.767l6.751,6.751a.7.7,0,0,0,.99,0l6.751-6.751a1.25,1.25,0,0,1,1.768,1.767l-6.752,6.751A3.191,3.191,0,0,1,17.5,22.693Z" />
                      <path d="M31.436,34.063H3.564A3.318,3.318,0,0,1,.25,30.749V22.011a1.25,1.25,0,0,1,2.5,0v8.738a.815.815,0,0,0,.814.814H31.436a.815.815,0,0,0,.814-.814V22.011a1.25,1.25,0,0,1,2.5,0v8.738A3.318,3.318,0,0,1,31.436,34.063Z" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;