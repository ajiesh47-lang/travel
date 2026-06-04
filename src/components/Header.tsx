/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, ShieldAlert, KeyRound, LogOut, Check, Sparkles } from 'lucide-react';
import { ThemeConfig } from '../types';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  theme: ThemeConfig;
  userRole: 'public' | 'admin' | 'superadmin';
  setUserRole: (role: 'public' | 'admin' | 'superadmin') => void;
}

export default function Header({
  currentTab,
  setCurrentTab,
  theme,
  userRole,
  setUserRole
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [accessCode, setAccessCode] = useState('');
  const [selectedRoleOption, setSelectedRoleOption] = useState<'admin' | 'superadmin'>('admin');
  const [authError, setAuthError] = useState('');

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'destinations', label: 'Destinations' },
    { id: 'services', label: 'Services' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple authenticating keys
    if (selectedRoleOption === 'admin' && accessCode === 'admin123') {
      setUserRole('admin');
      setAuthError('');
      setAccessCode('');
      setShowAuthModal(false);
      setCurrentTab('admin-dashboard');
    } else if (selectedRoleOption === 'superadmin' && accessCode === 'super123') {
      setUserRole('superadmin');
      setAuthError('');
      setAccessCode('');
      setShowAuthModal(false);
      setCurrentTab('admin-dashboard');
    } else {
      setAuthError('Invalid credentials. Hint: use "admin123" for Admin, "super123" for Super Admin');
    }
  };

  const handleLogout = () => {
    setUserRole('public');
    setCurrentTab('home');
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
    <>
      <header className={`sticky top-0 z-40 w-full transition-all duration-200 border-b ${
        theme.colorMode === 'dark' 
          ? 'bg-slate-950/50 border-white/10 text-slate-100 shadow-lg' 
          : 'bg-white/95 border-slate-100 text-slate-800 shadow-xs'
      } backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo area */}
            <div 
              className="flex items-center gap-3 cursor-pointer group select-none"
              onClick={() => setCurrentTab('home')}
            >
              <div 
                className="w-9 h-9 flex items-center justify-center font-extrabold text-slate-950 transition-transform group-hover:rotate-12 text-xl italic font-display shadow-md shadow-amber-500/10"
                style={{ backgroundColor: theme.secondaryColor, borderRadius: '4px' }}
              >
                W
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black tracking-tight font-display uppercase block leading-none">
                  <span className="text-slate-100 dark:text-white">WORLD</span>
                  <span style={{ color: theme.secondaryColor }}>CLASS</span>
                </span>
                <span className="hidden sm:inline-block text-[9px] uppercase tracking-[0.25em] text-slate-400 block font-mono font-bold">
                  Bespoke Journeys
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1 lg:space-x-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`px-4 py-2 text-sm font-medium transition-colors relative font-sans ${
                    currentTab === item.id
                      ? 'text-primary font-semibold'
                      : 'hover:text-amber-500 text-slate-500 dark:text-slate-300'
                  }`}
                >
                  {item.label}
                  {currentTab === item.id && (
                    <span 
                      className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full"
                      style={{ backgroundColor: theme.secondaryColor }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* Desktop Right Side Control Actions */}
            <div className="hidden md:flex items-center gap-3">
              {userRole !== 'public' ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentTab('admin-dashboard')}
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 ${
                      currentTab === 'admin-dashboard' 
                        ? 'text-white' 
                        : 'text-amber-500 bg-amber-50 dark:bg-amber-950/30'
                    } ${currentButtonStyle}`}
                    style={currentTab === 'admin-dashboard' ? { backgroundColor: theme.primaryColor } : {}}
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    {userRole === 'superadmin' ? 'Super Admin' : 'Admin Console'}
                  </button>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    title="Logout"
                    id="btn-logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setAuthError('');
                    setShowAuthModal(true);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 ${currentButtonStyle}`}
                  id="btn-admin-entrance"
                >
                  <KeyRound className="w-4 h-4 text-amber-500" />
                  Admin Login
                </button>
              )}

              {/* Dynamic Action Button */}
              <button
                onClick={() => setCurrentTab('contact')}
                className={`px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:scale-[1.02] shadow-xs cursor-pointer ${currentButtonStyle}`}
                style={{ backgroundColor: theme.secondaryColor }}
                id="btn-consultation"
              >
                Expert Advice
              </button>
            </div>

            {/* Mobile Hamburger menu */}
            <div className="flex md:hidden items-center gap-2">
              {userRole !== 'public' && (
                <button
                  onClick={() => setCurrentTab('admin-dashboard')}
                  className="p-2 text-amber-500 bg-amber-50 dark:bg-amber-950/20 rounded-full"
                  title="Admin Dashboard"
                >
                  <ShieldAlert className="w-5 h-5" />
                </button>
              )}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle menu"
                id="btn-mobile-menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu overlay */}
        {isOpen && (
          <div className="md:hidden border-t border-slate-100 dark:border-slate-800 px-4 py-4 space-y-2 bg-white dark:bg-slate-900">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base font-semibold ${
                  currentTab === item.id
                    ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/30'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
              {userRole !== 'public' ? (
                <>
                  <button
                    onClick={() => {
                      setCurrentTab('admin-dashboard');
                      setIsOpen(false);
                    }}
                    className="flex items-center gap-2 w-full text-left px-4 py-3 rounded-lg text-base font-semibold text-amber-600 bg-amber-50 dark:bg-amber-950/20"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    Admin Settings ({userRole === 'superadmin' ? 'Super' : 'Standard'})
                  </button>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="flex items-center gap-2 w-full text-left px-4 py-3 rounded-lg text-base font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/10"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setAuthError('');
                    setShowAuthModal(true);
                  }}
                  className="flex items-center gap-2 w-full text-left px-4 py-3 rounded-lg text-base font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <KeyRound className="w-4 h-4 text-amber-500" />
                  Admin Login
                </button>
              )}

              <button
                onClick={() => {
                  setCurrentTab('contact');
                  setIsOpen(false);
                }}
                className="block w-full text-center py-3 text-white font-semibold shadow-xs"
                style={{ backgroundColor: theme.secondaryColor, borderRadius: theme.buttonStyle === 'rounded-full' ? '9999px' : '8px' }}
              >
                Talk to an Expert
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Role-Based Admin Login Authentication Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden text-slate-800 dark:text-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              id="btn-close-auth"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-amber-50 dark:bg-amber-950/30 rounded-xl">
                  <ShieldAlert className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display">Console Authentication</h3>
                  <p className="text-xs text-slate-400">Sign in to change copy, layout and designs</p>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                {/* Role selection tab */}
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setSelectedRoleOption('admin')}
                    className={`py-2 text-xs font-semibold rounded-md transition-all ${
                      selectedRoleOption === 'admin'
                        ? 'bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 shadow-xs'
                        : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                    }`}
                  >
                    Standard Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRoleOption('superadmin')}
                    className={`py-2 text-xs font-semibold rounded-md transition-all ${
                      selectedRoleOption === 'superadmin'
                        ? 'bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 shadow-xs'
                        : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                    }`}
                  >
                    Super Admin
                  </button>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Console Access Code
                  </label>
                  <input
                    type="password"
                    required
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 text-base bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500 font-mono"
                    autoFocus
                  />
                </div>

                {authError && (
                  <p className="text-xs text-red-500 bg-red-50 dark:bg-red-950/20 p-2.5 rounded-lg border border-red-100 dark:border-red-900/30">
                    {authError}
                  </p>
                )}

                <div className="border-t border-slate-100 dark:border-slate-800/60 pt-4 text-[11px] text-slate-400 space-y-1">
                  <p className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full inline-block"></span>
                    Standard Admin key: <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded text-amber-500 font-bold font-mono">admin123</code> (Edits all content/menus)
                  </p>
                  <p className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full inline-block"></span>
                    Super Admin key: <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded text-indigo-500 font-bold font-mono">super123</code> (+Theme colors & layouts)
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 font-bold text-white transition-opacity hover:opacity-90 shadow-md cursor-pointer flex items-center justify-center gap-2 rounded-xl"
                  style={{ backgroundColor: theme.primaryColor }}
                >
                  <Sparkles className="w-4 h-4" />
                  Authenticate Action
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
