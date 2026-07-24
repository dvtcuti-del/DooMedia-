import React from 'react';
import { ShieldCheck, Mail, Phone, MapPin, ExternalLink, Lock, FileText, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';
import dooMediaLogo from '../assets/images/doomedia_logo_1784881939131.jpg';

export const Footer: React.FC = () => {
  const { setActiveTab } = useApp();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 font-sans text-xs pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-cyan-500/30 overflow-hidden">
                <img
                  src={dooMediaLogo}
                  alt="DOO MEDIA Logo"
                  className="w-full h-full object-cover rounded-[9px]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-serif font-bold text-lg text-white tracking-tight">
                  DOO MEDIA PROTECT
                </span>
                <p className="text-[11px] text-cyan-400/90 font-mono">
                  Global IP & Brand Enforcement Network
                </p>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              An enterprise-grade intellectual property registry securing photography, digital art, executive media, and corporate brands with SHA-256 cryptographic timestamps and automated DMCA legal notice dispatches.
            </p>

            <div className="flex items-center space-x-4 pt-2">
              <div className="flex items-center space-x-1.5 text-slate-300">
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
                <span>256-Bit SSL Secured</span>
              </div>
              <div className="flex items-center space-x-1.5 text-slate-300">
                <Scale className="w-3.5 h-3.5 text-cyan-400" />
                <span>WIPO Compliant</span>
              </div>
            </div>
          </div>

          {/* Platform Navigation */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-slate-100 text-sm tracking-wide uppercase text-cyan-400">
              Platform
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => setActiveTab('gallery')} className="hover:text-cyan-400 transition-colors font-semibold text-slate-200">
                  Gallery Explorer
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-cyan-400 transition-colors">
                  Digital Asset Vault
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('verification')} className="hover:text-cyan-400 transition-colors">
                  Certificate Verification
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('watermark')} className="hover:text-cyan-400 transition-colors">
                  Watermark Studio
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('dmca')} className="hover:text-cyan-400 transition-colors">
                  DMCA Takedown Generator
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('pricing')} className="hover:text-cyan-400 transition-colors">
                  Pricing & Tiers
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-slate-100 text-sm tracking-wide uppercase text-cyan-400">
              Legal & Standards
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => setActiveTab('knowledge')} className="hover:text-cyan-400 transition-colors">
                  Knowledge Base & Laws
                </button>
              </li>
              <li>
                <span className="cursor-pointer hover:text-cyan-400 transition-colors">
                  Terms of Service
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-cyan-400 transition-colors">
                  Privacy Policy & GDPR
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-cyan-400 transition-colors">
                  Copyright Infringement Policy
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-cyan-400 transition-colors">
                  Digital Signature Validity
                </span>
              </li>
            </ul>
          </div>

          {/* Official Contacts & Registry */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-slate-100 text-sm tracking-wide uppercase text-cyan-400">
              Contact & Registry
            </h4>
            <ul className="space-y-2.5 text-slate-400">
              <li className="flex items-start space-x-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>copyright.doomedia@gmail.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Legal Brand Protect Enforcement Center, Tokyo & International Offices</span>
              </li>
              <li className="flex items-start space-x-2">
                <FileText className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Registry Code: REG-2026-LBP-INT</span>
              </li>
            </ul>
          </div>

        </div>

        {/* DMCA & Legal Protection Certification Badges Block with Official Logos */}
        <div className="my-8 pt-8 border-t border-slate-900 grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Official DMCA.com Badge */}
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl flex items-center space-x-4 shadow-lg hover:border-red-500/40 transition-all group">
            <div className="p-1.5 bg-slate-950 border border-slate-800 rounded-lg shrink-0 group-hover:border-red-500/30 transition-colors">
              <a href="https://www.dmca.com/Protection/Status.aspx" target="_blank" rel="noopener noreferrer" title="DMCA Protection Status">
                <img
                  src="https://images.dmca.com/Badges/dmca_protected_sml_120n.png"
                  alt="DMCA.com Protection Status"
                  className="h-9 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-mono font-bold text-xs text-white group-hover:text-red-400 transition-colors">DMCA.COM PROTECTED</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                17 U.S.C. § 512 Notice & Automated Global Copyright Takedowns
              </p>
            </div>
          </div>

          {/* Official WIPO (World Intellectual Property Organization) Badge */}
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl flex items-center space-x-4 shadow-lg hover:border-cyan-500/40 transition-all group">
            <div className="w-12 h-12 p-1.5 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-center shrink-0 group-hover:border-cyan-500/30 transition-colors">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/WIPO_logo.svg/512px-WIPO_logo.svg.png"
                alt="WIPO World Intellectual Property Organization"
                className="w-full h-full object-contain brightness-125 contrast-125"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-mono font-bold text-xs text-white group-hover:text-cyan-400 transition-colors">WIPO BERNE CONVENTION</span>
                <span className="text-[9px] bg-cyan-500/20 text-cyan-300 font-bold px-1.5 py-0.2 rounded">180+ STATES</span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                International Treaty Priority Proof & Digital Fingerprinting
              </p>
            </div>
          </div>

          {/* Official Copyright & Security Certification Seal */}
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl flex items-center space-x-4 shadow-lg hover:border-emerald-500/40 transition-all group">
            <div className="w-12 h-12 p-1.5 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-center shrink-0 group-hover:border-emerald-500/30 transition-colors">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Copyright.svg/240px-Copyright.svg.png"
                alt="International Copyright Protection"
                className="w-8 h-8 object-contain invert opacity-90"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-mono font-bold text-xs text-white group-hover:text-emerald-400 transition-colors">INTERNATIONAL COPYRIGHT</span>
                <span className="text-[9px] bg-emerald-500/20 text-emerald-300 font-bold px-1.5 py-0.2 rounded">VERIFIED</span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                RSA-4096 Signatures & SHA-256 Immutable Timestamping
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Rights Notice */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-between text-slate-500 text-[11px] gap-4">
          <p>© 2026 Legal Brand Protect / DOO Media Group. All Rights Reserved. Protected under International Copyright Laws.</p>
          <div className="flex items-center space-x-6 font-mono text-[10px]">
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> DMCA Verified
            </span>
            <span>•</span>
            <span className="text-cyan-400">WIPO Berne Standard</span>
            <span>•</span>
            <span className="text-slate-400">DOO Media Registry</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
