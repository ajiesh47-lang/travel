/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Flame, CheckCircle, HelpCircle } from 'lucide-react';
import { WebsiteData, Inquiry } from '../types';

interface ContactProps {
  data: WebsiteData;
  preSelectedInquiryDest: string;
  setPreSelectedInquiryDest: (name: string) => void;
  onAddInquiry: (inquiry: Omit<Inquiry, 'id' | 'date' | 'status'>) => void;
  theme: any;
}

export default function Contact({
  data,
  preSelectedInquiryDest,
  setPreSelectedInquiryDest,
  onAddInquiry,
  theme
}: ContactProps) {
  // Fields Form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('');
  const [message, setMessage] = useState('');

  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Handle preset destination parameters
  useEffect(() => {
    if (preSelectedInquiryDest) {
      setDestination(preSelectedInquiryDest);
    }
  }, [preSelectedInquiryDest]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setValidationError('Please complete the Name, Email, and Message fields to submit your request.');
      return;
    }

    // Call state mutator to save inquiry
    onAddInquiry({
      name,
      email,
      phone,
      destination,
      message
    });

    setSubmitted(true);
    setValidationError('');
    
    // Reset form fields
    setName('');
    setEmail('');
    setPhone('');
    setDestination('');
    setMessage('');
    setPreSelectedInquiryDest('');

    // Remove success modal after 6 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  const currentButtonStyle = theme.buttonStyle === 'rounded-none' 
    ? '' 
    : theme.buttonStyle === 'rounded-sm'
    ? 'rounded-sm'
    : theme.buttonStyle === 'rounded-md'
    ? 'rounded-md'
    : theme.buttonStyle === 'rounded-lg'
    ? 'rounded-lg'
    : 'rounded-full';

  // Format a WhatsApp direct message based on current text entry
  const getWhatsAppHref = () => {
    const textMsg = `Hello Worldclass! My name is ${name || 'Traveler'}. I am interested in exploring customized tour packages for "${destination || 'Global travel'}". Email: ${email || 'Not specified'}. Let's discuss planning.`;
    return `https://wa.me/15551234567?text=${encodeURIComponent(textMsg)}`;
  };

  return (
    <div className={`w-full py-12 ${theme.colorMode === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header summary */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d8b4fe] block font-mono pl-1">
            Global Advisory Desks
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-950 dark:text-white">
            Connect With Our Travel Designers
          </h1>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            Submit your itinerary targets or security parameters. Our certified advisories respond inside 3 business hours.
          </p>
        </div>

        {/* Form and Contact Information Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* Left Column: Direct info detail and map placeholder */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 sm:p-8 rounded-2xl shadow-xs space-y-6">
              <h3 className="text-lg font-bold font-display border-b border-slate-50 dark:border-slate-800/60 pb-3">
                Worldclass Headquarters
              </h3>

              <div className="space-y-4 text-sm text-slate-600 dark:text-slate-350">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Physical Address</h4>
                    <p className="text-xs text-slate-400 mt-0.5">85 Piccadilly Circus, Mayfair, London W1J 7ND, United Kingdom</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Telephone Helpline</h4>
                    <p className="text-xs text-slate-400 mt-0.5">+44 (0) 20 7946 0958 (International Concierge)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Electronic Mailbox</h4>
                    <p className="text-xs text-slate-400 mt-0.5">concierge@worldclass-travel.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Advisory Operations</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Monday – Friday: 08:30 – 19:00 GMT</p>
                    <p className="text-xs text-slate-400">Saturday: 09:00 – 14:00 GMT (Closed Sunday)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Interactive Map with full visual styling */}
            <div className="relative aspect-16/10 rounded-2xl overflow-hidden shadow-xs border border-slate-150 dark:border-slate-800 bg-slate-200 dark:bg-slate-850 flex items-center justify-center text-center group">
              {/* Abstract travel blueprint styling map overlay background */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-multiply group-hover:scale-[1.02] transition-transform duration-500"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80')` }}
              />
              <div className="absolute inset-0 bg-slate-900/60" />
              <div className="relative z-10 text-white p-6 space-y-2">
                <MapPin className="w-8 h-8 text-[#ecc94b] mx-auto animate-bounce" />
                <h4 className="font-bold font-display">Piccadilly Headquarters Map</h4>
                <p className="text-[10px] text-slate-300 max-w-xs mx-auto">
                  Interactive API coordinates optimized. Drag and drop features load upon launching physical mapping client.
                </p>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="inline-block mt-2 px-3 py-1 bg-white text-slate-900 font-bold text-[10px] uppercase rounded-md hover:bg-slate-100 transition-colors"
                >
                  Retrieve Layout Coordinates
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Complete responsive Contact Form form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 sm:p-10 rounded-2xl border border-slate-100 dark:border-slate-855 shadow-xs space-y-6">
            <div className="border-b border-slate-50 dark:border-slate-800/60 pb-4">
              <h3 className="text-lg font-bold font-display text-slate-950 dark:text-white">
                Bespoke Project Proposal Form
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Let us know what itinerary highlights or accommodation classes you expect.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wide font-mono pl-0.5 block">
                    Full Name <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Winston Churchill"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wide font-mono pl-0.5 block">
                    Email Residence <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="winston@mayfair.co.uk"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wide font-mono pl-0.5 block">
                    Mobile Numbers
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+44 7911 123456"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-450 uppercase tracking-wide font-mono pl-0.5 block">
                    Destination of Interest
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Paris, France or Swiss Alps..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-450 uppercase tracking-wide font-mono pl-0.5 block">
                  Detailed Itinerary Requirements <span className="text-amber-500">*</span>
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="I would love to arrange a custom yacht permit in Nice, followed by a panoramic Swiss rail ticket for 4 adults..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                />
              </div>

              {validationError && (
                <p className="text-xs text-red-500 bg-red-50 dark:bg-red-950/20 p-2.5 rounded-lg border border-red-100 dark:border-red-900/35">
                  {validationError}
                </p>
              )}

              {submitted && (
                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-150 rounded-xl text-xs text-emerald-800 dark:text-emerald-450/90 flex gap-2.5 items-start">
                  <CheckCircle className="w-5 h-5 shrink-0 text-emerald-500" />
                  <div>
                    <h5 className="font-bold">Itinerary Logged Successfully!</h5>
                    <p className="text-[11px] mt-0.5 leading-relaxed">
                      Thank you. Your proposal inquiry has been successfully assigned to Lead Designer <strong className="text-amber-500">Aria Takahashi</strong>. She will dispatch price options within 3 business hours.
                    </p>
                  </div>
                </div>
              )}

              {/* Form submit and WhatsApp dynamic chat composer split triggers */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3.5 text-xs font-bold text-white shadow-md hover:scale-[1.01] transition-transform cursor-pointer flex items-center justify-center gap-2"
                  style={{ backgroundColor: theme.primaryColor, borderRadius: theme.buttonStyle === 'rounded-full' ? '9999px' : '8px' }}
                >
                  <Send className="w-4 h-4" /> Submit Proposal
                </button>
                
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`py-3.5 px-5 bg-emerald-500 hover:bg-emerald-600 transition-colors text-white text-xs font-bold shadow-md hover:scale-[1.01] transition-transform cursor-pointer flex items-center justify-center gap-2 ${currentButtonStyle}`}
                >
                  <MessageSquare className="w-4 h-4" /> WhatsApp Advisor
                </a>
              </div>

            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
