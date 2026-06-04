/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import * as LucideIcons from 'lucide-react';
import { WebsiteData } from '../types';

interface AboutProps {
  data: WebsiteData;
  setCurrentTab: (tab: string) => void;
}

export default function About({
  data,
  setCurrentTab
}: AboutProps) {
  const { theme, team, achievements } = data;

  // Safe icon resolver helper
  const getIconElement = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-6 h-6" />;
    }
    return <LucideIcons.Award className="w-6 h-6" />;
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
    <div className={`w-full ${theme.colorMode === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Hero Banner */}
      <section className="relative py-20 bg-slate-900 text-white overflow-hidden text-center">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1920&q=80" 
            alt="About us" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-4">
          <span 
            className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-md"
            style={{ color: theme.secondaryColor, backgroundColor: `${theme.primaryColor}30` }}
          >
            Since 2012
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight text-white">
            We Redefine Global Travel Design
          </h1>
          <p className="text-sm sm:text-base text-slate-350 max-w-xl mx-auto font-sans">
            Worldclass is dedicated to constructing unforgettable journeys across all continents for families and executives.
          </p>
        </div>
      </section>

      {/* Narrative, Mission, Vision */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d8b4fe] block font-mono">
              Our Genesis
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-950 dark:text-white">
              Behind the Worldclass Signature
            </h2>
            <div className="text-sm sm:text-base text-slate-550 dark:text-slate-400 space-y-4 leading-relaxed font-sans">
              <p>
                Founded on the premise that global exploration should have no limits, Worldclass began as a boutique travel concierge in London. Over the years, we expanded into a high-tier international network helping thousands of clients plan seamless vacations.
              </p>
              <p>
                Whether it's securing highly-restricted luxury permits in Kyoto or establishing private ocean villa stays in Maldives, our curators utilize a deep directory of partnerships to deliver unmatched services safely and cost-effectively.
              </p>
            </div>
            
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl space-y-2">
                <h4 className="font-bold text-amber-500 font-display">Our Mission</h4>
                <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed">
                  To open up the infinite marvels of the globe safely and comprehensively, delivering highly tailored travel plans that turn trips into lifetime narratives.
                </p>
              </div>
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl space-y-2">
                <h4 className="font-bold text-amber-500 font-display">Our Vision</h4>
                <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed">
                  To solidify our stand as the global leader in bespoke, customizable corporate and leisure journeys, pioneering sustainable, high-value exploratory pathways.
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Image Stack */}
          <div className="relative">
            <div className="aspect-4/3 rounded-2xl overflow-hidden shadow-lg border-2 border-white dark:border-slate-850">
              <img 
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80" 
                alt="Wanderlust planning" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 hidden sm:block w-56 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-850">
              <img 
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=500&q=80" 
                alt="Luggage and maps" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Achievements metrics */}
      <section className="py-16 bg-white dark:bg-slate-905 border-y border-slate-150 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((item) => (
              <div key={item.id} className="text-center space-y-2">
                <div 
                  className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center bg-amber-50 dark:bg-amber-950/20 text-[#d8b4fe]"
                  style={{ color: theme.secondaryColor }}
                >
                  {getIconElement(item.iconName)}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-display" style={{ color: theme.primaryColor }}>
                  {item.value}
                </h3>
                <p className="text-xs sm:text-sm font-semibold tracking-wider text-slate-400 uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Team Section */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d8b4fe] block font-mono">
            Our Explorers Group
          </span>
          <h2 className="text-3xl font-bold font-display tracking-tight text-slate-950 dark:text-white">
            Meet Our Travel Advisors
          </h2>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            Our certified multi-lingual planners utilize local insights to construct exquisite, error-free vacation itineraries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div 
              key={member.id} 
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-855 group shadow-xs hover:shadow-lg transition-all duration-250"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div className="text-white space-y-1">
                    <p className="text-xs font-medium italic">"{member.bio}"</p>
                  </div>
                </div>
              </div>
              <div className="p-5 text-center space-y-1">
                <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
                  {member.name}
                </h3>
                <p className="text-xs text-amber-500 font-mono tracking-wide uppercase">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA section */}
      <section className="py-16 text-center max-w-4xl mx-auto px-4 space-y-6 pb-24">
        <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white">
          Do You Have a Dream Destination in Mind?
        </h2>
        <p className="text-sm text-slate-500 max-w-xl mx-auto">
          Contact our planning console to request a secure draft proposal or compare flight upgrades with an agent.
        </p>
        <button
          onClick={() => setCurrentTab('contact')}
          className="px-6 py-3 font-semibold text-white tracking-wide shadow-md hover:scale-[1.01] transition-transform cursor-pointer"
          style={{ backgroundColor: theme.secondaryColor, borderRadius: theme.buttonStyle === 'rounded-full' ? '9999px' : '8px' }}
        >
          Begin Private Project
        </button>
      </section>

    </div>
  );
}
