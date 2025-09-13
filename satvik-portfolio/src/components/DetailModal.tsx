'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, ExternalLink, Download, Calendar, MapPin, Building } from 'lucide-react';
import { Project, Experience, Education, Role } from '@/types/cv';

interface DetailModalProps {
  item: Project | Experience | Education | Role | null;
  type: 'project' | 'experience' | 'education' | 'role' | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function DetailModal({ item, type, isOpen, onClose }: DetailModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen || !item) {
    return null;
  }

  const renderProjectDetails = (project: Project) => (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
        {project.previewVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster={project.thumbnail}
          >
            <source src={project.previewVideo} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Project Info */}
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          {project.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-4 text-gray-300">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <span>{project.dates}</span>
          </div>
        </div>

        <p className="text-lg text-gray-300 leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Tech Stack</h3>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-red-600 text-white text-sm font-medium rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-4">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md transition-colors duration-300"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-md transition-colors duration-300">
            <Download className="w-4 h-4" />
            Download CV
          </button>
        </div>
      </div>
    </div>
  );

  const renderExperienceDetails = (experience: Experience) => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          {experience.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-4 text-gray-300">
          <div className="flex items-center gap-2">
            <Building className="w-5 h-5" />
            <span className="font-semibold">{experience.company}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <span>{experience.dates}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            <span>{experience.location}</span>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Key Achievements</h3>
          <ul className="space-y-2">
            {experience.bullets.map((bullet, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-300">
                <span className="text-red-600 font-bold mt-1">•</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-md transition-colors duration-300">
            <Download className="w-4 h-4" />
            Download CV
          </button>
        </div>
      </div>
    </div>
  );

  const renderEducationDetails = (education: Education) => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          {education.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-4 text-gray-300">
          <div className="flex items-center gap-2">
            <Building className="w-5 h-5" />
            <span className="font-semibold">{education.institution}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <span>{education.dates}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            <span>{education.location}</span>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Achievements</h3>
          <ul className="space-y-2">
            {education.notes.map((note, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-300">
                <span className="text-red-600 font-bold mt-1">•</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-md transition-colors duration-300">
            <Download className="w-4 h-4" />
            Download CV
          </button>
        </div>
      </div>
    </div>
  );

  const renderRoleDetails = (role: Role) => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          {role.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-4 text-gray-300">
          <div className="flex items-center gap-2">
            <Building className="w-5 h-5" />
            <span className="font-semibold">{role.organization}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <span>{role.dates}</span>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Key Responsibilities</h3>
          <ul className="space-y-2">
            {role.notes.map((note, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-300">
                <span className="text-red-600 font-bold mt-1">•</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-md transition-colors duration-300">
            <Download className="w-4 h-4" />
            Download CV
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div
        ref={modalRef}
        className="bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto focus:outline-none"
        tabIndex={-1}
      >
        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-white">
            {type ? type.charAt(0).toUpperCase() + type.slice(1) : ''} Details
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 rounded-md p-1"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {type === 'project' && renderProjectDetails(item as Project)}
          {type === 'experience' && renderExperienceDetails(item as Experience)}
          {type === 'education' && renderEducationDetails(item as Education)}
          {type === 'role' && renderRoleDetails(item as Role)}
        </div>
      </div>
    </div>
  );
}