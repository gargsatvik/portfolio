'use client';

import { Skills } from '@/types/cv';

interface SkillsCarouselProps {
  skills: Skills;
}

export default function SkillsCarousel({ skills }: SkillsCarouselProps) {
  const skillCategories = [
    { title: 'Languages', skills: skills.languages, color: 'bg-red-600' },
    { title: 'Frameworks', skills: skills.frameworks, color: 'bg-blue-600' },
    { title: 'Databases', skills: skills.databases, color: 'bg-green-600' },
    { title: 'Cloud & DevOps', skills: skills.cloud_devops, color: 'bg-purple-600' }
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl md:text-3xl font-bold text-white px-4 md:px-8">
        Technical Skills
      </h2>
      
      <div className="px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors duration-300"
            >
              <h3 className="text-lg font-semibold text-white mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-3 py-1 ${category.color} text-white text-sm font-medium rounded-full`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}