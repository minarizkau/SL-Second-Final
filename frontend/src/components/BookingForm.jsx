import React, { useState } from 'react';
import { X, Send, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import axios from 'axios';

const BookingForm = ({ artistName, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    venue: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const backendUrl = process.env.REACT_APP_BACKEND_URL;
      await axios.post(`${backendUrl}/api/bookings`, {
        ...formData,
        artistName: artistName || 'Soul Alignment'
      });
      
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          eventType: '',
          eventDate: '',
          venue: '',
          message: ''
        });
      }, 3000);
    } catch (err) {
      console.error('Booking submission error:', err);
      setError('Failed to submit booking. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" data-testid="booking-success">
        <div className="bg-[#151515] rounded-lg p-8 max-w-2xl mx-auto text-center border border-white/10">
          <div className="mb-6">
            <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-2">Thank You!</h3>
            <p className="text-white/70 text-lg">
              Your booking inquiry has been received. We'll get back to you within 24 hours.
            </p>
          </div>
          <Button
            onClick={onClose}
            className="bg-white text-black hover:bg-white/90 rounded-full px-8 py-6"
            data-testid="booking-close-btn"
          >
            Close
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto" data-testid="booking-form-modal">
      <div className="bg-[#151515] rounded-lg p-8 max-w-2xl w-full mx-auto relative border border-white/10 my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
          aria-label="Close form"
          data-testid="booking-form-close"
        >
          <X size={24} />
        </button>

        <h3 className="text-3xl font-bold mb-6 text-center">
          Book {artistName || 'Soul Alignment'}
        </h3>
        
        {error && (
          <div className="mb-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-center">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6" data-testid="booking-form">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Your Name *
              </label>
              <Input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-black border-white/20 text-white"
                placeholder="John Doe"
                data-testid="booking-name-input"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address *
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-black border-white/20 text-white"
                placeholder="john@example.com"
                data-testid="booking-email-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-2">
                Phone Number
              </label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-black border-white/20 text-white"
                placeholder="+61 400 000 000"
                data-testid="booking-phone-input"
              />
            </div>

            <div>
              <label htmlFor="eventType" className="block text-sm font-medium mb-2">
                Event Type *
              </label>
              <Input
                id="eventType"
                name="eventType"
                type="text"
                required
                value={formData.eventType}
                onChange={handleChange}
                className="w-full bg-black border-white/20 text-white"
                placeholder="Festival, Club Night, Private Event"
                data-testid="booking-eventtype-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="eventDate" className="block text-sm font-medium mb-2">
                Event Date *
              </label>
              <Input
                id="eventDate"
                name="eventDate"
                type="date"
                required
                value={formData.eventDate}
                onChange={handleChange}
                className="w-full bg-black border-white/20 text-white"
                data-testid="booking-eventdate-input"
              />
            </div>

            <div>
              <label htmlFor="venue" className="block text-sm font-medium mb-2">
                Venue/Location
              </label>
              <Input
                id="venue"
                name="venue"
                type="text"
                value={formData.venue}
                onChange={handleChange}
                className="w-full bg-black border-white/20 text-white"
                placeholder="Venue name or city"
                data-testid="booking-venue-input"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Additional Details *
            </label>
            <Textarea
              id="message"
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className="w-full bg-black border-white/20 text-white resize-none"
              placeholder="Tell us more about your event, expected attendance, budget, etc."
              data-testid="booking-message-input"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-white text-black hover:bg-white/90 rounded-full py-6 text-lg font-mono uppercase tracking-wider disabled:opacity-50"
              data-testid="booking-submit-btn"
            >
              {isLoading ? (
                <>
                  <Loader2 size={20} className="mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={20} className="mr-2" />
                  Send Inquiry
                </>
              )}
            </Button>
            <Button
              type="button"
              onClick={onClose}
              className="bg-white/10 text-white hover:bg-white/20 rounded-full px-8 py-6"
              data-testid="booking-cancel-btn"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
