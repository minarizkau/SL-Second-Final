import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Instagram, Music, Youtube, Calendar, MapPin, Mail } from 'lucide-react';
import { Button } from '../components/ui/button';
import BookingForm from '../components/BookingForm';
import Navigation from '../components/Navigation';
import YouTubeVideo from '../components/YouTubeVideo';
import { ClickableImage } from '../components/Lightbox';
import { artistsData } from '../data/mock';

const ArtistPage = () => {
  const { artistId } = useParams();
  const artist = artistsData[artistId];
  const [showBookingForm, setShowBookingForm] = useState(false);

  if (!artist) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center" data-testid="artist-not-found">
        <Navigation />
        <div className="text-center mt-20">
          <h1 className="text-4xl font-bold mb-4">Artist Not Found</h1>
          <Link to="/">
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-full">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-black text-white" data-testid={`artist-page-${artistId}`}>
      <Navigation />
      
      {/* Spacer for fixed navigation */}
      <div className="h-20" />

      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[90vh] lg:h-[95vh] w-full overflow-hidden">
        <img
          src={artist.heroImage}
          alt={artist.name}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 25%' }}
          data-testid="artist-hero-image"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        <div className="relative z-10 h-full flex flex-col justify-end px-4 md:px-8 pb-12 max-w-7xl mx-auto">
          <p className="text-white/80 text-lg md:text-xl mb-2 font-mono uppercase tracking-wider">
            {artist.role}
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tight mb-4" data-testid="artist-name">
            {artist.name}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-6">
            {artist.tagline}
          </p>
          
          {/* Social Links */}
          <div className="flex flex-wrap gap-4">
            <a
              href={artist.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-gray-300 via-gray-100 to-white hover:from-white hover:via-gray-200 hover:to-gray-300 text-black px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2"
              data-testid="artist-instagram-link"
            >
              <Instagram size={20} />
              <span className="font-mono uppercase text-sm tracking-wider">Instagram</span>
            </a>
            <a
              href={artist.socialLinks.soundcloud}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ff5500] text-white px-6 py-3 rounded-full hover:bg-[#ff5500]/90 transition-all duration-300 flex items-center gap-2"
              data-testid="artist-soundcloud-link"
            >
              <Music size={20} />
              <span className="font-mono uppercase text-sm tracking-wider">SoundCloud</span>
            </a>
          </div>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-20 bg-[#151515]" data-testid="artist-bio-section">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold uppercase mb-6">Biography</h2>
              <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8">
                {artist.bio}
              </p>
              
              {/* Specialties */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold uppercase mb-4">Specialties</h3>
                <div className="flex flex-wrap gap-3">
                  {artist.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="bg-white text-black px-5 py-2 rounded-full text-sm font-mono font-bold uppercase tracking-wider"
                      data-testid={`specialty-${index}`}
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h3 className="text-2xl font-bold uppercase mb-4">Achievements</h3>
                <ul className="space-y-3">
                  {artist.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start gap-3 text-white/80">
                      <span className="text-white mt-1">•</span>
                      <span className="text-lg">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Photo Grid */}
            <div className="grid grid-cols-2 gap-4">
              {artist.images.map((image, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300"
                >
                  <ClickableImage
                    src={image}
                    alt={`${artist.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DJ Style Section (Joey only) */}
      {artist.djStyle && (
        <section className="py-20 bg-[#151515]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold uppercase mb-6">
                {artist.djStyle.title}
              </h2>
              <p className="text-lg md:text-xl text-white/80 leading-relaxed">
                {artist.djStyle.description}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Production Section (Joey only) */}
      {artist.production && (
        <section className="py-20 bg-black">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold uppercase mb-6">
                {artist.production.title}
              </h2>
              <p className="text-lg md:text-xl text-white/80 leading-relaxed">
                {artist.production.description}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Venue Ownership Section (Joey only) */}
      {artist.venueOwnership && (
        <section className="py-20 bg-[#151515]">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold uppercase mb-6 text-center">
                {artist.venueOwnership.venue}
              </h2>
              <p className="text-xl text-center text-white/70 mb-8">{artist.venueOwnership.role}</p>
              <p className="text-lg md:text-xl text-white/80 leading-relaxed">
                {artist.venueOwnership.description}
              </p>
              <div className="text-center mt-8">
                <a href="/serum">
                  <Button className="bg-gradient-to-r from-gray-300 via-gray-100 to-white hover:from-white hover:via-gray-200 hover:to-gray-300 text-black font-bold rounded-full px-8 py-6 text-lg uppercase tracking-wider transition-all duration-300 hover:scale-105" data-testid="visit-serum-btn">
                    Visit Serum Melbourne Page
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Music Section */}
      <section className="py-20 bg-black" data-testid="artist-music-section">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-bold uppercase mb-12 text-center">
            {artist.id === 'chelsea' ? 'Listen to Sounds by Chelsea' : 'Listen to the Sound'}
          </h2>
          
          <div className="space-y-12">
            {/* SoundCloud Section */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold uppercase mb-4 flex items-center gap-3">
                <Music size={28} className="text-[#ff5500]" />
                SoundCloud Tracks
              </h3>
              <div className="bg-[#151515] p-6 rounded-lg">
                <p className="text-white/70 mb-4">
                  Check out the latest mixes and tracks on SoundCloud
                </p>
                <a
                  href={artist.socialLinks.soundcloud}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <Button className="bg-[#ff5500] text-white hover:bg-[#ff5500]/90 rounded-full px-8 py-6 text-lg">
                    <Music size={20} className="mr-2" />
                    Visit SoundCloud Profile
                  </Button>
                </a>
              </div>
            </div>

            {/* YouTube Videos Section */}
            {artist.youtubeVideos && artist.youtubeVideos.length > 0 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold uppercase mb-4 flex items-center gap-3">
                  <Youtube size={28} className="text-red-600" />
                  {artist.id === 'chelsea' ? "Chelsea Banno's Sets" : "Joey Jackson's Sets"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {artist.youtubeVideos.map((video) => (
                    <div key={video.id} className="rounded-lg overflow-hidden shadow-2xl bg-[#151515]">
                      <YouTubeVideo
                        videoId={video.id}
                        title={video.title}
                        className="w-full h-[300px]"
                      />
                      <div className="p-4">
                        <p className="text-white/80 text-sm">{video.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Past Performances */}
      <section className="py-20 bg-[#151515]" data-testid="artist-performances-section">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-bold uppercase mb-12 text-center">
            Past Performances
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artist.pastPerformances.map((performance) => (
              <div
                key={performance.id}
                className="bg-black border border-white/10 rounded-lg p-6 hover:border-white/30 transition-all duration-300"
                data-testid={`performance-${performance.id}`}
              >
                <h3 className="text-xl font-bold mb-3">{performance.event}</h3>
                <div className="space-y-2 text-white/70">
                  <div className="flex items-center gap-2">
                    <Calendar size={18} />
                    <span>{formatDate(performance.date)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={18} />
                    <span>{performance.venue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={18} />
                    <span className="text-sm">{performance.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-20 bg-black" data-testid="artist-booking-section">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold uppercase mb-6">
            Book {artist.name.split(' ')[0]}
          </h2>
          <p className="text-lg md:text-xl text-white/70 mb-12">
            Interested in booking for your event? Get in touch and let's create something unforgettable.
          </p>
          
          {!showBookingForm ? (
            <Button
              onClick={() => setShowBookingForm(true)}
              className="bg-gradient-to-r from-gray-300 via-gray-100 to-white hover:from-white hover:via-gray-200 hover:to-gray-300 text-black text-lg px-8 py-6 rounded-full font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105"
              data-testid="open-booking-form-btn"
            >
              <Mail size={24} className="mr-3" />
              Open Booking Form
            </Button>
          ) : (
            <BookingForm artistName={artist.name} onClose={() => setShowBookingForm(false)} />
          )}
        </div>
      </section>
    </div>
  );
};

export default ArtistPage;
