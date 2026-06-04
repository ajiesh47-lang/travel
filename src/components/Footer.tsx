/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Facebook, Instagram, Youtube, Linkedin, Twitter } from 'lucide-react';
import { ThemeConfig } from '../types';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  theme: ThemeConfig;
  homepageText: { heroBgImage: string; whyChooseUsTitle: string; whyChooseUsDesc: string };
}

export default function Footer({
  setCurrentTab,
  theme,
  homepageText
}: FooterProps) {
  const [newsEmail, setNewsEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsEmail) {
      setSuccess(true);
      setTimeout(() => {
        setNewsEmail('');
        setSuccess(false);
      }, 5000);
    }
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

  return (
    <footer className={`border-t ${
      theme.colorMode === 'dark' 
        ? 'bg-slate-950 border-white/5 text-slate-400' 
        : 'bg-slate-900 border-slate-800 text-slate-100'
    } relative z-10`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Brief */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 cursor-pointer select-none" onClick={() => setCurrentTab('home')}>
              <div 
                className="w-8 h-8 flex items-center justify-center font-extrabold text-slate-950 text-base italic font-display shadow-sm"
                style={{ backgroundColor: theme.secondaryColor, borderRadius: '4px' }}
              >
                W
              </div>
              <span className="text-xl font-black tracking-tight font-display uppercase block leading-none text-white">
                WORLD<span style={{ color: theme.secondaryColor }}>CLASS</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Explore the World Without Limits. Elite international travel agency specializing in luxury world tours, honeymoon planning, corporate travels, and custom-curated vacation itineraries.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a href="#" className="p-2 bg-slate-800 hover:bg-amber-500 rounded-md text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-amber-500 rounded-md text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-amber-500 rounded-md text-white transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-amber-500 rounded-md text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-amber-500 rounded-md text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-base font-bold font-display text-white mb-6 uppercase tracking-wider">
              Quick Navigation
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li>
                <button onClick={() => setCurrentTab('home')} className="hover:text-amber-400 transition-colors cursor-pointer text-left w-full">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('about')} className="hover:text-amber-400 transition-colors cursor-pointer text-left w-full">
                  About Our Agency
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('destinations')} className="hover:text-amber-400 transition-colors cursor-pointer text-left w-full">
                  Explore Destinations
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('services')} className="hover:text-amber-400 transition-colors cursor-pointer text-left w-full">
                  Travel Services
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('blog')} className="hover:text-amber-400 transition-colors cursor-pointer text-left w-full">
                  Travel Wisdom Blog
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('contact')} className="hover:text-amber-400 transition-colors cursor-pointer text-left w-full">
                  Get In Touch
                </button>
              </li>
            </ul>
          </div>

          {/* Travel Services */}
          <div>
            <h3 className="text-base font-bold font-display text-white mb-6 uppercase tracking-wider">
              Featured Specialties
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li>
                <button onClick={() => setCurrentTab('services')} className="hover:text-amber-400 transition-colors">
                  Luxury Tours
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('services')} className="hover:text-amber-400 transition-colors">
                  Flight Bookings
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('services')} className="hover:text-amber-400 transition-colors">
                  Hotel & Resort Booking
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('services')} className="hover:text-amber-400 transition-colors">
                  Express Visa Services
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('services')} className="hover:text-amber-400 transition-colors">
                  Honeymoon Packages
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter signup */}
          <div className="space-y-4">
            <h3 className="text-base font-bold font-display text-white mb-2 uppercase tracking-wider">
              Weekly Newsletter
            </h3>
            <p className="text-sm text-slate-400Leading-relaxed">
              Sign up for our catalog containing flight sales, secret island packages, and honeymoon tips.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@email.com"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-hidden focus:ring-1 focus:ring-amber-500 text-sm"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 p-1.5 rounded-md hover:bg-amber-600 transition-colors flex items-center justify-center text-white cursor-pointer"
                  style={{ backgroundColor: theme.secondaryColor }}
                  title="Subscribe"
                  id="btn-news-submit"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {success && (
                <p className="text-xs text-emerald-400 animate-pulse">
                  ✓ Excellent! Welcome to the Worldclass circle.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Small Print Section */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Worldclass. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-white transition-colors">User Agreements</a>
            <a href="#" className="hover:text-white transition-colors">Global Policies</a>
            <a href="#" className="hover:text-white transition-colors">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
