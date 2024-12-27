import React from 'react';
import DecayCard from './components/DecayCard';

const AboutMe = () => {
  // const handleDownload = () => {
  //   try {
  //     // Use the correct path relative to your public directory
  //     // Remove the '/public' prefix as it's not needed in production
  //     const pdfUrl = '/public/assests/sasikumar.pdf';
      
  //     // First try to fetch the file to check if it exists
  //     fetch(pdfUrl)
  //       .then(response => {
  //         if (!response.ok) {
  //           throw new Error('PDF file not found');
  //         }
  //         return response.blob();
  //       })
  //       .then(blob => {
  //         // Create URL for the blob
  //         const url = window.URL.createObjectURL(blob);
  //         const link = document.createElement('a');
  //         link.href = url;
  //         link.setAttribute('download', 'sasikumar.pdf');
  //         document.body.appendChild(link);
  //         link.click();
          
  //         // Cleanup
  //         link.remove();
  //         window.URL.revokeObjectURL(url);
  //       })
  //       .catch(error => {
  //         console.error('Error downloading file:', error);
  //         alert('Sorry, the PDF file is not available at the moment. Please try again later.');
  //       });
  //   } catch (error) {
  //     console.error('Error in download handler:', error);
  //     alert('An error occurred while trying to download the file. Please try again later.');
  //   }
  // };

  return (
    <section id="about" className="min-h-screen bg-gray-100 dark:bg-slate-800 p-10 transition-colors duration-300 mt-10">
      <div className="max-w-6xl mx-auto">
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
                Who I am ?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                I'm a passionate Frontend Developer with expertise in front-end
                development, focused on creating visually appealing and functional
                web applications. Skilled in HTML, CSS, JavaScript, and React.js, I enjoy
                transforming ideas into engaging digital experiences.
              </p>
              
              <div className="relative inline-block">
              <a href="/public/assests/sasikumar.pdf" target='_blank'>
                <button 
                  // onClick={handleDownload}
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
                      <path d="M17.5,22.131a1.249,1.249,0,0,1-1.25-1.25V2.187a1.25,1.25,0,0,1,2.5,0V20.881A1.25,1.25,0,0,1,17.5,22.131Z" />
                      <path d="M17.5,22.693a3.189,3.189,0,0,1-2.262-.936L8.487,15.006a1.249,1.249,0,0,1,1.767-1.767l6.751,6.751a.7.7,0,0,0,.99,0l6.751-6.751a1.25,1.25,0,0,1,1.768,1.767l-6.752,6.751A3.191,3.191,0,0,1,17.5,22.693Z" />
                      <path d="M31.436,34.063H3.564A3.318,3.318,0,0,1,.25,30.749V22.011a1.25,1.25,0,0,1,2.5,0v8.738a.815.815,0,0,0,.814.814H31.436a.815.815,0,0,0,.814-.814V22.011a1.25,1.25,0,1,1,2.5,0v8.738A3.318,3.318,0,0,1,31.436,34.063Z" />
                    </svg>
                  </span>
                  
                </button>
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