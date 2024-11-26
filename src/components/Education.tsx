import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

interface EducationItemProps {
  title: string;
  institution: string;
  year: string;
  description: string;
}

const EducationItem: React.FC<EducationItemProps> = ({ title, institution, year, description }) => (
  <motion.div 
    className="mb-6 last:mb-0"
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <div className="flex items-start gap-4">
      <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-lg">
        <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
      </div>
      <div>
        <h4 className="text-lg font-semibold text-gray-800 dark:text-white">{title}</h4>
        <p className="text-gray-600 dark:text-gray-300">{institution}</p>
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-1">
          <Calendar className="w-4 h-4" />
          <span>{year}</span>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm">{description}</p>
      </div>
    </div>
  </motion.div>
);

const Education = () => {
  const educationData = [
    {
      title: "Master of Computer Application",
      institution: "Rathinam technical campus",
      year: "2024 - 2026",
    },
    {
      title: "Bachelor of Commerce in Computer Application",
      institution: "SRNM",
      year: "2021 - 2024",
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Education</h3>
      <div className="space-y-6">
        {educationData.map((item, index) => (
          <EducationItem key={index} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Education;