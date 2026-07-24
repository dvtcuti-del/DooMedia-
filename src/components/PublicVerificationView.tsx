import React, { useState } from 'react';
import { FileCheck2, Search, ShieldCheck, CheckCircle2, Lock, Globe, ExternalLink, Award, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CertificateView } from './CertificateView';
import { ArtworkGalleryDetailModal } from './ArtworkGalleryDetailModal';

export const PublicVerificationView: React.FC = () => {
  const { verifyByHashOrId, selectedCert, setSelectedCert, selectedAsset, setSelectedAsset } = useApp();
  const [query, setQuery] = useState(selectedCert?.registrationId || 'REG-2026-98241-IP');
  const [hasSearched, setHasSearched] = useState(true);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    const result = verifyByHashOrId(query);
    if (result) {
      if (result.certificate) setSelectedCert(result.certificate);
      if (result.asset) setSelectedAsset(result.asset);
    } else {
      setSelectedCert(null);
      setSelectedAsset(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
          <Globe className="w-4 h-4" />
          <span>Global Public Copyright Verification Portal</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
          Verify Copyright Certificate & SHA-256 Hash
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Enter a Certificate ID or SHA-256 hash to inspect official rightsholder records and digital signature authenticity.
        </p>
      </div>

      {/* Search Input Bar */}
      <form onSubmit={handleSearch} className="max-w-xl mx-auto space-y-3">
        <div className="relative flex items-center">
          <Search className="w-5 h-5 text-slate-400 absolute left-4" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. CERT-2026-8812 or SHA-256 hash e3b0c44..."
            className="w-full bg-slate-900 border border-slate-700 rounded-2xl pl-12 pr-32 py-4 text-xs text-slate-100 font-mono shadow-2xl focus:outline-none focus:border-amber-400"
          />
          <button
            type="submit"
            className="absolute right-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs transition-colors shadow-lg shadow-amber-500/20"
          >
            Verify Seal
          </button>
        </div>

        <div className="flex items-center justify-center space-x-4 text-[11px] text-slate-500">
          <span>Sample Registration: <button type="button" onClick={() => setQuery('REG-2026-98241-IP')} className="text-amber-400 font-mono hover:underline">REG-2026-98241-IP</button></span>
          <span>•</span>
          <span>Sample Hash: <button type="button" onClick={() => setQuery('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855')} className="text-amber-400 font-mono hover:underline">e3b0c44298...</button></span>
        </div>
      </form>

      {/* Search Results Display */}
      {hasSearched && selectedCert ? (
        <div className="space-y-6">
          
          {/* Verification Badge Header */}
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 text-center space-y-3 text-emerald-300">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h3 className="font-serif font-bold text-xl text-white">
              Official Registration Confirmed & Legally Valid
            </h3>
            <p className="text-xs text-emerald-200/80 font-mono">
              Certificate {selectedCert.certificateId} matches DOO Media Cryptographic Ledger
            </p>

            {selectedAsset && (
              <div className="pt-2 flex justify-center">
                <button
                  onClick={() => setIsGalleryModalOpen(true)}
                  className="px-4 py-2 bg-slate-900 border border-emerald-500/40 hover:bg-slate-800 text-cyan-300 font-bold text-xs rounded-xl flex items-center space-x-2 transition-all shadow-lg"
                >
                  <Eye className="w-4 h-4 text-cyan-400" />
                  <span>Xem Trang Gallery Tác Phẩm (Gallery Detail View)</span>
                </button>
              </div>
            )}
          </div>

          {/* Render Certificate Component */}
          <CertificateView cert={selectedCert} asset={selectedAsset || undefined} />

        </div>
      ) : hasSearched && !selectedCert ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
          <ShieldCheck className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="font-serif font-bold text-lg text-slate-200">No Matching Certificate Found</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            The query <span className="font-mono text-amber-400">{query}</span> does not match any active registration or SHA-256 hash in our public database.
          </p>
        </div>
      ) : null}

      {isGalleryModalOpen && selectedAsset && (
        <ArtworkGalleryDetailModal
          asset={selectedAsset}
          onClose={() => setIsGalleryModalOpen(false)}
        />
      )}

    </div>
  );
};
