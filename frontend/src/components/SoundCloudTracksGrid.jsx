import React from 'react';
import { soulAlignmentData } from '../data/mock';

const SoundCloudTracksGrid = () => {
  const { soundcloudTracks } = soulAlignmentData;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-testid="soundcloud-tracks-grid">
      {soundcloudTracks.map((track) => (
        <div
          key={track.id}
          className="bg-[#1f1f1f] rounded-lg overflow-hidden shadow-xl border border-white/10 hover:border-gray-400/50 transition-all duration-300"
          data-testid={`track-${track.id}`}
        >
          {/* Track Title */}
          <div className="p-5 border-b border-white/10">
            <h3 className="text-lg font-bold text-white mb-1">
              {track.title}
            </h3>
            <p className="text-white/60 text-sm font-mono uppercase tracking-wider">
              Soul Alignment
            </p>
          </div>

          {/* SoundCloud Embed */}
          <div className="p-5">
            <iframe
              width="100%"
              height="166"
              scrolling="no"
              frameBorder="no"
              allow="autoplay"
              src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(track.url)}&color=%23c0c0c0&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false`}
              title={track.title}
              className="w-full"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SoundCloudTracksGrid;
