import React, { useState } from 'react';
import { Button } from './ui/button';
import { soulAlignmentData } from '../data/mock';
import BookingForm from './BookingForm';
import YouTubeVideo from './YouTubeVideo';

const HeroSection = () => {
  const { hero } = soulAlignmentData;
  const [showBookingForm, setShowBookingForm] = useState(false);

  const handleBookNow = () => {
    setShowBookingForm(true);
  };

  return (
    <>
    <section className="relative w-full bg-black" data-testid="hero-section">
      {/* Text Content Section - Above Video */}
      <div className="relative z-20 pt-32 pb-2 px-4">
        <div className="container mx-auto max-w-7xl flex flex-col items-center">
          <div className="space-y-6 max-w-4xl mx-auto text-center">
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <img
                src="https://customer-assets.emergentagent.com/job_music-collective-8/artifacts/0dx77imr_F560DD16-CA62-4514-9394-B4CCCE46344A.png"
                alt="Soul Alignment Logo"
                className="w-full max-w-2xl h-auto"
                data-testid="hero-logo"
              />
            </div>
            
            {/* Subtitle */}
            <div className="w-full flex justify-center px-4">
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white font-bold tracking-wider uppercase text-center max-w-full" style={{ fontFamily: 'Audiowide, sans-serif', letterSpacing: '0.05em' }}>
                Chelsea Banno and Joey Jackson
              </p>
            </div>
            
            {/* Tagline */}
            <p className="text-base md:text-lg text-white/80 max-w-3xl mx-auto leading-relaxed text-center px-4">
              International Psytrance DJ Duo / Music Producers and Owners of Serum Melbourne - home to Melbourne's Hard Techno, Psytrance, and Hard Dance events
            </p>

            {/* Social Media Buttons */}
            <div className="pt-6 flex flex-wrap gap-3 justify-center px-4 w-full">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/soulalignment_official?igsh=a2J1MG9iNmtvY2Fy"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 hover:from-purple-500 hover:via-pink-400 hover:to-orange-300 text-white px-6 py-3 rounded-full font-mono uppercase text-sm tracking-wider transition-all duration-300 hover:scale-105 flex items-center gap-2"
                data-testid="hero-instagram-link"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                  <path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                Instagram
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@soulalignment_official?_r=1&_t=ZS-93iyd1N3dhJ"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-full font-mono uppercase text-sm tracking-wider transition-all duration-300 hover:scale-105 flex items-center gap-2 border-2 border-[#00f2ea]"
                data-testid="hero-tiktok-link"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
                TikTok
              </a>

              {/* SoundCloud */}
              <a
                href="https://on.soundcloud.com/b4PTqWc0tZXKEJa82Z"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#ff5500] hover:bg-[#ff5500]/90 text-white px-6 py-3 rounded-full font-mono uppercase text-sm tracking-wider transition-all duration-300 hover:scale-105 flex items-center gap-2"
                data-testid="hero-soundcloud-link"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 17.939h-1v-8.068c.308-.231.639-.429 1-.566v8.634zm3 0h1v-9.224c-.229.265-.443.548-.621.857l-.379-.184v8.551zm-2 0h1v-8.848c-.508-.079-.623-.05-1-.01v8.858zm-4 0h1v-7.02c-.312.458-.555.971-.692 1.535l-.308-.182v5.667zm-3-5.25c-.606.547-1 1.354-1 2.268 0 .914.394 1.721 1 2.268v-4.536zm18.879-.671c-.204-2.837-2.404-5.079-5.117-5.079-1.022 0-1.964.328-2.762.877v10.123h9.089c1.607 0 2.911-1.393 2.911-3.106 0-2.233-2.168-3.772-4.121-2.815zm-16.879-.027c-.302-.024-.526-.03-1 .122v5.689c.446.143.636.138 1 .138v-5.949z"/>
                </svg>
                SoundCloud
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com/@soulalignment_official?si=ML2wfZ376xBaoQuT"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FF0000] hover:bg-[#CC0000] text-white px-6 py-3 rounded-full font-mono uppercase text-sm tracking-wider transition-all duration-300 hover:scale-105 flex items-center gap-2"
                data-testid="hero-youtube-link"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YouTube
              </a>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Button
                onClick={handleBookNow}
                className="bg-gradient-to-r from-gray-300 via-gray-100 to-white hover:from-white hover:via-gray-200 hover:to-gray-300 text-black font-bold text-base md:text-lg px-8 py-6 rounded-full font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-2xl"
                data-testid="hero-book-now-btn"
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* YouTube Video Section */}
      <div className="relative w-full bg-black py-8 mt-2">
        <div className="container mx-auto px-4 max-w-4xl flex justify-center">
          <div className="w-full flex justify-center">
            <div className="w-full max-w-4xl aspect-video rounded-lg overflow-hidden shadow-2xl">
              <YouTubeVideo
                videoId="bjdULWZ2nPI"
                title="Soul Alignment Video"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Booking Form Modal */}
    {showBookingForm && (
      <BookingForm onClose={() => setShowBookingForm(false)} />
    )}
    </>
  );
};

export default HeroSection;
