import React from 'react';
import { Instagram, Music, Youtube } from 'lucide-react';
import { soulAlignmentData } from '../data/mock';

const Footer = () => {
  const { about } = soulAlignmentData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#151515] text-white py-12 border-t border-white/10" data-testid="footer">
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
                <a href="/#about" className="text-white/70 hover:text-white transition-colors" data-testid="footer-about-link">
                  About
                </a>
              </li>
              <li>
                <a href="/artist/chelsea" className="text-white/70 hover:text-white transition-colors" data-testid="footer-chelsea-link">
                  Chelsea Banno
                </a>
              </li>
              <li>
                <a href="/artist/joey" className="text-white/70 hover:text-white transition-colors" data-testid="footer-joey-link">
                  Joey Jackson
                </a>
              </li>
              <li>
                <a href="/#appearances" className="text-white/70 hover:text-white transition-colors" data-testid="footer-appearances-link">
                  Upcoming Appearances
                </a>
              </li>
              <li>
                <a href="/serum" className="text-white/70 hover:text-white transition-colors" data-testid="footer-serum-link">
                  Serum Melbourne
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
                href="https://www.instagram.com/soulalignment_official?igsh=a2J1MG9iNmtvY2Zy"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-all duration-300"
                aria-label="Instagram"
                data-testid="footer-instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.tiktok.com/@soulalignment_official?_r=1&_t=ZS-93iyd1N3dhJ"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-all duration-300"
                aria-label="TikTok"
                data-testid="footer-tiktok"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              <a
                href="https://on.soundcloud.com/b4PTqWc0tZXKEJa82Z"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-all duration-300"
                aria-label="SoundCloud"
                data-testid="footer-soundcloud"
              >
                <Music size={20} />
              </a>
              <a
                href="https://youtube.com/@soulalignment_official?si=ML2wfZ376xBaoQuT"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-all duration-300"
                aria-label="YouTube"
                data-testid="footer-youtube"
              >
                <Youtube size={20} />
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
