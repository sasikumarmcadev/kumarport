import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import TypedEffect from './components/TypedEffect';
import ProjectsContainer from './components/ProjectsContainer';
import ContactForm from './components/ContactForm';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Education from './components/Education';
import SkillCard from './components/SkillCard';
import AnimatedSection from './components/AnimatedSection';
import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-featured online store built with React and Node.js",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&auto=format&fit=crop&q=60",
      demoLink: "https://example.com/demo1",
      githubLink: "https://github.com/yourusername/project1"
    },
    {
      title: "Task Management App",
      description: "A productivity tool with drag-and-drop interface",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=60",
      demoLink: "https://example.com/demo2",
      githubLink: "https://github.com/yourusername/project2"
    },
    {
      title: "Weather Dashboard",
      description: "Real-time weather information with interactive maps",
      image: "https://images.unsplash.com/photo-1601134467661-3d775b999c8b?w=800&auto=format&fit=crop&q=60",
      demoLink: "https://example.com/demo3",
      githubLink: "https://github.com/yourusername/project3"
    },
    {
      title: "Social Media Analytics",
      description: "Advanced analytics dashboard for social media metrics",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=60",
      demoLink: "https://example.com/demo4",
      githubLink: "https://github.com/yourusername/project4"
    },
    {
      title: "AI Image Generator",
      description: "Generate unique images using artificial intelligence",
      image: "https://images.unsplash.com/photo-1547954575-855750c57bd3?w=800&auto=format&fit=crop&q=60",
      demoLink: "https://example.com/demo5",
      githubLink: "https://github.com/yourusername/project5"
    }
  ];

  const skills = [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React.js',
    'Linux',
    'Bootstrap',
    'Tailwind CSS',
    'Git'
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
      
      {/* Hero Section */}
      <section id="home" className="pt-32 pb-16 px-6 lg:pl-40">
        <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center gap-12">
          <div className="flex-1">
            <AnimatedSection direction="left">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 dark:text-white mb-6">
                Hi, I'm <span className="text-blue-600 dark:text-blue-400">Sasikumar</span>
              </h2>
              <TypedEffect />
              <div className="flex gap-4 mt-8">
                <a href="https://github.com/Sasikumar072004" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                  <Github className="w-6 h-6" />
                </a>
                <a href="https://www.linkedin.com/in/sasi-kumar-82913830b/" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="mailto:sasi93602075@gmail.com" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
              
            </AnimatedSection>
          </div>
          <AnimatedSection direction="right" className="flex-1 lg:pr-[80px]">
            <motion.img
              src="https://res.cloudinary.com/diwu3avy6/image/upload/sasikumar_vev5fb?_a=DATAdtAAZAA0"
              alt="Profile"
              className="rounded-full w-60 h-60 lg:w-[400px] lg:h-[400px] object-cover  mx-auto shadow-lg"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Rest of the code remains the same... */}
      {/* About Section */}
      <section id="about" className="py-16 bg-gray-100 dark:bg-gray-800 lg:px-12">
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
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 lg:px-10">
        <div className="container mx-auto px-6">
          <AnimatedSection direction="up">
            <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">Projects</h2>
            <ProjectsContainer projects={projects} onProjectSelect={setSelectedProject} />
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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{selectedProject.title}</h3>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                ✕
              </button>
            </div>
            <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-64 object-cover rounded-lg mb-4" />
            <p className="text-gray-600 dark:text-gray-300 mb-4">{selectedProject.description}</p>
            <div className="flex gap-4">
              <a
                href={selectedProject.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <ExternalLink className="w-4 h-4" /> View Demo
              </a>
              <a
                href={selectedProject.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                <Github className="w-4 h-4" /> Source Code
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;