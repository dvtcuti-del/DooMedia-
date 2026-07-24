import React from 'react';
import { Article } from '../types';
import { Calendar, User, Clock, ShieldAlert, ArrowRight, Tag } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  onSelect: (article: Article) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, onSelect }) => {
  const getCategoryBadgeColor = (category: Article['category']) => {
    switch (category) {
      case 'Legal Notice':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Intellectual Property':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Antitrust & Competition':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Corporate Governance':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Appeals & Arbitration':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getStatusColor = (status?: Article['status']) => {
    switch (status) {
      case 'Under Review':
        return 'bg-amber-500/90 text-white';
      case 'Action Taken':
        return 'bg-red-600/90 text-white';
      case 'Resolved':
        return 'bg-emerald-600/90 text-white';
      default:
        return 'bg-blue-600/90 text-white';
    }
  };

  return (
    <article
      onClick={() => onSelect(article)}
      class="group bg-white rounded-xl border border-slate-200 hover:border-[#8ba4d9] p-5 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col cursor-pointer relative overflow-hidden"
    >
      {/* Top Accent Line */}
      <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2b5c9b] via-[#8ba4d9] to-[#2b5c9b] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Image Thumbnail Container with Watermark */}
      <div class="relative w-full aspect-[16/10] bg-slate-100 rounded-lg overflow-hidden mb-4 watermark-overlay group-hover:shadow-md transition-all">
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80';
          }}
        />

        {/* Overlay Case Badge */}
        {article.caseId && (
          <div class="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-slate-100 text-[11px] font-mono px-2.5 py-1 rounded-md border border-slate-700/60 shadow-md flex items-center gap-1.5">
            <ShieldAlert class="w-3.5 h-3.5 text-red-400" />
            <span>{article.caseId}</span>
          </div>
        )}

        {/* Status Tag */}
        {article.status && (
          <div
            class={`absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow ${getStatusColor(
              article.status
            )}`}
          >
            {article.status}
          </div>
        )}
      </div>

      {/* Meta Header */}
      <div class="flex items-center justify-between gap-2 mb-2.5 text-xs text-slate-500">
        <span
          class={`inline-flex items-center gap-1 font-semibold px-2.5 py-0.5 rounded-full border text-[11px] ${getCategoryBadgeColor(
            article.category
          )}`}
        >
          <Tag class="w-3 h-3" />
          {article.category}
        </span>

        {article.readTime && (
          <span class="flex items-center gap-1 text-slate-400">
            <Clock class="w-3 h-3" />
            {article.readTime}
          </span>
        )}
      </div>

      {/* Article Title */}
      <h3 class="font-serif-merriweather font-bold text-base sm:text-lg text-slate-900 group-hover:text-[#2b5c9b] transition-colors leading-snug mb-2.5 line-clamp-2">
        {article.title}
      </h3>

      {/* Excerpt */}
      <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3 flex-1">
        {article.excerpt}
      </p>

      {/* Footer Info */}
      <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div class="flex items-center gap-3">
          <span class="flex items-center gap-1">
            <Calendar class="w-3.5 h-3.5 text-[#2b5c9b]" />
            {article.date}
          </span>
          <span class="flex items-center gap-1 hidden sm:inline-flex">
            <User class="w-3.5 h-3.5 text-slate-400" />
            {article.author}
          </span>
        </div>

        <span class="text-[#2b5c9b] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
          Read More
          <ArrowRight class="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
};
