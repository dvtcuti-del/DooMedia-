import React, { useRef } from 'react';
import {
  ShieldCheck,
  Download,
  Printer,
  CheckCircle2,
  Lock,
  ExternalLink,
  Award,
  QrCode,
  Globe,
  X,
} from 'lucide-react';
import { Certificate, CopyrightAsset } from '../types';
import { generateQRCodeSvg } from '../utils/crypto';
import { useApp } from '../context/AppContext';

interface Props {
  cert: Certificate;
  asset?: CopyrightAsset;
  onClose?: () => void;
}

export const CertificateView: React.FC<Props> = ({ cert, asset, onClose }) => {
  const { showToast } = useApp();
  const certRef = useRef<HTMLDivElement>(null);

  const qrSvg = generateQRCodeSvg(cert.registrationId + cert.sha256Hash);

  const handlePrint = () => {
    window.print();
  };

  const handleSimulatedDownloadPdf = () => {
    showToast(`PDF Certificate ${cert.certificateId}.pdf downloaded successfully`);
  };

  return (
    <div className="space-y-6">
      
      {/* Action Controls Header */}
      <div className="flex items-center justify-between bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-slate-100 text-sm">
              Official Certificate of Copyright Registration
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              ID: {cert.certificateId}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print</span>
          </button>

          <button
            onClick={handleSimulatedDownloadPdf}
            className="flex items-center space-x-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-xs font-bold shadow-lg shadow-amber-500/20 hover:from-amber-400 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Official Legal Certificate Canvas Frame */}
      <div
        ref={certRef}
        className="relative bg-slate-950 border-4 border-amber-500/60 rounded-2xl p-8 sm:p-12 shadow-2xl text-slate-100 overflow-hidden font-serif print:bg-white print:text-black print:border-black"
      >
        
        {/* Subtle Watermark Stamp BG */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <ShieldCheck className="w-96 h-96 text-amber-400" />
        </div>

        {/* Certificate Outer Decorative Line */}
        <div className="border-2 border-amber-500/30 p-6 sm:p-10 rounded-xl relative z-10 space-y-8">
          
          {/* Header Seals */}
          <div className="flex flex-col sm:flex-row items-center justify-between border-b border-amber-500/30 pb-6 text-center sm:text-left gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-xl shadow-lg shadow-amber-500/20">
                DOO
              </div>
              <div>
                <h2 className="font-extrabold text-lg text-white tracking-wider">
                  DOO MEDIA INTERNATIONAL
                </h2>
                <p className="text-xs text-amber-400 font-sans tracking-widest uppercase">
                  Global Copyright & Intellectual Property Registry
                </p>
              </div>
            </div>

            <div className="text-right font-sans text-xs space-y-1.5 flex flex-col items-end">
              <div className="flex items-center space-x-2">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/WIPO_logo.svg/512px-WIPO_logo.svg.png"
                  alt="WIPO Logo"
                  className="h-6 w-auto object-contain brightness-125"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://images.dmca.com/Badges/dmca_protected_sml_120n.png"
                  alt="DMCA Protected"
                  className="h-6 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="inline-flex items-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-3 py-1 rounded-full text-[11px] font-mono font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>OFFICIALLY REGISTERED & VERIFIED</span>
              </div>
              <p className="text-slate-400 font-mono text-[11px]">WIPO Article 15 & 17 U.S.C. § 512 DMCA Standard</p>
            </div>
          </div>

          {/* Certificate Title */}
          <div className="text-center space-y-2 py-2">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-amber-400 tracking-wide uppercase">
              Certificate of Copyright Registration
            </h1>
            <p className="font-sans text-xs text-slate-300 max-w-lg mx-auto">
              This document certifies that the creative digital work specified herein has been cryptographically timestamped and registered in the DOO Media IP Registry.
            </p>
          </div>

          {/* Asset & Owner Metadata Box */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans text-xs bg-slate-900/80 border border-slate-800 p-6 rounded-xl">
            
            <div className="space-y-3">
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-mono tracking-wider block">Registered Work Title</span>
                <p className="font-serif font-bold text-sm text-amber-200 mt-0.5">{cert.assetTitle}</p>
              </div>

              <div>
                <span className="text-slate-400 text-[10px] uppercase font-mono tracking-wider block">Rightsholder Name</span>
                <p className="font-bold text-slate-100">{cert.ownerName}</p>
              </div>

              <div>
                <span className="text-slate-400 text-[10px] uppercase font-mono tracking-wider block">Contact Email</span>
                <p className="text-slate-300 font-mono">{cert.ownerEmail}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-mono tracking-wider block">Registration Number</span>
                <p className="font-mono font-bold text-amber-400 text-sm">{cert.registrationId}</p>
              </div>

              <div>
                <span className="text-slate-400 text-[10px] uppercase font-mono tracking-wider block">Registration Issue Date</span>
                <p className="text-slate-200">{cert.issueDate}</p>
              </div>

              <div>
                <span className="text-slate-400 text-[10px] uppercase font-mono tracking-wider block">Protection Term</span>
                <p className="text-emerald-400 font-semibold">{cert.expirationDate}</p>
              </div>
            </div>

          </div>

          {/* Cryptographic Proof Box */}
          <div className="bg-slate-900/90 border border-amber-500/30 p-5 rounded-xl font-mono text-[11px] space-y-3">
            <div className="flex items-center space-x-2 text-amber-400 font-bold border-b border-slate-800 pb-2">
              <Lock className="w-4 h-4" />
              <span>CRYPTOGRAPHIC PROOF & SHA-256 TIMESTAMP</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              
              <div className="sm:col-span-2 space-y-2">
                <div>
                  <span className="text-slate-400 text-[10px]">SHA-256 Fingerprint:</span>
                  <p className="text-slate-200 font-mono break-all bg-slate-950 p-2 rounded border border-slate-800 text-[10px] text-amber-300">
                    {cert.sha256Hash}
                  </p>
                </div>

                <div>
                  <span className="text-slate-400 text-[10px]">Digital RSA Signature:</span>
                  <p className="text-slate-300 truncate font-mono text-[10px]">{cert.digitalSignature}</p>
                </div>

                <div>
                  <span className="text-slate-400 text-[10px]">Blockchain Anchor:</span>
                  <p className="text-slate-400 font-mono text-[10px]">{cert.blockchainRef}</p>
                </div>
              </div>

              {/* QR Verification Seal */}
              <div className="flex flex-col items-center justify-center p-3 bg-slate-950 border border-slate-800 rounded-xl text-center space-y-2">
                <div
                  className="w-20 h-20 bg-white p-1.5 rounded-lg"
                  dangerouslySetInnerHTML={{ __html: qrSvg }}
                />
                <span className="text-[9px] text-amber-400 font-bold">SCAN TO VERIFY</span>
              </div>

            </div>
          </div>

          {/* Bottom Official Signatures */}
          <div className="pt-6 border-t border-amber-500/30 flex flex-col sm:flex-row items-center justify-between text-xs font-sans gap-4">
            <div className="text-center sm:text-left">
              <div className="font-serif italic font-bold text-amber-400 text-sm">CEO Nankzjcx</div>
              <p className="text-slate-400 text-[11px] mt-0.5">DOO Media Chief Registrar & Executive Officer</p>
            </div>

            <div className="flex items-center space-x-3 text-slate-400 text-[11px]">
              <Globe className="w-4 h-4 text-amber-400" />
              <span>Registered under International Intellectual Property Treaties</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
