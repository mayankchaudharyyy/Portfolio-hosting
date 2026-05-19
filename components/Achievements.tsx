import React from 'react';
import { ACHIEVEMENTS } from '../constants';

const Achievements: React.FC = () => {
  const achievements = ACHIEVEMENTS || [];

  return (
    <section id="achievements" className="py-8 border-t border-gray-100 dark:border-gray-800">
      <h2 className="text-xl font-semibold mb-8 text-black dark:text-white">Achievements</h2>

      <div className="space-y-4">
        {achievements.map((achievement, index) => (
          <div
            key={index}
            className="flex items-start group"
          >
            <span className="text-indigo-500 mr-3 mt-1">•</span>
            <p className="text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors">
              {achievement.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
