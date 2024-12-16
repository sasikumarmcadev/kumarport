import React from 'react';
import { Github, Linkedin, Mail, Heart, CopyrightIcon } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white dark:bg-gray-800 py-12 lg:px-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4"><a href="#">Sasikumar  </a> </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              A passionate front-end developer focused on creating beautiful and user-friendly web experiences.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/Sasikumar072004" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/sasikumarmca/" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:sasi93602075@gmail.com" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['home', 'about', 'projects', 'contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item)}
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 capitalize"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li><a href="mailto:sasi93602075@gmail.com" target="_blank">sasi93602075@gmail.com</a></li>
              <li>+91 93602 07567</li>
              <li>Kovilpatti</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-600 dark:text-gray-300 flex items-center justify-center gap-1">
           Copyright © Sasi - All rights reserved 2024
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;