import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import { soulAlignmentData } from '../data/mock';

const SoundCloudTracksGrid = () => {
  const { soundcloudTracks } = soulAlignmentData;
  const [selectedTrack, setSelectedTrack] = useState(null);

  const openPlayer = (track) => {
    setSelectedTrack(track);
  };

  const closePlayer = () => {
    setSelectedTrack(null);
  };

  return (
    <>
      {/* Tracks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {soundcloudTracks.map((track) => (
          <div
            key={track.id}
            className="group relative bg-[#1f1f1f] rounded-lg overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 cursor-pointer"
            onClick={() => openPlayer(track)}
            data-testid={`track-${track.id}`}
          >
            {/* Thumbnail */}
            <div className="relative aspect-square overflow-hidden">
              <img
                src={track.thumbnail}
                alt={track.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-[0_0_30px_rgba(168,85,247,0.6)]">
                  <Play size={32} className="text-white ml-1" fill="white" />
                </div>
              </div>

              {/* Track Number Badge */}
              <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <span className="text-white text-sm font-mono font-bold">#{track.id}</span>
              </div>
            </div>

            {/* Track Info */}
            <div className="p-5">
              <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-purple-400 transition-colors duration-300">
                {track.title}
              </h3>
              <p className="text-white/60 text-sm font-mono uppercase tracking-wider">
                Soul Alignment
              </p>
            </div>

            {/* Hover Border Effect */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-600/50 rounded-lg pointer-events-none transition-all duration-300" />
          </div>
        ))}
      </div>

      {/* Modal Player */}
      {selectedTrack && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-[200] flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={closePlayer}
        >
          <div 
            className="relative w-full max-w-4xl bg-[#1f1f1f] rounded-2xl overflow-hidden shadow-2xl border-2 border-purple-600/30"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closePlayer}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm hover:bg-black/80 flex items-center justify-center transition-all duration-300 hover:scale-110"
              data-testid="close-player-button"
            >
              <X size={24} className="text-white" />
            </button>

            {/* Track Info Header */}
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-6 border-b border-white/10">
              <h2 className="text-2xl font-bold text-white mb-2">{selectedTrack.title}</h2>
              <p className="text-white/70 font-mono uppercase tracking-wider">Soul Alignment</p>
            </div>

            {/* SoundCloud Embed */}
            <div className="p-6">
              <iframe
                width="100%"
                height="166"
                scrolling="no"
                frameBorder="no"
                allow="autoplay"
                src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(selectedTrack.url)}&color=%238b5cf6&auto_play=true&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true`}
                title={selectedTrack.title}
                className="w-full"
              />
            </div>

            {/* Additional Info */}
            <div className="px-6 pb-6 flex items-center justify-end text-white/60">
              <a
                href={selectedTrack.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 font-mono text-sm uppercase tracking-wider transition-colors duration-300"
              >
                Open in SoundCloud →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SoundCloudTracksGrid;
