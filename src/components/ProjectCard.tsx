import React from "react";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.4 }}
      className="group bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-[400px] md:h-[420px]"
    >
      {/* Image Preview */}
      <div className="relative h-40 md:h-48 w-full overflow-hidden bg-gray-100 dark:bg-slate-800">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-all duration-500"
        />
        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300" />
      </div>

      {/* Project Info */}
      <div className="p-4 md:p-6 flex flex-col flex-1">
        <div className="mb-2 md:mb-3">
          <h3 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 line-clamp-1">
            {project.title}
          </h3>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-xs md:text-sm leading-relaxed line-clamp-2 mb-4 md:mb-6">
          {project.description}
        </p>

        {/* Action Button */}
        <div className="mt-auto">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onView}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 md:py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl md:rounded-lg font-medium transition-all duration-200 shadow-lg shadow-blue-100 dark:shadow-none"
          >
            <ExternalLink className="w-4 h-4" />
            <span className="text-sm md:text-base">Live Demo</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
