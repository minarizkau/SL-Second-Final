import React, { useRef, useEffect, useState } from 'react';
import { useVideo } from '../context/VideoContext';

const YouTubeVideo = ({ videoId, title, className }) => {
  const iframeRef = useRef(null);
  const { activeVideoId, playVideo, isVideoActive } = useVideo();
  const [isPlaying, setIsPlaying] = useState(false);
  const uniqueId = `youtube-${videoId}`;

  // Generate the embed URL with enablejsapi for control
  const getEmbedUrl = () => {
    const isActive = isVideoActive(uniqueId);
    // If this video is active, allow autoplay; otherwise, don't autoplay
    const autoplay = isActive && isPlaying ? 1 : 0;
    return `https://www.youtube.com/embed/${videoId}?enablejsapi=1&controls=1&rel=0&modestbranding=1&autoplay=${autoplay}`;
  };

  // Stop this video when another video becomes active
  useEffect(() => {
    if (activeVideoId && activeVideoId !== uniqueId) {
      setIsPlaying(false);
      // Force iframe reload to stop the video
      if (iframeRef.current) {
        const currentSrc = iframeRef.current.src;
        iframeRef.current.src = currentSrc.replace(/autoplay=1/g, 'autoplay=0');
      }
    }
  }, [activeVideoId, uniqueId]);

  const handlePlay = () => {
    playVideo(uniqueId);
    setIsPlaying(true);
  };

  return (
    <div className={`relative ${className || ''}`} data-testid={`youtube-video-${videoId}`}>
      <iframe
        ref={iframeRef}
        className="w-full h-full"
        src={getEmbedUrl()}
        title={title || 'YouTube Video'}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        frameBorder="0"
        onLoad={() => {
          // When iframe loads and user clicks play
        }}
        onClick={handlePlay}
      />
      {/* Invisible overlay to detect play clicks */}
      {!isVideoActive(uniqueId) && (
        <div 
          className="absolute inset-0 cursor-pointer"
          onClick={handlePlay}
        />
      )}
    </div>
  );
};

export default YouTubeVideo;
