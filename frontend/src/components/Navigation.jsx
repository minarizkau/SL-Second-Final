import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isArtistsOpen, setIsArtistsOpen] = useState(false);
  const [isSerumOpen, setIsSerumOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsArtistsOpen(false);
    setIsSerumOpen(false);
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
    setIsMenuOpen(false);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsArtistsOpen(false);
    setIsSerumOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? 'bg-black/95 backdrop-blur-lg border-b border-white/10'
          : 'bg-transparent'
      }`}
      data-testid="navigation"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group" onClick={closeMenu} data-testid="nav-logo">
            <img 
              src="https://customer-assets.emergentagent.com/job_django-starter-1/artifacts/8k9v493c_6642C4F0-3C69-4CB7-91BE-C0626389AFCA.png"
              alt="Soul Alignment"
              className="h-48 md:h-64 lg:h-80 w-auto transition-all duration-300 group-hover:opacity-80"
            />
          </Link>

          {/* Menu Toggle Button - Works for both desktop and mobile */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors duration-300"
            aria-label="Toggle menu"
            data-testid="menu-toggle"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Dropdown Menu - Same for desktop and mobile */}
        {isMenuOpen && (
          <div className="absolute right-4 top-full mt-2 w-64 bg-black/95 backdrop-blur-lg border border-white/10 rounded-lg shadow-xl overflow-hidden" data-testid="nav-menu">
            <div className="py-2">
              <Link
                to="/"
                className="block px-4 py-3 text-white/80 hover:text-white hover:bg-gray-500/20 transition-all duration-300 font-medium"
                onClick={closeMenu}
                data-testid="nav-home"
              >
                Home
              </Link>

              {/* The Artists Submenu */}
              <div>
                <div
                  onClick={() => setIsArtistsOpen(!isArtistsOpen)}
                  className="flex items-center justify-between px-4 py-3 text-white/80 hover:text-white hover:bg-gray-500/20 transition-all duration-300 font-medium cursor-pointer"
                  data-testid="nav-artists-toggle"
                >
                  The Artists
                  <ChevronRight size={16} className={`transition-transform duration-300 ${isArtistsOpen ? 'rotate-90' : ''}`} />
                </div>
                
                {isArtistsOpen && (
                  <div className="bg-white/5">
                    <Link
                      to="/artist/chelsea"
                      className="block px-6 py-2 text-white/70 hover:text-white hover:bg-gray-500/20 transition-all duration-300"
                      onClick={closeMenu}
                      data-testid="nav-chelsea"
                    >
                      Chelsea Banno
                    </Link>
                    <Link
                      to="/artist/joey"
                      className="block px-6 py-2 text-white/70 hover:text-white hover:bg-gray-500/20 transition-all duration-300"
                      onClick={closeMenu}
                      data-testid="nav-joey"
                    >
                      Joey Jackson
                    </Link>
                  </div>
                )}
              </div>

              <span
                onClick={() => scrollToSection('appearances')}
                className="block px-4 py-3 text-white/80 hover:text-white hover:bg-gray-500/20 transition-all duration-300 font-medium cursor-pointer"
                data-testid="nav-upcoming"
              >
                Upcoming Appearances
              </span>

              <Link
                to="/appearances"
                className="block px-4 py-3 text-white/80 hover:text-white hover:bg-gray-500/20 transition-all duration-300 font-medium"
                onClick={closeMenu}
                data-testid="nav-past-appearances"
              >
                Past Appearances
              </Link>

              {/* Serum Melbourne Submenu */}
              <div>
                <div
                  onClick={() => setIsSerumOpen(!isSerumOpen)}
                  className="flex items-center justify-between px-4 py-3 text-white/80 hover:text-white hover:bg-gray-500/20 transition-all duration-300 font-medium cursor-pointer"
                  data-testid="nav-serum-toggle"
                >
                  Serum Melbourne
                  <ChevronRight size={16} className={`transition-transform duration-300 ${isSerumOpen ? 'rotate-90' : ''}`} />
                </div>
                
                {isSerumOpen && (
                  <div className="bg-white/5">
                    <Link
                      to="/serum"
                      className="block px-6 py-2 text-white/70 hover:text-white hover:bg-gray-500/20 transition-all duration-300"
                      onClick={closeMenu}
                      data-testid="nav-about-serum"
                    >
                      About Serum
                    </Link>
                    <Link
                      to="/events"
                      className="block px-6 py-2 text-white/70 hover:text-white hover:bg-gray-500/20 transition-all duration-300"
                      onClick={closeMenu}
                      data-testid="nav-events"
                    >
                      Events
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
