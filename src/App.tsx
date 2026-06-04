/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Destinations from './pages/Destinations';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import AdminDashboard from './components/AdminDashboard';

import { INITIAL_WEBSITE_DATA } from './initialData';
import { WebsiteData, Destination, Inquiry } from './types';

export default function App() {
  // 1. --- STATE SYNCHRONIZER ENGINE ---
  const [data, setData] = useState<WebsiteData>(() => {
    const saved = localStorage.getItem('worldclass_website_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        console.error('Error parsing saved localStorage data for Worldclass. Reverting to preset. ', err);
      }
    }
    return INITIAL_WEBSITE_DATA;
  });

  // Keep state synchronized with local storage
  useEffect(() => {
    localStorage.setItem('worldclass_website_data', JSON.stringify(data));
  }, [data]);

  // Tab Manager ("home", "about", "destinations", "services", "blog", "contact", "admin-dashboard")
  const [currentTab, setCurrentTab] = useState<string>('home');

  // Role Indicator ("public", "admin", "superadmin")
  const [userRole, setUserRole] = useState<'public' | 'admin' | 'superadmin'>('public');

  // Navigation Deep-link Parameters
  const [selectedDestinationDetails, setSelectedDestinationDetails] = useState<Destination | null>(null);
  const [preSelectedInquiryDest, setPreSelectedInquiryDest] = useState<string>('');

  // 2. --- UTILITIES ---
  const handleUpdateData = (newData: WebsiteData) => {
    setData(newData);
  };

  const handleAddInquiry = (inq: Omit<Inquiry, 'id' | 'date' | 'status'>) => {
    const newRecord: Inquiry = {
      ...inq,
      id: `inq-${Date.now()}`,
      date: new Date().toISOString(),
      status: 'Pending'
    };
    setData((prev) => ({
      ...prev,
      inquiries: [newRecord, ...prev.inquiries]
    }));
  };

  // Live Visual Colors/Fonts stylesheet injection block
  const getDynamicStyleBlock = () => {
    const theme = data.theme;
    
    // Resolve font fallbacks
    const sansFont = theme.fontSansTheme === 'Poppins' 
      ? "'Poppins', sans-serif" 
      : theme.fontSansTheme === 'Roboto' 
      ? "'Roboto', sans-serif" 
      : "'Inter', sans-serif";

    const displayFont = theme.fontDisplayTheme === 'Playfair Display' 
      ? "'Playfair Display', serif" 
      : theme.fontDisplayTheme === 'Outfit' 
      ? "'Outfit', sans-serif" 
      : "'Space Grotesk', sans-serif";

    return `
      :root {
        --color-primary-val: ${theme.primaryColor};
        --color-secondary-val: ${theme.secondaryColor};
        --font-family-sans: ${sansFont};
        --font-family-display: ${displayFont};
      }
      body {
        font-family: var(--font-family-sans, 'Inter', sans-serif);
      }
      h1, h2, h3, h4, .font-display {
        font-family: var(--font-family-display, 'Space Grotesk', sans-serif) !important;
      }
    `;
  };

  // Scroll back to top on navigation triggers
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [currentTab]);

  return (
    <div className={`flex flex-col min-h-screen relative overflow-x-hidden transition-colors duration-300 ${
      data.theme.colorMode === 'dark' 
        ? 'dark bg-[#020617] text-slate-100' 
        : 'bg-slate-50 text-slate-800'
    }`}>
      
      {/* Background Decorative Elements for deep immersion glow */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-blue-900/15 dark:bg-blue-900/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-50px] left-[-50px] w-[400px] h-[400px] bg-amber-900/10 dark:bg-amber-900/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      
      {/* Stylesheet injection for instant visual CMS theme feedback! */}
      <style>{getDynamicStyleBlock()}</style>

      {/* Primary Sticky Header */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        theme={data.theme}
        userRole={userRole}
        setUserRole={setUserRole}
      />

      {/* Pages Router View switcher */}
      <main className="flex-grow">
        {currentTab === 'home' && (
          <Home
            data={data}
            setCurrentTab={setCurrentTab}
            setSelectedDestinationDetails={setSelectedDestinationDetails}
          />
        )}

        {currentTab === 'about' && (
          <About
            data={data}
            setCurrentTab={setCurrentTab}
          />
        )}

        {currentTab === 'destinations' && (
          <Destinations
            data={data}
            setCurrentTab={setCurrentTab}
            selectedDestinationDetails={selectedDestinationDetails}
            setSelectedDestinationDetails={setSelectedDestinationDetails}
            setPreSelectedInquiryDest={setPreSelectedInquiryDest}
          />
        )}

        {currentTab === 'services' && (
          <Services
            data={data}
            setCurrentTab={setCurrentTab}
            setPreSelectedInquiryDest={setPreSelectedInquiryDest}
          />
        )}

        {currentTab === 'blog' && (
          <Blog
            data={data}
          />
        )}

        {currentTab === 'contact' && (
          <Contact
            data={data}
            preSelectedInquiryDest={preSelectedInquiryDest}
            setPreSelectedInquiryDest={setPreSelectedInquiryDest}
            onAddInquiry={handleAddInquiry}
            theme={data.theme}
          />
        )}

        {currentTab === 'admin-dashboard' && (
          <AdminDashboard
            data={data}
            userRole={userRole}
            setUserRole={setUserRole}
            onUpdateData={handleUpdateData}
            setCurrentTab={setCurrentTab}
          />
        )}
      </main>

      {/* Primary Agency Footer */}
      <Footer
        setCurrentTab={setCurrentTab}
        theme={data.theme}
        homepageText={{
          heroBgImage: data.homepage.heroBgImage,
          whyChooseUsTitle: data.homepage.whyChooseUsTitle,
          whyChooseUsDesc: data.homepage.whyChooseUsDesc
        }}
      />
    </div>
  );
}
