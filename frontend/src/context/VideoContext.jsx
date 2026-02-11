import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const VideoContext = createContext();

export const useVideo = () => {
  const context = useContext(VideoContext);
  if (!context) {
    throw new Error('useVideo must be used within VideoProvider');
  }
  return context;
};

export const VideoProvider = ({ children }) => {
  const [activeVideoId, setActiveVideoId] = useState(null);
  const location = useLocation();

  // Stop all videos when navigating to a different page
  useEffect(() => {
    setActiveVideoId(null);
  }, [location.pathname]);

  const playVideo = useCallback((videoId) => {
    setActiveVideoId(videoId);
  }, []);

  const stopVideo = useCallback(() => {
    setActiveVideoId(null);
  }, []);

  const isVideoActive = useCallback((videoId) => {
    return activeVideoId === videoId;
  }, [activeVideoId]);

  return (
    <VideoContext.Provider value={{ activeVideoId, playVideo, stopVideo, isVideoActive }}>
      {children}
    </VideoContext.Provider>
  );
};
