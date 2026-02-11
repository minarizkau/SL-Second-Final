import React, { useEffect } from 'react';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SoundCloudTracksGrid from '../components/SoundCloudTracksGrid';
import Footer from '../components/Footer';
import YouTubeVideo from '../components/YouTubeVideo';
import { ClickableImage } from '../components/Lightbox';
import { Button } from '../components/ui/button';
import { ExternalLink, Music, Calendar, MapPin, Clock } from 'lucide-react';
import { soulAlignmentData } from '../data/mock';

const Home = () => {
  // Handle hash scrolling when navigating to home page with a hash
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const elementId = hash.replace('#', '');
      // Delay to ensure page content is fully rendered
      setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    }
  }, []);

  return (
    <div className="min-h-screen bg-black" data-testid="home-page">
      <Navigation />
      <HeroSection />
      <AboutSection />
      
      {/* Featured Video Section */}
      <section className="py-12 md:py-16 bg-black text-white">
        <div className="container mx-auto px-4 max-w-4xl flex justify-center">
          <div className="w-full flex justify-center">
            <div className="w-full max-w-4xl aspect-video rounded-lg overflow-hidden shadow-2xl">
              <YouTubeVideo
                videoId="SR36dch_VZA"
                title="Soul Alignment Featured Video"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Upcoming Appearances Section */}
      <section className="py-20 md:py-32 bg-[#151515] text-white" id="appearances" data-testid="appearances-section">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-center mb-16">
            Upcoming Appearances
          </h2>
          
          <div className="space-y-8">
            {soulAlignmentData.upcomingEvents.filter(event => new Date(event.date) >= new Date()).sort((a, b) => new Date(a.date) - new Date(b.date)).map((event) => (
              <div
                key={event.id}
                className="bg-black rounded-lg overflow-hidden border border-white/10 hover:border-gray-400/50 transition-all duration-300"
                data-testid={`event-card-${event.id}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
                  {/* Event Image */}
                  {event.image && (
                    <div className="lg:col-span-1">
                      <ClickableImage
                        src={event.image}
                        alt={event.name}
                        className="w-full h-64 lg:h-full object-cover rounded-lg"
                      />
                    </div>
                  )}
                  
                  {/* Event Details */}
                  <div className="lg:col-span-2 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-4">{event.name}</h3>
                      <div className="space-y-2 mb-4">
                        <p className="text-white/80 flex items-center gap-2">
                          <Calendar size={20} className="text-gray-400" />
                          <span className="font-semibold">
                            {event.date === "2026-04-01" ? "April 2026 (TBA)" : 
                             event.date === "2026-06-19" ? "June 19-22, 2026" :
                             new Date(event.date).toLocaleDateString('en-US', { 
                               weekday: 'long', 
                               year: 'numeric', 
                               month: 'long', 
                               day: 'numeric' 
                             })}
                          </span>
                        </p>
                        <p className="text-white/80 flex items-center gap-2">
                          <MapPin size={20} className="text-gray-400" />
                          <span>{event.venue} - {event.location}</span>
                        </p>
                        {event.time && event.time !== "TBA" && event.time !== "All Weekend" && (
                          <p className="text-white/80 flex items-center gap-2">
                            <Clock size={20} className="text-gray-400" />
                            <span>{event.time}</span>
                          </p>
                        )}
                      </div>
                      <p className="text-white/70 leading-relaxed mb-6">
                        {event.description}
                      </p>
                    </div>
                    
                    {/* Buy Tickets Button */}
                    {event.ticketLink && event.ticketLink !== "#" && (
                      <div>
                        <a
                          href={event.ticketLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button className="bg-gradient-to-r from-gray-300 via-gray-100 to-white hover:from-white hover:via-gray-200 hover:to-gray-300 text-black py-6 px-8 rounded-lg uppercase tracking-wider transition-all duration-300 hover:scale-105">
                            <ExternalLink size={20} className="mr-2" />
                            Buy Tickets
                          </Button>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* SoundCloud Music Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-black via-purple-950/10 to-black text-white" id="music" data-testid="music-section">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Music className="text-gray-400" size={40} />
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight bg-gradient-to-r from-gray-200 via-white to-gray-400 bg-clip-text text-transparent">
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
              <Button className="bg-gradient-to-r from-gray-300 via-gray-100 to-white hover:from-white hover:via-gray-200 hover:to-gray-300 text-black text-base md:text-lg px-8 py-6 rounded-full font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(192,192,192,0.5)]">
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
            <Button className="bg-gradient-to-r from-gray-300 via-gray-100 to-white hover:from-white hover:via-gray-200 hover:to-gray-300 text-black text-lg md:text-xl px-10 py-7 rounded-full font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(192,192,192,0.5)]" data-testid="discover-serum-btn">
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
