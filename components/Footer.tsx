'use client';

import { Github, Linkedin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-6">
          <div className="flex space-x-6">
            <a
              href="https://github.com/rohit0007ch"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/rohit5838"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:rc11102003@gmail.com"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              <Mail size={24} />
            </a>
            <a
              href="tel:+916284885838"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              <Phone size={24} />
            </a>
          </div>
          <p className="text-gray-400 text-center">
            &copy; {new Date().getFullYear()} Rohit. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm text-center">
            Built with Next.js, Tailwind CSS, and Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
