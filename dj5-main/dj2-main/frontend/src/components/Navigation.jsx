import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isArtistsOpen, setIsArtistsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsArtistsOpen(false);
  }, [location]);

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-black/95 backdrop-blur-lg border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="text-2xl md:text-3xl font-bold uppercase tracking-tight bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent group-hover:from-purple-300 group-hover:via-pink-300 group-hover:to-purple-300 transition-all duration-300">
              Soul Alignment
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-white/80 hover:text-white transition-colors duration-300 font-medium"
            >
              Home
            </Link>

            {/* Artists Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsArtistsOpen(true)}
              onMouseLeave={() => setIsArtistsOpen(false)}
            >
              <button className="flex items-center gap-1 text-white/80 hover:text-white transition-colors duration-300 font-medium">
                Artists
                <ChevronDown size={16} className={`transition-transform duration-300 ${isArtistsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isArtistsOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-black/95 backdrop-blur-lg border border-white/10 rounded-lg shadow-xl overflow-hidden">
                  <Link
                    to="/artist/chelsea"
                    className="block px-4 py-3 text-white/80 hover:text-white hover:bg-purple-500/20 transition-all duration-300"
                  >
                    Chelsea Banno
                  </Link>
                  <Link
                    to="/artist/joey"
                    className="block px-4 py-3 text-white/80 hover:text-white hover:bg-purple-500/20 transition-all duration-300"
                  >
                    Joey Jackson
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/serum"
              className="text-white/80 hover:text-white transition-colors duration-300 font-medium"
            >
              Serum Melbourne
            </Link>

            <Link
              to="/events"
              className="text-white/80 hover:text-white transition-colors duration-300 font-medium"
            >
              Events
            </Link>

            <a
              href="https://www.eventbrite.com.au/e/serum-presents-klab-ger-laura-king-aus-tickets-1978042312805"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-full px-6 py-2 font-mono uppercase text-sm tracking-wider transition-all duration-300 hover:scale-105">
                Get Tickets
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 py-4 space-y-4">
            <Link
              to="/"
              className="block text-white/80 hover:text-white transition-colors duration-300 py-2 font-medium"
            >
              Home
            </Link>

            <div>
              <button
                onClick={() => setIsArtistsOpen(!isArtistsOpen)}
                className="flex items-center justify-between w-full text-white/80 hover:text-white transition-colors duration-300 py-2 font-medium"
              >
                Artists
                <ChevronDown size={16} className={`transition-transform duration-300 ${isArtistsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isArtistsOpen && (
                <div className="pl-4 mt-2 space-y-2">
                  <Link
                    to="/artist/chelsea"
                    className="block text-white/70 hover:text-white transition-colors duration-300 py-2"
                  >
                    Chelsea Banno
                  </Link>
                  <Link
                    to="/artist/joey"
                    className="block text-white/70 hover:text-white transition-colors duration-300 py-2"
                  >
                    Joey Jackson
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/serum"
              className="block text-white/80 hover:text-white transition-colors duration-300 py-2 font-medium"
            >
              Serum Melbourne
            </Link>

            <Link
              to="/events"
              className="block text-white/80 hover:text-white transition-colors duration-300 py-2 font-medium"
            >
              Events
            </Link>

            <a
              href="https://www.eventbrite.com.au/e/serum-presents-klab-ger-laura-king-aus-tickets-1978042312805"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-full px-6 py-3 font-mono uppercase text-sm tracking-wider">
                Get Tickets
              </Button>
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
