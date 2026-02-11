import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, ExternalLink, Clock, Users, Lightbulb, Volume2, Warehouse, Facebook, Instagram } from 'lucide-react';
import { Button } from '../components/ui/button';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ClickableImage } from '../components/Lightbox';
import { serumClubData } from '../data/mock';

const SerumPage = () => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const featureIcons = {
    volume: Volume2,
    light: Lightbulb,
    users: Users,
    cocktail: ExternalLink,
    warehouse: Warehouse,
    clock: Clock
  };

  return (
    <div className="min-h-screen bg-black text-white" data-testid="serum-page">
      <Navigation />
      
      {/* Spacer for fixed navigation */}
      <div className="h-20" />

      {/* Hero Section - Same style as Artist pages */}
      <section className="relative h-screen w-full overflow-hidden">
        <img
          src={serumClubData.hero.image}
          alt="Serum Melbourne"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 15%' }}
          data-testid="serum-hero-image"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 z-10 px-4 md:px-8 pb-12 max-w-7xl mx-auto">
          {/* Serum Logo */}
          <img 
            src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/rcmn3tfa_A45D4B96-101E-4718-9F8C-603610D5C5C4.png"
            alt="Serum Melbourne Logo"
            className="w-[70%] md:w-[60%] lg:w-[45%] max-w-2xl h-auto object-contain mb-4"
            data-testid="serum-logo"
          />
          <p className="text-xl md:text-2xl text-white/90 mb-6">
            {serumClubData.tagline}
          </p>
          
          {/* Social Links */}
          <div className="flex flex-wrap gap-4">
            <a
              href="https://www.eventbrite.com/o/89918573633?aff=ebdsshios"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-gray-300 via-gray-100 to-white hover:from-white hover:via-gray-200 hover:to-gray-300 text-black px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2"
              data-testid="serum-tickets-link"
            >
              <ExternalLink size={20} />
              <span className="font-mono uppercase text-sm tracking-wider">Buy Tickets</span>
            </a>
            <a
              href={serumClubData.socialMedia.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-full hover:bg-white/20 transition-all duration-300 flex items-center gap-2"
              data-testid="serum-instagram-link"
            >
              <Instagram size={20} />
              <span className="font-mono uppercase text-sm tracking-wider">Instagram</span>
            </a>
            <a
              href={serumClubData.socialMedia.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1877F2] text-white px-6 py-3 rounded-full hover:bg-[#1877F2]/90 transition-all duration-300 flex items-center gap-2"
              data-testid="serum-facebook-link"
            >
              <Facebook size={20} />
              <span className="font-mono uppercase text-sm tracking-wider">Facebook</span>
            </a>
          </div>
        </div>
      </section>

      {/* History Section - Our Story */}
      <section className="py-20 md:py-32 bg-black" data-testid="serum-history-section">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold uppercase mb-6 text-center">
              {serumClubData.history.title}
            </h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 text-center">
              {serumClubData.history.content}
            </p>
            
            {/* History Image */}
            <div className="relative overflow-hidden rounded-lg shadow-2xl max-w-2xl mx-auto">
              <ClickableImage
                src={serumClubData.images.history}
                alt="Serum Melbourne History"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
            </div>

            {/* Facebook Reel */}
            <div className="mt-12">
              <div className="bg-[#151515] rounded-lg p-6 shadow-2xl max-w-md mx-auto">
                <a
                  href="https://www.facebook.com/share/r/1DvhVbe2Gj/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="relative aspect-[9/16] rounded-lg overflow-hidden shadow-xl group-hover:scale-105 transition-transform duration-300">
                    <img
                      src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/xa84ibcu_IMG_0469.jpeg"
                      alt="Serum Melbourne Event"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                      <div className="bg-[#1877F2] rounded-full p-6 group-hover:scale-110 transition-transform duration-300">
                        <Facebook size={48} className="text-white" />
                      </div>
                    </div>
                  </div>
                </a>
                <p className="text-center text-white/60 text-sm mt-4">
                  Click to watch on Facebook
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Image Gallery */}
      <section className="py-20 md:py-32 bg-[#151515]" data-testid="serum-gallery-section">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Image Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {serumClubData.images.gallery.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300"
              >
                <ClickableImage
                  src={image}
                  alt={`Serum Nightclub ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambiance & Features Section */}
      <section className="py-20 md:py-32 bg-[#151515]" data-testid="serum-features-section">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase mb-6">
              {serumClubData.ambiance.title}
            </h2>
            <p className="text-lg md:text-xl text-white/80 max-w-4xl mx-auto leading-relaxed">
              {serumClubData.ambiance.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serumClubData.ambiance.features.map((feature, index) => {
              const IconComponent = featureIcons[feature.icon] || ExternalLink;
              return (
                <div
                  key={index}
                  className="bg-black border border-white/10 rounded-lg p-8 hover:border-white/30 transition-all duration-300 hover:-translate-y-2"
                  data-testid={`feature-${index}`}
                >
                  <div className="mb-4">
                    <IconComponent size={40} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-white/70 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Club Atmosphere Photo Showcase */}
      <section className="py-20 md:py-32 bg-black">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {serumClubData.images.ambiance.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-lg shadow-2xl group"
              >
                <ClickableImage
                  src={image}
                  alt={`Serum Atmosphere ${index + 1}`}
                  className="w-full h-[400px] md:h-[500px] object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Information */}
      <section className="py-20 md:py-32 bg-[#151515]" data-testid="serum-contact-section">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-8 max-w-2xl mx-auto">
            {/* Contact */}
            <div className="bg-black rounded-lg p-8">
              <div className="flex items-center gap-3 mb-4">
                <Mail size={32} className="text-white" />
                <h3 className="text-2xl font-bold">Contact</h3>
              </div>
              <p className="text-white/80">{serumClubData.practical.email}</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SerumPage;
