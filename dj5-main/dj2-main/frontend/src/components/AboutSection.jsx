import React from 'react';
import { Instagram, Music } from 'lucide-react';
import { soulAlignmentData } from '../data/mock';

const AboutSection = () => {
  const { about } = soulAlignmentData;

  return (
    <section className="py-20 md:py-32 bg-black text-white" id="about">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Section */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                src={about.image}
                alt="Soul Alignment DJ Equipment"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </div>

          {/* Content Section */}
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight">
              {about.title}
            </h2>
            
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              {about.bio}
            </p>

            {/* Meet the Artists */}
            <div className="pt-6">
              <h3 className="text-xl font-bold uppercase mb-4">Meet the Artists</h3>
              <div className="flex flex-wrap gap-4">
                <a
                  href="/artist/chelsea"
                  className="bg-[#F59E0B] hover:bg-[#D97706] text-black px-6 py-3 rounded-full font-semibold uppercase text-sm tracking-wider transition-all duration-300 hover:scale-105 shadow-lg w-48 text-center"
                >
                  Chelsea Banno
                </a>
                <a
                  href="/artist/joey"
                  className="bg-[#F59E0B] hover:bg-[#D97706] text-black px-6 py-3 rounded-full font-semibold uppercase text-sm tracking-wider transition-all duration-300 hover:scale-105 shadow-lg w-48 text-center"
                >
                  Joey Jackson
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-4 pt-6">
              <a
                href={about.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-6 py-3 rounded-full font-mono uppercase text-sm tracking-wider transition-all duration-300 hover:scale-105"
              >
                <Instagram size={20} />
                Instagram
              </a>
              
              <a
                href={about.socialLinks.soundcloud}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#ff5500] hover:bg-[#ff5500]/90 text-white px-6 py-3 rounded-full font-mono uppercase text-sm tracking-wider transition-all duration-300 hover:scale-105"
              >
                <Music size={20} />
                SoundCloud
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
