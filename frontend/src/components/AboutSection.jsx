import React from 'react';
import { soulAlignmentData } from '../data/mock';

const AboutSection = () => {
  const { about } = soulAlignmentData;

  return (
    <section className="py-20 md:py-32 bg-black text-white" id="about" data-testid="about-section">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Section */}
          <div className="order-2 lg:order-1 flex justify-center">
            <div className="relative rounded-full overflow-hidden shadow-2xl w-[400px] h-[400px] md:w-[500px] md:h-[500px]">
              <img
                src={about.image}
                alt="Soul Alignment DJ Equipment"
                className="w-full h-full object-cover"
                data-testid="about-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </div>

          {/* Content Section */}
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight">
              <div>About</div>
              <div>Soul Alignment</div>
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
                  className="bg-gradient-to-r from-gray-400 to-gray-300 hover:from-gray-300 hover:to-gray-400 text-black px-6 py-3 rounded-full font-bold uppercase text-sm tracking-wider transition-all duration-300 hover:scale-105 shadow-lg w-48 text-center"
                  data-testid="about-chelsea-link"
                >
                  Chelsea Banno
                </a>
                <a
                  href="/artist/joey"
                  className="bg-gradient-to-r from-gray-400 to-gray-300 hover:from-gray-300 hover:to-gray-400 text-black px-6 py-3 rounded-full font-bold uppercase text-sm tracking-wider transition-all duration-300 hover:scale-105 shadow-lg w-48 text-center"
                  data-testid="about-joey-link"
                >
                  Joey Jackson
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
