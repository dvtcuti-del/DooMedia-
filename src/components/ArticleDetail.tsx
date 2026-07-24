import React, { useState } from 'react';
import { Article } from '../types';
import {
  ArrowLeft,
  Calendar,
  User,
  Shield,
  Copy,
  Share2,
  Printer,
  Check,
  Mail,
  MapPin,
  ExternalLink,
  ShieldAlert,
  FileCheck
} from 'lucide-react';

interface ArticleDetailProps {
  article: Article;
  onBack: () => void;
  onNavigate: (page: any) => void;
  onShowToast: (msg: string) => void;
}

export const ArticleDetail: React.FC<ArticleDetailProps> = ({
  article,
  onBack,
  onNavigate,
  onShowToast,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyNotice = () => {
    const textToCopy = `LEGAL NOTICE OF COPYRIGHT INFRINGEMENT\nContent Owner: DOO Media Group\nCase Reference: ${
      article.caseId || 'DMCA-2026-DOO'
    }\nTitle: ${article.title}\nDate: ${article.date}\nContact: copyright.doomedia@gmail.com\nDomain: doocopyright.github.io\n\nAll content and media are protected under copyright law. Unauthorized reproduction or dissemination is strictly prohibited.`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    onShowToast('Legal Notice text copied to clipboard');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: article.title,
          text: article.excerpt,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      onShowToast('Article URL copied to clipboard');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div class="py-6 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top Navigation */}
      <button
        onClick={onBack}
        class="inline-flex items-center gap-2 text-sm font-semibold text-[#2b5c9b] hover:text-[#1a3f6e] mb-6 group transition-all"
      >
        <ArrowLeft class="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to News & Articles</span>
      </button>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Article Content Column */}
        <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          
          {/* Main Image with Large Watermark */}
          <div class="relative w-full bg-slate-900 rounded-xl overflow-hidden mb-3 watermark-overlay-large shadow-lg">
            <img
              src={article.image}
              alt={article.title}
              class="w-full h-auto max-h-[500px] object-contain mx-auto"
            />
          </div>

          {/* Photo Credit */}
          <div class="text-right text-xs italic text-slate-500 pb-4 mb-6 border-b border-slate-200 flex items-center justify-between">
            <span class="text-slate-400 not-italic font-mono text-[11px] flex items-center gap-1">
              <Shield class="w-3.5 h-3.5 text-[#2b5c9b]" /> Verified DOO Media Legal Asset
            </span>
            <span>{article.photoCredit || 'Photo: CEO Nankzjcx (Doo Media)'}</span>
          </div>

          {/* Header Metadata */}
          <div class="mb-6">
            <div class="flex flex-wrap items-center gap-2 mb-3">
              <span class="bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full border border-red-200 uppercase tracking-wider">
                {article.category}
              </span>
              {article.caseId && (
                <span class="bg-slate-900 text-slate-100 text-xs font-mono px-3 py-1 rounded-full border border-slate-700 flex items-center gap-1">
                  <ShieldAlert class="w-3.5 h-3.5 text-red-400" />
                  {article.caseId}
                </span>
              )}
              {article.status && (
                <span class="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-full border border-amber-200">
                  Status: {article.status}
                </span>
              )}
            </div>

            <h1 class="font-serif-merriweather font-black text-2xl sm:text-3xl text-slate-900 leading-tight mb-4">
              {article.title}
            </h1>

            <div class="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 pb-4 border-b border-slate-200">
              <span class="flex items-center gap-1.5">
                <Calendar class="w-4 h-4 text-[#2b5c9b]" />
                {article.date}
              </span>
              <span class="flex items-center gap-1.5">
                <User class="w-4 h-4 text-slate-400" />
                {article.author}
              </span>
              <span class="flex items-center gap-1 text-slate-600 font-medium">
                <Shield class="w-4 h-4 text-[#2b5c9b]" />
                DOO Media Protected
              </span>
            </div>
          </div>

          {/* Action Toolbar */}
          <div class="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 mb-8">
            <div class="flex items-center gap-2">
              <button
                onClick={handleCopyNotice}
                class="flex items-center gap-1.5 bg-[#2b5c9b] hover:bg-[#1a3f6e] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-all shadow-sm"
              >
                {copied ? <Check class="w-3.5 h-3.5" /> : <Copy class="w-3.5 h-3.5" />}
                <span>{copied ? 'Notice Copied' : 'Copy Legal Notice'}</span>
              </button>

              <button
                onClick={handleShare}
                class="flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold px-3 py-2 rounded-lg transition-all"
              >
                <Share2 class="w-3.5 h-3.5 text-slate-500" />
                <span>Share</span>
              </button>
            </div>

            <button
              onClick={handlePrint}
              class="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 text-xs font-medium px-2.5 py-1.5 rounded"
            >
              <Printer class="w-3.5 h-3.5" />
              <span>Print Page</span>
            </button>
          </div>

          {/* Body Article Content */}
          <div
            class="article-body font-sans-inter text-slate-800 text-base leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: article.fullContent }}
          />

          {/* Bottom Legal Warning Box */}
          <div class="mt-8 bg-slate-900 text-slate-200 p-6 rounded-xl border border-slate-800">
            <div class="flex items-start gap-3">
              <ShieldAlert class="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
              <div>
                <h4 class="font-serif-merriweather font-bold text-white text-base mb-1">
                  Copyright Notice & Protection Disclaimer
                </h4>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                  All images, editorial material, and text published by DOO Media Group are registered intellectual property.
                  Unsanctioned copying, modification, AI scraping, or commercial dissemination will be met with immediate takedown action under DMCA and local law.
                </p>
                <div class="flex flex-wrap items-center gap-4 text-xs text-[#8ba4d9] font-medium">
                  <a
                    href="mailto:copyright.doomedia@gmail.com"
                    class="hover:underline flex items-center gap-1"
                  >
                    <Mail class="w-3.5 h-3.5" /> copyright.doomedia@gmail.com
                  </a>
                  <span>◆</span>
                  <span>DOO Media IP Agent</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <aside class="space-y-6">
          {/* Brand Info Card */}
          <div class="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-md">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 bg-gradient-to-br from-[#8ba4d9] to-[#2b5c9b] rounded-xl flex items-center justify-center font-serif-merriweather font-black text-slate-950 text-sm">
                DOO
              </div>
              <div>
                <h3 class="font-serif-merriweather font-bold text-lg text-white">DOO Media</h3>
                <p class="text-xs text-[#8ba4d9] uppercase tracking-wider">Legal & News Division</p>
              </div>
            </div>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
              DOO Media is a leading digital press channel specializing in global Intellectual Property news, legal notices, and anti-piracy enforcement.
            </p>
            <div class="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-1.5">
              <div class="flex items-center gap-2">
                <Shield class="w-4 h-4 text-[#8ba4d9]" />
                <span>DMCA Registered Publisher</span>
              </div>
              <div class="flex items-center gap-2">
                <FileCheck class="w-4 h-4 text-emerald-400" />
                <span>Copyright Protection Enforcement</span>
              </div>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 class="font-serif-merriweather font-bold text-slate-900 text-base pb-2 border-b border-slate-100">
              Legal Tools & Services
            </h3>
            
            <button
              onClick={() => onNavigate('generator')}
              class="w-full flex items-center justify-between p-3 bg-red-50 hover:bg-red-100 text-red-900 rounded-xl border border-red-200 text-xs font-semibold transition-all"
            >
              <div class="flex items-center gap-2">
                <ShieldAlert class="w-4 h-4 text-red-600" />
                <span>File Infringement Notice</span>
              </div>
              <ExternalLink class="w-3.5 h-3.5 text-red-500" />
            </button>

            <button
              onClick={() => onNavigate('terms')}
              class="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 text-slate-800 rounded-xl border border-slate-200 text-xs font-semibold transition-all"
            >
              <span>Image & Content Usage Terms</span>
              <ExternalLink class="w-3.5 h-3.5 text-slate-400" />
            </button>

            <button
              onClick={() => onNavigate('privacy')}
              class="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 text-slate-800 rounded-xl border border-slate-200 text-xs font-semibold transition-all"
            >
              <span>Privacy & DMCA Compliance</span>
              <ExternalLink class="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>

          {/* Contact Details Block */}
          <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 class="font-serif-merriweather font-bold text-slate-900 text-base pb-2 border-b border-slate-100">
              Contact Rights Office
            </h3>

            <div class="space-y-2.5 text-xs text-slate-700">
              <a
                href="mailto:copyright.doomedia@gmail.com"
                class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 text-[#2b5c9b] font-medium transition-colors"
              >
                <Mail class="w-4 h-4 text-[#2b5c9b] shrink-0" />
                <span class="break-all">copyright.doomedia@gmail.com</span>
              </a>

              <a
                href="https://x.com/doomediainc?s=21"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 text-[#2b5c9b] font-medium transition-colors"
              >
                <img
                  src="https://cdn.discordapp.com/attachments/1526489800234762342/1529791803748913252/IMG_1034.jpg?ex=6a633924&is=6a61e7a4&hm=277bafb6bdbfa60aa1c35bd5a097b462454bcc7763bd27d67e7c3bef30ed487c&"
                  alt="X"
                  class="w-4 h-4 rounded shrink-0 object-cover"
                />
                <span>@doomediainc (X / Twitter)</span>
              </a>

              <div class="flex items-center gap-2.5 p-2 text-slate-600">
                <MapPin class="w-4 h-4 text-slate-400 shrink-0" />
                <span>Shibuya City, Tokyo 150-0002, Japan</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
