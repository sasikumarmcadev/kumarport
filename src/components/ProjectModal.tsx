import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

type Project = {
    title: string;
    description: string;
    image: string;
    demoLink: string;
    githubLink: string;
  };
  

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{project.title}</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-64 object-cover rounded-lg mb-4" 
        />
        <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
        <div className="flex gap-4">
          <a
            href={project.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <ExternalLink className="w-4 h-4" /> View Demo
          </a>
          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
          >
            <Github className="w-4 h-4" /> Source Code
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;