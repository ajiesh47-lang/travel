/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, MapPin, Calendar, Clock, DollarSign, MessageCircle, X, Check, ArrowRight } from 'lucide-react';
import { WebsiteData, Destination } from '../types';

interface DestinationsProps {
  data: WebsiteData;
  setCurrentTab: (tab: string) => void;
  selectedDestinationDetails: Destination | null;
  setSelectedDestinationDetails: (dest: Destination | null) => void;
  setPreSelectedInquiryDest: (name: string) => void;
}

export default function Destinations({
  data,
  setCurrentTab,
  selectedDestinationDetails,
  setSelectedDestinationDetails,
  setPreSelectedInquiryDest
}: DestinationsProps) {
  const { theme, destinations } = data;

  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedTravelType, setSelectedTravelType] = useState<string>('All');
  const [selectedBudgetRange, setSelectedBudgetRange] = useState<string>('All');
  const [selectedDurationRange, setSelectedDurationRange] = useState<string>('All');

  // Filter Categories
  const regions = ['All', 'Europe', 'Asia', 'North America', 'South America', 'Africa', 'Australia', 'Middle East'];
  const travelTypes = ['All', 'Luxury', 'Family', 'Adventure', 'Honeymoon', 'Business'];
  
  const budgetRanges = [
    { label: 'All Budgets', value: 'All' },
    { label: 'Under $1,500', value: 'under-1500' },
    { label: '$1,500 - $2,000', value: '1500-2000' },
    { label: 'Over $2,000', value: 'over-2000' },
  ];

  const durationRanges = [
    { label: 'Any Duration', value: 'All' },
    { label: 'Short (5-6 Days)', value: 'short' },
    { label: 'Medium (7-8 Days)', value: 'medium' },
    { label: 'Long (9+ Days)', value: 'long' },
  ];

  // Helper parser for prices
  const parsePrice = (priceStr: string): number => {
    return parseInt(priceStr.replace(/[^0-9]/g, ''), 10) || 0;
  };

  // Helper parser for days
  const parseDays = (durationStr: string): number => {
    return parseInt(durationStr.replace(/[^0-9]/g, ''), 10) || 0;
  };

  // Filter Logic
  const filteredDestinations = destinations.filter((dest) => {
    // 1. Text Search query
    const matchesSearch = 
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.region.toLowerCase().includes(searchQuery.toLowerCase());

    // 2. Region filter
    const matchesRegion = selectedRegion === 'All' || dest.region === selectedRegion;

    // 3. Travel Type filter
    const matchesTravelType = selectedTravelType === 'All' || dest.travelType === selectedTravelType;

    // 4. Budget filter
    const priceNum = parsePrice(dest.price);
    let matchesBudget = true;
    if (selectedBudgetRange === 'under-1500') {
      matchesBudget = priceNum < 1500;
    } else if (selectedBudgetRange === '1500-2000') {
      matchesBudget = priceNum >= 1500 && priceNum <= 2000;
    } else if (selectedBudgetRange === 'over-2000') {
      matchesBudget = priceNum > 2000;
    }

    // 5. Duration filter
    const daysNum = parseDays(dest.duration);
    let matchesDuration = true;
    if (selectedDurationRange === 'short') {
      matchesDuration = daysNum <= 6;
    } else if (selectedDurationRange === 'medium') {
      matchesDuration = daysNum > 6 && daysNum <= 8;
    } else if (selectedDurationRange === 'long') {
      matchesDuration = daysNum >= 9;
    }

    return matchesSearch && matchesRegion && matchesTravelType && matchesBudget && matchesDuration;
  });

  const handleBookRedirect = (destName: string) => {
    setPreSelectedInquiryDest(destName);
    setSelectedDestinationDetails(null);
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
        
        {/* Title header */}
        <div className="text-center mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 font-mono">
            Worldwide Directory
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-950 dark:text-white">
            Explore Extraordinary Destinations
          </h1>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            Use the filtering controls below to narrow down your dream adventure by budget, itinerary length, or theme.
          </p>
        </div>

        {/* 1. Search and Filtering Console Wrapper */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-2xl shadow-xs space-y-6 mb-12">
          {/* Top Row: Search and Mobile Filter Icon */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city, landmark, or region..."
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-xl focus:outline-hidden focus:ring-1 focus:ring-amber-500 text-sm"
              />
            </div>
            {/* Quick reset button */}
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedRegion('All');
                setSelectedTravelType('All');
                setSelectedBudgetRange('All');
                setSelectedDurationRange('All');
              }}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-650 dark:text-slate-300 rounded-xl transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>

          {/* Bottom Grid: Refined Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            
            {/* Region Select */}
            <div className="space-y-1.5 animate-in fade-in duration-300">
              <label className="text-xs font-bold uppercase text-slate-400 block font-mono pl-0.5">
                Geographic Region
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-sm focus:outline-hidden"
              >
                {regions.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg === 'All' ? 'All Regions' : reg}
                  </option>
                ))}
              </select>
            </div>

            {/* Travel Type Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-slate-400 block font-mono pl-0.5">
                Vibe & Vibe style
              </label>
              <select
                value={selectedTravelType}
                onChange={(e) => setSelectedTravelType(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-sm focus:outline-hidden"
              >
                {travelTypes.map((t) => (
                  <option key={t} value={t}>
                    {t === 'All' ? 'All Themes' : t}
                  </option>
                ))}
              </select>
            </div>

            {/* Budget Range Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-slate-400 block font-mono pl-0.5">
                Estimated Price
              </label>
              <select
                value={selectedBudgetRange}
                onChange={(e) => setSelectedBudgetRange(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-sm focus:outline-hidden"
              >
                {budgetRanges.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Duration select */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-slate-400 block font-mono pl-0.5">
                Trip Length
              </label>
              <select
                value={selectedDurationRange}
                onChange={(e) => setSelectedDurationRange(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-sm focus:outline-hidden"
              >
                {durationRanges.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>

        {/* 2. Destination Grid List */}
        <div className="text-xs font-bold uppercase text-slate-400 mb-4 font-mono flex justify-between items-center px-1">
          <span>Results matched: {filteredDestinations.length} location(s)</span>
        </div>

        {filteredDestinations.length === 0 ? (
          <div className="py-20 text-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl space-y-4">
            <SlidersHorizontal className="w-10 h-10 mx-auto text-slate-300 animate-bounce" />
            <h3 className="text-lg font-bold">No Destinations Found</h3>
            <p className="text-xs text-slate-450 max-w-sm mx-auto leading-relaxed">
              We couldn't locate packages matching your active filters. Try resetting the budgets or typing other keywords.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedRegion('All');
                setSelectedTravelType('All');
                setSelectedBudgetRange('All');
                setSelectedDurationRange('All');
              }}
              className="px-4 py-2 font-bold text-xs text-white cursor-pointer hover:opacity-90"
              style={{ backgroundColor: theme.primaryColor, borderRadius: '6px' }}
            >
              Clear Active Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((item) => (
              <div
                key={item.id}
                className="flex flex-col bg-white dark:bg-slate-900 rounded-2xl shadow-xs border border-slate-100 dark:border-slate-850 overflow-hidden hover:shadow-lg transition-transform hover:-translate-y-1 duration-200 group"
              >
                {/* Photo card banner */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {item.featured && (
                    <div 
                      className="absolute top-4 left-4 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white rounded-md shadow-md animate-pulse"
                      style={{ backgroundColor: theme.secondaryColor }}
                    >
                      ★ Bestseller
                    </div>
                  )}
                  <div className="absolute top-4 right-4 px-2.5 py-0.5 bg-indigo-50 dark:bg-slate-900 shadow-md text-[10px] font-bold uppercase tracking-wider rounded-md text-indigo-600 dark:text-indigo-400 border border-indigo-150 dark:border-slate-800">
                    {item.travelType}
                  </div>
                </div>

                {/* Data section */}
                <div className="p-6 flex flex-col flex-1 space-y-4 text-slate-800 dark:text-slate-100">
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <span className="text-xs font-bold text-amber-500 font-mono tracking-wider uppercase pl-0.5 block">
                        {item.region}
                      </span>
                      <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white leading-tight">
                        {item.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">Starts at</p>
                      <p className="text-lg font-bold" style={{ color: theme.secondaryColor }}>
                        {item.price}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>

                  {/* Highlights loop */}
                  <div className="border-t border-slate-100 dark:border-slate-800/60 pt-4 flex-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2 font-mono">
                      Includes
                    </span>
                    <ul className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      {item.highlights.slice(0, 4).map((hl, k) => (
                        <li key={k} className="flex items-center gap-1.5 line-clamp-1" title={hl}>
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stats metadata */}
                  <div className="flex items-center gap-4 text-xs font-mono text-slate-400 pt-1">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {item.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.region}
                    </div>
                  </div>

                  {/* Operational actions */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      onClick={() => setSelectedDestinationDetails(item)}
                      className={`py-2 text-xs font-semibold text-center border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer ${currentButtonStyle}`}
                    >
                      Learn More
                    </button>
                    <button
                      onClick={() => handleBookRedirect(item.name)}
                      className={`py-2 text-xs font-bold text-white text-center transition-opacity hover:opacity-90 cursor-pointer ${currentButtonStyle}`}
                      style={{ backgroundColor: theme.primaryColor }}
                    >
                      Book Tour
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* 3. Learn More Details Popup Modal */}
      {selectedDestinationDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden text-slate-850 dark:text-slate-150 animate-in fade-in zoom-in-95 duration-200">
            {/* Header close button */}
            <button
              onClick={() => setSelectedDestinationDetails(null)}
              className="absolute top-4 right-4 z-10 p-2 text-white bg-slate-900/50 hover:bg-slate-900/80 transition-colors rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Banner block image */}
            <div className="relative h-64 sm:h-72">
              <img
                src={selectedDestinationDetails.image}
                alt={selectedDestinationDetails.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white space-y-1">
                <span className="text-xs font-mono font-bold tracking-wider text-amber-400 uppercase">
                  {selectedDestinationDetails.region}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-display leading-tight">
                  {selectedDestinationDetails.name}
                </h2>
              </div>
            </div>

            {/* Info contents area */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[55vh] overflow-y-auto">
              <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800/40 text-xs text-slate-500 font-mono">
                <span className="flex items-center gap-1.5 text-slate-900 dark:text-white font-semibold">
                  <Clock className="w-4 h-4 text-emerald-500" /> Length: {selectedDestinationDetails.duration}
                </span>
                <span className="flex items-center gap-1.5 text-indigo-500 font-semibold">
                  <Calendar className="w-4 h-4" /> Category: {selectedDestinationDetails.travelType}
                </span>
                <span className="flex items-center gap-1">
                  Budget: <strong className="text-base text-amber-500">{selectedDestinationDetails.price}</strong> / traveler
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Trip Narrative
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  {selectedDestinationDetails.description}
                </p>
              </div>

              {/* Comprehensive highlights */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Full Curated Itinerary Inclusions
                </h4>
                <ul className="space-y-2.5">
                  {selectedDestinationDetails.highlights.map((hl, id) => (
                    <li key={id} className="flex items-start gap-2.5 text-sm my-1">
                      <span className="w-5 h-5 flex items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-slate-600 dark:text-slate-300 font-sans">{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Booking integration */}
              <div className="border-t border-slate-100 dark:border-slate-800/60 pt-6 flex flex-col sm:flex-row items-center gap-4">
                <div className="flex-1 text-center sm:text-left space-y-0.5">
                  <p className="text-xs text-slate-400">Lock in your slots or inquire customized edits</p>
                  <p className="text-sm font-semibold">
                    Speak directly with advisor <strong className="text-amber-500">Aria Takahashi</strong>
                  </p>
                </div>
                <button
                  onClick={() => handleBookRedirect(selectedDestinationDetails.name)}
                  className={`w-full sm:w-auto px-6 py-3 font-bold text-white flex items-center justify-center gap-2 cursor-pointer shadow-md hover:scale-[1.01] transition-transform ${currentButtonStyle}`}
                  style={{ backgroundColor: theme.primaryColor }}
                >
                  Request Customized Itinerary
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
