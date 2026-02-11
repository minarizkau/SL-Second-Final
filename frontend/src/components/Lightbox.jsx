import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

// Lightbox component for viewing images in fullscreen
const Lightbox = ({ isOpen, onClose, imageSrc, imageAlt }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  const lightboxContent = (
    <div 
      className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4"
      onClick={onClose}
      style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
      data-testid="lightbox-overlay"
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-[10000] text-white hover:text-gray-300 transition-colors p-3 bg-black/70 hover:bg-black/90 rounded-full border border-white/20"
        aria-label="Close"
        data-testid="lightbox-close"
      >
        <X size={32} />
      </button>
      
      {/* Image */}
      <img
        src={imageSrc}
        alt={imageAlt || 'Full size image'}
        className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        data-testid="lightbox-image"
      />
    </div>
  );

  return createPortal(lightboxContent, document.body);
};

// Clickable image wrapper component
export const ClickableImage = ({ src, alt, className, isClickable = true, ...props }) => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  if (!isClickable) {
    return <img src={src} alt={alt} className={className} {...props} />;
  }

  return (
    <>
      <img
        src={src}
        alt={alt}
        className={`${className} cursor-pointer hover:opacity-90 transition-opacity`}
        onClick={(e) => {
          e.stopPropagation();
          setIsLightboxOpen(true);
        }}
        data-testid="clickable-image"
        {...props}
      />
      <Lightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        imageSrc={src}
        imageAlt={alt}
      />
    </>
  );
};

export default Lightbox;
