import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { soulAlignmentData } from '../data/mock';

const SerumSection = () => {
  const { serum } = soulAlignmentData;

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-black to-purple-950/20 text-white" id="serum">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center space-y-8">
          {/* Title */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {serum.title}
          </h2>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 font-mono uppercase tracking-wider">
            Melbourne's Underground Electronic Music Sanctuary
          </p>

          {/* Image */}
          <div className="relative rounded-lg overflow-hidden shadow-2xl max-w-4xl mx-auto">
            <img
              src={serum.image}
              alt="Serum Melbourne"
              className="w-full h-[300px] md:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </div>

          {/* CTA Button */}
          <div className="pt-8">
            <a href="/serum">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-lg md:text-xl px-10 py-7 rounded-full font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                <ExternalLink size={24} className="mr-3" />
                Discover Serum Melbourne
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SerumSection;
