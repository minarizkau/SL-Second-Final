import React from 'react';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SoundCloudTracksGrid from '../components/SoundCloudTracksGrid';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { ExternalLink, Music } from 'lucide-react';
import { soulAlignmentData } from '../data/mock';

const Home = () => {
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <HeroSection />
      <AboutSection />
      
      {/* SoundCloud Music Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-black via-purple-950/10 to-black text-white" id="music">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Music className="text-purple-400" size={40} />
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Listen Now
              </h2>
            </div>
            <p className="text-lg md:text-xl text-white/70 font-mono uppercase tracking-wider mb-8">
              Experience Soul Alignment's Latest Mixes & Sets
            </p>

            {/* SoundCloud Profile Button - Above Tracks */}
            <a
              href={soulAlignmentData.soundcloudProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-base md:text-lg px-8 py-6 rounded-full font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                <ExternalLink size={20} className="mr-2" />
                Visit SoundCloud Profile
              </Button>
            </a>
          </div>

          {/* Tracks Grid */}
          <SoundCloudTracksGrid />
        </div>
      </section>
      
      {/* Simple Serum Discovery CTA */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <a href="/serum">
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-lg md:text-xl px-10 py-7 rounded-full font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]">
              <ExternalLink size={24} className="mr-3" />
              Discover Serum Melbourne
            </Button>
          </a>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Home;
