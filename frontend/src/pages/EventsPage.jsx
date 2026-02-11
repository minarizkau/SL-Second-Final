import React from 'react';
import { Calendar, MapPin, Clock, ExternalLink, Music } from 'lucide-react';
import { Button } from '../components/ui/button';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ClickableImage } from '../components/Lightbox';
import { serumClubData } from '../data/mock';

const EventsPage = () => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Filter events based on current date
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset time to start of day

  const upcomingEvents = serumClubData.upcomingEvents.filter(event => {
    const eventDate = new Date(event.date);
    return eventDate >= today;
  });

  const pastEvents = [
    ...serumClubData.upcomingEvents.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate < today;
    }),
    ...serumClubData.pastEvents
  ].sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by most recent first

  return (
    <div className="min-h-screen bg-black text-white" data-testid="events-page">
      <Navigation />
      
      {/* Spacer for fixed navigation */}
      <div className="h-20" />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-b from-gray-900/20 to-black">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Music className="text-gray-400" size={48} />
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight bg-gradient-to-r from-gray-200 via-white to-gray-400 bg-clip-text text-transparent">
              Events
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto">
            Experience the best in psytrance, hard techno, and hard dance at Serum Melbourne
          </p>
        </div>
      </section>

      {/* Upcoming Events Section */}
      {upcomingEvents.length > 0 && (
        <section className="py-20 md:py-32 bg-black" data-testid="upcoming-events-section">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase mb-12 text-center">
              Upcoming Events
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-[#151515] rounded-lg overflow-hidden hover:scale-[1.02] transition-transform duration-300 border border-white/10 hover:border-gray-400/50"
                  data-testid={`upcoming-event-${event.id}`}
                >
                  {/* Event Image */}
                  <div className="relative h-64 overflow-hidden">
                    <ClickableImage
                      src={event.image}
                      alt={event.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />
                    
                    {/* Featured Badge */}
                    {event.featured && (
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-gray-300 via-gray-100 to-white text-black px-4 py-2 rounded-full text-sm font-bold uppercase">
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Event Details */}
                  <div className="p-6 space-y-4">
                    <h3 className="text-2xl font-bold">{event.name}</h3>
                    
                    <div className="flex items-center gap-2 text-white/70">
                      <Calendar size={20} />
                      <span>{formatDate(event.date)}</span>
                    </div>

                    <div className="flex items-center gap-2 text-white/70">
                      <Clock size={20} />
                      <span>{event.time}</span>
                    </div>

                    <p className="text-white/80 leading-relaxed">
                      {event.description}
                    </p>

                    <a
                      href={event.ticketLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <Button className="w-full bg-gradient-to-r from-gray-300 via-gray-100 to-white hover:from-white hover:via-gray-200 hover:to-gray-300 text-black py-6 rounded-lg uppercase tracking-wider transition-all duration-300 hover:scale-105">
                        <ExternalLink size={20} className="mr-2" />
                        Get Tickets
                      </Button>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* No Upcoming Events Message */}
      {upcomingEvents.length === 0 && (
        <section className="py-20 md:py-32 bg-black">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <div className="bg-[#151515] rounded-lg p-12 border border-white/10">
              <Calendar size={64} className="mx-auto mb-6 text-gray-400" />
              <h2 className="text-3xl font-bold mb-4">No Upcoming Events</h2>
              <p className="text-white/70 text-lg">
                Check back soon for new events or follow us on social media for announcements!
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Past Events Section */}
      {pastEvents.length > 0 && (
        <section className="py-20 md:py-32 bg-[#151515]" data-testid="past-events-section">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase mb-12 text-center">
              Past Events
            </h2>

            <div className="space-y-6">
              {pastEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-black rounded-lg p-6 border border-white/10 hover:border-white/20 transition-all duration-300"
                  data-testid={`past-event-${event.id}`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                    <div>
                      <div className="text-gray-400 font-bold text-sm uppercase mb-1">
                        {formatDate(event.date)}
                      </div>
                      <div className="text-white/60 text-sm">{event.time}</div>
                    </div>
                    
                    <div className="md:col-span-2">
                      <h3 className="text-xl font-bold mb-2">{event.name}</h3>
                      <p className="text-white/70 text-sm">{event.description}</p>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center justify-end gap-2 text-white/60">
                        <MapPin size={16} />
                        <span className="text-sm">{event.venue || 'Serum Melbourne'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default EventsPage;
