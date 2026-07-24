import React, { useState } from 'react';
import { AlertOctagon, Send, FileText, CheckCircle2, Copy, ShieldAlert, Scale, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const DMCAToolView: React.FC = () => {
  const { dmcaReports, addDMCAReport, showToast } = useApp();

  const [complainantName, setComplainantName] = useState('DOO Media Legal Enforcement Team');
  const [complainantEmail, setComplainantEmail] = useState('copyright.doomedia@gmail.com');
  const [copyrightWorkTitle, setCopyrightWorkTitle] = useState('DOO Media Editorial Photography & Executive Portraiture (Exhibit C12)');
  const [infringingUrl, setInfringingUrl] = useState('https://facebook.com/C12ForeverWeShine');
  const [infringingPlatform, setInfringingPlatform] = useState('Facebook Page "𝓒12 - 𝓕𝓸𝓻𝓮𝓿𝓮𝓻 𝓦𝓮 𝓢𝓱𝓲𝓷𝓮"');

  const generatedNoticeText = `
FORMAL DMCA COPYRIGHT INFRINGEMENT NOTICE & CEASE AND DESIST ORDER
Pursuant to Title 17, United States Code, Section 512(c)(3) & International WIPO Treaties

TO THE DESIGNATED COPYRIGHT AGENT / LEGAL COMPLIANCE OF: ${infringingPlatform}

1. IDENTIFICATION OF COPYRIGHTED WORK:
I, ${complainantName}, hereby certify under penalty of perjury that DOO Media Group is the exclusive rightsholder of the proprietary digital asset entitled:
"${copyrightWorkTitle}" (Registered under SHA-256 Ledger Stamp).

2. IDENTIFICATION OF INFRINGING MATERIAL:
The material listed at the following location is currently hosting and distributing unauthorized copies without license or permission:
${infringingUrl}

3. STATEMENT OF GOOD FAITH:
I have a good faith belief that the use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.

4. ACCURACY AND AUTHORITY:
The information in this notification is accurate, and under penalty of perjury, I am authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.

REQUESTED ACTION:
Immediate removal and disabling of access to the infringing material.

Signed electronically,
${complainantName}
Contact: ${complainantEmail}
Registry Reference: DOO Media Vault International
`.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!infringingUrl) {
      showToast('Please enter the infringing URL');
      return;
    }

    addDMCAReport({
      complainantName,
      complainantEmail,
      copyrightWorkTitle,
      infringingUrl,
      infringingPlatform,
      status: 'Under Review',
      noticeText: generatedNoticeText,
    });
  };

  const handleCopyNotice = () => {
    navigator.clipboard.writeText(generatedNoticeText);
    showToast('Statutory DMCA Cease & Desist text copied to clipboard!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="border-b border-slate-800 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full mb-2">
            <ShieldAlert className="w-4 h-4" />
            <span>DMCA & Statutory Copyright Enforcement</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Automated DMCA Cease and Desist Notice Generator
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Dispatch statutory copyright infringement takedown notices directly to service providers and web hosts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Generator Form */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-2xl">
          <h3 className="font-serif font-bold text-slate-100 text-sm flex items-center space-x-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <span>Infringement Case Details</span>
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Complainant / Legal Team Name</label>
              <input
                type="text"
                value={complainantName}
                onChange={(e) => setComplainantName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Complainant Email Address</label>
              <input
                type="email"
                value={complainantEmail}
                onChange={(e) => setComplainantEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Protected Copyrighted Work Title</label>
              <input
                type="text"
                value={copyrightWorkTitle}
                onChange={(e) => setCopyrightWorkTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Infringing Platform / Web Service</label>
              <input
                type="text"
                value={infringingPlatform}
                onChange={(e) => setInfringingPlatform(e.target.value)}
                placeholder="e.g. Facebook Page, Instagram Account, Cloudflare Website"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Infringing Material URL</label>
              <input
                type="url"
                value={infringingUrl}
                onChange={(e) => setInfringingUrl(e.target.value)}
                placeholder="https://..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none font-mono"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-slate-950 font-bold py-3.5 rounded-xl text-xs shadow-lg shadow-amber-500/20 hover:from-amber-400 transition-all flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Dispatch Statutory DMCA Order</span>
            </button>
          </form>
        </div>

        {/* Generated Legal Text Preview */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-slate-200 flex items-center space-x-2">
                <Scale className="w-4 h-4 text-amber-400" />
                <span>Statutory 17 U.S.C. § 512(c)(3) Draft</span>
              </span>
              <button
                onClick={handleCopyNotice}
                className="flex items-center space-x-1 text-xs text-amber-400 hover:underline font-mono"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Text</span>
              </button>
            </div>

            <div className="mt-4 bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-[11px] text-slate-300 leading-relaxed max-h-[360px] overflow-y-auto whitespace-pre-wrap">
              {generatedNoticeText}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Legally binding electronic signature</span>
            <span className="text-emerald-400 font-semibold font-mono">100% Statutory Compliant</span>
          </div>
        </div>

      </div>

      {/* Case Logs Table */}
      <div className="space-y-4 pt-4">
        <h3 className="font-serif font-bold text-slate-100 text-lg">Active DMCA Cases & Takedown Tracker</h3>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden divide-y divide-slate-800">
          {dmcaReports.map((report) => (
            <div key={report.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono font-bold text-amber-400 text-xs">{report.caseRef}</span>
                  <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] font-mono rounded font-bold">
                    {report.status}
                  </span>
                </div>
                <p className="text-xs font-bold text-white">{report.copyrightWorkTitle}</p>
                <p className="text-[11px] text-slate-400">Target: {report.infringingPlatform} ({report.infringingUrl})</p>
              </div>

              <div className="text-right font-mono text-[11px] text-slate-400">
                <p>{report.createdAt}</p>
                <p className="text-slate-300 mt-1">Complainant: {report.complainantEmail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
