/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Calendar, User, Clock, ArrowLeft, ArrowRight, Share2, Facebook, Twitter, Linkedin, Sparkles, AlertTriangle } from 'lucide-react';
import { WebsiteData, BlogPost } from '../types';

interface BlogProps {
  data: WebsiteData;
}

export default function Blog({ data }: BlogProps) {
  const { theme, blogPosts } = data;

  // Active reading article post (null = showing list grid)
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  // Listing page criteria
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const POSTS_PER_PAGE = 4;

  const [shareSuccess, setShareSuccess] = useState(false);

  // Available unique categories in published files
  const publishedPosts = blogPosts.filter((post) => post.status === 'Published');
  const categories = ['All', ...Array.from(new Set(publishedPosts.map((p) => p.category)))];

  // Filters logic
  const filteredPosts = publishedPosts.filter((post) => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Pagination bounds
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  // Handle shares and copylinks
  const handleShareClick = (platform: string) => {
    setShareSuccess(true);
    setTimeout(() => {
      setShareSuccess(false);
    }, 4000);
  };

  const getRelatedPosts = (current: BlogPost) => {
    return publishedPosts
      .filter((p) => p.id !== current.id && (p.category === current.category || p.tags.some((tag) => current.tags.includes(tag))))
      .slice(0, 3);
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

  // Rendering 1: Full Immersive Article Reader Mode
  if (activePost) {
    const related = getRelatedPosts(activePost);

    return (
      <div className={`w-full py-12 ${theme.colorMode === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          {/* Back button */}
          <button
            onClick={() => {
              setActivePost(null);
              window.scrollTo({ top: 0 });
            }}
            className="group flex items-center gap-2 text-sm font-semibold mb-8 text-slate-500 hover:text-amber-500 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Travel Journal
          </button>

          {/* Article Header block */}
          <article className="space-y-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 sm:p-10 rounded-3xl shadow-xs">
            <div className="space-y-4">
              <span className="p-1.5 px-3.5 bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 font-bold text-xs rounded-md uppercase tracking-wider">
                {activePost.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight text-slate-950 dark:text-white mt-1">
                {activePost.title}
              </h1>

              {/* Author & date metadata info */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono pt-2">
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4 text-slate-300" /> By {activePost.author}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-slate-300" /> {activePost.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-slate-300" /> {activePost.readTime || '5 min read'}
                </span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="aspect-[2/1] rounded-2xl overflow-hidden shadow-sm">
              <img
                src={activePost.coverImage}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Rich Editor Preview Body */}
            <div className="text-slate-750 dark:text-slate-300 leading-relaxed font-sans text-sm sm:text-base space-y-6 markdown-body border-t border-slate-50 dark:border-slate-800/60 pt-6">
              {activePost.content.split('\n\n').map((paragraph, key) => {
                // Render headers or standard markdown blocks simply
                if (paragraph.startsWith('## ')) {
                  return <h2 key={key} className="text-2xl font-bold font-display pt-4 pb-1 text-slate-950 dark:text-white">{paragraph.replace('## ', '')}</h2>;
                }
                if (paragraph.startsWith('### ')) {
                  return <h3 key={key} className="text-xl font-bold font-display pt-2 pb-1 text-slate-900 dark:text-white">{paragraph.replace('### ', '')}</h3>;
                }
                if (paragraph.startsWith('- ') || paragraph.startsWith('* ')) {
                  const points = paragraph.split('\n');
                  return (
                    <ul key={key} className="list-disc pl-6 space-y-1.5 my-3">
                      {points.map((p, pIdx) => (
                        <li key={pIdx}>{p.replace(/^[-*]\s+/, '')}</li>
                      ))}
                    </ul>
                  );
                }
                if (paragraph.startsWith('1. ') || paragraph.startsWith('2. ')) {
                  const points = paragraph.split('\n');
                  return (
                    <ol key={key} className="list-decimal pl-6 space-y-1.5 my-3">
                      {points.map((p, pIdx) => (
                        <li key={pIdx}>{p.replace(/^\d+\.\s+/, '')}</li>
                      ))}
                    </ol>
                  );
                }
                return <p key={key} className="my-2">{paragraph}</p>;
              })}
            </div>

            {/* Share action panels */}
            <div className="border-t border-slate-100 dark:border-slate-800/60 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex gap-2">
                {activePost.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-slate-50 dark:bg-slate-850 text-slate-450 dark:text-slate-400 px-2.5 py-1 rounded-md font-mono">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Action widgets */}
              <div className="flex gap-3 items-center relative">
                <span className="text-xs font-mono text-slate-450 uppercase flex items-center gap-1">
                  <Share2 className="w-3.5 h-3.5" /> Share Article:
                </span>
                <button
                  onClick={() => handleShareClick('fb')}
                  className="p-1.5 hover:text-indigo-505 transition-colors bg-slate-50 dark:bg-slate-800 rounded-md cursor-pointer"
                  title="Share on Facebook"
                >
                  <Facebook className="w-4 h-4 text-slate-450" />
                </button>
                <button
                  onClick={() => handleShareClick('tw')}
                  className="p-1.5 hover:text-[#1da1f2] transition-colors bg-slate-50 dark:bg-slate-800 rounded-md cursor-pointer"
                  title="Share on X (Twitter)"
                >
                  <Twitter className="w-4 h-4 text-slate-450" />
                </button>
                <button
                  onClick={() => handleShareClick('li')}
                  className="p-1.5 hover:text-[#0a66c2] transition-colors bg-slate-50 dark:bg-slate-800 rounded-md cursor-pointer"
                  title="Share on LinkedIn"
                >
                  <Linkedin className="w-4 h-4 text-slate-450" />
                </button>
                {shareSuccess && (
                  <span className="absolute -top-8 right-0 text-[10px] text-emerald-500 font-bold bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-md shadow-md animate-bounce border border-emerald-100/20">
                    Copied sharing link to clipboard!
                  </span>
                )}
              </div>
            </div>
          </article>

          {/* Related Articles Box */}
          {related.length > 0 && (
            <div className="mt-16 space-y-6">
              <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" /> Inspired Reading Guides
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {related.map((post) => (
                  <div
                    key={post.id}
                    onClick={() => {
                      setActivePost(post);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl cursor-pointer hover:shadow-md transition-all group"
                  >
                    <div className="aspect-video rounded-xl overflow-hidden mb-3">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <h4 className="text-xs font-bold text-amber-500 font-mono tracking-wider uppercase mb-1">
                      {post.category}
                    </h4>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white leading-tight line-clamp-2">
                      {post.title}
                    </h5>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    );
  }

  // Rendering 2: Standard Listing Article Grid with Filters, Search and Pagination
  return (
    <div className={`w-full py-12 ${theme.colorMode === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headline */}
        <div className="text-center mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d8b4fe] block font-mono pl-1">
            Global Stories & Insights
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-950 dark:text-white">
            The Worldclass Travel Journal
          </h1>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            Review secret guides, flight upgrade schedules, budget packing tips, and luxury honeymoon coordinates edited by our specialists.
          </p>
        </div>

        {/* Filters and Searching control strip */}
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-center bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-850 mb-10 w-full shadow-xs">
          {/* Left selectors */}
          <div className="flex flex-wrap gap-2 w-full lg:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'text-white'
                    : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-350'
                }`}
                style={selectedCategory === cat ? { backgroundColor: theme.primaryColor } : {}}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Right Search input */}
          <div className="relative w-full lg:w-80">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search articles & tips..."
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-lg text-xs focus:outline-hidden"
            />
          </div>
        </div>

        {/* Blog Posts Grids */}
        {paginatedPosts.length === 0 ? (
          <div className="py-20 text-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl space-y-3">
            <AlertTriangle className="w-10 h-10 mx-auto text-amber-500 animate-pulse" />
            <h3 className="text-lg font-bold">No Travel Articles Located</h3>
            <p className="text-xs text-slate-450 max-w-sm mx-auto">
              We couldn't locate any journal entries matching those keywords. Feel free to search different topics.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {paginatedPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => {
                  setActivePost(post);
                  window.scrollTo({ top: 0 });
                }}
                className="flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-850 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-255 group cursor-pointer"
              >
                {/* Visual Image cover and category tag */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-slate-900/85 backdrop-blur-xs text-[10px] uppercase font-bold tracking-wider text-white rounded-md">
                    {post.category}
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4 text-slate-800 dark:text-slate-100">
                  <div className="space-y-2">
                    {/* Timestamp metadata */}
                    <div className="flex items-center gap-3 text-[10px] font-mono text-slate-400">
                      <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                    </div>

                    <h2 className="text-xl font-bold font-display tracking-tight text-slate-950 dark:text-white group-hover:text-amber-500 transition-colors leading-tight line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 font-sans">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="border-t border-slate-50 dark:border-slate-800/45 pt-4 flex items-center justify-between text-xs">
                    <span className="text-[10px] font-mono text-slate-400">{post.readTime || '5 min read'}</span>
                    <span className="font-bold flex items-center gap-1 text-slate-900 dark:text-white group-hover:text-amber-500 transition-all font-display group-hover:translate-x-0.5">
                      Read Blueprint <ArrowRight className="w-4 h-4 text-amber-500" />
                    </span>
                  </div>
                </div>

              </article>
            ))}
          </div>
        )}

        {/* Pagination Navigation strip controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 border-t border-slate-100 dark:border-slate-800/40 pt-8 mt-4">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 border border-slate-250 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-400 rounded-lg hover:text-slate-800 dark:hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-slate-400">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border border-slate-250 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-400 rounded-lg hover:text-slate-800 dark:hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
