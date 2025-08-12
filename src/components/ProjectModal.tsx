import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  image: string;
  images?: string[]; // Optional array for multiple images
  demoLink: string;
  githubLink: string;
  technologies?: string[]; // Optional tech stack
  features?: string[]; // Optional key features
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Create image array - use images if available, otherwise use single image
  const images = project.images && project.images.length > 0 ? project.images : [project.image];
  const hasMultipleImages = images.length > 1;

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || !hasMultipleImages) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Change image every 3 seconds (more user-friendly)

    return () => clearInterval(interval);
  }, [isAutoPlaying, images.length, hasMultipleImages]);

  // Handle keyboard navigation and pause on user interaction
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        navigateImage('prev');
        // Pause auto-play when user navigates manually
        setIsAutoPlaying(false);
        // Resume after 5 seconds of inactivity
        setTimeout(() => setIsAutoPlaying(true), 5000);
      }
      if (e.key === 'ArrowRight') {
        navigateImage('next');
        // Pause auto-play when user navigates manually
        setIsAutoPlaying(false);
        // Resume after 5 seconds of inactivity
        setTimeout(() => setIsAutoPlaying(true), 5000);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const navigateImage = (direction: 'next' | 'prev') => {
    if (!hasMultipleImages) return;
    
    // Pause auto-play when user navigates manually
    setIsAutoPlaying(false);
    // Resume after 5 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 5000);
    
    setCurrentImageIndex(prev => {
      if (direction === 'next') {
        return (prev + 1) % images.length;
      } else {
        return prev === 0 ? images.length - 1 : prev - 1;
      }
    });
  };

  const goToImage = (index: number) => {
    // Pause auto-play when user clicks on dots
    setIsAutoPlaying(false);
    // Resume after 5 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 5000);
    
    setCurrentImageIndex(index);
  };

  // Default technologies and features if not provided
  const technologies = project.technologies || ['React', 'TypeScript', 'Tailwind CSS'];
  const features = project.features || [
    'Responsive Design',
    'Modern UI/UX',
    'Fast Performance',
    'Cross-browser Compatible'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white dark:bg-gray-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {project.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Project Details & Preview
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[calc(90vh-120px)] overflow-y-auto">
          {/* Image Slider */}
          <div className="relative bg-gray-100 dark:bg-gray-800">
            <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
              <img
                src={images[currentImageIndex]}
                alt={`${project.title} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-contain bg-gray-50 dark:bg-gray-800 transition-opacity duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x450/f3f4f6/9ca3af?text=Image+Not+Available';
                }}
              />
              
              {/* Navigation Arrows */}
              {hasMultipleImages && (
                <>
                  <button
                    onClick={() => navigateImage('prev')}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm opacity-80 hover:opacity-100"
                    title="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => navigateImage('next')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm opacity-80 hover:opacity-100"
                    title="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              {/* Image Counter */}
              
            </div>

            {/* Image Dots */}
            {hasMultipleImages && (
              <div className="flex justify-center space-x-2 py-3">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToImage(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      index === currentImageIndex
                        ? 'bg-blue-600 w-6'
                        : 'bg-gray-400 hover:bg-gray-600'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Project Info */}
          <div className="p-6 space-y-6">
            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                About This Project
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Technologies */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Key Features
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-600 dark:text-gray-400">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5"
              >
                <ExternalLink className="w-5 h-5" />
                View Live Demo
              </a>
             
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;