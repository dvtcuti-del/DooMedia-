import React, { useState } from 'react';
import { ShieldAlert, Copy, Mail, Check, Download, FileText, ArrowLeft, RefreshCw } from 'lucide-react';
import { InfringementNoticeForm } from '../types';

interface NoticeGeneratorProps {
  onBack: () => void;
  onShowToast: (msg: string) => void;
}

export const NoticeGenerator: React.FC<NoticeGeneratorProps> = ({ onBack, onShowToast }) => {
  const [form, setForm] = useState<InfringementNoticeForm>({
    copyrightOwner: 'DOO Media Group',
    representativeName: 'DOO Media Agent',
    email: 'copyright.doomedia@gmail.com',
    infringingUrl: 'https://facebook.com/...',
    workDescription: 'DOO Media proprietary photographic asset & editorial artwork',
    caseReference: `DMCA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    goodFaithCheck: true,
    accuracyCheck: true,
  });

  const [copied, setCopied] = useState(false);

  const generateNoticeText = () => {
    return `LEGAL NOTICE OF COPYRIGHT INFRINGEMENT (DMCA TAKEDOWN ORDER)
-----------------------------------------------------------------
CASE REFERENCE: ${form.caseReference}
DATE: ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}

TO WHOM IT MAY CONCERN / DESIGNATED COPYRIGHT AGENT:

This is a formal notice of copyright infringement issued pursuant to global intellectual property rights and the Digital Millennium Copyright Act (17 U.S.C. § 512).

1. COPYRIGHT OWNER & REPRESENTATIVE:
   - Copyright Rightsholder: ${form.copyrightOwner}
   - Authorized Representative: ${form.representativeName}
   - Contact Email: ${form.email}
   - Official Portal: https://doocopyright.github.io

2. INFRINGING LOCATION (URL / PAGE):
   - Location: ${form.infringingUrl}

3. DESCRIPTION OF PROTECTED WORK:
   - Work Description: ${form.workDescription}

4. LEGAL DECLARATIONS:
   - I have a good faith belief that the use of the copyrighted material identified above is not authorized by the copyright owner, its agent, or the law.
   - The information in this notice is accurate, and under penalty of perjury, I state that I am the copyright owner or authorized to act on behalf of the owner.

5. REQUIRED REMEDY:
   We demand the immediate removal or disablement of access to the infringing material referenced above.

Sincerely,
${form.representativeName}
Intellectual Property Rights Protection Officer
DOO Media Group
Contact: ${form.email}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateNoticeText());
    setCopied(true);
    onShowToast('Formal Legal Notice copied to clipboard');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([generateNoticeText()], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${form.caseReference}-DMCA-Notice.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    onShowToast('DMCA Notice downloaded as text file');
  };

  const handleGenerateNewCaseId = () => {
    setForm((prev) => ({
      ...prev,
      caseReference: `DMCA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    }));
    onShowToast('Generated new Case ID reference');
  };

  const handleMailTo = () => {
    const subject = encodeURIComponent(`[DMCA NOTICE] ${form.caseReference} - ${form.copyrightOwner}`);
    const body = encodeURIComponent(generateNoticeText());
    window.open(`mailto:${form.email}?subject=${subject}&body=${body}`);
  };

  return (
    <div class="py-6 sm:py-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <button
        onClick={onBack}
        class="inline-flex items-center gap-2 text-sm font-semibold text-[#2b5c9b] hover:text-[#1a3f6e] mb-6 group transition-all"
      >
        <ArrowLeft class="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to News</span>
      </button>

      <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm mb-8">
        <div class="flex items-center gap-3 pb-6 mb-6 border-b border-slate-200">
          <div class="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 shrink-0">
            <ShieldAlert class="w-6 h-6" />
          </div>
          <div>
            <h1 class="font-serif-merriweather font-bold text-2xl text-slate-900">
              DMCA Notice & Infringement Report Tool
            </h1>
            <p class="text-xs sm:text-sm text-slate-500 mt-1">
              Generate formatted legal cease & desist notices for unauthorized image or content reproduction.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Controls Column */}
          <div class="space-y-4">
            <h3 class="font-serif-merriweather font-bold text-slate-900 text-base">
              1. Case & Infringement Details
            </h3>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                Copyright Owner / Entity Name
              </label>
              <input
                type="text"
                value={form.copyrightOwner}
                onChange={(e) => setForm({ ...form, copyrightOwner: e.target.value })}
                class="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#2b5c9b] focus:border-[#2b5c9b]"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                Authorized Agent / Representative
              </label>
              <input
                type="text"
                value={form.representativeName}
                onChange={(e) => setForm({ ...form, representativeName: e.target.value })}
                class="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#2b5c9b] focus:border-[#2b5c9b]"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                Contact Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                class="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#2b5c9b] focus:border-[#2b5c9b]"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                Infringing Page or Target URL
              </label>
              <input
                type="text"
                value={form.infringingUrl}
                onChange={(e) => setForm({ ...form, infringingUrl: e.target.value })}
                class="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#2b5c9b] focus:border-[#2b5c9b]"
                placeholder="https://facebook.com/infringing-page"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                Description of Copyrighted Asset
              </label>
              <textarea
                rows={3}
                value={form.workDescription}
                onChange={(e) => setForm({ ...form, workDescription: e.target.value })}
                class="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-slate-300 focus:ring-1 focus:ring-[#2b5c9b] focus:border-[#2b5c9b]"
              />
            </div>

            <div class="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span class="text-xs font-mono text-slate-600">Case ID: <strong>{form.caseReference}</strong></span>
              <button
                type="button"
                onClick={handleGenerateNewCaseId}
                class="text-xs font-semibold text-[#2b5c9b] hover:underline flex items-center gap-1"
              >
                <RefreshCw class="w-3 h-3" /> New Case ID
              </button>
            </div>
          </div>

          {/* Generated Text Preview Column */}
          <div class="flex flex-col">
            <div class="flex items-center justify-between mb-2">
              <h3 class="font-serif-merriweather font-bold text-slate-900 text-base">
                2. Real-time Legal Notice Preview
              </h3>
              <span class="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono">
                Plaintext Format
              </span>
            </div>

            <pre class="w-full flex-1 bg-slate-900 text-slate-200 p-4 rounded-xl text-xs font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap border border-slate-800 mb-4 max-h-[420px]">
              {generateNoticeText()}
            </pre>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                onClick={handleCopy}
                class="flex items-center justify-center gap-1.5 bg-[#2b5c9b] hover:bg-[#1a3f6e] text-white text-xs font-semibold py-2.5 px-3 rounded-xl transition-all shadow-sm"
              >
                {copied ? <Check class="w-4 h-4" /> : <Copy class="w-4 h-4" />}
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>

              <button
                onClick={handleDownload}
                class="flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold py-2.5 px-3 rounded-xl transition-all shadow-sm"
              >
                <Download class="w-4 h-4" />
                <span>Save .TXT</span>
              </button>

              <button
                onClick={handleMailTo}
                class="flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold py-2.5 px-3 rounded-xl transition-all shadow-sm"
              >
                <Mail class="w-4 h-4" />
                <span>Email Legal</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
