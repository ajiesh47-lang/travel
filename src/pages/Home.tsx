/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Calendar, Compass, ShieldCheck, Headphones, Layers, Award, Star, ArrowRight, ArrowUpRight, Plane, Landmark, Compass as CompassIcon, Compass as ExploreIcon } from 'lucide-react';
import { WebsiteData, Destination } from '../types';

interface HomeProps {
  data: WebsiteData;
  setCurrentTab: (tab: string) => void;
  setSelectedDestinationDetails: (dest: Destination | null) => void;
}

export default function Home({
  data,
  setCurrentTab,
  setSelectedDestinationDetails
}: HomeProps) {
  const { homepage, theme, destinations, testimonials } = data;

  const featuredDestinations = destinations.filter(d => d.featured);

  const valueProps = [
    {
      title: 'Expert Travel Planning',
      desc: 'Our specialists craft each aspect of your itinerary from airport arrival to local guide schedules.',
      icon: Compass,
    },
    {
      title: 'Global Network',
      desc: 'Vast partnerships with world-class airlines, 5-star hotels, and certified emergency providers.',
      icon: ExploreIcon,
    },
    {
      title: 'Affordable Packages',
      desc: 'Experience luxury vacations without premium markups due to our direct consolidation agreements.',
      icon: Award,
    },
    {
      title: '24/7 Customer Support',
      desc: 'Our dedicated travel support specialists are on call anywhere, anytime to resolve travel disruptions.',
      icon: Headphones,
    },
    {
      title: 'Safe Travel Experience',
      desc: 'Every tour routes safely and complies with international travel regulations and medical parameters.',
      icon: ShieldCheck,
    },
    {
      title: 'Personalized Itineraries',
      desc: 'Completely unique travel pathways designed for your group size, travel budget, and timeline.',
      icon: Layers,
    }
  ];

  const currentButtonStyle = theme.buttonStyle === 'rounded-none' 
    ? '' 
    : theme.buttonStyle === 'rounded-sm'
    ? 'rounded-sm'
    : theme.buttonStyle === 'rounded-md'
    ? 'rounded-md'
    : theme.buttonStyle === 'rounded-lg'
    ? 'rounded-lg'
    : 'rounded-full';

  // Smart parser to extract and stylize 'Extraordinary' with the signature gradient
  const renderHeroTitle = (title: string) => {
    if (title.includes('Extraordinary')) {
      const parts = title.split('Extraordinary');
      return (
        <>
          {parts[0]}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400 italic font-serif">
            Extraordinary
          </span>
          {parts[1]}
        </>
      );
    }
    return title;
  };

  return (
    <div className={`w-full overflow-hidden ${theme.colorMode === 'dark' ? 'bg-[#020617] text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Dark Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={homepage.heroBgImage} 
            alt="Worldclass Travel" 
            className="w-full h-full object-cover object-center scale-[1.03] transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/95 via-[#020617]/80 to-transparent z-10" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full text-white">
          <div className="max-w-2xl lg:max-w-3xl space-y-6">
            <div className="flex items-center gap-3 select-none animate-fade-in">
              <span className="h-px w-12" style={{ backgroundColor: theme.secondaryColor }} />
              <span className="text-xs font-bold uppercase tracking-[0.3em] font-sans" style={{ color: theme.secondaryColor }}>
                Explore the World Without Limits
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-display leading-[1.1] tracking-tight">
              {renderHeroTitle(homepage.heroTitle)}
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 font-sans leading-relaxed max-w-2xl">
              {homepage.heroSubheadline}
            </p>
            
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setCurrentTab('destinations')}
                className={`px-8 py-4 font-bold text-slate-900 bg-white hover:bg-slate-100 transition-all shadow-lg flex items-center justify-center gap-2 hover:translate-x-1 cursor-pointer hover:shadow-white/5 ${currentButtonStyle}`}
              >
                Explore Destinations
                <ArrowRight className="w-5 h-5 text-slate-900" />
              </button>
              <button
                onClick={() => setCurrentTab('contact')}
                className={`px-8 py-4 font-bold border border-white/20 hover:bg-white/5 transition-all flex items-center justify-center gap-2 cursor-pointer ${currentButtonStyle}`}
              >
                Book Your Journey
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Destinations */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest block font-mono pl-1" style={{ color: theme.secondaryColor }}>
              Curated Escapes
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold font-display tracking-tight text-slate-950 dark:text-white mt-1">
              Popular Worldwide Packages
            </h2>
          </div>
          <button
            onClick={() => setCurrentTab('destinations')}
            className={`px-5 py-2.5 bg-slate-150 hover:bg-slate-205 dark:bg-white/5 dark:hover:bg-white/10 dark:border dark:border-white/10 font-semibold text-sm transition-colors text-slate-900 dark:text-white flex items-center gap-2 ${currentButtonStyle}`}
          >
            All Destinations
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDestinations.slice(0, 6).map((item) => (
            <div
              key={item.id}
              className="flex flex-col bg-white dark:bg-slate-950/40 dark:backdrop-blur-md rounded-2xl shadow-xs overflow-hidden border border-slate-100 dark:border-white/5 hover:border-slate-300 dark:hover:border-[#D4AF37]/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Image box */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 px-3 py-1 bg-amber-500 text-white font-bold text-xs rounded-full uppercase tracking-wider">
                  {item.travelType}
                </div>
                <div className="absolute bottom-4 left-4 px-3 py-1 bg-slate-900/85 backdrop-blur-xs text-white font-bold text-xs rounded-md">
                  {item.duration}
                </div>
              </div>

              {/* Data box */}
              <div className="p-6 flex flex-col flex-1 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 font-mono tracking-wide uppercase">
                      {item.region}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                      {item.name}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 block uppercase">Starts at</span>
                    <span className="text-lg font-bold" style={{ color: theme.secondaryColor }}>
                      {item.price}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {item.description}
                </p>

                {/* Highlights short view */}
                <div className="border-t border-slate-100 dark:border-white/5 pt-4 flex-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Trip Highlights
                  </span>
                  <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-1.5">
                    {item.highlights.slice(0, 2).map((hl, k) => (
                      <li key={k} className="flex items-center gap-1.5 line-clamp-1">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: theme.secondaryColor }} />
                        {hl}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTAs */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => {
                      setSelectedDestinationDetails(item);
                      setCurrentTab('destinations');
                    }}
                    className={`py-2 text-xs font-semibold text-center border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer ${currentButtonStyle}`}
                  >
                    Details
                  </button>
                  <button
                    onClick={() => {
                      setCurrentTab('contact');
                    }}
                    className={`py-2 text-xs font-bold text-white text-center transition-opacity hover:opacity-90 cursor-pointer ${currentButtonStyle}`}
                    style={{ backgroundColor: theme.primaryColor === '#020617' ? theme.secondaryColor : theme.primaryColor, color: theme.primaryColor === '#020617' ? '#000' : '#fff' }}
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section className="py-20 lg:py-28 bg-white dark:bg-slate-950/40 dark:backdrop-blur-md border-y border-slate-100 dark:border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest block font-mono" style={{ color: theme.secondaryColor }}>
              The Worldclass Standard
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold font-display tracking-tight text-slate-950 dark:text-white">
              {homepage.whyChooseUsTitle}
            </h2>
            <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
              {homepage.whyChooseUsDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {valueProps.map((prop, i) => {
              const IconComp = prop.icon;
              return (
                <div
                  key={i}
                  className="p-6 sm:p-8 bg-slate-50 dark:bg-slate-950/50 dark:backdrop-blur-sm rounded-2xl border border-slate-100 dark:border-white/5 hover:border-amber-500/20 hover:bg-white dark:hover:bg-slate-950/80 transition-all duration-200 group"
                >
                  <div 
                    className="w-12 h-12 flex items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-955/10 transition-transform duration-300 group-hover:scale-110 mb-6 border dark:border-white/5"
                    style={{ color: theme.secondaryColor }}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {prop.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {prop.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Testimonials */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest block font-mono" style={{ color: theme.secondaryColor }}>
            Client Journals
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold font-display tracking-tight text-slate-950 dark:text-white">
            What Our Travelers Are Saying
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Authentic, unedited narratives from families, solo wanderers, and enterprise clients global partners.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="p-8 bg-white dark:bg-slate-950/40 dark:backdrop-blur-xs rounded-2xl border border-slate-100 dark:border-white/5 shadow-xs flex flex-col space-y-6 relative"
            >
              {/* Star Rating */}
              <div className="flex gap-1 animate-pulse">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Comment text */}
              <p className="text-sm italic text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
                "{test.comment}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-3 border-t border-slate-100 dark:border-white/5 pt-4">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-11 h-11 rounded-full object-cover border dark:border-white/10"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {test.name}
                  </h4>
                  <p className="text-xs font-semibold" style={{ color: theme.secondaryColor }}>
                    {test.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Elegant Call-To-Action Banner */}
      <section className="bg-slate-950 text-white relative py-20 overflow-hidden border-t border-white/5">
        {/* Background Image Accent */}
        <div className="absolute inset-0 z-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80"
            alt="Travel background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#020617]/90" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
          <span 
            className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest rounded-md"
            style={{ color: theme.secondaryColor, backgroundColor: 'rgba(212,175,55,0.1)' }}
          >
            Custom Travel Curators
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight max-w-3xl mx-auto leading-tight text-white animate-pulse">
            {homepage.ctaTitle}
          </h2>
          <p className="text-base text-slate-300 max-w-xl mx-auto font-sans leading-relaxed">
            Our global advisors are waiting to construct custom flights, visas, and VIP hospitality reservations. Tell us your travel dreams today.
          </p>
          <div className="pt-4 animate-bounce">
            <button
              onClick={() => setCurrentTab('contact')}
              className={`px-8 py-4 font-bold transition-all inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:scale-[1.01] ${currentButtonStyle}`}
              style={{ backgroundColor: theme.secondaryColor, color: '#020617' }}
            >
              {homepage.ctaButtonText}
              <ArrowUpRight className="w-5 h-5 animate-pulse" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
