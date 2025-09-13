'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, ExternalLink } from 'lucide-react';
import { Project } from '@/types/cv';

interface HeroProps {
  featuredProject: Project;
  onViewDetails: (project: Project) => void;
}

export default function Hero({ featuredProject, onViewDetails }: HeroProps) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  return (
    <div className="relative h-[60vh] md:h-[80vh] overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0">
        {featuredProject.previewVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster={featuredProject.thumbnail}
            onLoadedData={() => setIsVideoLoaded(true)}
          >
            <source src={featuredProject.previewVideo} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={featuredProject.thumbnail}
            alt={featuredProject.title}
            fill
            className="object-cover"
            priority
          />
        )}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              {featuredProject.title}
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
              {featuredProject.description.split('. ').slice(0, 2).join('. ')}.
            </p>

            <div className="flex flex-wrap gap-4 mb-6">
              {featuredProject.tech.slice(0, 4).map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-red-600 text-white text-sm font-medium rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onViewDetails(featuredProject)}
                className="flex items-center justify-center px-8 py-3 bg-white text-black font-semibold rounded-md hover:bg-gray-200 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              >
                <Play className="w-5 h-5 mr-2" />
                View Details
              </button>
              
              {featuredProject.live && (
                <a
                  href={featuredProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-8 py-3 bg-gray-600 bg-opacity-70 text-white font-semibold rounded-md hover:bg-opacity-90 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Loading indicator for video */}
      {featuredProject.previewVideo && !isVideoLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
        </div>
      )}
    </div>
  );
}