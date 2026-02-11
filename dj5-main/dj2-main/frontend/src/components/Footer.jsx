import React from 'react';
import { Instagram, Music } from 'lucide-react';
import { soulAlignmentData } from '../data/mock';

const Footer = () => {
  const { about, serum } = soulAlignmentData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#151515] text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">
              Soul Alignment
            </h3>
            <p className="text-white/70 text-sm">
              Melbourne's premier DJ duo elevating dance floors with infectious energy and curated sets.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-white/70 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#events" className="text-white/70 hover:text-white transition-colors">
                  Upcoming Events
                </a>
              </li>
              <li>
                <a href="#serum" className="text-white/70 hover:text-white transition-colors">
                  Serum Melbourne
                </a>
              </li>
              <li>
                <a href="/artist/chelsea" className="text-white/70 hover:text-white transition-colors">
                  Chelsea Banno
                </a>
              </li>
              <li>
                <a href="/artist/joey" className="text-white/70 hover:text-white transition-colors">
                  Joey Jackson
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold uppercase tracking-wide">
              Connect With Us
            </h4>
            <div className="flex flex-wrap gap-4">
              <a
                href={about.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={about.socialLinks.soundcloud}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-all duration-300"
                aria-label="SoundCloud"
              >
                <Music size={20} />
              </a>
            </div>
            <p className="text-white/60 text-sm pt-4">
              Now Playing: Soul Alignment @ NYX Festival 2025
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 text-center text-white/60 text-sm">
          <p>&copy; {currentYear} Soul Alignment. All rights reserved. | Resident DJs at Serum Melbourne</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
