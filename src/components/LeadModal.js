import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Dialog } from './ui/Dialog';
import { Button } from './ui/Button';
export const LeadModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [business, setBusiness] = useState('');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone || !business || !message) {
      setError('All fields are required.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const templateParams = {
        name,
        phone,
        business,
        message,
      };

      await emailjs.send(
        process.env.REACT_APP_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
        templateParams,
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
      );
      
      setSuccess(true);
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setBusiness('');
    setMessage('');
    setSuccess(false);
    setError('');
    onClose();
  };

  return (
    <Dialog isOpen={isOpen} onClose={handleReset}>
      {!success ? (
        <form onSubmit={handleSubmit} className="space-y-4" data-testid="lead-form">
          <div className="space-y-1">
            <h3 className="font-heading text-2xl font-bold text-white leading-tight">
              Book a Strategy Call
            </h3>
            <p className="text-sm text-[#94A3B8] font-body">
              Let's scale your personal brand and business marketing.
            </p>
          </div>

          {error && (
            <div className="text-sm text-[#F87171] font-body font-medium" data-testid="form-error">
              {error}
            </div>
          )}

          <div className="space-y-3">
            <div>
              <label htmlFor="lead-name" className="block text-xs font-semibold text-white uppercase tracking-wider mb-1">
                Name
              </label>
              <input
                id="lead-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-10 px-3 rounded-md bg-[#131F37] border border-[#1E293B] text-white focus:outline-none focus:border-[#60A5FA] transition-colors text-sm font-body"
                placeholder="Your Name"
                required
                data-testid="input-name"
              />
            </div>

            <div>
              <label htmlFor="lead-phone" className="block text-xs font-semibold text-white uppercase tracking-wider mb-1">
                Phone Number
              </label>
              <input
                id="lead-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-10 px-3 rounded-md bg-[#131F37] border border-[#1E293B] text-white focus:outline-none focus:border-[#60A5FA] transition-colors text-sm font-body"
                placeholder="e.g. +91 98765 43210"
                required
                data-testid="input-phone"
              />
            </div>

            <div>
              <label htmlFor="lead-business" className="block text-xs font-semibold text-white uppercase tracking-wider mb-1">
                Business Name
              </label>
              <input
                id="lead-business"
                type="text"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
                className="w-full h-10 px-3 rounded-md bg-[#131F37] border border-[#1E293B] text-white focus:outline-none focus:border-[#60A5FA] transition-colors text-sm font-body"
                placeholder="Your Company or Niche"
                required
                data-testid="input-business"
              />
            </div>

            <div>
              <label htmlFor="lead-message" className="block text-xs font-semibold text-white uppercase tracking-wider mb-1">
                Message
              </label>
              <textarea
                id="lead-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full p-3 rounded-md bg-[#131F37] border border-[#1E293B] text-white focus:outline-none focus:border-[#60A5FA] transition-colors text-sm font-body resize-none"
                placeholder="How can we help you grow?"
                required
                data-testid="input-message"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full"
            data-testid="submit-lead-button"
          >
            {loading ? 'Submitting...' : 'Confirm strategy call'}
          </Button>
        </form>
      ) : (
        <div className="text-center py-6 space-y-5" data-testid="success-state">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10 text-green-500">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>

          <div className="space-y-2">
            <h3 className="font-heading text-2xl font-bold text-white">
              Consultation Scheduled!
            </h3>
            <p className="text-sm text-[#94A3B8] font-body max-w-sm mx-auto">
              Thank you! Your information has been successfully logged. We will reach out to you shortly.
            </p>
          </div>

          <div className="border border-[#1E293B] rounded-lg p-4 bg-[#0B1221] text-left space-y-3">
            <p className="text-xs font-semibold text-white uppercase tracking-wider">
              Direct Contact Details
            </p>
            <p className="text-lg font-bold text-white" data-testid="agency-phone-number">
              +91 9508745370
            </p>
            <p className="text-xs text-[#94A3B8] font-body">
              Feel free to call us directly or click the button below to text us on WhatsApp immediately.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="https://wa.me/919508745370?text=Hi%20Rockscale,%20I%20just%20submitted%20a%20strategy%20call%20request%20on%20your%20website.%20I'd%20like%20to%20learn%20more."
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center rounded-md text-sm font-semibold h-11 px-4 bg-[#25D366] text-white hover:bg-[#20ba56] transition-colors"
              data-testid="whatsapp-chat-link"
            >
              Chat on WhatsApp
            </a>
            <Button
              variant="outline"
              onClick={handleReset}
              className="sm:w-28 h-11"
              data-testid="success-close-button"
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </Dialog>
  );
};
