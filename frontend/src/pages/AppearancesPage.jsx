import React from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ClickableImage } from '../components/Lightbox';
import { FileText, Calendar, MapPin, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';

const AppearancesPage = () => {
  const appearances = [
    {
      id: 1,
      name: "Dangerous Goods 6XXL Festival",
      date: "January 24, 2026",
      venue: "Footscray Park",
      location: "Melbourne, Victoria, Australia",
      description: "Soul Alignment performed at the massive Dangerous Goods 6XXL Festival featuring 4 stages including Techno, Hardstyle, Psytrance, and Groove. Over 21,500 attendees experienced world-class electronic music with European-inspired production.",
      image: "https://images.unsplash.com/photo-1687511844598-165c1fc387cc",
      status: "completed"
    },
    {
      id: 2,
      name: "NYX Festival - AMPED Edition (NYE 2025)",
      date: "December 31, 2025 - January 2, 2026",
      venue: "Mungalli Falls",
      location: "Tropical Far North Queensland, Australia",
      description: "Soul Alignment played at NYX Festival's AMPED New Year's Eve edition, bringing prog, psy, bass, techno, and deep tech sounds to celebrate the new year in a stunning remote location.",
      image: "https://images.unsplash.com/photo-1766336086222-3a3b8c45eea2",
      status: "completed"
    },
    {
      id: 3,
      name: "Lost in Between Festival - Mystical World",
      date: "December 28, 2024 - January 1, 2025",
      venue: "Doodlakine/Kellerberrin",
      location: "Western Australia",
      description: "Five-day music and arts festival featuring psytrance, techno, and drum & bass across three stages. Soul Alignment brought their signature sound to this immersive festival experience with art installations and performers.",
      image: "https://images.unsplash.com/photo-1766336387150-1007c800f1be",
      status: "completed"
    },
    {
      id: 4,
      name: "AURA Music & Arts Festival",
      date: "November 2-5, 2024",
      venue: "Our Friends Farm, Tallarook",
      location: "Victoria, Australia",
      description: "Soul Alignment performed at AURA's 2024 edition, a sold-out electronic music and arts festival featuring psytrance, house, techno, and bass music alongside immersive art installations and community vibes.",
      image: "https://images.unsplash.com/photo-1758587421184-339f385900ef",
      status: "completed"
    },
    {
      id: 5,
      name: "Solana Collective & AustrAliens: SOLANAALIENS",
      date: "July 11, 2025",
      venue: "my aeon, 791 Sydney Road, Brunswick",
      location: "Melbourne, Victoria, Australia",
      description: "Intergalactic psytrance and techno collaboration event. Soul Alignment joined forces with some of Melbourne's finest for a celestial night of hard-hitting psytrance from 9pm to 6am.",
      image: "https://images.unsplash.com/photo-1687511844598-165c1fc387cc",
      status: "completed"
    },
    {
      id: 6,
      name: "Stamina Melbourne 2026",
      date: "January 3, 2026",
      venue: "Banana Alley Vaults, Flinders Street",
      location: "Melbourne, Victoria, Australia",
      description: "Soul Alignment kicked off 2026 with an energetic performance at Stamina Melbourne, delivering peak-time psytrance and hard dance to Melbourne's underground scene.",
      image: "https://images.unsplash.com/photo-1766336387150-1007c800f1be",
      status: "completed"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white" data-testid="appearances-page">
      <Navigation />
      
      {/* Spacer for fixed navigation */}
      <div className="h-20" />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-b from-gray-900/20 to-black">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <FileText className="text-gray-400" size={48} />
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight bg-gradient-to-r from-gray-200 via-white to-gray-400 bg-clip-text text-transparent">
              Past Appearances
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto">
            Past Performances and Event Highlights
          </p>
        </div>
      </section>

      {/* Appearances Content Section */}
      <section className="py-20 md:py-32 bg-black" data-testid="appearances-list">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="space-y-8">
            {appearances.map((appearance) => (
              <div
                key={appearance.id}
                className="bg-[#151515] rounded-lg overflow-hidden border border-white/10 hover:border-gray-400/50 transition-all duration-300"
                data-testid={`appearance-${appearance.id}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
                  {/* Event Image */}
                  {appearance.image && (
                    <div className="lg:col-span-1">
                      <ClickableImage
                        src={appearance.image}
                        alt={appearance.name}
                        className="w-full h-64 lg:h-full object-cover rounded-lg"
                      />
                    </div>
                  )}
                  
                  {/* Event Details */}
                  <div className="lg:col-span-2 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-2xl md:text-3xl font-bold">{appearance.name}</h3>
                        {appearance.status === "completed" && (
                          <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs font-bold uppercase">
                            Past Event
                          </span>
                        )}
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <p className="text-white/80 flex items-center gap-2">
                          <Calendar size={20} className="text-gray-400" />
                          <span className="font-semibold">{appearance.date}</span>
                        </p>
                        <p className="text-white/80 flex items-center gap-2">
                          <MapPin size={20} className="text-gray-400" />
                          <span>{appearance.venue} - {appearance.location}</span>
                        </p>
                      </div>
                      
                      <p className="text-white/70 leading-relaxed">
                        {appearance.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Instagram Reel Section */}
          <div className="mt-16 bg-[#151515] rounded-lg p-8 border border-white/10 text-center">
            <h2 className="text-3xl font-bold mb-6">Latest Performance Highlight</h2>
            <p className="text-white/70 mb-6">
              Check out Soul Alignment's recent performance on Instagram
            </p>
            <a
              href="https://www.instagram.com/reel/DUWxdvREvfy/?igsh=MWFxbjJ1OTIxOTJubQ=="
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 hover:from-purple-500 hover:via-pink-400 hover:to-orange-300 text-white px-8 py-6 rounded-lg uppercase tracking-wider transition-all duration-300 hover:scale-105" data-testid="instagram-reel-btn">
                <ExternalLink size={20} className="mr-2" />
                View Instagram Reel
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Event Flyers Gallery */}
      <section className="py-20 md:py-32 bg-[#151515]" data-testid="flyers-gallery">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold uppercase mb-8 text-center">Event Flyers</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/ec6px8zq_IMG_0472.jpeg"
                alt="Serum Event 1"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/b6p5eb5q_IMG_0473.jpeg"
                alt="Serum Event 2"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/pzxbh9rh_IMG_0474.jpeg"
                alt="Serum Event 3"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/gvxvsl7e_IMG_0475.jpeg"
                alt="Serum Event 4"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/pehr5x6p_IMG_0476.jpeg"
                alt="Serum Event 5"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/b47li9k5_IMG_0477.jpeg"
                alt="Serum Event 6"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/28piqezr_IMG_0479.jpeg"
                alt="Serum Event 7"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/qt75ni6q_IMG_0481.jpeg"
                alt="Serum Event 8"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/r4b7kj57_IMG_0482.jpeg"
                alt="Serum Event 9"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/jbouipmu_IMG_0484.jpeg"
                alt="Serum Event 10"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/fdhpjrmm_IMG_0485.jpeg"
                alt="Serum Event 11"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/1s6dh9o9_IMG_0486.jpeg"
                alt="Serum Event 12"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/9o7djwjh_IMG_0487.jpeg"
                alt="Serum Event 13"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/opuqxh6v_IMG_0488.jpeg"
                alt="Serum Event 14"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-square shadow-xl hover:scale-105 transition-transform duration-300">
              <ClickableImage
                src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/0tx6d67j_IMG_0489.jpeg"
                alt="Serum Event 15"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AppearancesPage;
