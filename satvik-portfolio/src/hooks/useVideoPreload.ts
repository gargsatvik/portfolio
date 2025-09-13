import { useState, useEffect, useRef } from 'react';

interface UseVideoPreloadOptions {
  enabled: boolean;
  preloadDelay?: number;
}

export function useVideoPreload(options: UseVideoPreloadOptions) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (options.enabled) {
      // Delay loading to improve performance
      timeoutRef.current = setTimeout(() => {
        setShouldLoad(true);
      }, options.preloadDelay || 100);

      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      };
    } else {
      setShouldLoad(false);
      setIsLoaded(false);
    }
  }, [options.enabled, options.preloadDelay]);

  const handleVideoLoad = () => {
    setIsLoaded(true);
  };

  const handleVideoError = () => {
    setIsLoaded(false);
  };

  return {
    shouldLoad,
    isLoaded,
    handleVideoLoad,
    handleVideoError
  };
}