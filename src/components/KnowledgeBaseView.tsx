import React, { useState } from 'react';
import { BookOpen, Search, ChevronDown, ChevronUp, FileText, Scale, Mail, MapPin, ShieldCheck, Copy, Check, PhoneCall, Building2 } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockDatabase';
import { useApp } from '../context/AppContext';
import dooMediaLogo from '../assets/images/doomedia_logo_1784881939131.jpg';

export const KnowledgeBaseView: React.FC = () => {
  const { showToast } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedPost, setSelectedPost] = useState<typeof BLOG_POSTS[0] | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedRegCode, setCopiedRegCode] = useState(false);

  const faqs = [
    {
      q: 'What makes SHA-256 timestamps legally admissible in court?',
      a: 'SHA-256 cryptographic hashing creates a unique 256-bit digital fingerprint of your raw file at the exact moment of registration. Under WIPO standards and international evidentiary rules, matching this cryptographic seal proves priority of creation prior to any infringement date.',
    },
    {
      q: 'Does DOO Media Vault replace official government copyright office registration?',
      a: 'DOO Media Vault provides instant cryptographic proof of creation and time-stamping, which satisfies statutory requirements for establishing ownership priority across 180+ WIPO member countries under the Berne Convention. While statutory US Copyright Office registration is recommended for statutory damages in US federal courts, our certificates provide immediate evidence for cease-and-desist orders and domain takedowns.',
    },
    {
      q: 'How does the automated DMCA tool work?',
      a: 'When you identify unauthorized re-hosting of your registered work on platforms like Meta, YouTube, or web hosts, our generator compiles a statutory 17 U.S.C. § 512(c)(3) notice complete with your certificate reference and SHA-256 fingerprint for immediate legal dispatch.',
    },
    {
      q: 'Can I add watermarks to existing uploaded assets?',
      a: 'Yes, our built-in Watermark Studio allows you to customize anti-piracy text overlays, logo seals, and verification QR tags with real-time preview and export capabilities.',
    },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('copyright.doomedia@gmail.com');
    setCopiedEmail(true);
    showToast('Đã sao chép Email liên hệ pháp lý!');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyRegCode = () => {
    navigator.clipboard.writeText('REG-2026-LBP-INT');
    setCopiedRegCode(true);
    showToast('Đã sao chép Mã đăng ký Registry Code!');
    setTimeout(() => setCopiedRegCode(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded-full">
          <BookOpen className="w-4 h-4" />
          <span>Intellectual Property & Legal Knowledge Base</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
          Copyright Law & Enforcement Guide
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Learn how digital watermarking, cryptographic hashing, and statutory DMCA notices protect creative rights worldwide.
        </p>
      </div>

      {/* Official Contact & Registry Direct Info Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-cyan-500/30 overflow-hidden shrink-0">
              <img
                src={dooMediaLogo}
                alt="DOO MEDIA Logo"
                className="w-full h-full object-cover rounded-[10px]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h2 className="font-serif font-bold text-xl text-white">Official Contact & Registry Credentials</h2>
              <p className="text-xs text-slate-400 font-mono">DOO Media & Legal Brand Protect Global Headquarters</p>
            </div>
          </div>

          <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            ONLINE REGISTRY
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          {/* Email Item */}
          <div className="bg-slate-950/80 border border-slate-800/80 p-4 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-mono text-[10px] uppercase font-bold text-cyan-400 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" /> LEGAL EMAIL CONTACT
              </span>
              <button
                onClick={handleCopyEmail}
                className="text-slate-400 hover:text-cyan-300 transition-colors"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <p className="font-mono font-bold text-white text-xs break-all">
              copyright.doomedia@gmail.com
            </p>
            <p className="text-[11px] text-slate-500">Dùng cho phản hồi vi phạm, DMCA & tư vấn chứng nhận bản quyền.</p>
          </div>

          {/* Registry Code Item */}
          <div className="bg-slate-950/80 border border-slate-800/80 p-4 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-mono text-[10px] uppercase font-bold text-cyan-400 flex items-center gap-1">
                <FileText className="w-3.5 h-3.5" /> INTERNATIONAL REGISTRY CODE
              </span>
              <button
                onClick={handleCopyRegCode}
                className="text-slate-400 hover:text-cyan-300 transition-colors"
                title="Copy Code"
              >
                {copiedRegCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <p className="font-mono font-bold text-amber-300 text-xs">
              REG-2026-LBP-INT
            </p>
            <p className="text-[11px] text-slate-500">Mã định danh hệ thống bảo hộ thương hiệu toàn cầu.</p>
          </div>

          {/* Headquarters Item */}
          <div className="bg-slate-950/80 border border-slate-800/80 p-4 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-mono text-[10px] uppercase font-bold text-cyan-400 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" /> ENFORCEMENT CENTER
              </span>
            </div>
            <p className="font-sans font-semibold text-slate-200 text-xs">
              Tokyo Headquarters & International IP Offices
            </p>
            <p className="text-[11px] text-slate-500">Trung tâm xử lý khiếu nại bản quyền & bảo chứng tác phẩm số.</p>
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="space-y-4">
        <h2 className="font-serif font-bold text-xl text-slate-100">IP Research & Case Law Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 cursor-pointer hover:border-cyan-500/50 transition-all group shadow-lg"
            >
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                {post.category}
              </span>
              <h3 className="font-serif font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                {post.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between pt-2 text-[11px] text-slate-500 font-mono">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-4 pt-4">
        <h2 className="font-serif font-bold text-xl text-slate-100">Frequently Asked Legal Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 text-left font-serif font-bold text-sm text-slate-200 flex items-center justify-between hover:text-cyan-300 transition-colors"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp className="w-4 h-4 text-cyan-400" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs text-slate-400 leading-relaxed font-sans border-t border-slate-800/60 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Article Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 text-slate-100 shadow-2xl">
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              ✕
            </button>
            <span className="text-xs font-mono font-bold text-cyan-400">{selectedPost.category}</span>
            <h2 className="font-serif font-bold text-xl text-white">{selectedPost.title}</h2>
            <div className="text-xs text-slate-300 leading-relaxed font-sans space-y-3" dangerouslySetInnerHTML={{ __html: selectedPost.content }} />
          </div>
        </div>
      )}

    </div>
  );
};
