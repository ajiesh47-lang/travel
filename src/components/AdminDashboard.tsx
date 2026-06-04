/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BarChart3, FileEdit, Palette, Image as ImageIcon, BookOpen, 
  Settings2, Inbox, Plus, Trash2, CheckCircle2, Eye, EyeOff,
  User, Calendar, Globe, Sparkles, HelpCircle, Lock, KeyRound, Save, ExternalLink
} from 'lucide-react';
import { WebsiteData, Destination, BlogPost, ServiceItem, Inquiry, ThemeConfig, SeoConfig } from '../types';

interface AdminDashboardProps {
  data: WebsiteData;
  userRole: 'public' | 'admin' | 'superadmin';
  setUserRole: (role: 'public' | 'admin' | 'superadmin') => void;
  onUpdateData: (newData: WebsiteData) => void;
  setCurrentTab: (tab: string) => void;
}

export default function AdminDashboard({
  data,
  userRole,
  setUserRole,
  onUpdateData,
  setCurrentTab
}: AdminDashboardProps) {
  // Navigation inside Admin Dashboard panel
  const [activeAdminTab, setActiveAdminTab] = useState<'stats' | 'site-text' | 'destinations' | 'blogs' | 'theme' | 'seo' | 'inbox'>('stats');

  const { theme, homepage, destinations, blogPosts, inquiries, seo } = data;

  // 1. --- STATE FOR DESTINATION CMS ---
  const [editingDest, setEditingDest] = useState<Destination | null>(null);
  const [destName, setDestName] = useState('');
  const [destRegion, setDestRegion] = useState<'Europe' | 'Asia' | 'North America' | 'South America' | 'Africa' | 'Australia' | 'Middle East'>('Europe');
  const [destDesc, setDestDesc] = useState('');
  const [destPrice, setDestPrice] = useState('$1,200');
  const [destDuration, setDestDuration] = useState('7 Days');
  const [destTravelType, setDestTravelType] = useState<'Luxury' | 'Family' | 'Adventure' | 'Honeymoon' | 'Business'>('Luxury');
  const [destImage, setDestImage] = useState('');
  const [destHighlights, setDestHighlights] = useState('');
  const [destFeatured, setDestFeatured] = useState(false);

  // 2. --- STATE FOR BLOG CMS ---
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [blogTitle, setBlogTitle] = useState('');
  const [blogExcerpt, setBlogExcerpt] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogCover, setBlogCover] = useState('');
  const [blogCategory, setBlogCategory] = useState('');
  const [blogTags, setBlogTags] = useState('');
  const [blogStatus, setBlogStatus] = useState<'Draft' | 'Published'>('Published');
  const [blogSeoTitle, setBlogSeoTitle] = useState('');
  const [blogSeoDesc, setBlogSeoDesc] = useState('');
  const [blogSeoKeywords, setBlogSeoKeywords] = useState('');

  // 3. --- STATE FOR LIVE BRAND TEXT ---
  const [brandLogoText, setBrandLogoText] = useState(theme.logoText);
  const [heroTitleInput, setHeroTitleInput] = useState(homepage.heroTitle);
  const [heroSubInput, setHeroSubInput] = useState(homepage.heroSubheadline);
  const [heroBgInput, setHeroBgInput] = useState(homepage.heroBgImage);
  const [whyTitleInput, setWhyTitleInput] = useState(homepage.whyChooseUsTitle);
  const [whyDescInput, setWhyDescInput] = useState(homepage.whyChooseUsDesc);
  const [ctaTitleInput, setCtaTitleInput] = useState(homepage.ctaTitle);
  const [ctaButtonInput, setCtaButtonInput] = useState(homepage.ctaButtonText);

  // 4. --- STATE FOR THEME CUSTOMIZATION ---
  const [themePrimary, setThemePrimary] = useState(theme.primaryColor);
  const [themeSecondary, setThemeSecondary] = useState(theme.secondaryColor);
  const [themeSans, setThemeSans] = useState(theme.fontSansTheme);
  const [themeDisplay, setThemeDisplay] = useState(theme.fontDisplayTheme);
  const [themeBtnStyle, setThemeBtnStyle] = useState(theme.buttonStyle);
  const [themeMode, setThemeMode] = useState(theme.colorMode);

  // 5. --- STATE FOR GLOBAL SEO ---
  const [seoMetaTitle, setSeoMetaTitle] = useState(seo.metaTitle);
  const [seoMetaDesc, setSeoMetaDesc] = useState(seo.metaDescription);
  const [seoCanon, setSeoCanon] = useState(seo.canonicalUrl);
  const [seoMetaRobots, setSeoMetaRobots] = useState(seo.robotsTxt);
  const [seoMetaSitemap, setSeoMetaSitemap] = useState(seo.sitemapXml);

  // Feedback notifications
  const [saveMessage, setSaveMessage] = useState('');

  const triggerSaveNotification = (msg: string) => {
    setSaveMessage(msg);
    setTimeout(() => {
      setSaveMessage('');
    }, 4500);
  };

  // --- DESTINATION CMS HANDLERS ---
  const handleAddNewDestClick = () => {
    setEditingDest({
      id: `dest-temp-${Date.now()}`,
      name: '',
      region: 'Europe',
      description: '',
      image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=600&q=80',
      highlights: ['Custom Local Tour', 'Airport Fast-Track Transfer'],
      price: '$1,500',
      duration: '6 Days',
      travelType: 'Luxury',
      featured: false
    });
    setDestName('');
    setDestRegion('Europe');
    setDestDesc('');
    setDestPrice('$1,500');
    setDestDuration('6 Days');
    setDestTravelType('Luxury');
    setDestImage('https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=600&q=80');
    setDestHighlights('Custom Local Tour, Airport Fast-Track Transfer');
    setDestFeatured(false);
  };

  const handleEditDestSelect = (dest: Destination) => {
    setEditingDest(dest);
    setDestName(dest.name);
    setDestRegion(dest.region);
    setDestDesc(dest.description);
    setDestPrice(dest.price);
    setDestDuration(dest.duration);
    setDestTravelType(dest.travelType);
    setDestImage(dest.image);
    setDestHighlights(dest.highlights.join(', '));
    setDestFeatured(dest.featured);
  };

  const handleSaveDest = () => {
    if (!editingDest) return;
    if (!destName.trim()) {
      alert('Please fill out the destination title name.');
      return;
    }

    const hlArray = destHighlights
      .split(',')
      .map(hl => hl.trim())
      .filter(hl => hl.length > 0);

    const updatedDest: Destination = {
      ...editingDest,
      name: destName,
      region: destRegion,
      description: destDesc,
      price: destPrice,
      duration: destDuration,
      travelType: destTravelType,
      image: destImage || 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=600&q=80',
      highlights: hlArray.length > 0 ? hlArray : ['Custom Travel Excursion'],
      featured: destFeatured
    };

    const exists = destinations.some(d => d.id === editingDest.id);
    let updatedDestinationsList = [];
    if (exists) {
      updatedDestinationsList = destinations.map(d => d.id === editingDest.id ? updatedDest : d);
    } else {
      updatedDestinationsList = [updatedDest, ...destinations];
    }

    onUpdateData({
      ...data,
      destinations: updatedDestinationsList
    });

    setEditingDest(null);
    triggerSaveNotification('✓ Destination parameters successfully saved in CMS configuration.');
  };

  const handleDeleteDest = (destId: string) => {
    if (confirm('Are you absolutely sure you want to delete this destination card?')) {
      const updatedList = destinations.filter(d => d.id !== destId);
      onUpdateData({
        ...data,
        destinations: updatedList
      });
      triggerSaveNotification('✓ Destination card deleted successfully.');
    }
  };

  // --- BLOG CMS HANDLERS ---
  const handleAddNewBlogClick = () => {
    setEditingBlog({
      id: `blog-temp-${Date.now()}`,
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      coverImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
      author: userRole === 'superadmin' ? 'Super Admin' : 'Advisory Desk',
      date: new Date().toISOString().split('T')[0],
      readTime: '5 min read',
      category: 'Travel Inspiration',
      tags: ['Guide', '2026'],
      status: 'Published'
    });
    setBlogTitle('');
    setBlogExcerpt('');
    setBlogContent('');
    setBlogCover('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80');
    setBlogCategory('Travel Inspiration');
    setBlogTags('Guide, 2026');
    setBlogStatus('Published');
    setBlogSeoTitle('');
    setBlogSeoDesc('');
    setBlogSeoKeywords('');
  };

  const handleEditBlogSelect = (blog: BlogPost) => {
    setEditingBlog(blog);
    setBlogTitle(blog.title);
    setBlogExcerpt(blog.excerpt);
    setBlogContent(blog.content);
    setBlogCover(blog.coverImage);
    setBlogCategory(blog.category);
    setBlogTags(blog.tags.join(', '));
    setBlogStatus(blog.status);
    setBlogSeoTitle(blog.seoTitle || '');
    setBlogSeoDesc(blog.seoDescription || '');
    setBlogSeoKeywords(blog.seoKeywords || '');
  };

  const handleSaveBlog = () => {
    if (!editingBlog) return;
    if (!blogTitle.trim()) {
      alert('Please fill out the article header title.');
      return;
    }

    const tagArray = blogTags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    const slugified = blogTitle
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .replace(/\s+/g, '-');

    const updatedBlog: BlogPost = {
      ...editingBlog,
      title: blogTitle,
      slug: slugified,
      excerpt: blogExcerpt,
      content: blogContent,
      coverImage: blogCover || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
      category: blogCategory,
      tags: tagArray.length > 0 ? tagArray : ['Worldclass'],
      status: blogStatus,
      seoTitle: blogSeoTitle || `${blogTitle} | Worldclass`,
      seoDescription: blogSeoDesc || blogExcerpt,
      seoKeywords: blogSeoKeywords
    };

    const exists = blogPosts.some(b => b.id === editingBlog.id);
    let updatedBlogsList = [];
    if (exists) {
      updatedBlogsList = blogPosts.map(b => b.id === editingBlog.id ? updatedBlog : b);
    } else {
      updatedBlogsList = [updatedBlog, ...blogPosts];
    }

    onUpdateData({
      ...data,
      blogPosts: updatedBlogsList
    });

    setEditingBlog(null);
    triggerSaveNotification('✓ Travel wisdom article entry successfully logged in CMS.');
  };

  const handleDeleteBlog = (blogId: string) => {
    if (confirm('Are you legally authorizing the permanent removal of this article entry?')) {
      const updatedList = blogPosts.filter(b => b.id !== blogId);
      onUpdateData({
        ...data,
        blogPosts: updatedList
      });
      triggerSaveNotification('✓ Article permanently deleted.');
    }
  };

  // --- SAVE CORE HOMEPAGE CONTENT ---
  const handleSaveHomepageText = () => {
    onUpdateData({
      ...data,
      theme: {
        ...data.theme,
        logoText: brandLogoText
      },
      homepage: {
        heroTitle: heroTitleInput,
        heroSubheadline: heroSubInput,
        heroBgImage: heroBgInput,
        whyChooseUsTitle: whyTitleInput,
        whyChooseUsDesc: whyDescInput,
        ctaTitle: ctaTitleInput,
        ctaButtonText: ctaButtonInput
      }
    });
    triggerSaveNotification('✓ Core branding and home copywriting saved successfully.');
  };

  // --- SAVE THEME SCHEMES ---
  const handleSaveThemeSettings = () => {
    if (userRole !== 'superadmin') {
      alert('Only Super Administrators are authorized to update branding palettes and layout frameworks.');
      return;
    }
    onUpdateData({
      ...data,
      theme: {
        ...data.theme,
        primaryColor: themePrimary,
        secondaryColor: themeSecondary,
        fontSansTheme: themeSans,
        fontDisplayTheme: themeDisplay,
        buttonStyle: themeBtnStyle,
        colorMode: themeMode
      }
    });
    triggerSaveNotification('✓ Global design frameworks, colors, and rounding configurations updated online.');
  };

  // --- SAVE SEO DETAILS ---
  const handleSaveSeoSettings = () => {
    onUpdateData({
      ...data,
      seo: {
        metaTitle: seoMetaTitle,
        metaDescription: seoMetaDesc,
        canonicalUrl: seoCanon,
        robotsTxt: seoMetaRobots,
        sitemapXml: seoMetaSitemap
      }
    });
    triggerSaveNotification('✓ Global metadata records for Search Engine Optimization updated.');
  };

  // --- UPDATE CONTACT STATUS ---
  const handleToggleInquiryStatus = (inqId: string) => {
    const updatedInquiries = inquiries.map(inq => {
      if (inq.id === inqId) {
        return { ...inq, status: inq.status === 'Pending' ? 'Reviewed' : 'Pending' as 'Pending' | 'Reviewed' };
      }
      return inq;
    });
    onUpdateData({
      ...data,
      inquiries: updatedInquiries
    });
    triggerSaveNotification('✓ Inquiry review flag toggled.');
  };

  // Curated list of premium placeholders for Media folder
  const mediaFolders = [
    { name: 'Tropical Azure Beach', url: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80' },
    { name: 'Piccadilly Mayfair HQ', url: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80' },
    { name: 'Alpine Ski Resort', url: 'https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=600&q=80' },
    { name: 'Neon Shibuya Arcade', url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80' },
    { name: 'Eiffel Tower Sunrise', url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80' },
    { name: 'Dubai Horizon Skyline', url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80' }
  ];

  return (
    <div className="w-full min-h-[90vh] bg-slate-55/40 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col lg:flex-row border-t border-slate-100 dark:border-slate-850">
      
      {/* 1. Vertical Sidebar CMS Controls */}
      <aside className="w-full lg:w-72 bg-white dark:bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-100 dark:border-slate-850 p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-sm font-bold font-display uppercase tracking-wider text-slate-400">
              Console Services
            </h2>
            <p className="text-[11px] text-slate-500">
              Authenticated: <strong className="text-amber-500 font-mono capitalize">{userRole}</strong>
            </p>
          </div>

          <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1.5 pb-3 lg:pb-0 scrollbar-none">
            
            <button
              onClick={() => { setActiveAdminTab('stats'); setEditingDest(null); setEditingBlog(null); }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 w-auto lg:w-full cursor-pointer ${
                activeAdminTab === 'stats'
                  ? 'bg-slate-50 text-slate-950 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-450 hover:bg-slate-50/50 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800/10'
              }`}
            >
              <BarChart3 className="w-4 h-4 text-emerald-500" />
              Overview Stats
            </button>

            <button
              onClick={() => { setActiveAdminTab('site-text'); setEditingDest(null); setEditingBlog(null); }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 w-auto lg:w-full cursor-pointer ${
                activeAdminTab === 'site-text'
                  ? 'bg-slate-50 text-slate-950 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-450 hover:bg-slate-50/50 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800/10'
              }`}
            >
              <FileEdit className="w-4 h-4 text-[#ecc94b]" />
              Home Branding Text
            </button>

            <button
              onClick={() => { setActiveAdminTab('destinations'); setEditingDest(null); setEditingBlog(null); }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 w-auto lg:w-full cursor-pointer ${
                activeAdminTab === 'destinations'
                  ? 'bg-slate-50 text-slate-950 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-450 hover:bg-slate-50/50 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800/10'
              }`}
            >
              <Globe className="w-4 h-4 text-sky-500" />
              Destinations CMS
            </button>

            <button
              onClick={() => { setActiveAdminTab('blogs'); setEditingDest(null); setEditingBlog(null); }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 w-auto lg:w-full cursor-pointer ${
                activeAdminTab === 'blogs'
                  ? 'bg-slate-50 text-slate-950 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-450 hover:bg-slate-50/50 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800/10'
              }`}
            >
              <BookOpen className="w-4 h-4 text-violet-500" />
              Wisdom Blog CMS
            </button>

            <button
              onClick={() => { setActiveAdminTab('theme'); setEditingDest(null); setEditingBlog(null); }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 w-auto lg:w-full cursor-pointer relative ${
                activeAdminTab === 'theme'
                  ? 'bg-slate-50 text-slate-950 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-450 hover:bg-slate-50/50 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800/10'
              }`}
            >
              <Palette className="w-4 h-4 text-amber-500" />
              Theme Engine
              {userRole !== 'superadmin' && <Lock className="w-3 h-3 text-slate-400 absolute right-4 hidden lg:block" />}
            </button>

            <button
              onClick={() => { setActiveAdminTab('seo'); setEditingDest(null); setEditingBlog(null); }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 w-auto lg:w-full cursor-pointer ${
                activeAdminTab === 'seo'
                  ? 'bg-slate-50 text-slate-950 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-450 hover:bg-slate-50/50 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800/10'
              }`}
            >
              <Settings2 className="w-4 h-4 text-pink-500" />
              Global SEO/Sitemap
            </button>

            <button
              onClick={() => { setActiveAdminTab('inbox'); setEditingDest(null); setEditingBlog(null); }}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all shrink-0 w-auto lg:w-full relative cursor-pointer ${
                activeAdminTab === 'inbox'
                  ? 'bg-slate-50 text-slate-950 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-450 hover:bg-slate-50/50 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800/10'
              }`}
            >
              <Inbox className="w-4 h-4 text-rose-500" />
              Inbox Tracker
              {inquiries.filter(i => i.status === 'Pending').length > 0 && (
                <span className="bg-red-500 text-white font-mono text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold absolute right-4 hidden lg:flex animate-pulse">
                  {inquiries.filter(i => i.status === 'Pending').length}
                </span>
              )}
            </button>

          </nav>
        </div>

        {/* Exit parameters */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800/50 mt-6 hidden lg:block space-y-4">
          <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl space-y-1">
            <p className="text-[10px] text-slate-450 block font-bold font-mono">Current Identity</p>
            <p className="text-xs font-semibold leading-relaxed truncate">{data.theme.logoText} Executive</p>
          </div>
          <button
            onClick={() => { setUserRole('public'); setCurrentTab('home'); }}
            className="w-full text-center py-2 bg-red-50Hover hover:bg-red-50 dark:hover:bg-red-950/10 border border-slate-205 dark:border-slate-800 rounded-lg text-xs font-bold text-red-550 cursor-pointer"
          >
            Lock Dashboard
          </button>
        </div>
      </aside>

      {/* 2. Main Content Board */}
      <main className="flex-1 p-6 sm:p-10 transition-all duration-150 overflow-x-hidden min-w-0">
        
        {/* Flash Notifications */}
        {saveMessage && (
          <div className="py-3.5 px-5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-xl text-xs font-bold mb-6 flex items-center shadow-lg gap-2 animate-in fade-in zoom-in-95 duration-150">
            <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
            {saveMessage}
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 1: OVERVIEW STATISTICS              */}
        {/* ======================================= */}
        {activeAdminTab === 'stats' && (
          <div className="space-y-8">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold font-display tracking-tight">Overview Statistics Panel</h1>
              <p className="text-xs text-slate-400">Aggregated live parameters synchronizing directly with our customer inquiry databases.</p>
            </div>

            {/* Statistics Row Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-2xl shadow-xs space-y-1">
                <p className="text-xs text-slate-400 font-mono uppercase font-bold tracking-wide">Total Visitors</p>
                <p className="text-3xl font-extrabold font-display text-slate-950 dark:text-white">124,850</p>
                <span className="text-[10px] text-emerald-500 font-bold block">↑ 14.2% This Quarter</span>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-2xl shadow-xs space-y-1">
                <p className="text-xs text-slate-400 font-mono uppercase font-bold tracking-wide">Total Bookings</p>
                <p className="text-3xl font-extrabold font-display text-slate-950 dark:text-white">1,450</p>
                <span className="text-[10px] text-emerald-500 font-bold block">↑ 8.35% From Agency Partner</span>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-2xl shadow-xs space-y-1">
                <p className="text-xs text-slate-400 font-mono uppercase font-bold tracking-wide">Active Inquiries</p>
                <p className="text-3xl font-extrabold font-display text-slate-950 dark:text-white">{inquiries.length}</p>
                <span className="text-[10px] text-amber-500 font-bold block">{inquiries.filter(i => i.status === 'Pending').length} Pending Review</span>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-2xl shadow-xs space-y-1">
                <p className="text-xs text-slate-400 font-mono uppercase font-bold tracking-wide">Blog Posts</p>
                <p className="text-3xl font-extrabold font-display text-slate-950 dark:text-white">{blogPosts.length}</p>
                <span className="text-[10px] text-slate-400 block">{blogPosts.filter(b => b.status === 'Published').length} Published Guides</span>
              </div>

            </div>

            {/* Simulated Analytical Graph using Native CSS/SVG for highly resilient code */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Curve Graph */}
              <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-3xl space-y-4">
                <div className="flex justify-between items-center border-b border-slate-50 dark:border-slate-800 pb-3">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-slate-400 font-mono">
                    System Visits & Consultation Growth
                  </h3>
                  <div className="flex gap-2 text-[10px] font-mono">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 bg-amber-500 rounded-full inline-block"></span> Visitors (k)</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 bg-indigo-505 rounded-full inline-block"></span> Bookings</span>
                  </div>
                </div>

                {/* SVG Curves */}
                <div className="relative aspect-21/9 w-full min-h-[220px]">
                  <svg className="w-full h-full text-slate-350" viewBox="0 0 500 180" fill="none">
                    {/* Grids */}
                    <line x1="0" y1="30" x2="500" y2="30" stroke="#f1f5f9" className="dark:stroke-slate-800/60" strokeDasharray="3,3" />
                    <line x1="0" y1="80" x2="500" y2="80" stroke="#f1f5f9" className="dark:stroke-slate-800/60" strokeDasharray="3,3" />
                    <line x1="0" y1="130" x2="500" y2="130" stroke="#f1f5f9" className="dark:stroke-slate-800/60" strokeDasharray="3,3" />
                    
                    {/* Path Curve 1: Visitors */}
                    <path
                      d="M 5,140 Q 80,110 160,82 T 320,60 T 495,20"
                      fill="none"
                      stroke="#d4af37"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    {/* Path Area 1 */}
                    <path
                      d="M 5,140 Q 80,110 160,82 T 320,60 T 495,20 L 495,180 L 5,180 Z"
                      fill="url(#visitorsGrad)"
                      opacity="0.08"
                    />

                    {/* Gradient define */}
                    <defs>
                      <linearGradient id="visitorsGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#d4af37" />
                        <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-x-0 bottom-0 flex justify-between text-[10px] text-slate-400 font-mono px-1">
                    <span>March</span>
                    <span>April</span>
                    <span>May</span>
                    <span>June (Current)</span>
                  </div>
                </div>
              </div>

              {/* Right popular packages ratio */}
              <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-3xl space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-400 font-mono border-b border-slate-50 dark:border-slate-800 pb-3">
                  Popular Themes Ratio
                </h3>

                <div className="space-y-4 pt-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Luxury Tours & Cruises</span>
                      <span className="font-mono text-amber-500">45%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Honeymoon Escape Plans</span>
                      <span className="font-mono text-indigo-500">28%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-505 rounded-full" style={{ width: '28%', backgroundColor: '#6366f1' }}></div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Adventure & Safaris</span>
                      <span className="font-mono text-emerald-500">18%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: '18%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Corporate & Business travel</span>
                      <span className="font-mono text-pink-505">9%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-pink-550 rounded-full" style={{ width: '9%', backgroundColor: '#ec4899' }}></div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Popular destinations table */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-3xl space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-400 font-mono border-b border-slate-50 dark:border-slate-800 pb-3">
                Live Featured Destination Assets in Memory
              </h3>
              
              <div className="overflow-x-auto min-w-0">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-850 text-slate-400 uppercase font-mono">
                      <th className="py-2.5">Name</th>
                      <th className="py-2.5">Region</th>
                      <th className="py-2.5">Travel Type</th>
                      <th className="py-2.5">Starts Price</th>
                      <th className="py-2.5">Duration</th>
                      <th className="py-2.5 text-right">Featured On Site</th>
                    </tr>
                  </thead>
                  <tbody>
                    {destinations.slice(0, 5).map((dest) => (
                      <tr key={dest.id} className="border-b border-slate-50 dark:border-slate-850/60 font-medium">
                        <td className="py-3 font-semibold text-slate-900 dark:text-white">{dest.name}</td>
                        <td className="py-3 text-slate-500 dark:text-slate-400">{dest.region}</td>
                        <td className="py-3 font-mono">{dest.travelType}</td>
                        <td className="py-3 text-amber-600 dark:text-amber-400 font-bold">{dest.price}</td>
                        <td className="py-3 text-slate-450">{dest.duration}</td>
                        <td className="py-3 text-right">
                          <span className={`px-2 py-0.5 rounded-md font-mono font-bold text-[10px] ${
                            dest.featured ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/20' : 'bg-slate-50 text-slate-400'
                          }`}>
                            {dest.featured ? '★ Featured Block' : 'Secondary'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ======================================= */}
        {/* TAB 2: COPYWRITING & HERO BRANDING       */}
        {/* ======================================= */}
        {activeAdminTab === 'site-text' && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold font-display tracking-tight">Home Branding Copywriter</h1>
              <p className="text-xs text-slate-450">Change headings, descriptions, and structural content assets seamlessly across the public index site.</p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 sm:p-8 rounded-3xl space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-50 dark:border-slate-800">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wide block font-mono pl-0.5">
                    Agency Logo Display String (Worldclass)
                  </label>
                  <input
                    type="text"
                    value={brandLogoText}
                    onChange={(e) => setBrandLogoText(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs font-semibold focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wide block font-mono pl-0.5">
                    Hero Section Background Image URL
                  </label>
                  <input
                    type="text"
                    value={heroBgInput}
                    onChange={(e) => setHeroBgInput(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs font-mono focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Hero Banner Text block */}
              <div className="space-y-4 pb-6 border-b border-slate-50 dark:border-slate-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 font-mono">Hero section headline content</h3>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 pl-0.5 block">Main Title (Discover Extraordinary Destinations...)</label>
                  <input
                    type="text"
                    value={heroTitleInput}
                    onChange={(e) => setHeroTitleInput(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-sm font-semibold focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 pl-0.5 block">Subheadline Description (Your trusted partner...)</label>
                  <textarea
                    rows={2}
                    value={heroSubInput}
                    onChange={(e) => setHeroSubInput(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs leading-relaxed focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Value prop text block */}
              <div className="space-y-4 pb-6 border-b border-slate-50 dark:border-slate-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 font-mono">Why Choose Us section copy</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-450 pl-0.5 block">Section Head</label>
                    <input
                      type="text"
                      value={whyTitleInput}
                      onChange={(e) => setWhyTitleInput(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-sm font-semibold focus:outline-hidden"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-450 pl-0.5 block">Narrative Description</label>
                    <input
                      type="text"
                      value={whyDescInput}
                      onChange={(e) => setWhyDescInput(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>

              {/* CTA section copy */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 font-mono">Bottom call to action settings</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-450 pl-0.5 block">CTA Title Headline</label>
                    <input
                      type="text"
                      value={ctaTitleInput}
                      onChange={(e) => setCtaTitleInput(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs font-semibold focus:outline-hidden"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-450 pl-0.5 block">CTA Button Label</label>
                    <input
                      type="text"
                      value={ctaButtonInput}
                      onChange={(e) => setCtaButtonInput(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs font-semibold focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>

              {/* Trigger commit values */}
              <div className="pt-4 flex justify-end">
                <button
                  onClick={handleSaveHomepageText}
                  className="px-6 py-3 bg-[#ecc94b] font-bold text-slate-900 text-xs shadow-md transition-colors cursor-pointer flex items-center gap-1.5 rounded-lg"
                  style={{ backgroundColor: theme.secondaryColor, color: theme.colorMode === 'dark' ? '#000' : '#fff' }}
                >
                  <Save className="w-4 h-4" /> Save Copy Parameters
                </button>
              </div>

            </div>

            {/* Media directory previews */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 sm:p-8 rounded-3xl space-y-4">
              <div>
                <h3 className="text-sm font-bold font-display">Branded Media Library Folders</h3>
                <p className="text-[11px] text-slate-450">Curated landscape assets to reference in travel destination layouts or blog files.</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 pt-2">
                {mediaFolders.map((med, k) => (
                  <div key={k} className="space-y-1 group relative cursor-pointer">
                    <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden relative">
                      <img src={med.url} alt={med.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(med.url);
                            alert('Copied Unsplash photo URL to clipboard!');
                          }}
                          className="px-2 py-0.5 bg-white text-slate-900 text-[9px] font-bold uppercase rounded-md shadow-md"
                        >
                          Copy URL
                        </button>
                      </div>
                    </div>
                    <p className="text-[9px] font-semibold text-slate-400 truncate tracking-wide uppercase text-center block">
                      {med.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ======================================= */}
        {/* TAB 3: DESTINATIONS CMS EDIT OR LIST    */}
        {/* ======================================= */}
        {activeAdminTab === 'destinations' && (
          <div className="space-y-6">
            
            {editingDest ? (
              // EDIT PANEL FOR A DESTINATION
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 sm:p-8 rounded-3xl space-y-6">
                
                <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-800 pb-4">
                  <div>
                    <h2 className="text-lg font-bold font-display">
                      {editingDest.name ? `Modify: ${editingDest.name}` : 'Create Brand New Destination Package'}
                    </h2>
                    <p className="text-[11px] text-slate-400">Provide itinerary parameters, accommodation categories, and featured blocks settings.</p>
                  </div>
                  <button
                    onClick={() => setEditingDest(null)}
                    className="p-1 px-3 bg-slate-50 dark:bg-slate-850 border border-slate-150 rounded-lg hover:bg-slate-100 text-xs font-semibold cursor-pointer"
                  >
                    Cancel Editing
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block font-mono pl-0.5 mt-1">
                      Dest Location Title (City, Country)
                    </label>
                    <input
                      type="text"
                      value={destName}
                      onChange={(e) => setDestName(e.target.value)}
                      placeholder="Paris, France"
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-sm font-semibold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block font-mono pl-0.5 mt-1">
                      Continents Region Category
                    </label>
                    <select
                      value={destRegion}
                      onChange={(e) => setDestRegion(e.target.value as any)}
                      className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-sm focus:outline-hidden"
                    >
                      <option value="Europe">Europe</option>
                      <option value="Asia">Asia</option>
                      <option value="North America">North America</option>
                      <option value="South America">South America</option>
                      <option value="Africa">Africa</option>
                      <option value="Australia">Australia</option>
                      <option value="Middle East">Middle East</option>
                    </select>
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 pl-0.5 block">Starts Cost Price</label>
                    <input
                      type="text"
                      value={destPrice}
                      onChange={(e) => setDestPrice(e.target.value)}
                      placeholder="$1,290"
                      className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 pl-0.5 block">Itinerary Duration</label>
                    <input
                      type="text"
                      value={destDuration}
                      onChange={(e) => setDestDuration(e.target.value)}
                      placeholder="5 Days"
                      className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 pl-0.5 block">Travel Vibe Theme</label>
                    <select
                      value={destTravelType}
                      onChange={(e) => setDestTravelType(e.target.value as any)}
                      className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs focus:outline-hidden"
                    >
                      <option value="Luxury">Luxury</option>
                      <option value="Family">Family</option>
                      <option value="Adventure">Adventure</option>
                      <option value="Honeymoon">Honeymoon</option>
                      <option value="Business">Business</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-405 pl-0.5 block">Bestseller Priority</label>
                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="checkbox"
                        checked={destFeatured}
                        onChange={(e) => setDestFeatured(e.target.checked)}
                        className="w-4.5 h-4.5 text-amber-500 focus:ring-amber-500 rounded-sm"
                        id="chk-dest-featured"
                      />
                      <label htmlFor="chk-dest-featured" className="text-xs font-bold text-slate-600 dark:text-slate-300">
                        Render Featured Banner
                      </label>
                    </div>
                  </div>

                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono pl-0.5">
                    Card Background Image url
                  </label>
                  <input
                    type="text"
                    value={destImage}
                    onChange={(e) => setEditingDest(prev => prev ? { ...prev, image: e.target.value } : null)}
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs font-mono"
                  />
                  <p className="text-[10px] text-slate-400">Choose custom Unsplash photography URL from branding folders above to apply.</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono pl-0.5">
                    Dest Location Narrative Description
                  </label>
                  <textarea
                    rows={3}
                    value={destDesc}
                    onChange={(e) => setDestDesc(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs leading-relaxed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block font-mono pl-0.5">
                    Itinerary Highlights (Delimited with commas)
                  </label>
                  <input
                    type="text"
                    value={destHighlights}
                    onChange={(e) => setDestHighlights(e.target.value)}
                    placeholder="Guided Tour, VIP Boat Passes, Luxury Dinners Private"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs"
                  />
                </div>

                <div className="pt-4 flex justify-end gap-2 border-t border-slate-50 dark:border-slate-805">
                  <button
                    type="button"
                    onClick={() => setEditingDest(null)}
                    className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 border border-slate-150 dark:border-slate-800 text-xs font-semibold rounded-lg"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveDest}
                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Save className="w-4 h-4" /> Save Destination Block
                  </button>
                </div>

              </div>
            ) : (
              // DESTINATIONS TABLE/GRID LIST
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <h1 className="text-2xl font-bold font-display tracking-tight">Destinations CMS catalog</h1>
                    <p className="text-xs text-slate-450">Manage packages, prices, itineraries, highlights and featured indicators instantly.</p>
                  </div>
                  <button
                    onClick={handleAddNewDestClick}
                    className="px-4 py-2 bg-indigo-505 hover:bg-indigo-600 text-white font-bold text-xs flex items-center gap-2 rounded-lg cursor-pointer"
                    style={{ backgroundColor: theme.primaryColor }}
                  >
                    <Plus className="w-4 h-4" /> Add Destination
                  </button>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-855 rounded-3xl overflow-hidden shadow-xs">
                  <div className="overflow-x-auto min-w-0">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/60 uppercase text-slate-400 font-mono">
                          <th className="py-3 px-6">Name</th>
                          <th className="py-3 px-6">Region</th>
                          <th className="py-3 px-6">Theme Class</th>
                          <th className="py-3 px-6 font-bold">Starts Cost</th>
                          <th className="py-3 px-6 text-center">Featured flag</th>
                          <th className="py-3 px-6 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {destinations.map((dest) => (
                          <tr key={dest.id} className="border-b border-slate-50 dark:border-slate-850/60 font-medium hover:bg-slate-50/30">
                            <td className="py-4 px-6 font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                              {dest.name}
                            </td>
                            <td className="py-4 px-6 text-slate-450">{dest.region}</td>
                            <td className="py-4 px-6 font-mono text-[10px] text-indigo-500 dark:text-indigo-400">{dest.travelType}</td>
                            <td className="py-4 px-6 font-bold text-amber-500">{dest.price}</td>
                            <td className="py-4 px-6 text-center">
                              <span className={`px-2 py-0.5 rounded-md font-mono font-bold text-[9px] ${
                                dest.featured ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/20' : 'bg-slate-50 text-slate-400'
                              }`}>
                                {dest.featured ? 'Featured Bestseller' : 'Secondary'}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-right space-x-1.5 shrink-0">
                              <button
                                onClick={() => handleEditDestSelect(dest)}
                                className="px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 bg-white hover:bg-slate-50 dark:bg-slate-800 text-xs rounded-lg cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteDest(dest.id)}
                                className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 border border-red-100 hover:border-red-200 text-red-500 text-xs rounded-lg cursor-pointer"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* ======================================= */}
        {/* TAB 4: BLOG CMS WRITING & ORGANIZER      */}
        {/* ======================================= */}
        {activeAdminTab === 'blogs' && (
          <div className="space-y-6">
            
            {editingBlog ? (
              // EDITING INDIVIDUAL BLOG ARTICLE
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 sm:p-8 rounded-3xl space-y-6">
                
                <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-850 pb-4">
                  <div>
                    <h2 className="text-lg font-bold font-display">
                      {editingBlog.title ? `Edit Article: ${editingBlog.title}` : 'Draft Fresh Travel Wisdom Entry'}
                    </h2>
                    <p className="text-[11px] text-slate-400">Structure markdown headers, excerpts, categories, open graph sharing previews and keywords.</p>
                  </div>
                  <button
                    onClick={() => setEditingBlog(null)}
                    className="p-1 px-3 bg-slate-50 dark:bg-slate-850 border border-slate-150 rounded-lg text-xs font-semibold"
                  >
                    Back Layout
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
                  {/* Left core */}
                  <div className="sm:col-span-8 space-y-5">
                    
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-0.5 font-mono">Article Main Title</label>
                      <input
                        type="text"
                        value={blogTitle}
                        onChange={(e) => setBlogTitle(e.target.value)}
                        placeholder="Top 10 Secret Luxury Beaches of 2026..."
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-sm font-semibold"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-0.5 font-mono">Short Excerpt Summary</label>
                      <textarea
                        rows={2}
                        value={blogExcerpt}
                        onChange={(e) => setBlogExcerpt(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs leading-relaxed"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#d8b4fe] uppercase tracking-widest pl-0.5 font-mono flex items-center gap-1">
                        Full Post Body Content (Use standard markdown blocks like ## Headers)
                      </label>
                      <textarea
                        rows={11}
                        value={blogContent}
                        onChange={(e) => setBlogContent(e.target.value)}
                        placeholder="## Intro to paradise\n\nMaldives ocean is gorgeous..."
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-855 border border-slate-100 dark:border-slate-800 rounded-xl text-xs sm:text-sm leading-relaxed font-mono"
                      />
                    </div>

                  </div>

                  {/* Right metadata parameters */}
                  <div className="sm:col-span-4 space-y-5 bg-slate-50/50 dark:bg-slate-850 p-5 rounded-2xl border border-slate-100 dark:border-slate-800/40">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 font-mono border-b border-slate-100 dark:border-slate-800 pb-2">
                      Journal Metadata settings
                    </h3>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold pl-0.5 block">Category Group</label>
                      <input
                        type="text"
                        value={blogCategory}
                        onChange={(e) => setBlogCategory(e.target.value)}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-lg text-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold pl-0.5 block">Tags (Comma delimited)</label>
                      <input
                        type="text"
                        value={blogTags}
                        onChange={(e) => setBlogTags(e.target.value)}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-lg text-xs font-mono"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold pl-0.5 block">Article Status</label>
                      <select
                        value={blogStatus}
                        onChange={(e) => setBlogStatus(e.target.value as any)}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-lg text-xs"
                      >
                        <option value="Published">Published Online</option>
                        <option value="Draft">Draft In Review</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold pl-0.5 block">Custom Image URL</label>
                      <input
                        type="text"
                        value={blogCover}
                        onChange={(e) => setBlogCover(e.target.value)}
                        className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-lg text-xs font-mono"
                      />
                    </div>

                    {/* Blog SEO details */}
                    <div className="pt-2 border-t border-slate-150 dark:border-slate-800 space-y-3.5">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#d8b4fe] font-mono">
                        Specific SEO overrides
                      </h4>
                      
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-semibold pl-0.5 text-slate-400 block">SEO Title override</label>
                        <input
                          type="text"
                          value={blogSeoTitle}
                          onChange={(e) => setBlogSeoTitle(e.target.value)}
                          placeholder="Meta title"
                          className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-lg text-[11px]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-semibold pl-0.5 text-slate-400 block">SEO Meta Meta description</label>
                        <input
                          type="text"
                          value={blogSeoDesc}
                          onChange={(e) => setBlogSeoDesc(e.target.value)}
                          placeholder="Meta description"
                          className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-lg text-[11px]"
                        />
                      </div>
                    </div>

                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-2 border-t border-slate-50 dark:border-slate-805">
                  <button
                    type="button"
                    onClick={() => setEditingBlog(null)}
                    className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 text-xs font-semibold rounded-lg"
                  >
                    Go Back
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveBlog}
                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Save className="w-4 h-4" /> Save Wisdom Article
                  </button>
                </div>

              </div>
            ) : (
              // BLOG ARTICLES LIST
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <h1 className="text-2xl font-bold font-display tracking-tight">Wisdom Blog CMS</h1>
                    <p className="text-xs text-slate-450">Compose guides, configure metadata, structure keywords or categorizations instantly.</p>
                  </div>
                  <button
                    onClick={handleAddNewBlogClick}
                    className="px-4 py-2 bg-indigo-505 hover:bg-indigo-600 text-white font-bold text-xs flex items-center gap-2 rounded-lg cursor-pointer"
                    style={{ backgroundColor: theme.primaryColor }}
                  >
                    <Plus className="w-4 h-4" /> Compose Article
                  </button>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-855 rounded-3xl overflow-hidden shadow-xs">
                  <div className="overflow-x-auto min-w-0">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/60 uppercase text-slate-400 font-mono">
                          <th className="py-3 px-6">Header Title</th>
                          <th className="py-3 px-6">Author</th>
                          <th className="py-3 px-6">Category</th>
                          <th className="py-3 px-6">Publish Date</th>
                          <th className="py-3 px-6 text-center">Status Flag</th>
                          <th className="py-3 px-6 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {blogPosts.map((blog) => (
                          <tr key={blog.id} className="border-b border-slate-50 dark:border-slate-850/60 font-medium hover:bg-slate-50/30">
                            <td className="py-4 px-6 font-semibold text-slate-900 dark:text-white truncate max-w-xs">
                              {blog.title}
                            </td>
                            <td className="py-4 px-6 text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5"><User className="w-3.5 h-3.5" /> {blog.author}</td>
                            <td className="py-4 px-6 font-mono text-[10px] text-indigo-500 dark:text-indigo-400">{blog.category}</td>
                            <td className="py-4 px-6 text-slate-450 font-mono">{blog.date}</td>
                            <td className="py-4 px-6 text-center">
                              <span className={`px-2 py-0.5 rounded-md font-mono font-bold text-[9px] ${
                                blog.status === 'Published' 
                                  ? 'bg-emerald-50 text-emerald-600 border border-emerald-150 dark:bg-emerald-950/20' 
                                  : 'bg-amber-50 text-amber-600 border border-amber-150'
                              }`}>
                                {blog.status}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-right space-x-1.5 shrink-0">
                              <button
                                onClick={() => handleEditBlogSelect(blog)}
                                className="px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 bg-white hover:bg-slate-50 dark:bg-slate-800 text-xs rounded-lg cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteBlog(blog.id)}
                                className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 border border-red-100 hover:border-red-200 text-red-500 text-xs rounded-lg cursor-pointer"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* ======================================= */}
        {/* TAB 5: THEME CUSTOMIZATION ENGINE       */}
        {/* ======================================= */}
        {activeAdminTab === 'theme' && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold font-display tracking-tight">Dynamic Branding Theme Engine</h1>
              <p className="text-xs text-slate-455">Change color values, font families, dark/light modes, and element button borders live on site.</p>
            </div>

            {userRole !== 'superadmin' ? (
              <div className="p-8 bg-amber-50/40 dark:bg-amber-950/10 border border-amber-150 dark:border-amber-900/30 rounded-3xl space-y-4 text-center max-w-xl mx-auto">
                <Lock className="w-10 h-10 text-amber-500 mx-auto animate-pulse" />
                <h3 className="text-lg font-bold font-display">Authorized Role Clearance Required</h3>
                <p className="text-xs text-slate-550 leading-relaxed">
                  The Theme Engineering suite is restricted to <strong>Super Administrators</strong> because updating primary palettes alters compiling layouts. Please sign out and log back in as Super Admin.
                </p>
                <div className="p-3 bg-white dark:bg-slate-900 border border-slate-100 rounded-xl max-w-xs mx-auto text-[11px] text-slate-450 font-mono space-y-1">
                  <p>Step 1: Click Lock Dashboard below</p>
                  <p>Step 2: Sign-in with Super Key: <code className="text-indigo-500 font-bold">super123</code></p>
                </div>
                <button
                  onClick={() => { setUserRole('public'); setCurrentTab('home'); }}
                  className="px-5 py-2.5 bg-amber-500 text-white text-xs font-bold rounded-lg cursor-pointer hover:bg-amber-600 transition-colors"
                >
                  Change Logins Credentials
                </button>
              </div>
            ) : (
              // FULL THEME CONFIGURATION FOR SUPER ADMINS
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-855 p-6 sm:p-8 rounded-3xl space-y-6 max-w-4xl">
                
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 font-mono border-b border-slate-50 dark:border-slate-800 pb-2.5">
                  Visual Branding Panel
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-50 dark:border-slate-800">
                  {/* Colors pickers */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold">Hex Color Palettes</h4>

                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <input
                          type="color"
                          value={themePrimary}
                          onChange={(e) => setThemePrimary(e.target.value)}
                          className="w-12 h-12 rounded-lg border border-slate-200 cursor-pointer overflow-hidden p-0"
                          id="color-primary-picker"
                        />
                      </div>
                      <div>
                        <label htmlFor="color-primary-picker" className="text-xs font-bold tracking-wide text-slate-400 uppercase font-mono block">Primary color (Buttons/Borders)</label>
                        <input
                          type="text"
                          value={themePrimary}
                          onChange={(e) => setThemePrimary(e.target.value)}
                          className="text-xs font-mono bg-slate-50 dark:bg-slate-850 px-2.5 py-1 border border-slate-100 rounded mt-1 text-amber-500 font-bold"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <input
                          type="color"
                          value={themeSecondary}
                          onChange={(e) => setThemeSecondary(e.target.value)}
                          className="w-12 h-12 rounded-lg border border-slate-200 cursor-pointer overflow-hidden p-0"
                          id="color-secondary-picker"
                        />
                      </div>
                      <div>
                        <label htmlFor="color-secondary-picker" className="text-xs font-bold tracking-wide text-slate-400 uppercase font-mono block">Secondary Accent (Gold/CTAs)</label>
                        <input
                          type="text"
                          value={themeSecondary}
                          onChange={(e) => setThemeSecondary(e.target.value)}
                          className="text-xs font-mono bg-slate-50 dark:bg-slate-850 px-2.5 py-1 border border-slate-100 rounded mt-1 text-indigo-500 font-bold"
                        />
                      </div>
                    </div>

                  </div>

                  {/* Font pairing selectors */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold">Custom Typography pairings</h4>

                    <div className="space-y-2">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400">Primary UI Font (SANS)</label>
                        <select
                          value={themeSans}
                          onChange={(e) => setThemeSans(e.target.value as any)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs"
                        >
                          <option value="Inter">Inter (Swiss Modernism)</option>
                          <option value="Poppins">Poppins (Warm Geometric)</option>
                          <option value="Roboto">Roboto (Mechanical Clean)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400">Display Headers (SERIF/MONO)</label>
                        <select
                          value={themeDisplay}
                          onChange={(e) => setThemeDisplay(e.target.value as any)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs"
                        >
                          <option value="Space Grotesk">Space Grotesk (Tech Editorial)</option>
                          <option value="Playfair Display">Playfair Display (Luxury Serif)</option>
                          <option value="Outfit">Outfit (Clean Brutalist)</option>
                        </select>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  
                  {/* Rounding settings */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold">Element button styles</h4>
                    <select
                      value={themeBtnStyle}
                      onChange={(e) => setThemeBtnStyle(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs focus:outline-hidden"
                    >
                      <option value="rounded-none">Square Sharp Corners</option>
                      <option value="rounded-sm">Slightly rounded (sm)</option>
                      <option value="rounded-md">Medium Rounding (Standard)</option>
                      <option value="rounded-lg">Large curvature (rounded-lg)</option>
                      <option value="rounded-full">Pill rounded (rounded-full)</option>
                    </select>
                  </div>

                  {/* Light/Dark mode choice */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold">Device rendering mode</h4>
                    <div className="grid grid-cols-2 gap-2 p-1 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-xl">
                      <button
                        type="button"
                        onClick={() => setThemeMode('light')}
                        className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                          themeMode === 'light' 
                            ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs' 
                            : 'text-slate-400 hover:text-slate-650'
                        }`}
                      >
                        🌞 Light Canopy
                      </button>
                      <button
                        type="button"
                        onClick={() => setThemeMode('dark')}
                        className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                          themeMode === 'dark' 
                            ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs' 
                            : 'text-slate-400 hover:text-slate-650'
                        }`}
                      >
                        🌙 Dark Midnight
                      </button>
                    </div>
                  </div>

                </div>

                {/* Commit buttons */}
                <div className="pt-6 flex justify-end gap-2 border-t border-slate-50 dark:border-slate-800/60">
                  <button
                    onClick={handleSaveThemeSettings}
                    className="px-6 py-3 bg-[#ecc94b] font-bold text-slate-900 text-xs shadow-md transition-colors cursor-pointer flex items-center gap-1.5 rounded-lg"
                    style={{ backgroundColor: theme.secondaryColor, color: theme.colorMode === 'dark' ? '#000' : '#fff' }}
                  >
                    <Save className="w-4 h-4" /> Save Brand Styles
                  </button>
                </div>

              </div>
            )}

          </div>
        )}

        {/* ======================================= */}
        {/* TAB 6: GLOBAL SEO CONSOLE               */}
        {/* ======================================= */}
        {activeAdminTab === 'seo' && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold font-display tracking-tight">SEO & Sitemap Configurations</h1>
              <p className="text-xs text-slate-450">Review Robots policy files, XML schemas and preview simulated Google index snippets live.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Config Input panel */}
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 sm:p-8 border border-slate-100 dark:border-slate-855 rounded-3xl space-y-6 shadow-xs">
                
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 font-mono border-b border-slate-50 pb-2">Global Meta parameters</h3>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400 block pl-0.5">Meta base title</label>
                  <input
                    type="text"
                    value={seoMetaTitle}
                    onChange={(e) => setSeoMetaTitle(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs font-semibold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400 block pl-0.5">Meta base description</label>
                  <textarea
                    rows={2}
                    value={seoMetaDesc}
                    onChange={(e) => setSeoMetaDesc(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs leading-relaxed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400 block pl-0.5">Canonical URL locator</label>
                  <input
                    type="text"
                    value={seoCanon}
                    onChange={(e) => setSeoCanon(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs font-mono"
                  />
                </div>

                {/* Sitemap XML and Robots view string editors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400 block">Robots.txt definitions</label>
                    <textarea
                      rows={4}
                      value={seoMetaRobots}
                      onChange={(e) => setSeoMetaRobots(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-[10px] font-mono leading-relaxed"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-400 block">Sitemap.xml schema markup</label>
                    <textarea
                      rows={4}
                      value={seoMetaSitemap}
                      onChange={(e) => setSeoMetaSitemap(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-[10px] font-mono leading-relaxed"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end border-t border-slate-50 dark:border-slate-805">
                  <button
                    onClick={handleSaveSeoSettings}
                    className="px-5 py-2.5 bg-indigo-505 hover:bg-indigo-650 font-bold text-white text-xs rounded-lg flex items-center gap-1.5 cursor-pointer"
                    style={{ backgroundColor: theme.primaryColor }}
                  >
                    <Save className="w-4 h-4" /> Save SEO Markup
                  </button>
                </div>

              </div>

              {/* Right Live Social Sharing preview pane */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* 1. Google Snippet */}
                <div className="bg-white dark:bg-slate-900 p-6 border border-slate-100 dark:border-slate-855 rounded-3xl space-y-3 shadow-xs">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#d8b4fe] font-mono">Google Index Preview</h4>
                  <div className="space-y-1 text-sm font-sans pt-1">
                    <p className="text-xs text-slate-400 font-mono truncate">{seoCanon}</p>
                    <h3 className="text-lg text-[#1a0dab] dark:text-[#8ab4f8] font-medium leading-snug line-clamp-1 hover:underline cursor-pointer">
                      {seoMetaTitle}
                    </h3>
                    <p className="text-xs text-[#4d5156] dark:text-slate-300 leading-relaxed line-clamp-2">
                      <span className="text-slate-400 font-mono text-[10px]">Jun 4, 2026 — </span>{seoMetaDesc}
                    </p>
                  </div>
                </div>

                {/* 2. Meta/Facebook Rich Object Snippet */}
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-855 rounded-3xl overflow-hidden shadow-xs">
                  <div className="p-4 border-b border-slate-50 dark:border-slate-800">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#d8b4fe] font-mono">OpenGraph Social Link Preview</h4>
                  </div>
                  <div className="aspect-video bg-slate-100 dark:bg-slate-850 relative">
                    <img src={homepage.heroBgImage} alt="Open Graph" className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2 px-2.5 py-0.5 bg-black/85 text-[8px] font-bold uppercase text-white rounded font-mono">
                      og:image
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/40 text-xs text-slate-550 space-y-1 font-sans border-t border-slate-105">
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider font-mono">worldclass-travel.com</span>
                    <h4 className="font-bold text-slate-900 dark:text-white truncate text-sm">{seoMetaTitle}</h4>
                    <p className="text-[11px] text-slate-400 truncateleading-relaxed line-clamp-2">{seoMetaDesc}</p>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* TAB 7: INBOX CONTACT TRACKER            */}
        {/* ======================================= */}
        {activeAdminTab === 'inbox' && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold font-display tracking-tight">Customer Inquiry Inbox</h1>
              <p className="text-xs text-slate-450">Track catalog proposal requests, toggle reviewed indicators and view direct responder panels.</p>
            </div>

            <div className="space-y-4">
              {inquiries.length === 0 ? (
                <div className="py-20 text-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl space-y-3">
                  <Inbox className="w-10 h-10 mx-auto text-slate-350 animate-pulse" />
                  <h3 className="text-lg font-bold">Mailbox Empty</h3>
                  <p className="text-xs text-slate-450">We haven't recorded active request submissions in local memory. Go to Contact tab to generate some!</p>
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl shadow-xs space-y-4 relative"
                  >
                    {/* Status Badge floats */}
                    <div className="absolute top-6 right-6 flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full font-mono font-bold text-[9px] tracking-wide uppercase ${
                        inq.status === 'Pending' 
                          ? 'bg-rose-50 text-rose-600 border border-rose-150 animate-pulse' 
                          : 'bg-emerald-50 text-emerald-600 border border-emerald-150'
                      }`}>
                        {inq.status}
                      </span>
                      <button
                        onClick={() => handleToggleInquiryStatus(inq.id)}
                        className="p-1 px-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 border border-slate-150 rounded-md text-[10px] font-bold text-slate-450 transition-colors"
                      >
                        Mark {inq.status === 'Pending' ? 'Reviewed' : 'Pending'}
                      </button>
                    </div>

                    {/* Sender parameters info */}
                    <div className="space-y-1.5 max-w-xl">
                      <div className="flex flex-col sm:flex-row gap-1 sm:items-center text-xs text-slate-400 font-mono">
                        <span className="font-bold text-slate-900 dark:text-white text-sm">{inq.name}</span>
                        <span className="hidden sm:inline">•</span>
                        <span>{inq.email}</span>
                        <span className="hidden sm:inline">•</span>
                        <span>{inq.phone || 'No phone'}</span>
                      </div>
                      <p className="text-xs text-slate-400 font-mono">
                        Recorded: <code className="bg-slate-50 dark:bg-slate-850 px-1 py-0.5 rounded text-[11px]">{new Date(inq.date).toLocaleString()}</code>
                      </p>
                    </div>

                    {/* Selected Travel path */}
                    <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl max-w-md inline-block border border-slate-100/40 text-[11px] font-mono text-slate-500">
                      Target Destination: <strong className="text-amber-500">{inq.destination || 'Custom Travel/Specialities'}</strong>
                    </div>

                    {/* Detailed MSG copy block */}
                    <div className="space-y-1">
                      <h4 className="text-[10px] font-bold uppercase text-slate-400 font-mono">Itinerary Description msg</h4>
                      <p className="text-xs text-slate-650 dark:text-slate-300 leading-relaxed font-sans bg-slate-50/40 dark:bg-slate-850 p-4 rounded-xl border border-slate-100/30">
                        "{inq.message}"
                      </p>
                    </div>

                    {/* Client Quick Action Dispatchers buttons */}
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800/45 flex flex-wrap gap-2">
                      <a
                        href={`mailto:${inq.email}?subject=Proposed Custom Worldclass Itinerary - ${inq.destination}`}
                        className="px-3.5 py-2 bg-[#ecc94b] font-bold text-slate-900 text-[10px] uppercase shadow-xs hover:bg-amber-400 transition-colors flex items-center gap-1.5 rounded-lg"
                        style={{ backgroundColor: theme.secondaryColor, color: theme.colorMode === 'dark' ? '#000' : '#fff' }}
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Email Response Proposal
                      </a>
                    </div>

                  </div>
                ))
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
