import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ExternalLink, Calendar, Users, Lightbulb, Volume2, Warehouse, Facebook, Instagram } from 'lucide-react';
import { Button } from '../components/ui/button';
import Navigation from '../components/Navigation';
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
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      
      {/* Spacer for fixed navigation */}
      <div className="h-20" />

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <img
          src={serumClubData.hero.image}
          alt="Serum Nightclub"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
        
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tight mb-6">
            Serum
          </h1>
          <p className="text-2xl md:text-3xl text-white/90 mb-4">
            {serumClubData.tagline}
          </p>
          <p className="text-lg md:text-xl text-white/70 mb-12 flex items-center gap-2">
            <MapPin size={24} />
            {serumClubData.location}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={serumClubData.eventbriteEmbed}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-lg px-10 py-7 rounded-full font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105">
                <ExternalLink size={24} className="mr-3" />
                Buy Tickets Now
              </Button>
            </a>
            
            {/* Social Links */}
            <a
              href={serumClubData.socialMedia.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-white/10 backdrop-blur-md text-white hover:bg-white/20 text-lg px-10 py-7 rounded-full font-mono uppercase tracking-wider">
                <Instagram size={24} className="mr-3" />
                Instagram
              </Button>
            </a>
            
            <a
              href={serumClubData.socialMedia.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-[#1877F2] hover:bg-[#1877F2]/90 text-white text-lg px-10 py-7 rounded-full font-mono uppercase tracking-wider">
                <Facebook size={24} className="mr-3" />
                Facebook
              </Button>
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/70 rounded-full" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-32 bg-[#151515]">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase mb-8">
              About Serum
            </h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-6">
              {serumClubData.about.description}
            </p>
            <p className="text-lg md:text-xl text-white/70 italic">
              {serumClubData.about.mission}
            </p>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-16">
            {serumClubData.images.gallery.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={image}
                  alt={`Serum Nightclub ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 md:py-32 bg-black">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold uppercase mb-6">
                {serumClubData.history.title}
              </h2>
              <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8">
                {serumClubData.history.content}
              </p>
              
              {/* History Image */}
              <div className="relative overflow-hidden rounded-lg shadow-2xl">
                <img
                  src={serumClubData.images.history}
                  alt="Serum Melbourne History"
                  className="w-full h-[300px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-6">
              {serumClubData.history.milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="flex gap-6 items-start bg-[#151515] p-6 rounded-lg hover:bg-[#1f1f1f] transition-colors duration-300"
                >
                  <div className="text-3xl font-bold text-white/50 min-w-[80px]">
                    {milestone.year}
                  </div>
                  <div className="flex-1">
                    <p className="text-lg text-white/90">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ambiance & Features Section */}
      <section className="py-20 md:py-32 bg-[#151515]">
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
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase mb-12 text-center">
            The Experience
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {serumClubData.images.ambiance.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-lg shadow-2xl group"
              >
                <img
                  src={image}
                  alt={`Serum Atmosphere ${index + 1}`}
                  className="w-full h-[400px] md:h-[500px] object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Information */}
      <section className="py-20 md:py-32 bg-[#151515]">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-bold uppercase mb-12 text-center">
            Plan Your Visit
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Address */}
            <div className="bg-black rounded-lg p-8">
              <div className="flex items-center gap-3 mb-4">
                <MapPin size={32} className="text-white" />
                <h3 className="text-2xl font-bold">Location</h3>
              </div>
              <p className="text-white/80 leading-relaxed">
                {serumClubData.practical.address}
              </p>
            </div>

            {/* Contact */}
            <div className="bg-black rounded-lg p-8">
              <div className="flex items-center gap-3 mb-4">
                <Phone size={32} className="text-white" />
                <h3 className="text-2xl font-bold">Contact</h3>
              </div>
              <p className="text-white/80 mb-2">{serumClubData.practical.phone}</p>
              <p className="text-white/80">{serumClubData.practical.email}</p>
            </div>

            {/* Hours */}
            <div className="bg-black rounded-lg p-8">
              <div className="flex items-center gap-3 mb-4">
                <Clock size={32} className="text-white" />
                <h3 className="text-2xl font-bold">Opening Hours</h3>
              </div>
              <div className="space-y-2 text-white/80">
                <p><strong>Thursday:</strong> {serumClubData.practical.hours.thursday}</p>
                <p><strong>Friday:</strong> {serumClubData.practical.hours.friday}</p>
                <p><strong>Saturday:</strong> {serumClubData.practical.hours.saturday}</p>
              </div>
            </div>

            {/* Age & Dress Code */}
            <div className="bg-black rounded-lg p-8">
              <div className="flex items-center gap-3 mb-4">
                <Users size={32} className="text-white" />
                <h3 className="text-2xl font-bold">Entry</h3>
              </div>
              <p className="text-white/80 mb-2">
                <strong>Age:</strong> {serumClubData.practical.ageRestriction}
              </p>
              <p className="text-white/80">
                <strong>Dress Code:</strong> {serumClubData.practical.dressCode}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold uppercase mb-6">
            Ready for the Experience?
          </h2>
          <p className="text-lg md:text-xl text-white/70 mb-12">
            Join us on the dance floor and become part of Brisbane's electronic music legacy.
          </p>
          <a
            href={serumClubData.eventbriteEmbed}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xl px-12 py-8 rounded-full font-mono uppercase tracking-wider transition-all duration-300 hover:scale-105">
              <ExternalLink size={28} className="mr-3" />
              Buy Tickets Now
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default SerumPage;
