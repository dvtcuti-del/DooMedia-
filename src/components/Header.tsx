import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Globe,
  Upload,
  UserCheck,
  FileCheck2,
  AlertOctagon,
  Sparkles,
  LayoutDashboard,
  Award,
  BookOpen,
  Menu,
  X,
  Search,
  ChevronRight,
  ShieldAlert,
  Images,
} from 'lucide-react';
import { useApp, PageTab } from '../context/AppContext';
import { Language } from '../types';
import dooMediaLogo from '../assets/images/doomedia_logo_1784881939131.jpg';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    activeTab,
    setActiveTab,
    user,
    setIsAuthOpen,
    t,
    setSelectedAsset,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navItems: { id: PageTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'home', label: 'Trang Chủ', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'gallery', label: 'Thư Viện Gallery', icon: <Images className="w-4 h-4" /> },
    { id: 'dashboard', label: t('dashboard'), icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'verification', label: t('publicVerification'), icon: <FileCheck2 className="w-4 h-4" />, badge: 'WIPO' },
    { id: 'watermark', label: t('watermarkStudio'), icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'dmca', label: t('dmcaTool'), icon: <AlertOctagon className="w-4 h-4" /> },
    { id: 'pricing', label: t('pricing'), icon: <Award className="w-4 h-4" /> },
    { id: 'knowledge', label: t('knowledgeBase'), icon: <BookOpen className="w-4 h-4" /> },
  ];

  const handleNavClick = (tab: PageTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 px-2 sm:px-4 pt-2 pb-1 bg-slate-950/60 backdrop-blur-xl">
      
      {/* Top Floating Announcement Bar */}
      <div className="max-w-7xl mx-auto mb-2 rounded-xl bg-gradient-to-r from-slate-900/90 via-blue-950/80 to-slate-900/90 border border-blue-500/20 px-3 py-1 text-xs flex items-center justify-between text-slate-300 shadow-lg">
        <div className="flex items-center space-x-2 text-[11px]">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="font-mono text-cyan-400 font-bold uppercase tracking-wider text-[10px] bg-cyan-500/10 px-1.5 py-0.2 rounded border border-cyan-500/30">
            DOO MEDIA VAULT
          </span>
          <span className="hidden sm:inline text-slate-300 font-sans">
            Mạng lưới Bảo Chứng & Bảo vệ Bản quyền Số SHA-256
          </span>
        </div>

        <div className="flex items-center space-x-3 text-[10px] font-mono text-slate-400">
          <span className="hidden md:inline text-emerald-400 font-semibold flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400" /> WIPO Certified
          </span>
          <span className="hidden md:inline">•</span>
          <span>Ledger 2026-V2</span>
        </div>
      </div>

      {/* Main Glass Navigation Capsule Bar */}
      <div className="max-w-7xl mx-auto bg-slate-900/80 backdrop-blur-2xl border border-slate-800/90 rounded-2xl p-2 sm:px-4 shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between h-12 sm:h-14">

          {/* Logo Brand with Micro Glow */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 cursor-pointer group shrink-0"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-cyan-500/25 group-hover:shadow-cyan-500/50 transition-all duration-300 overflow-hidden">
              <img
                src={dooMediaLogo}
                alt="DOO MEDIA Logo"
                className="w-full h-full object-cover rounded-[9px] group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-serif font-black text-base sm:text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                  DOO MEDIA
                </span>
                <span className="text-[9px] font-mono uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-1 py-0.2 rounded font-bold tracking-wider">
                  PROTECT
                </span>
              </div>
              <p className="text-[9px] text-slate-400 font-mono tracking-tight hidden lg:block -mt-0.5">
                Digital Copyright & Protection Network
              </p>
            </div>
          </motion.div>

          {/* Center Desktop Navigation - Floating Pill Items with Sliding Glider */}
          <nav className="hidden lg:flex items-center space-x-1 bg-slate-950/70 p-1 rounded-xl border border-slate-800/80">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 z-10 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 rounded-lg shadow-md shadow-blue-500/25 -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`${isActive ? 'text-cyan-200' : 'text-slate-400'}`}>
                    {item.icon}
                  </span>
                  <span className="whitespace-nowrap">{item.label}</span>
                  {item.badge && (
                    <span className={`text-[9px] font-mono font-bold px-1 py-0.2 rounded ${
                      isActive ? 'bg-cyan-950 text-cyan-200 border border-cyan-400/30' : 'bg-slate-800 text-cyan-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Tools: Quick Search, Language, Auth, Register CTA */}
          <div className="flex items-center space-x-2 sm:space-x-2.5">

            {/* Quick Search Trigger */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setQuickSearchOpen(!quickSearchOpen)}
              className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-cyan-400 transition-colors"
              title="Tra cứu nhanh"
            >
              <Search className="w-4 h-4" />
            </motion.button>

            {/* Language Selector */}
            <div className="relative hidden sm:flex items-center bg-slate-950/80 border border-slate-800 rounded-lg px-2 py-1 text-xs">
              <Globe className="w-3.5 h-3.5 text-slate-400 mr-1 shrink-0" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer text-xs"
              >
                <option value="en" className="bg-slate-950 text-slate-100">EN</option>
                <option value="vi" className="bg-slate-950 text-slate-100">VI</option>
                <option value="zh" className="bg-slate-950 text-slate-100">ZH</option>
              </select>
            </div>

            {/* Admin Console Pill */}
            {user?.role === 'Legal Admin' && (
              <button
                onClick={() => handleNavClick('admin')}
                className={`hidden md:flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  activeTab === 'admin'
                    ? 'bg-blue-600 border-blue-500 text-white shadow-md'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
                <span>Admin</span>
              </button>
            )}

            {/* User Profile / Login */}
            <button
              onClick={() => setIsAuthOpen(true)}
              className="flex items-center space-x-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200 transition-all"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-4 h-4 rounded-full object-cover border border-cyan-400"
                />
              ) : (
                <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
              )}
              <span className="hidden sm:inline max-w-[80px] truncate">
                {user ? user.name : t('login')}
              </span>
            </button>

            {/* Main Register Work CTA Button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center space-x-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-3.5 py-1.5 rounded-xl text-xs shadow-lg shadow-blue-600/30 transition-all duration-200"
            >
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t('registerWorkBtn')}</span>
              <span className="sm:hidden text-[11px]">Đăng Tác Phẩm</span>
            </motion.button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>
      </div>

      {/* Quick Search Overlay Drawer / Search Bar */}
      <AnimatePresence>
        {quickSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="max-w-7xl mx-auto mt-2 bg-slate-900 border border-cyan-500/30 rounded-xl p-3 shadow-2xl flex items-center space-x-2"
          >
            <Search className="w-4 h-4 text-cyan-400 shrink-0 ml-1" />
            <input
              type="text"
              placeholder="Nhập tên tác phẩm hoặc mã băm SHA-256 để tra cứu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              autoFocus
            />
            <button
              onClick={() => {
                setActiveTab('verification');
                setQuickSearchOpen(false);
              }}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition-colors"
            >
              Tra Cứu Ngay
            </button>
            <button
              onClick={() => setQuickSearchOpen(false)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Menu with Animated Spring Slide */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden max-w-7xl mx-auto mt-2 bg-slate-900/95 backdrop-blur-2xl border border-slate-800 rounded-2xl p-4 shadow-2xl overflow-hidden"
          >
            <div className="grid grid-cols-1 gap-1.5">
              {navItems.map((item, idx) => {
                const isActive = activeTab === item.id;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between p-2.5 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-md'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <span className={isActive ? 'text-cyan-200' : 'text-slate-400'}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </div>

                    <div className="flex items-center space-x-1">
                      {item.badge && (
                        <span className="text-[9px] font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/30 px-1.5 py-0.5 rounded">
                          {item.badge}
                        </span>
                      )}
                      <ChevronRight className="w-3.5 h-3.5 opacity-50" />
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile Footer Language Selector & Extra Tools */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <div className="flex items-center space-x-2">
                <Globe className="w-3.5 h-3.5 text-slate-400" />
                <span>Ngôn ngữ:</span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-slate-950 text-cyan-400 font-bold border border-slate-800 rounded px-2 py-1 focus:outline-none"
                >
                  <option value="en">English (EN)</option>
                  <option value="vi">Tiếng Việt (VI)</option>
                  <option value="zh">中文 (ZH)</option>
                </select>
              </div>

              <span className="text-[10px] text-cyan-400 font-bold">
                DOO MEDIA Vault v2.4
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};
