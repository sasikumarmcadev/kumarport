import React, { useEffect, useState } from 'react';
import { ThemeProvider } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import ProjectsContainer from './components/ProjectsContainer';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import SkillCard from './components/SkillCard';
import AnimatedSection from './components/AnimatedSection';
import ScrollToTop from './components/ScrollToTop';
import ProjectModal from './components/ProjectModal';
import TechScroll from './components/TechScroll';
import { useTheme } from "next-themes";
import Navbar from './components/Navbar';
import Homebar from './components/Home';
import TimelineDemo from './components/About';
import AboutMe from './Aboutme';
AboutMe



// Components and Interfaces
interface Project {
  title: string;
  description: string;
  image: string;
  demoLink: string;
  githubLink: string;
}

const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-yellow-500" />
      ) : (
        <Moon className="w-5 h-5 text-gray-700" />
      )}
    </button>
  );
};

// const Navbar: React.FC = () => {
//   return (
//     <nav className="fixed w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
//       <div className="container mx-auto px-6 py-4 flex justify-between items-center">
//         <a href="#" className="text-xl font-bold text-gray-800 dark:text-white">Portfolio</a>
//         <div className="flex items-center gap-6">
//           <a href="#about" className="text-gray-800 dark:text-white hover:text-blue-500 transition-colors">About</a>
//           <a href="#projects" className="text-gray-800 dark:text-white hover:text-blue-500 transition-colors">Projects</a>
//           <a href="#contact" className="text-gray-800 dark:text-white hover:text-blue-500 transition-colors">Contact</a>
//           <ThemeToggle />
//         </div>
//       </div>
//     </nav>
//   );
// };
  
// Data

const projects: Project[] = [
  
  {
    title: "Nextriad Soutions AI",
    description: "Developed an AI-powered solution at Nextriad Solutions to enhance automation and decision-making efficiency.",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1739945478/Screenshot_2025-02-19_060300_ct4atr.png",
    demoLink: "https://ai.nextriadsolutions.com/",
    githubLink: "https://github.com/yourusername/project4"
  },
  {
    title: "Feedback Form Nextriad solution",
    description: "Developed a client review system at Nextriad Solutions using React.js, Tailwind CSS, and Firebase to collect and manage customer feedback efficiently.",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1739945596/Annotation_2024-10-20_203558_vhvbwt.png",
    demoLink: "https://feedback.nextriadsolutions.com/",
    githubLink: "https://github.com/yourusername/project5"
  },
  {
    title: "Wepromoters Digital marketing",
    description: "Digital marketing website using React.js, Tailwind CSS",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1745216653/Screenshot_2025-04-21_112217_qhpb9l.png",
    demoLink: "https://wepromoterskvp.vercel.app/",
    githubLink: "https://github.com/yourusername/project5"
  },
  {
    title: "Vinayaga Crakers",
    description: "Vinayaga Crackers online shop front-end design built with reactjs",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1735041300/Project_2_haqnin.png",
    demoLink: "https://vinayagacrackers.vercel.app/",
    githubLink: "https://github.com/yourusername/project2"
  },
  {
    title: "Sona Lacehouse",
    description: "Sona lacehouse online store built with React ",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1735041282/Project_1_c2b3oe.png",
    demoLink: "https://sonalacehouse-sivakasi.vercel.app/",
    githubLink: "https://github.com/yourusername/project1"
  },
  {
    title: "Walmart clone App",
    description: "Walmart clone app front-end design with reactjs",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1735041311/Project_3_bwywkd.png",
    demoLink: "https://walmart-clone-responsive.vercel.app/",
    githubLink: "https://github.com/yourusername/project3"
  }
];

const skills: string[] = [
  'HTML5', 'CSS3', 'JavaScript', 'React.js', 
  'Linux', 'Bootstrap', 'Tailwind CSS', 'Git'
];

const AppContent: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      
      <Homebar />  
      <TechScroll />
      
      {/* About Section */}
      {/* <section id="about" className="py-16 bg-gray-100 dark:bg-gray-800 lg:px-12">
        <div className="container mx-auto px-6">
          <AnimatedSection direction="up">
            <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">About Me</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Education />
              <div className="lg:col-span-2">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                  <p className="text-gray-600 dark:text-gray-300 mb-8">
                    I'm a passionate Front-end Developer with expertise in creating responsive and user-friendly web applications.
                    With a strong foundation in modern web technologies, I bring ideas to life through clean and efficient code.
                  </p>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Skills</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {skills.map((skill) => (
                      <SkillCard key={skill} skill={skill} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section> */}
      <AboutMe />
      <SkillCard />
      <TimelineDemo />
      {/* Projects Section */}
      <section id="projects" className="py-16 lg:px-10">
        <div className="container mx-auto px-6">
          <AnimatedSection direction="up">
            <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">Projects</h2>
            <ProjectsContainer 
              projects={projects} 
              onProjectSelect={setSelectedProject} 
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-100 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <AnimatedSection direction="up">
            <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">Contact Me</h2>
            <ContactForm />
          </AnimatedSection>
        </div>
      </section>

      <Footer />
      <ScrollToTop />

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider enableSystem defaultTheme="system" attribute="class">
      <AppContent />
    </ThemeProvider>
  );
};

export default App;