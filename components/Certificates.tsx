import React from 'react';
import { CERTIFICATES } from '../constants';

const Certificates: React.FC = () => {
  const certificates = CERTIFICATES || [];

  return (
    <section id="certificates" className="py-8 border-t border-gray-100 dark:border-gray-800">
      <h2 className="text-xl font-semibold mb-8 text-black dark:text-white">Certificates</h2>

      <div className="space-y-8">
        {certificates.map((cert, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:items-center justify-between group"
          >
            <div>
              <h3 className="text-base font-medium text-black dark:text-white group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                {cert.title}
              </h3>
            </div>
            <span className="text-sm text-gray-400 font-mono mt-2 sm:mt-0 whitespace-nowrap">{cert.date}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
