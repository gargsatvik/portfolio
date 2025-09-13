'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { useVideoPreload } from '@/hooks/useVideoPreload';

interface TileProps {
  id: string;
  title: string;
  thumbnail: string;
  previewVideo?: string;
  type: 'project' | 'experience' | 'education' | 'skill' | 'role';
  metadata?: string;
  onTileClick: (id: string) => void;
  onHover?: (id: string | null) => void;
  isHovered?: boolean;
}

export default function Tile({
  id,
  title,
  thumbnail,
  previewVideo,
  type,
  metadata,
  onTileClick,
  onHover,
  isHovered
}: TileProps) {
  const [showPreview, setShowPreview] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const tileRef = useRef<HTMLDivElement>(null);
  const { shouldLoad, isLoaded, handleVideoLoad, handleVideoError } = useVideoPreload({
    enabled: !!isHovered && !!previewVideo,
    preloadDelay: 200
  });

  useEffect(() => {
    if (!!isHovered && previewVideo && videoRef.current && shouldLoad) {
      setShowPreview(true);
      videoRef.current.play().catch(() => {
        // Handle autoplay failure gracefully
        setShowPreview(false);
      });
    } else if (!isHovered && videoRef.current) {
      setShowPreview(false);
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isHovered, previewVideo, shouldLoad]);

  const handleMouseEnter = () => {
    onHover?.(id);
  };

  const handleMouseLeave = () => {
    onHover?.(null);
  };

  const handleClick = () => {
    onTileClick(id);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onTileClick(id);
    }
  };

  return (
    <div
      ref={tileRef}
      className="relative group cursor-pointer focus:outline-none focus:ring-4 focus:ring-red-500 focus:ring-opacity-50 rounded-md overflow-hidden transition-all duration-300 hover:scale-105 focus:scale-105"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${title}`}
    >
      {/* Thumbnail/Video Container */}
      <div className="relative aspect-video w-full">
        {previewVideo && showPreview && shouldLoad ? (
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            muted
            loop
            playsInline
            preload="none"
            onLoadedData={handleVideoLoad}
            onError={handleVideoError}
          >
            <source src={previewVideo} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={thumbnail}
            alt={title}
            fill
            className="object-cover"
            loading="lazy"
            onError={(e) => {
              // Fallback to a placeholder image
              const target = e.target as HTMLImageElement;
              target.src = '/placeholder.svg';
            }}
          />
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Play className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* Loading indicator for video */}
        {previewVideo && showPreview && shouldLoad && !isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
          </div>
        )}
      </div>

      {/* Content Overlay (appears on hover) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-semibold text-lg mb-1 line-clamp-2">
            {title}
          </h3>
          {metadata && (
            <p className="text-gray-300 text-sm line-clamp-2">
              {metadata}
            </p>
          )}
        </div>
      </div>

      {/* Type indicator */}
      <div className="absolute top-2 left-2">
        <span className="px-2 py-1 bg-red-600 text-white text-xs font-medium rounded-full">
          {type.charAt(0).toUpperCase() + type.slice(1)}
        </span>
      </div>
    </div>
  );
}