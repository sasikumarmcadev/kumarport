import React from "react";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  image: string;
  demoLink: string;
  githubLink: string;
}

interface ProjectCardProps {
  project: Project;
  onView: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onView }) => {
  return (
    <div className="relative group w-full h-[420px]">
      <div className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 h-full flex flex-col">
        <div className="relative h-48 flex-shrink-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute bottom-4 left-4 z-20">
            <h3 className="text-xl font-bold text-white mb-1 line-clamp-1">
              {project.title}
            </h3>
          </div>
        </div>

        <div className="p-6 flex flex-col flex-1">
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 line-clamp-4 flex-1">
            {project.description}
          </p>

          <div className="flex gap-3 mt-auto">
            <button
              onClick={onView}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
