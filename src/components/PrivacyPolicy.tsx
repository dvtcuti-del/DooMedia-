import React from 'react';
import { ArrowLeft, Shield, Lock, Eye, CheckCircle2 } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
  onNavigate: (page: any) => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack, onNavigate }) => {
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
            Privacy Policy
          </h1>
          <div class="flex items-center gap-3 text-xs sm:text-sm text-slate-500">
            <span>Last Updated: July 22, 2026</span>
            <span>•</span>
            <span class="font-semibold text-slate-700">DOO Media Group</span>
          </div>
        </div>

        <div class="space-y-8 font-sans-inter text-slate-700 text-sm sm:text-base leading-relaxed">
          <p class="text-base sm:text-lg text-slate-800">
            <strong>Your privacy matters to us.</strong> This Privacy Policy explains how DOO Media collects, uses, and protects your personal information when you visit our website.
          </p>

          <section>
            <h2 class="font-serif-merriweather font-bold text-xl text-slate-900 pb-2 border-b border-slate-200 mb-3">
              1. Information We Collect
            </h2>
            <h3 class="font-semibold text-slate-900 mb-1">1.1. Information You Provide</h3>
            <ul class="list-disc ml-6 space-y-1 mb-3">
              <li>Email address (when contacting us or filing DMCA notices)</li>
              <li>Name and organization affiliation</li>
              <li>Details provided in copyright enforcement reports</li>
            </ul>

            <h3 class="font-semibold text-slate-900 mb-1">1.2. Information Collected Automatically</h3>
            <ul class="list-disc ml-6 space-y-1">
              <li>IP address and general location data</li>
              <li>Browser type, operating system, and device metrics</li>
              <li>Pages viewed and session interactions</li>
            </ul>
          </section>

          <section>
            <h2 class="font-serif-merriweather font-bold text-xl text-slate-900 pb-2 border-b border-slate-200 mb-3">
              2. How We Use Your Information
            </h2>
            <ul class="list-disc ml-6 space-y-1.5">
              <li>To respond to legal takedown requests and customer support inquiries</li>
              <li>To audit and prevent unauthorized media scraping and copyright theft</li>
              <li>To improve website performance and editorial content quality</li>
              <li>To comply with statutory legal obligations</li>
            </ul>
          </section>

          <section>
            <div class="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r text-blue-950 mb-4">
              <p class="font-bold flex items-center gap-2 mb-1">
                <Shield class="w-5 h-5 text-blue-700" />
                Data Security Commitment
              </p>
              <p class="text-xs sm:text-sm">
                We implement SSL/HTTPS encryption protocols across all endpoints. Personal records are restricted to authorized legal officers only.
              </p>
            </div>
          </section>

          <section>
            <h2 class="font-serif-merriweather font-bold text-xl text-slate-900 pb-2 border-b border-slate-200 mb-3">
              3. International Data Transfers
            </h2>
            <p>
              Our primary operations are based in Tokyo, Japan. By using our services, you acknowledge that your information may be processed under Japanese data protection frameworks.
            </p>
          </section>

          <section>
            <h2 class="font-serif-merriweather font-bold text-xl text-slate-900 pb-2 border-b border-slate-200 mb-3">
              4. Contact Us
            </h2>
            <p>
              For privacy queries or data requests, email us at: <strong>copyright.doomedia@gmail.com</strong>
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
