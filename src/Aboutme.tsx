import { useEffect, useRef, useState } from 'react';
import DecayCard from './components/DecayCard';

const AboutMe = () => {
  const [isVisible, setIsVisible] = useState({
    title: false,
    card: false,
    content: false,
    button: false
  });

  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          const targetId = target.dataset.animateId as keyof typeof isVisible;
          setIsVisible(prev => ({
            ...prev,
            [targetId]: true
          }));
        }
      });
    }, observerOptions);

    const refs = [
      { ref: titleRef, id: 'title' },
      { ref: cardRef, id: 'card' },
      { ref: contentRef, id: 'content' },
      { ref: buttonRef, id: 'button' }
    ];

    refs.forEach(({ ref, id }) => {
      if (ref.current) {
        ref.current.dataset.animateId = id;
        observer.observe(ref.current);
      }
    });

    return () => {
      refs.forEach(({ ref }) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  const handleDownload = () => {
    // Redirect to the Google Drive resume link
    window.open('https://raw.githubusercontent.com/sasikumarmcadev/resume/f18271100e6e41997594a8aa0a26e5c3b9ea67e7/SasikumarCV.pdf');
  };

  return (
    <section 
      id="about" 
      className="bg-gray-100 dark:bg-slate-800 p-10 transition-colors duration-300 mt-10"
    >
      <div className="max-w-6xl mx-auto">
        <h1 
          ref={titleRef}
          className={`text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center transition-all duration-1000 ease-out ${
            isVisible.title 
              ? 'opacity-100 transform translate-y-0' 
              : 'opacity-0 transform translate-y-8'
          }`}
        >
          About Me
        </h1>
        
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div 
            ref={cardRef}
            className={`w-full md:w-1/2 relative transition-all duration-1000 ease-out delay-200 ${
              isVisible.card 
                ? 'opacity-100 transform translate-x-0' 
                : 'opacity-0 transform -translate-x-12'
            }`}
          >
            <DecayCard width={200} height={300} image="/assets/profile.jpg">
              <h2>The<br/>Open Sea</h2>
            </DecayCard>
          </div>

          <div 
            ref={contentRef}
            className={`w-full md:w-1/2 transition-all duration-1000 ease-out delay-400 ${
              isVisible.content 
                ? 'opacity-100 transform translate-x-0' 
                : 'opacity-0 transform translate-x-12'
            }`}
          >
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
              
              <div 
                ref={buttonRef}
                className={`relative inline-block transition-all duration-1000 ease-out delay-600 ${
                  isVisible.button 
                    ? 'opacity-100 transform translate-y-0 scale-100' 
                    : 'opacity-0 transform translate-y-4 scale-95'
                }`}
              >
                <button 
                  onClick={handleDownload}
                  className="group relative w-[150px] h-[40px] cursor-pointer flex items-center border-2 border-[#323232] shadow-[4px_4px_#323232] bg-[#eee] rounded-lg overflow-hidden hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all duration-300"
                  type="button"
                  aria-label="Download resume"
                >
                  <span className="transform translate-x-[22px] text-[#323232] font-semibold transition-all duration-300 group-hover:text-transparent">
                    Resume
                  </span>
                  <span className="absolute transform translate-x-[109px] h-full w-[39px] bg-[#dedede] flex items-center justify-center transition-all duration-300 group-hover:w-[148px] group-hover:translate-x-0">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 35 35" 
                      className="w-5 fill-[#323232]"
                      aria-hidden="true"
                    >
                      <path d="M17.5,22.131a1.249,1.249,0,0,1-1.25-1.25V2.187a1.25,1.25,0,0,1,2.5,0V20.881V20.881A1.25,1.25,0,0,1,17.5,22.131Z" />
                      <path d="M17.5,22.693a3.189,3.189,0,0,1-2.262-.936L8.487,15.006a1.249,1.249,0,0,1,1.767-1.767l6.751,6.751a.7.7,0,0,0,.99,0l6.751-6.751a1.25,1.25,0,0,1,1.768,1.767l-6.752,6.751A3.191,3.191,0,0,1,17.5,22.693Z" />
                      <path d="M31.436,34.063H3.564A3.318,3.318,0,0,1,.25,30.749V22.011a1.25,1.25,0,0,1,2.5,0v8.738a.815.815,0,0,0,.814.814H31.436a.815.815,0,0,0,.814-.814V22.011a1.25,1.25,0,0,1,2.5,0v8.738A3.318,3.318,0,0,1,31.436,34.063Z" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;