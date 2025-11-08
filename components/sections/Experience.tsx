'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const responsibilities = [
    'Develop, test, and maintain mobile applications for iOS',
    'Working on real-time iOS app development using UIKit and Core Data',
    'Implementing new features and UI enhancements',
    'Debugging and improving app performance',
    'Maintain clean, well-documented code while following best practices and coding standards',
    'Stay up to date with emerging mobile technologies, frameworks, and tools',
    'Collaborate with cross-functional teams to define, design, and ship new features',
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Experience
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
            <div className="flex items-center mb-4">
              <div className="bg-white p-3 rounded-lg mr-4">
                <Briefcase className="text-blue-600" size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">
                  iOS Development Intern
                </h3>
                <p className="text-blue-100 font-medium">
                  Live Deftsoft Informatics Pvt. Ltd.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 text-white">
              <div className="flex items-center">
                <MapPin size={18} className="mr-2" />
                <span>Mohali, Punjab</span>
              </div>
              <div className="flex items-center">
                <Calendar size={18} className="mr-2" />
                <span>June 2025 - Present</span>
              </div>
            </div>
          </div>

          <div className="p-8">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Key Responsibilities:
            </h4>
            <ul className="space-y-3">
              {responsibilities.map((responsibility, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start"
                >
                  <div className="bg-blue-600 rounded-full p-1 mr-3 mt-1 flex-shrink-0">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {responsibility}
                  </span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-blue-50 dark:bg-gray-800 rounded-lg">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                <span className="font-semibold text-blue-600 dark:text-blue-400">Technologies Used:</span> Swift, UIKit, SwiftUI, Core Data, REST API, MVVM Architecture, Xcode, Git, GitHub
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
