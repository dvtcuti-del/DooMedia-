import React, { useState } from 'react';
import { Mail, MapPin, Shield, CheckCircle2, Send, Info } from 'lucide-react';

interface ContactSectionProps {
  onShowToast: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast }) => {
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;

    setSubmitted(true);
    onShowToast('Your message has been sent to DOO Media Legal Team');
    setTimeout(() => {
      setEmail('');
      setSubject('');
      setMessage('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section class="mt-16 pt-12 border-t border-slate-200">
      <div class="flex items-center justify-between mb-8">
        <h2 class="font-serif-merriweather font-bold text-2xl sm:text-3xl text-slate-900 border-l-4 border-[#2b5c9b] pl-4">
          Contact & Legal Office
        </h2>
        <span class="text-xs text-slate-500 font-mono hidden sm:inline-block">
          Response SLA: 24-48 Business Hours
        </span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Direct Info & Social Links */}
        <div class="space-y-6">
          <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 class="font-serif-merriweather font-bold text-slate-900 text-lg">
              Official Channels
            </h3>

            <div class="space-y-3 text-sm text-slate-700">
              <div class="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#8ba4d9] transition-all">
                <div class="w-10 h-10 bg-blue-100 text-[#2b5c9b] rounded-lg flex items-center justify-center shrink-0">
                  <Mail class="w-5 h-5" />
                </div>
                <div>
                  <div class="text-xs text-slate-500 font-medium">Direct Email</div>
                  <a
                    href="mailto:copyright.doomedia@gmail.com"
                    class="font-semibold text-[#2b5c9b] hover:underline break-all"
                  >
                    copyright.doomedia@gmail.com
                  </a>
                </div>
              </div>

              <div class="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#8ba4d9] transition-all">
                <div class="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center shrink-0">
                  <img
                    src="https://cdn.discordapp.com/attachments/1526489800234762342/1529791803748913252/IMG_1034.jpg?ex=6a633924&is=6a61e7a4&hm=277bafb6bdbfa60aa1c35bd5a097b462454bcc7763bd27d67e7c3bef30ed487c&"
                    alt="X"
                    class="w-5 h-5 rounded object-cover"
                  />
                </div>
                <div>
                  <div class="text-xs text-slate-500 font-medium">X (Formerly Twitter)</div>
                  <a
                    href="https://x.com/doomediainc?s=21"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-semibold text-[#2b5c9b] hover:underline"
                  >
                    @doomediainc
                  </a>
                </div>
              </div>

              <div class="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div class="w-10 h-10 bg-slate-200 text-slate-700 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin class="w-5 h-5" />
                </div>
                <div>
                  <div class="text-xs text-slate-500 font-medium">Headquarters</div>
                  <span class="font-semibold text-slate-800">
                    Shibuya City, Tokyo 150-0002, Japan
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-br from-slate-900 to-[#121526] text-white p-6 rounded-2xl border border-slate-800 shadow-md">
            <div class="flex items-start gap-3">
              <Shield class="w-6 h-6 text-[#8ba4d9] shrink-0 mt-1" />
              <div>
                <h4 class="font-serif-merriweather font-bold text-white text-base mb-1">
                  Intellectual Property Safeguards
                </h4>
                <p class="text-xs text-slate-300 leading-relaxed mb-3">
                  All media published by DOO Media Group is protected under DMCA framework and registered with Tokyo District legal oversight. Unauthorized re-hosting triggers automated DMCA enforcement.
                </p>
                <div class="inline-flex items-center gap-1.5 bg-[#8ba4d9]/10 text-[#8ba4d9] border border-[#8ba4d9]/20 text-[11px] font-bold px-2.5 py-1 rounded-full">
                  <CheckCircle2 class="w-3.5 h-3.5" /> All Rights Reserved
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Quick Contact Form */}
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 class="font-serif-merriweather font-bold text-slate-900 text-lg mb-1">
            Send Message to Editors
          </h3>
          <p class="text-xs text-slate-500 mb-6">
            For press inquiries, licensing permissions, or editorial corrections.
          </p>

          {submitted ? (
            <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-2">
              <CheckCircle2 class="w-10 h-10 text-emerald-600 mx-auto" />
              <h4 class="font-bold text-emerald-900 text-base">Message Sent Successfully!</h4>
              <p class="text-xs text-emerald-700">
                Our legal and editorial staff will review your submission promptly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} class="space-y-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">
                  Your Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@organization.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  class="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#2b5c9b] focus:border-[#2b5c9b]"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
                <input
                  type="text"
                  placeholder="Editorial / DMCA Inquiry / Licensing"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  class="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#2b5c9b] focus:border-[#2b5c9b]"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Message *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Provide details about your inquiry..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  class="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#2b5c9b] focus:border-[#2b5c9b]"
                />
              </div>

              <button
                type="submit"
                class="w-full bg-[#2b5c9b] hover:bg-[#1a3f6e] text-white text-xs sm:text-sm font-semibold py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Send class="w-4 h-4" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
