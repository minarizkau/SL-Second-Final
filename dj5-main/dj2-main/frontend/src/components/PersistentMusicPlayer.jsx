import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';
import { useMusicPlayer } from '../context/MusicPlayerContext';

const PersistentMusicPlayer = () => {
  const { isPlaying, isMuted, isReady, togglePlay, toggleMute, setVolume } = useMusicPlayer();
  const [volume, setVolumeState] = useState(50);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleVolumeChange = (e) => {
    const newVolume = parseInt(e.target.value);
    setVolumeState(newVolume);
    setVolume(newVolume);
    if (newVolume === 0 && !isMuted) {
      toggleMute();
    } else if (newVolume > 0 && isMuted) {
      toggleMute();
    }
  };

  if (!isReady) {
    return null;
  }

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {/* Floating Music Control */}
      <div
        className={`bg-gradient-to-r from-purple-600 to-pink-600 backdrop-blur-lg rounded-full shadow-2xl transition-all duration-300 ${
          isExpanded ? 'px-6 py-4 w-64' : 'p-4 w-16 h-16'
        }`}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <div className="flex items-center gap-4">
          {/* Play/Pause Button */}
          <button
            onClick={togglePlay}
            className="text-white hover:scale-110 transition-transform duration-300 flex-shrink-0"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={24} fill="white" /> : <Play size={24} fill="white" />}
          </button>

          {/* Expanded Controls */}
          {isExpanded && (
            <>
              {/* Volume Control */}
              <div className="flex items-center gap-2 flex-1">
                <button
                  onClick={toggleMute}
                  className="text-white hover:scale-110 transition-transform duration-300"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="flex-1 h-1 bg-white/30 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, white ${isMuted ? 0 : volume}%, rgba(255,255,255,0.3) ${isMuted ? 0 : volume}%)`,
                  }}
                />
              </div>

              {/* Now Playing Indicator */}
              <div className="flex items-center gap-2 text-white text-sm">
                <Music size={16} />
                <span className="whitespace-nowrap">Soul Alignment</span>
              </div>
            </>
          )}
        </div>

        {/* Pulsing Animation when Playing */}
        {isPlaying && !isExpanded && (
          <div className="absolute inset-0 rounded-full bg-white/20 animate-ping" />
        )}
      </div>

      {/* Tooltip */}
      {!isExpanded && (
        <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-black/90 text-white text-xs rounded-md whitespace-nowrap pointer-events-none">
          {isPlaying ? 'Now Playing' : 'Paused'}: Soul Alignment
        </div>
      )}
    </div>
  );
};

export default PersistentMusicPlayer;
