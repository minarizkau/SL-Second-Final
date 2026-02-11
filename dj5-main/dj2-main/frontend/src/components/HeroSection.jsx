import React from 'react';
import { Button } from './ui/button';
import { soulAlignmentData } from '../data/mock';

const HeroSection = () => {
  const { hero } = soulAlignmentData;

  const handleBookNow = () => {
    // Scroll to events section or navigate to booking page
    const eventsSection = document.getElementById('events');
    if (eventsSection) {
      eventsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full bg-black">
      {/* Text Content Section - Above Video */}
      <div className="relative z-20 pt-32 pb-2 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="space-y-6 max-w-4xl mx-auto text-center">
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <img
                src="https://customer-assets.emergentagent.com/job_music-collective-8/artifacts/0dx77imr_F560DD16-CA62-4514-9394-B4CCCE46344A.png"
                alt="Soul Alignment Logo"
                className="w-full max-w-2xl h-auto"
              />
            </div>
            
            {/* Subtitle */}
            <div className="w-full overflow-hidden px-4">
              <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-bold tracking-wider uppercase text-center" style={{ fontFamily: 'Audiowide, sans-serif', letterSpacing: '0.1em' }}>
                Chelsea Banno and Joey Jackson
              </p>
            </div>
            
            {/* Tagline */}
            <p className="text-base md:text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
              International Psytrance DJ Duo / Music Producers and Owners of Serüm Melbourne - home to Melbourne's Hard Techno, Psytrance, and Hard Dance events
            </p>

            {/* CTA Button */}
            <div className="pt-4">
              <Button
                onClick={handleBookNow}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-black font-bold text-base md:text-lg px-8 py-6 rounded-full font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-2xl"
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* YouTube Video Section */}
      <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden mt-2">
        <div className="absolute inset-0 z-0 bg-black">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube.com/embed/${hero.youtubeVideoId}?autoplay=1&mute=1&controls=1&loop=1&playlist=${hero.youtubeVideoId}&playsinline=1&rel=0`}
            title="Soul Alignment Video"
            allow="autoplay; encrypted-media; accelerometer; gyroscope; picture-in-picture"
            allowFullScreen
            frameBorder="0"
            style={{
              pointerEvents: 'auto',
              width: '100%',
              height: '100%',
            }}
          />
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/70 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
