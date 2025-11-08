'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Engineering (Information Technology)',
      institution: 'Chandigarh University, Mohali',
      period: '2021 - 2025',
      description: 'Specialization in Mobile App Development and Software Engineering',
    },
    {
      degree: '12th (Non-Medical) - CBSE',
      institution: 'New G.M.T. Public School, Ludhiana',
      period: '2020 - 2021',
      description: 'Intermediate level education with focus on Science stream',
    },
    {
      degree: '10th (Matriculation) - CBSE',
      institution: 'New G.M.T. Public School, Ludhiana',
      period: '2018 - 2019',
      description: 'Secondary level education with strong academic foundation',
    },
  ];

  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Education
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto" />
        </motion.div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex items-start space-x-4 mb-4 md:mb-0">
                  <div className="bg-blue-600 p-3 rounded-lg">
                    <GraduationCap className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">
                      {edu.institution}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                      {edu.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-blue-600 dark:text-blue-400 font-semibold md:ml-4">
                  <Calendar className="mr-2" size={20} />
                  {edu.period}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
