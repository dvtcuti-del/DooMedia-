import React from 'react';
import { ArrowLeft, Shield, Copyright, FileText, Mail, MapPin, ExternalLink } from 'lucide-react';

interface TermsOfUseProps {
  onBack: () => void;
  onNavigate: (page: any) => void;
}

export const TermsOfUse: React.FC<TermsOfUseProps> = ({ onBack, onNavigate }) => {
  return (
    <div class="py-6 sm:py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <button
        onClick={onBack}
        class="inline-flex items-center gap-2 text-sm font-semibold text-[#2b5c9b] hover:text-[#1a3f6e] mb-6 group transition-all"
      >
        <ArrowLeft class="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to News</span>
      </button>

      <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm">
        <div class="pb-6 mb-8 border-b border-slate-200">
          <h1 class="font-serif-merriweather font-black text-3xl sm:text-4xl text-slate-900 mb-2">
            Terms of Use
          </h1>
          <div class="flex items-center gap-3 text-xs sm:text-sm text-slate-500">
            <span>Last Updated: July 22, 2026</span>
            <span>•</span>
            <span class="font-semibold text-slate-700">DOO Media Group</span>
          </div>
        </div>

        <div class="space-y-8 font-sans-inter text-slate-700 text-sm sm:text-base leading-relaxed">
          <p class="text-base sm:text-lg text-slate-800">
            <strong>Welcome to DOO Media.</strong> By accessing or using our website, you agree to comply with and be bound by the following terms and conditions. Please read them carefully.
          </p>

          <section>
            <h2 class="font-serif-merriweather font-bold text-xl text-slate-900 pb-2 border-b border-slate-200 mb-3">
              1. Acceptance of Terms
            </h2>
            <p>
              By using this website, you agree to these Terms of Use, our Privacy Policy, and all applicable laws and regulations. If you do not agree with any part of these terms, you must not use our website.
            </p>
          </section>

          <section>
            <h2 class="font-serif-merriweather font-bold text-xl text-slate-900 pb-2 border-b border-slate-200 mb-3">
              2. Intellectual Property Rights
            </h2>
            
            <div class="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-r text-amber-950 mb-4">
              <p class="font-bold flex items-center gap-2 mb-1">
                <Copyright class="w-5 h-5 text-amber-700" />
                ALL CONTENT ON THIS WEBSITE IS PROTECTED BY COPYRIGHT LAW.
              </p>
              <p class="text-xs sm:text-sm">
                All articles, images, videos, graphics, logos, and other materials published on DOO Media are the exclusive property of DOO Media Group and are protected under international copyright laws.
              </p>
            </div>

            <h3 class="font-serif-merriweather font-semibold text-lg text-[#2b5c9b] mt-4 mb-2">
              2.1. Image Usage Policy
            </h3>
            <ul class="list-disc ml-6 space-y-2 mb-4 text-slate-700">
              <li><strong>NO IMAGES MAY BE COPIED, DOWNLOADED, REPUBLISHED, OR USED IN ANY FORM</strong> without explicit written permission from DOO Media.</li>
              <li>All images displayed on this website are protected by digital watermarks and copyright notices.</li>
              <li>Unauthorized use, reproduction, or distribution of any image constitutes copyright infringement and will result in legal action.</li>
              <li>You may not use any image for commercial purposes, including but not limited to advertising, promotional materials, or product packaging.</li>
              <li>You may not remove, alter, or obscure any copyright notices or watermarks from any image.</li>
            </ul>

            <h3 class="font-serif-merriweather font-semibold text-lg text-[#2b5c9b] mt-4 mb-2">
              2.2. Content Usage Policy
            </h3>
            <ul class="list-disc ml-6 space-y-2 text-slate-700">
              <li>All text content is protected by copyright and may not be reproduced without permission.</li>
              <li>Brief quotations (up to 100 words) are permitted provided that proper attribution is given to DOO Media with a direct link to the original article.</li>
              <li>You may not republish full articles, create derivative works, or use our content for AI training or machine learning without explicit written consent.</li>
            </ul>
          </section>

          <section>
            <h2 class="font-serif-merriweather font-bold text-xl text-slate-900 pb-2 border-b border-slate-200 mb-3">
              3. Prohibited Uses
            </h2>
            <p class="mb-2">You are expressly prohibited from:</p>
            <ul class="list-disc ml-6 space-y-1.5">
              <li>Using any automated system (bots, crawlers, scrapers) to access or copy content from this website.</li>
              <li>Framing or embedding this website's content without authorization.</li>
              <li>Attempting to circumvent any technical protection measures implemented on this website.</li>
              <li>Using this website for any unlawful purpose or in any way that could damage, disable, or impair the website.</li>
              <li>Impersonating any person or entity or falsely stating your affiliation with any person or entity.</li>
              <li>Uploading or transmitting viruses, malware, or any other malicious code.</li>
            </ul>
          </section>

          <section>
            <h2 class="font-serif-merriweather font-bold text-xl text-slate-900 pb-2 border-b border-slate-200 mb-3">
              4. Copyright Infringement Claims
            </h2>
            <p class="mb-3">
              If you believe that your copyrighted work has been used on this website in a way that constitutes copyright infringement, please contact us immediately with the required details.
            </p>
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono space-y-1 text-slate-800">
              <p>Send DMCA Notices to: <strong>copyright.doomedia@gmail.com</strong></p>
              <p>Official Domain: <strong>doocopyright.github.io</strong></p>
            </div>
          </section>

          <section>
            <h2 class="font-serif-merriweather font-bold text-xl text-slate-900 pb-2 border-b border-slate-200 mb-3">
              5. Governing Law
            </h2>
            <p>
              These Terms of Use are governed by and construed in accordance with the laws of Japan. Any disputes arising from these terms shall be resolved in the courts of Tokyo, Japan.
            </p>
          </section>

          <div class="pt-6 border-t border-slate-200 text-xs text-slate-500">
            <p>© 1997-2026 DOO Media. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
