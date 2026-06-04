/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import * as LucideIcons from 'lucide-react';
import { WebsiteData } from '../types';

interface ServicesProps {
  data: WebsiteData;
  setCurrentTab: (tab: string) => void;
  setPreSelectedInquiryDest: (name: string) => void;
}

export default function Services({
  data,
  setCurrentTab,
  setPreSelectedInquiryDest
}: ServicesProps) {
  const { theme, services } = data;

  // Dynamic Lucide icon lookup helper
  const getIconElement = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-6 h-6" />;
    }
    return <LucideIcons.Compass className="w-6 h-6" />;
  };

  const handleServiceInquiry = (serviceTitle: string) => {
    setPreSelectedInquiryDest(`Inquiry: ${serviceTitle}`);
    setCurrentTab('contact');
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
    <div className={`w-full py-12 ${theme.colorMode === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Headers */}
        <div className="text-center mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d8b4fe] block font-mono">
            Worldclass Specialities
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-950 dark:text-white">
            Comprehensive Corporate & Leisure Solutions
          </h1>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            From algorithmic flight searches to private jet hires, we manage all travel aspects flawlessly so you can explore without limits.
          </p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 sm:p-8 rounded-2xl shadow-xs hover:shadow-lg hover:border-amber-500/20 transition-all duration-200 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Visual Icon circle */}
                <div 
                  className="w-12 h-12 flex items-center justify-center rounded-xl bg-amber-55/15 text-[#d8b4fe] transition-transform duration-300 group-hover:scale-105"
                  style={{ color: theme.secondaryColor, backgroundColor: `${theme.secondaryColor}10` }}
                >
                  {getIconElement(srv.iconName)}
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors font-display">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                    {srv.description}
                  </p>
                </div>
              </div>

              {/* Action trigger */}
              <div className="pt-6 border-t border-slate-50 dark:border-slate-800/40 mt-6 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">Available 24/7</span>
                <button
                  onClick={() => handleServiceInquiry(srv.title)}
                  className={`px-4 py-2 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 ${currentButtonStyle}`}
                >
                  {srv.ctaText}
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Feature Overview Footer FAQ */}
        <div className="mt-20 p-8 sm:p-12 bg-indigo-50/15 dark:bg-indigo-950/10 rounded-3xl border border-indigo-100/30 dark:border-indigo-900/10 flex flex-col lg:flex-row items-center gap-8">
          <div className="space-y-4 flex-1">
            <h3 className="text-2xl font-bold font-display" style={{ color: theme.primaryColor }}>
              Need a completely customized travel solution?
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
              We frequently handle private island weddings, yacht buyouts, multi-destination corporate conferences, polar science safaris, and diplomatic flight planning. Our senior advisory desk is ready to organize security details and direct flights.
            </p>
          </div>
          <button
            onClick={() => {
              setPreSelectedInquiryDest('Custom Travel Planning');
              setCurrentTab('contact');
            }}
            className="px-6 py-3.5 text-sm font-bold text-white tracking-wide shadow-md hover:scale-[1.01] transition-transform cursor-pointer"
            style={{ backgroundColor: theme.secondaryColor, borderRadius: theme.buttonStyle === 'rounded-full' ? '9999px' : '8px' }}
          >
            Custom Travel Planning Desk
          </button>
        </div>

      </div>
    </div>
  );
}
