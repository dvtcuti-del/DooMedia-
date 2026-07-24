import React, { useState } from 'react';
import {
  ShieldCheck,
  Upload,
  FileCheck2,
  Lock,
  ArrowRight,
  Sparkles,
  Search,
  CheckCircle,
  Eye,
  Download,
  AlertTriangle,
  Scale,
  Award,
  Globe,
  Layers,
  Zap,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CopyrightAsset } from '../types';

import { ArtworkGalleryDetailModal } from './ArtworkGalleryDetailModal';
import dooMediaLogo from '../assets/images/doomedia_logo_1784881939131.jpg';

export const Hero: React.FC = () => {
  const { setActiveTab, setSelectedAsset, setSelectedCert, verifyByHashOrId, assets, certificates, showToast, t } = useApp();
  const [quickQuery, setQuickQuery] = useState('');
  const [selectedGalleryAsset, setSelectedGalleryAsset] = useState<CopyrightAsset | null>(null);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickQuery.trim()) return;
    const res = verifyByHashOrId(quickQuery);
    if (res?.asset) {
      setSelectedAsset(res.asset);
      if (res.certificate) setSelectedCert(res.certificate);
      setActiveTab('verification');
    } else {
      showToast('No registered asset or hash found matching: ' + quickQuery);
    }
  };

  return (
    <div className="space-y-20 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-b border-blue-500/10">
        
        {/* Background glow effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Text & Actions */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-cyan-300 text-xs font-semibold backdrop-blur-md">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Tokyo & Global WIPO Compliant Copyright Registry</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
                Secure, Register & <br />
                <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
                  Protect Your Brand Worldwide
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed mx-auto lg:mx-0">
                DOO MEDIA Legal Brand Protect provides creative directors, photographers, journalists, and corporate brands with cryptographic SHA-256 timestamps, automated legal certificates, and 1-click DMCA cease and desist notices.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-bold text-sm shadow-xl shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-2"
                >
                  <Eye className="w-5 h-5" />
                  <span>Khám phá Kho Tác phẩm</span>
                </button>

                <button
                  onClick={() => setActiveTab('verification')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-200 font-semibold text-sm transition-all flex items-center justify-center space-x-2"
                >
                  <FileCheck2 className="w-5 h-5 text-cyan-400" />
                  <span>Public Certificate Search</span>
                </button>
              </div>

              {/* Quick Search Verification Bar */}
              <div className="pt-4 max-w-xl mx-auto lg:mx-0">
                <form onSubmit={handleQuickSearch} className="relative flex items-center">
                  <Search className="w-4 h-4 text-slate-400 absolute left-4" />
                  <input
                    type="text"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder="Search by Registration ID or SHA-256 Hash..."
                    className="w-full bg-slate-900/90 border border-slate-700 rounded-xl pl-11 pr-28 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono shadow-inner"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors"
                  >
                    Verify
                  </button>
                </form>
                <p className="text-[11px] text-slate-500 mt-1.5 text-left">
                  Try default registration ID: <button onClick={() => setQuickQuery('REG-2026-98241-IP')} className="text-cyan-400 hover:underline font-mono">REG-2026-98241-IP</button>
                </p>
              </div>

            </div>

            {/* Right Column Brand & Intellectual Property Terminal (Legal Brand Protect Style) */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900/90 border border-blue-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-6 relative">
                
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-cyan-500/30 overflow-hidden shrink-0">
                      <img
                        src={dooMediaLogo}
                        alt="DOO MEDIA Logo"
                        className="w-full h-full object-cover rounded-[9px]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-slate-100 text-sm">DOO MEDIA Protection System</h3>
                      <p className="text-xs text-slate-400 font-mono">24/7 Global Brand Monitoring & Takedowns</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded text-[10px] font-mono font-bold flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>SHIELD ACTIVE</span>
                  </span>
                </div>

                {/* Brand Protection Live Radar Widget */}
                <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">Global Protection Matrix</span>
                    <span className="text-[10px] text-cyan-400 font-mono bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">ISO 27001</span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="text-slate-200 font-medium">Continuous Brand Monitoring</span>
                      </div>
                      <span className="text-[11px] font-mono text-emerald-400 font-bold">180+ Countries</span>
                    </div>

                    <div className="flex justify-between items-center bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs">
                      <div className="flex items-center space-x-2">
                        <Zap className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span className="text-slate-200 font-medium">Automated DMCA Enforcement</span>
                      </div>
                      <span className="text-[11px] font-mono text-cyan-300 font-bold">1-Click Dispatch</span>
                    </div>

                    <div className="flex justify-between items-center bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs">
                      <div className="flex items-center space-x-2">
                        <Lock className="w-4 h-4 text-blue-400 shrink-0" />
                        <span className="text-slate-200 font-medium">SHA-256 Cryptographic Vault</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-300">Immutable Ledger</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('dmca')}
                    className="w-full mt-1 py-3 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white font-bold text-xs shadow-md shadow-blue-600/20 hover:shadow-blue-600/30 transition-all flex items-center justify-center space-x-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Yêu cầu Takedown / Báo cáo Vi phạm</span>
                  </button>
                </div>

                {/* Live Vault Stat Mini Grid */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <p className="text-[10px] text-slate-400 uppercase font-mono">Protected Works</p>
                    <p className="font-serif font-bold text-lg text-cyan-400 mt-0.5">14,892 Assets</p>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <p className="text-[10px] text-slate-400 uppercase font-mono">Takedown Success</p>
                    <p className="font-serif font-bold text-lg text-emerald-400 mt-0.5">99.4% Enforcement</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl text-center space-y-2 hover:border-blue-500/40 transition-colors">
            <ShieldCheck className="w-8 h-8 text-cyan-400 mx-auto" />
            <p className="font-serif text-2xl sm:text-3xl font-extrabold text-white">14,890+</p>
            <p className="text-xs text-slate-400 font-medium">Digital Works Protected</p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl text-center space-y-2 hover:border-blue-500/40 transition-colors">
            <Scale className="w-8 h-8 text-cyan-400 mx-auto" />
            <p className="font-serif text-2xl sm:text-3xl font-extrabold text-white">$45M+</p>
            <p className="text-xs text-slate-400 font-medium">IP Asset Value Secured</p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl text-center space-y-2 hover:border-blue-500/40 transition-colors">
            <Award className="w-8 h-8 text-cyan-400 mx-auto" />
            <p className="font-serif text-2xl sm:text-3xl font-extrabold text-white">100%</p>
            <p className="text-xs text-slate-400 font-medium">Legal Certificate Accuracy</p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl text-center space-y-2 hover:border-blue-500/40 transition-colors">
            <Zap className="w-8 h-8 text-cyan-400 mx-auto" />
            <p className="font-serif text-2xl sm:text-3xl font-extrabold text-white">99.4%</p>
            <p className="text-xs text-slate-400 font-medium">DMCA Takedown Success Rate</p>
          </div>

        </div>
      </section>

      {/* Copyright Protection Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
            How Copyright Registration Works
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Four streamlined steps to establish legally binding digital proof of creation and enforce rights globally.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl space-y-4 relative">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-cyan-400 font-bold font-mono text-sm flex items-center justify-center border border-blue-500/30">
              01
            </div>
            <h3 className="font-serif font-bold text-white text-base">Upload Digital Asset</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Upload raw photography, editorial videos, documents or audio files to our secure encrypted cloud vault.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl space-y-4 relative">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-cyan-400 font-bold font-mono text-sm flex items-center justify-center border border-blue-500/30">
              02
            </div>
            <h3 className="font-serif font-bold text-white text-base">SHA-256 Fingerprinting</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Our system generates an immutable SHA-256 cryptographic hash seal and records the exact UTC timestamp.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl space-y-4 relative">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-cyan-400 font-bold font-mono text-sm flex items-center justify-center border border-blue-500/30">
              03
            </div>
            <h3 className="font-serif font-bold text-white text-base">Issue Official Certificate</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Receive a verifiable PDF certificate with QR code validation, digital signature, and WIPO compliance stamps.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl space-y-4 relative">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-cyan-400 font-bold font-mono text-sm flex items-center justify-center border border-blue-500/30">
              04
            </div>
            <h3 className="font-serif font-bold text-white text-base">Automated DMCA Legal Notice</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              If infringement is detected, generate statutory Cease and Desist notices for immediate content takedown.
            </p>
          </div>

        </div>
      </section>

      {/* Featured Registered Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Featured Registered Works & Legal Exhibits
            </h2>
            <p className="text-slate-400 text-xs mt-1">
              Protected media exhibits registered under DOO Media International IP Vault.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('gallery')}
            className="text-xs font-semibold text-cyan-400 hover:underline flex items-center space-x-1"
          >
            <span>Khám Phá Toàn Bộ Thư Viện Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {assets.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all group flex flex-col justify-between"
            >
              <div
                onClick={() => setSelectedGalleryAsset(item)}
                className="relative aspect-video bg-slate-950 overflow-hidden cursor-pointer"
              >
                <img
                  src={item.fileUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay Watermark Simulation */}
                {item.watermarkEnabled && (
                  <div className="absolute inset-0 flex items-end justify-end p-3 pointer-events-none bg-gradient-to-t from-slate-950/80 via-transparent to-transparent">
                    <span className="text-[10px] font-mono font-bold text-white/70 bg-slate-950/60 px-2 py-1 rounded backdrop-blur">
                      {item.watermarkText || '© DOO Media'}
                    </span>
                  </div>
                )}

                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur px-2.5 py-1 rounded-md text-[10px] font-mono text-cyan-400 border border-blue-500/30 flex items-center space-x-1 font-bold">
                  <ShieldCheck className="w-3 h-3 text-cyan-400" />
                  <span>VERIFIED</span>
                </div>

                {item.imageUrls && item.imageUrls.length > 1 && (
                  <div className="absolute top-3 right-3 bg-slate-950/90 backdrop-blur px-2 py-1 rounded-md text-[10px] font-mono text-amber-300 border border-amber-500/30 font-bold flex items-center space-x-1">
                    <Layers className="w-3 h-3 text-amber-400" />
                    <span>{item.imageUrls.length} Ảnh</span>
                  </div>
                )}
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                {/* Author Info Banner Outside Image */}
                <div className="bg-slate-950/80 border border-slate-800 p-2.5 rounded-xl flex items-center space-x-2.5">
                  <div className="w-7 h-7 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 font-bold text-xs">
                    <User className="w-3.5 h-3.5 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider block -mb-0.5">
                      TÁC GIẢ / AUTHOR
                    </span>
                    <span className="text-xs font-bold text-cyan-300 font-sans">
                      {item.ownerName}
                    </span>
                  </div>
                </div>

                <div
                  onClick={() => setSelectedGalleryAsset(item)}
                  className="cursor-pointer group space-y-1"
                >
                  <h3 className="font-serif font-bold text-sm text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-800 text-[11px]">
                  <div className="flex justify-between text-slate-400 font-mono text-[10px]">
                    <span>SHA-256 Hash:</span>
                    <span className="text-slate-300 font-bold truncate max-w-[130px]">{item.sha256Hash}</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedGalleryAsset(item)}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center space-x-1.5"
                >
                  <Eye className="w-3.5 h-3.5 text-cyan-200" />
                  <span>Xem Chi Tiết Tác Phẩm Gallery</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ArtworkGalleryDetailModal
        asset={selectedGalleryAsset}
        onClose={() => setSelectedGalleryAsset(null)}
      />

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Trusted by Intellectual Property Professionals
          </h2>
          <p className="text-slate-400 text-xs">
            Hear from attorneys, creators, and publishing houses protecting their digital assets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4">
            <p className="text-xs text-slate-300 leading-relaxed italic">
              "When an unauthorized publication attempted to monetise our executive media assets, DOO Media Vault's SHA-256 certificate and automated DMCA notice shut down the infringement in under 4 hours."
            </p>
            <div className="pt-3 border-t border-slate-800 flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center">
                JL
              </div>
              <div>
                <p className="text-xs font-bold text-white">Johnathan Lee, Esq.</p>
                <p className="text-[10px] text-slate-400">Senior IP Counsel, Asia-Pacific Media</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4">
            <p className="text-xs text-slate-300 leading-relaxed italic">
              "The ability to drag & drop photos, embed customizable watermarks, and generate instant printable certificates makes DOO Vault an indispensable part of our creative workflow."
            </p>
            <div className="pt-3 border-t border-slate-800 flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center">
                NK
              </div>
              <div>
                <p className="text-xs font-bold text-white">CEO Nankzjcx</p>
                <p className="text-[10px] text-slate-400">Founder & Chief Editor, DOO Media</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4">
            <p className="text-xs text-slate-300 leading-relaxed italic">"Having a public verification portal where buyers can scan a QR code and confirm our copyright registration has greatly increased our digital licensing sales."</p>
            <div className="pt-3 border-t border-slate-800 flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center">
                SM
              </div>
              <div>
                <p className="text-xs font-bold text-white">Sophia Martinez</p>
                <p className="text-[10px] text-slate-400">Commercial Photographer</p>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
