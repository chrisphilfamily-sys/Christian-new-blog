import React, { useState } from 'react';
import { UserRole } from '../types';
import { BookOpen, PenTool, ShieldCheck, Search, Cross, Menu, X, Sparkles, Feather } from 'lucide-react';

interface HeaderProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onOpenSearch: () => void;
  onNavigateHome: () => void;
  onNavigateCategory: (category: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  onRoleChange,
  onOpenSearch,
  onNavigateHome,
  onNavigateCategory,
  activeTab,
  setActiveTab,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header id="main-header" className="bg-stone-50/90 backdrop-blur-md border-b border-stone-200/80 sticky top-[37px] z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={onNavigateHome}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-700 to-stone-900 text-amber-100 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Cross className="w-5 h-5 text-amber-300 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-2xl font-bold tracking-tight text-stone-900">
                  Grace <span className="text-amber-700 italic font-normal">&amp;</span> Truth
                </span>
              </div>
              <p className="text-[11px] uppercase tracking-widest text-stone-500 font-medium -mt-1">
                Christian Journal &amp; Press
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
            <button
              id="nav-home-btn"
              onClick={() => {
                setActiveTab('home');
                onNavigateHome();
              }}
              className={`hover:text-amber-800 transition-colors ${
                activeTab === 'home' ? 'text-amber-800 font-semibold border-b-2 border-amber-700 pb-1' : ''
              }`}
            >
              Home
            </button>
            <button
              id="nav-browse-btn"
              onClick={() => {
                setActiveTab('browse');
                onNavigateHome();
              }}
              className={`hover:text-amber-800 transition-colors ${
                activeTab === 'browse' ? 'text-amber-800 font-semibold border-b-2 border-amber-700 pb-1' : ''
              }`}
            >
              Browse Articles
            </button>
            <button
              id="nav-devotionals-btn"
              onClick={() => {
                setActiveTab('devotionals');
                onNavigateCategory('Devotionals');
              }}
              className={`hover:text-amber-800 transition-colors ${
                activeTab === 'devotionals' ? 'text-amber-800 font-semibold border-b-2 border-amber-700 pb-1' : ''
              }`}
            >
              Devotionals
            </button>
            <button
              id="nav-theology-btn"
              onClick={() => {
                setActiveTab('theology');
                onNavigateCategory('Theology');
              }}
              className={`hover:text-amber-800 transition-colors ${
                activeTab === 'theology' ? 'text-amber-800 font-semibold border-b-2 border-amber-700 pb-1' : ''
              }`}
            >
              Theology
            </button>
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Search Trigger Button */}
            <button
              id="header-search-btn"
              onClick={onOpenSearch}
              className="p-2.5 rounded-full text-stone-500 hover:text-stone-900 hover:bg-stone-200/60 transition-colors"
              title="Search articles or scripture"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Writer Submission Portal CTA */}
            <button
              id="header-write-article-btn"
              onClick={() => onRoleChange('GUEST_WRITER')}
              className="flex items-center gap-2 bg-stone-900 text-amber-50 hover:bg-stone-800 px-4 py-2 rounded-full text-xs font-semibold tracking-wide shadow-sm hover:shadow transition-all border border-stone-700"
            >
              <Feather className="w-3.5 h-3.5 text-amber-400" />
              <span>Submit Article</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-lg text-stone-600 hover:bg-stone-200/50"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-700 hover:bg-stone-200/50"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-stone-100 border-b border-stone-200 px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col gap-2 font-medium text-stone-700">
            <button
              onClick={() => {
                setActiveTab('home');
                onNavigateHome();
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-md hover:bg-stone-200/70"
            >
              Home
            </button>
            <button
              onClick={() => {
                setActiveTab('browse');
                onNavigateHome();
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-md hover:bg-stone-200/70"
            >
              Browse Articles
            </button>
            <button
              onClick={() => {
                setActiveTab('devotionals');
                onNavigateCategory('Devotionals');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-md hover:bg-stone-200/70"
            >
              Devotionals
            </button>
            <button
              onClick={() => {
                setActiveTab('theology');
                onNavigateCategory('Theology');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 rounded-md hover:bg-stone-200/70"
            >
              Theology &amp; Doctrine
            </button>
          </div>

          <div className="pt-2 border-t border-stone-200 flex flex-col gap-2">
            <button
              onClick={() => {
                onRoleChange('GUEST_WRITER');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-stone-900 text-amber-100 px-4 py-2.5 rounded-lg text-sm font-semibold"
            >
              <PenTool className="w-4 h-4 text-amber-400" />
              <span>Guest Writer Submission</span>
            </button>
            <button
              onClick={() => {
                onRoleChange('ADMINISTRATOR');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-amber-800 text-amber-50 px-4 py-2.5 rounded-lg text-sm font-semibold"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Editorial Admin Console</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
