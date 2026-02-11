import React from 'react';
import { Calendar, MapPin, Clock, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { soulAlignmentData } from '../data/mock';

const EventsSection = () => {
  const { upcomingEvents } = soulAlignmentData;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <section className="py-20 md:py-32 bg-[#151515] text-white" id="events">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight mb-4">
            Upcoming Events
          </h2>
          <p className="text-lg md:text-xl text-white/70">
            Join us for unforgettable nights of music and energy
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="bg-[#1f1f1f] rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
            >
              {/* Event Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                {event.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-white text-black px-4 py-1 rounded-full text-xs font-mono uppercase tracking-wider">
                      Featured
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>

              {/* Event Details */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold mb-4 leading-tight">
                  {event.name}
                </h3>

                <div className="space-y-3 mb-6 flex-1">
                  <div className="flex items-start gap-3 text-white/80">
                    <Calendar size={20} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">{formatDate(event.date)}</p>
                      <p className="text-sm text-white/60">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-white/80">
                    <MapPin size={20} className="flex-shrink-0" />
                    <div>
                      <p className="font-medium">{event.venue}</p>
                      <p className="text-sm text-white/60">{event.location}</p>
                    </div>
                  </div>

                  {event.description && (
                    <p className="text-sm text-white/70 leading-relaxed pt-2">
                      {event.description}
                    </p>
                  )}
                </div>

                {/* Ticket Button */}
                {event.ticketLink && (
                  <a
                    href={event.ticketLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-full font-mono uppercase text-sm tracking-wider transition-all duration-300 py-6">
                      <ExternalLink size={16} className="mr-2" />
                      Get Tickets
                    </Button>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
