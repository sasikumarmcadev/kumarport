import React from 'react';
import { 
  Code2, 
  FileCode2, 
  Palette, 
  Box, 
  Cpu, 
  Layout, 
  Layers 
} from 'lucide-react';

interface SkillCardProps {
  skill: string;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  const getSkillIcon = () => {
    switch (skill.toLowerCase()) {
      case 'html5':
        return <FileCode2 className="w-6 h-6 text-orange-500" />;
      case 'css3':
        return <Palette className="w-6 h-6 text-blue-500" />;
      case 'javascript':
        return <Code2 className="w-6 h-6 text-yellow-500" />;
      case 'react.js':
        return <Box className="w-6 h-6 text-blue-400" />;
      case 'linux':
        return <Cpu className="w-6 h-6 text-gray-600 dark:text-gray-400" />;
      case 'bootstrap':
        return <Layout className="w-6 h-6 text-purple-500" />;
      case 'tailwind css':
        return <Layers className="w-6 h-6 text-teal-500" />;
      default:
        return <Code2 className="w-6 h-6 text-gray-500" />;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-700 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col items-center gap-2">
        {getSkillIcon()}
        <span className="text-gray-800 dark:text-gray-200 text-sm font-medium">{skill}</span>
      </div>
    </div>
  );
};

export default SkillCard;